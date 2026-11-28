# 119 메모리얼 에브리데이 — 온라인 친구방 배포 패키지

- 개인정보 포함 여부: 0건 (전 파일 자동 검수 완료)
- 서버 유지비: 0원 (Cloudflare Workers 무료 플랜 · SQLite Durable Objects)
- 지원 기능:
  - 솔로 AI 대전 (원래 규칙 / 순차 출동 변형 규칙)
  - 친구 초대 실시간 온라인 방 (초대 링크 복사 / 코드·링크 붙여넣기 입장 / 새로고침 좌석 자동 복귀)
  - 대기실 AI 추가·제거, AI별 난이도·성격 설정, 순차 출동 순서 변경
  - 모바일 가로 전체 화면 100% 꽉 채우기

## 브라우저만으로 배포하기 (GitHub → Cloudflare)
1. GitHub(`https://github.com/new`)에서 새 비공개 저장소 `memorial119-studio`를 만듭니다.
2. `uploading an existing file`을 눌러 이 폴더 안의 모든 파일과 `public` 폴더를 업로드하고 `Commit changes`를 누릅니다.
3. Cloudflare(`https://dash.cloudflare.com/`) → **Workers & Pages** → **Create application** → **Import a Git repository**에서 `memorial119-studio`를 연결합니다.
4. **Deploy command**가 `npx wrangler deploy`인지 확인하고 **Save and Deploy**를 누릅니다.
