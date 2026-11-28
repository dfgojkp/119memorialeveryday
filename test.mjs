import assert from 'node:assert/strict';
import { command } from './worker.mjs';

const code = '0123456789abcdef';

// 1. Create & Join + Credential Isolation (strictly generic test names)
let [s, host] = command(null, { type: 'create', code, name: '방장A', settings: { rule: 'classic', capacity: 3, goal: 3 } });
let guest;
[s, guest] = command(s, { type: 'join', code, name: '친구B' });

assert.ok(host.key && guest.key && host.key !== guest.key, 'Unique session keys required');
assert.ok(!JSON.stringify(guest).includes(host.key), 'Host key must never leak to guest');
assert.throws(() => command(s, { type: 'view', code, key: 'fake-key' }), 'Invalid key must be rejected');

// 2. Host AI Management (+ AI 추가, 난이도/성격 변경, AI 빼기)
assert.throws(() => command(s, { type: 'start', code, key: host.key, rev: s.rev }), 'Cannot start before capacity is filled');
[s, host] = command(s, { type: 'configure', code, key: host.key, rev: s.rev, addAI: true });
const bot = host.members.find(m => m.bot);
assert.ok(bot, 'AI bot should be added');

[s, host] = command(s, { type: 'configure', code, key: host.key, rev: s.rev, botId: bot.id, level: 'hard', persona: 'fiery' });
assert.equal(host.members.find(m => m.id === bot.id).level, 'hard');
assert.equal(host.members.find(m => m.id === bot.id).persona, 'fiery');

// 3. Ready & Start + Hidden Hands
[s, guest] = command(s, { type: 'ready', code, key: guest.key });
[s, host] = command(s, { type: 'start', code, key: host.key, rev: s.rev });
assert.equal(host.game.players.length, 3);
assert.equal(host.game.hand.length, 3);
assert.ok(!host.game.players.some(p => 'hand' in p), 'Opponent hands must remain hidden');

// 4. Stale revision rejection & Simultaneous Classic round resolution
const evId = host.game.events[0].id;
const hostMove = { type: 'submit', code, key: host.key, rev: s.rev, value: { cardIndex: 0, eventId: evId } };
[s, host] = command(s, hostMove);
assert.throws(() => command(s, hostMove), 'Duplicate/stale rev must be rejected');
[s, guest] = command(s, { type: 'submit', code, key: guest.key, rev: s.rev, value: { cardIndex: 0, eventId: evId } });
assert.ok(['completion', 'result', 'ended'].includes(guest.game.phase), 'Round resolved');

// 5. Relay mode seat swap & turn order enforcement
let [rs, rHost] = command(null, { type: 'create', code: 'fedcba9876543210', name: '대원1', settings: { rule: 'relay', capacity: 3, goal: 3 } });
let rGuest;
[rs, rGuest] = command(rs, { type: 'join', code: 'fedcba9876543210', name: '대원2' });
[rs, rHost] = command(rs, { type: 'configure', code: 'fedcba9876543210', key: rHost.key, rev: rs.rev, addAI: true });
[rs, rHost] = command(rs, { type: 'configure', code: 'fedcba9876543210', key: rHost.key, rev: rs.rev, seatId: rGuest.self, seat: 0 });
assert.equal(rHost.members[0].id, rGuest.self, 'Seat order swapped');
[rs] = command(rs, { type: 'ready', code: 'fedcba9876543210', key: rGuest.key });
[rs, rHost] = command(rs, { type: 'start', code: 'fedcba9876543210', key: rHost.key, rev: rs.rev });
assert.equal(rHost.game.actor, rGuest.self, 'Swapped seat goes first in relay');
assert.throws(() => command(rs, { type: 'submit', code: 'fedcba9876543210', key: rHost.key, rev: rs.rev, value: { cardIndex: 0, eventId: rHost.game.events[0].id } }), 'Out-of-turn relay move rejected');

console.log('PASS all v6 friend-room, AI customization, seat-order & v1.5 rule tests!');
