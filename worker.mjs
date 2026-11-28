import { start, submitMove, submitComplete, submitNext, convertToAI, visible } from './rules.mjs';

const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer'
    }
  });

const ROOM_TTL_MS = 6 * 60 * 60 * 1000;
const PERSONAS = ['support', 'fiery', 'analyst', 'cool'];
const LEVELS = ['easy', 'normal', 'hard'];

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (!u.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(req);
    }
    if (u.pathname === '/api/health') {
      return json({ ok: true, service: 'memorial119-studio' });
    }
    if (u.pathname !== '/api/room') {
      return json({ error: '지원하지 않는 경로입니다.' }, 404);
    }
    const origin = req.headers.get('Origin');
    const sameOrigin = origin ? origin === u.origin : req.headers.get('Sec-Fetch-Site') === 'same-origin';
    if (req.method !== 'POST' || !sameOrigin) {
      return json({ error: '요청 출처를 확인하세요.' }, 403);
    }

    let c;
    try {
      const raw = await req.text();
      if (raw.length > 4096) throw Error();
      c = JSON.parse(raw);
    } catch {
      return json({ error: '요청 형식 오류입니다.' }, 400);
    }
    if (!c || typeof c !== 'object') {
      return json({ error: '요청 형식 오류입니다.' }, 400);
    }

    const code = c.type === 'create'
      ? crypto.randomUUID().replaceAll('-', '').slice(0, 16)
      : String(c.code || '').trim().toLowerCase();

    if (!/^[a-f0-9]{16}$/.test(code)) {
      return json({ error: '초대 코드를 확인하세요.' }, 400);
    }

    const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
    return stub.fetch('https://room.internal/', {
      method: 'POST',
      body: JSON.stringify({ ...c, code })
    });
  }
};

function sanitizeSettings(prev, patch = {}) {
  const next = { ...prev };
  if (patch.rule === 'classic' || patch.rule === 'relay') next.rule = patch.rule;
  if (Number.isInteger(patch.capacity) && patch.capacity >= 3 && patch.capacity <= 5) next.capacity = patch.capacity;
  if (Number.isInteger(patch.goal) && patch.goal >= 3 && patch.goal <= 7) next.goal = patch.goal;
  return next;
}

function resetGuestReady(s) {
  s.members.forEach(m => {
    if (!m.bot && m.id !== s.hostId) m.ready = false;
  });
}

export function command(oldState, c, now = Date.now()) {
  let s = oldState ? structuredClone(oldState) : null;
  if (s && now - (s.updatedAt || 0) > ROOM_TTL_MS) s = null;

  if (!s && c.type !== 'create') throw Error('존재하지 않거나 만료된 방입니다.');
  if (c.type === 'create' && s) throw Error('이미 존재하는 방 코드입니다. 다시 시도하세요.');

  if (!s) {
    s = {
      code: c.code,
      hostId: null,
      seq: 0,
      botSeq: 0,
      settings: sanitizeSettings({ rule: 'classic', capacity: 5, goal: 3 }, c.settings || {}),
      members: [],
      game: null,
      rev: 0,
      updatedAt: now
    };
  }

  let p = c.key ? s.members.find(x => !x.bot && x.key === c.key) : null;

  if (c.type === 'create' || c.type === 'join') {
    if (!p) {
      if (s.game) throw Error('이미 게임이 시작된 방입니다.');
      if (s.members.length >= s.settings.capacity) throw Error('방 정원이 가득 찼습니다. (방장이 AI를 빼서 자리를 만들 수 있습니다)');
      const cleanName = String(c.name || '').trim().slice(0, 16) || `소방대원 ${s.seq + 1}`;
      const id = 'p' + (s.seq++);
      const isFirst = !s.hostId;
      if (isFirst) s.hostId = id;
      p = {
        key: crypto.randomUUID(),
        id,
        name: cleanName,
        bot: false,
        ready: isFirst
      };
      s.members.push(p);
      s.rev++;
    }
  } else if (!p) {
    throw Error('방 참가 인증이 필요합니다.');
  }

  const isHost = s.hostId === p.id;

  switch (c.type) {
    case 'create':
    case 'join':
    case 'view':
      break;

    case 'configure': {
      if (!isHost) throw Error('방장만 설정을 변경할 수 있습니다.');
      if (s.game) throw Error('게임 시작 전 대기실에서만 설정을 변경할 수 있습니다.');
      if (c.rev !== s.rev) throw Error('방 상태가 변경되었습니다. 다시 확인하세요.');

      const patch = c.settings || {};
      const nextSettings = sanitizeSettings(s.settings, patch);
      if (nextSettings.capacity < s.members.length) {
        throw Error('현재 참가 인원보다 전체 정원을 줄일 수 없습니다. AI를 먼저 빼 주세요.');
      }
      s.settings = nextSettings;

      if (c.addAI) {
        if (s.members.length >= s.settings.capacity) throw Error('이미 정원이 가득 찼습니다.');
        const num = ++s.botSeq;
        s.members.push({
          id: 'bot' + num,
          name: `AI ${num}`,
          bot: true,
          level: 'normal',
          persona: PERSONAS[(num - 1) % 4],
          ready: true
        });
      }

      if (c.removeAI && c.botId) {
        const idx = s.members.findIndex(m => m.bot && m.id === c.botId);
        if (idx < 0) throw Error('제거할 AI 대원을 찾을 수 없습니다.');
        s.members.splice(idx, 1);
      }

      if (c.botId && !c.removeAI && (c.level || c.persona)) {
        const bot = s.members.find(m => m.bot && m.id === c.botId);
        if (!bot) throw Error('AI 대원을 찾을 수 없습니다.');
        if (LEVELS.includes(c.level)) bot.level = c.level;
        if (PERSONAS.includes(c.persona)) bot.persona = c.persona;
      }

      if (c.seatId !== undefined && Number.isInteger(c.seat)) {
        const from = s.members.findIndex(m => m.id === c.seatId);
        const to = c.seat;
        if (from >= 0 && to >= 0 && to < s.members.length && from !== to) {
          [s.members[from], s.members[to]] = [s.members[to], s.members[from]];
        }
      }

      resetGuestReady(s);
      s.rev++;
      break;
    }

    case 'ready': {
      if (s.game) throw Error('이미 게임이 시작되었습니다.');
      if (isHost) { p.ready = true; break; }
      p.ready = !p.ready;
      s.rev++;
      break;
    }

    case 'start': {
      if (!isHost) throw Error('방장만 게임을 시작할 수 있습니다.');
      if (s.game) throw Error('이미 게임이 진행 중입니다.');
      if (c.rev !== s.rev) throw Error('방 상태가 변경되었습니다. 다시 확인하세요.');
      if (s.members.length !== s.settings.capacity) {
        throw Error(`정원(${s.settings.capacity}명)을 채워야 시작할 수 있습니다. 친구를 기다리거나 [+ AI 추가]를 눌러주세요.`);
      }
      if (!s.members.every(m => m.ready)) {
        throw Error('모든 친구가 준비 완료를 눌러야 시작할 수 있습니다.');
      }
      s.game = start(s.members, s.settings);
      s.rev++;
      break;
    }

    case 'submit': {
      if (!s.game) throw Error('아직 게임이 시작되지 않았습니다.');
      if (c.rev !== s.rev) throw Error('상태가 바뀌었습니다. 화면을 확인하세요.');
      submitMove(s.game, p.id, c.value || {});
      s.rev++;
      break;
    }

    case 'complete': {
      if (!s.game) throw Error('아직 게임이 시작되지 않았습니다.');
      if (c.rev !== s.rev) throw Error('상태가 바뀌었습니다. 화면을 확인하세요.');
      submitComplete(s.game, p.id, c.value?.spent ?? null);
      s.rev++;
      break;
    }

    case 'next': {
      if (!s.game) throw Error('아직 게임이 시작되지 않았습니다.');
      submitNext(s.game, p.id);
      s.rev++;
      break;
    }

    case 'rematch': {
      if (!isHost) throw Error('방장만 다시 대전을 열 수 있습니다.');
      if (!s.game || s.game.phase !== 'ended') throw Error('게임 종료 후에만 다시 대전을 열 수 있습니다.');
      s.game = null;
      resetGuestReady(s);
      s.rev++;
      break;
    }

    case 'leave': {
      if (s.game) {
        convertToAI(s.game, p.id);
      }
      s.members = s.members.filter(x => x.id !== p.id);
      const remainingHumans = s.members.filter(x => !x.bot);
      if (!remainingHumans.length) {
        s.members = [];
        s.hostId = null;
        s.game = null;
      } else if (s.hostId === p.id) {
        const nextHuman = remainingHumans[0];
        s.hostId = nextHuman.id;
        if (!s.game) nextHuman.ready = true;
      }
      s.rev++;
      s.updatedAt = now;
      return [s, { left: true }];
    }

    default:
      throw Error('지원하지 않는 요청입니다.');
  }

  s.updatedAt = now;

  const view = {
    code: s.code,
    self: p.id,
    hostId: s.hostId,
    rev: s.rev,
    settings: s.settings,
    members: s.members.map(({ id, name, bot, level, persona, ready }) => ({ id, name, bot: !!bot, level, persona, ready })),
    game: visible(s.game, p.id),
    ...(['create', 'join'].includes(c.type) ? { key: p.key } : {})
  };
  return [s, view];
}

export class Room {
  constructor(ctx) {
    this.ctx = ctx;
  }
  async fetch(req) {
    const c = await req.json();
    try {
      const result = await this.ctx.storage.transaction(async t => {
        const old = await t.get('s');
        const [s, v] = command(old, c);
        if (s.rev !== old?.rev) {
          await t.put('s', s);
          await t.setAlarm(Date.now() + ROOM_TTL_MS);
        }
        return v;
      });
      return json(result);
    } catch (e) {
      return json({ error: e.message }, 400);
    }
  }
  async alarm() {
    const s = await this.ctx.storage.get('s');
    if (s && Date.now() - (s.updatedAt || 0) >= ROOM_TTL_MS) {
      await this.ctx.storage.deleteAll();
    }
  }
}
