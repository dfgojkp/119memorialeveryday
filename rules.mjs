// Authoritative server-side rules for 119 Memorial Everyday (v1.5)
// Supports per-AI difficulty (easy/normal/hard) and persona playstyle (support/fiery/analyst/cool).

export const POWER_DECK = [1, 1, 2, 2, 3, 3, 4, 5];
export const CAPS = [3, 3, 3, 3, 2];
export const STOCK = [15, 15, 15, 15, 10];

export const EVENTS = [
  {"id":"E01","difficulty":3,"title":"소규모 적치물 화재","first":[1,0,0,0,0],"second":[0,0,0,0,0]},
  {"id":"E02","difficulty":3,"title":"골목길 낙하물 안전조치","first":[0,0,0,1,0],"second":[0,0,0,0,0]},
  {"id":"E03","difficulty":4,"title":"차량 엔진룸 화재","first":[1,0,0,0,0],"second":[0,0,0,0,0]},
  {"id":"E04","difficulty":4,"title":"야외 실신자 응급처치","first":[0,0,1,0,0],"second":[0,0,0,0,0]},
  {"id":"E05","difficulty":4,"title":"주방 조리대 화재","first":[1,0,0,0,0],"second":[0,0,0,0,0]},
  {"id":"E06","difficulty":4,"title":"야외 폐기물 화재","first":[1,0,0,0,0],"second":[0,0,0,0,0]},
  {"id":"E07","difficulty":4,"title":"공원 낙상환자 응급처치","first":[0,0,1,0,0],"second":[0,0,0,0,0]},
  {"id":"E08","difficulty":5,"title":"공사장 고립 부상자 대응","first":[0,0,1,0,0],"second":[0,1,0,0,0]},
  {"id":"E09","difficulty":5,"title":"화재현장 고립자 구조","first":[0,1,0,0,0],"second":[0,0,1,0,0]},
  {"id":"E10","difficulty":5,"title":"생활시설 갇힘사고 구조","first":[0,1,0,0,0],"second":[0,0,1,0,0]},
  {"id":"E11","difficulty":5,"title":"침수현장 구조 진입지원","first":[0,0,0,1,0],"second":[0,1,0,0,0]},
  {"id":"E12","difficulty":5,"title":"야간 수색 현장지원","first":[0,0,0,1,0],"second":[0,1,0,0,0]},
  {"id":"E13","difficulty":5,"title":"공사장 구조 장비지원","first":[0,0,0,1,0],"second":[0,1,0,0,0]},
  {"id":"E14","difficulty":5,"title":"하천 고립자 합동구조","first":[0,1,0,0,0],"second":[0,0,0,1,0]},
  {"id":"E15","difficulty":6,"title":"다중추돌 차량 갇힘 구조","first":[0,2,0,0,0],"second":[0,0,1,0,0]},
  {"id":"E16","difficulty":6,"title":"창고 화재 합동진압","first":[2,0,0,0,0],"second":[0,0,1,0,0]},
  {"id":"E17","difficulty":6,"title":"다중환자 현장 이송지원","first":[0,0,0,2,0],"second":[0,0,1,0,0]},
  {"id":"E18","difficulty":6,"title":"상가 화재·인명수색","first":[2,0,0,0,0],"second":[0,1,0,0,0]},
  {"id":"E19","difficulty":6,"title":"침수지역 대피·구급지원","first":[0,0,0,2,0],"second":[0,0,1,0,0]},
  {"id":"E20","difficulty":6,"title":"공장 화재 진압·용수지원","first":[2,0,0,0,0],"second":[0,0,0,1,0]},
  {"id":"E21","difficulty":6,"title":"다중 연기흡입 환자 대응","first":[0,0,2,0,0],"second":[0,1,0,0,0]},
  {"id":"E22","difficulty":6,"title":"구조현장 다중 부상자 처치","first":[0,0,2,0,0],"second":[0,1,0,0,0]},
  {"id":"E23","difficulty":7,"title":"대형 산불 주민 대피지원","first":[0,0,0,2,0],"second":[1,0,0,0,0]},
  {"id":"E24","difficulty":7,"title":"지하주차장 화재 인명구조","first":[0,2,0,0,0],"second":[1,0,0,0,0]},
  {"id":"E25","difficulty":7,"title":"건물 붕괴 다중인명 구조","first":[0,2,0,0,0],"second":[0,0,0,1,0]},
  {"id":"E26","difficulty":7,"title":"대형 화재 광역 현장지원","first":[0,0,0,2,0],"second":[1,0,0,0,0]},
  {"id":"E27","difficulty":7,"title":"대형 교통사고 다수환자 대응","first":[0,0,2,0,0],"second":[0,0,0,1,0]},
  {"id":"E28","difficulty":7,"title":"광역재난 응급의료 대응","first":[0,0,2,0,0],"second":[0,0,0,1,0]},
  {"id":"E29","difficulty":7,"title":"수난 다중 고립자 합동구조","first":[0,2,0,0,0],"second":[0,0,0,1,0]},
  {"id":"E30","difficulty":8,"title":"고층건물 화재 구조·구급","first":[0,1,1,0,0],"second":[1,0,0,0,0]},
  {"id":"E31","difficulty":8,"title":"산업시설 폭발 구조·구급","first":[0,1,1,0,0],"second":[1,0,0,0,0]},
  {"id":"E32","difficulty":8,"title":"물류단지 대형화재 진압","first":[2,0,0,0,0],"second":[0,0,1,0,0]},
  {"id":"E33","difficulty":8,"title":"지하복합시설 대형화재 인명구조","first":[0,2,0,0,0],"second":[1,0,0,0,0]},
  {"id":"E34","difficulty":8,"title":"광역 산불 확산 방어","first":[2,0,0,0,0],"second":[0,0,0,1,0]},
  {"id":"E35","difficulty":9,"title":"초고층 복합화재 광역 합동대응","first":[1,0,0,2,0],"second":[0,0,0,0,1]},
  {"id":"E36","difficulty":9,"title":"광역 복합재난 다수환자 합동대응","first":[0,0,2,1,0],"second":[1,0,0,0,0]}
];

export const MEMORIES = [
  {"id":"M01","type":"주력형","title":"화홍(花紅)","description":"현장에서 사용했던 폐소방관창을 녹여 만든 추모 상징물. 소방청 순직 소방관 추모시설에서 순직 영웅들의 희생과 기억을 상징한다.","costs":[[3,1,1,0],[3,1,0,1],[3,0,1,1]],"conditionText":"화재 진압 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M02","type":"주력형","title":"소방의 날 · 11월 9일","description":"화재 예방에 대한 경각심을 높이고 국민의 생명과 재산을 지키기 위해 매년 11월 9일로 정한 법정기념일. 우리 곁의 안전을 지켜 온 소방의 역할과 헌신을 돌아보고 감사의 마음을 되새기는 날이기도 하다.","costs":[[3,1,1,0],[3,1,0,1],[3,0,1,1]],"conditionText":"화재 진압 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M03","type":"주력형","title":"순직한 소방영웅들","description":"소방청 순직소방관추모관에 마련된 순직 소방영웅들의 온라인 추모공간. 한 분 한 분의 기록과 순직 경위를 살펴보고, 온라인으로 분향·헌화하거나 추모의 글을 남길 수 있다.","costs":[[3,1,1,0],[3,1,0,1],[3,0,1,1]],"conditionText":"화재 진압 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M04","type":"주력형","title":"소방영웅길","description":"2001년 홍제동 화재에서 순직한 여섯 소방관을 기억하기 위해 사고 현장 인근에 지정된 서울의 명예도로다.","costs":[[1,3,1,0],[1,3,0,1],[0,3,1,1]],"conditionText":"인명 구조 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M05","type":"주력형","title":"119메모리얼데이","description":"순직 소방공무원의 희생을 국민이 함께 기억하고 참여하며 기리는 소방청의 국민 참여형 추모문화제다.","costs":[[1,3,1,0],[1,3,0,1],[0,3,1,1]],"conditionText":"인명 구조 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M06","type":"주력형","title":"소방가족 희망나눔","description":"순직 등으로 가족을 잃은 소방 유가족의 회복과 자립을 돕는 비영리 사단법인. 유가족과 자녀들이 삶을 이어갈 수 있도록 여러 지원사업을 펼친다.","costs":[[1,3,1,0],[1,3,0,1],[0,3,1,1]],"conditionText":"인명 구조 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M07","type":"주력형","title":"소방충혼탑 「부활의 빛」","description":"홍제동 화재를 계기로 순직 소방인의 넋을 기리기 위해 세운 소방충혼탑. 작품명 「부활의 빛」에는 순직 영령을 감싸고 위로하는 뜻이 담겨 있다.","costs":[[1,1,3,0],[1,0,3,1],[0,1,3,1]],"conditionText":"응급 처치 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M08","type":"주력형","title":"하늘로 쓰는 편지","description":"시민과 동료들이 순직 소방관에게 감사와 추모의 마음을 글로 남길 수 있도록 마련된 소방청 순직소방관추모관의 온라인 공간이다.","costs":[[1,1,3,0],[1,0,3,1],[0,1,3,1]],"conditionText":"응급 처치 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M09","type":"주력형","title":"S-OIL 소방영웅지킴이","description":"2006년부터 이어져 온 소방관과 소방가족 지원 프로그램. 순직 소방관 유가족과 유자녀 지원, 공상 소방관 지원, 소방영웅 시상 등으로 소방의 헌신에 보답하고 있다.","costs":[[1,1,3,0],[1,0,3,1],[0,1,3,1]],"conditionText":"응급 처치 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M10","type":"주력형","title":"119기념공원","description":"부산119안전체험관에 마련된 추모공원. 소방관 추모 동상과 부산에서 순직한 소방관 7명의 위령비가 있어 시민들이 그 희생을 기억할 수 있다.","costs":[[1,1,0,3],[1,0,1,3],[0,1,1,3]],"conditionText":"현장 지원 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M11","type":"주력형","title":"순직소방공무원 추모식","description":"국립대전현충원 등을 중심으로 순직 소방공무원의 희생과 소방정신을 함께 기리는 정기 추모행사다.","costs":[[1,1,0,3],[1,0,1,3],[0,1,1,3]],"conditionText":"현장 지원 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M12","type":"주력형","title":"영화 〈소방관〉","description":"2001년 홍제동 화재와 현장에서 순직한 여섯 소방관의 실화를 바탕으로 만들어져 그들의 희생을 대중에게 다시 알린 영화다.","costs":[[1,1,0,3],[1,0,1,3],[0,1,1,3]],"conditionText":"현장 지원 3개 + 나머지 기본 세 종류 중 서로 다른 두 종류 각 1개"},
  {"id":"M13","type":"복합형","title":"보라매안전체험관 ‘추모의 벽’","description":"서울지역 순직 소방관들의 이름을 별과 함께 새겨 시민들이 그 희생을 기억할 수 있도록 마련한 추모공간이다.","costs":[[2,2,1,0]],"conditionText":"화재 진압 2개 + 인명 구조 2개 + 응급 처치 1개"},
  {"id":"M14","type":"복합형","title":"U+ 119 메모리얼런","description":"순직 소방관의 이름이 적힌 배번호를 달고 함께 달리며 기억과 감사를 행동으로 이어가는 국민 참여형 추모행사. 참가비는 소방 유가족 지원에 사용된다.","costs":[[2,2,0,1]],"conditionText":"화재 진압 2개 + 인명 구조 2개 + 현장 지원 1개"},
  {"id":"M15","type":"복합형","title":"강원특별자치도 순직소방인 추모비","description":"태백에 조성된 공식 현충시설. 작품명은 「잊지 않겠습니다.」이며 순직 소방공무원과 의용소방대원의 희생을 함께 기억한다.","costs":[[2,1,2,0]],"conditionText":"화재 진압 2개 + 인명 구조 1개 + 응급 처치 2개"},
  {"id":"M16","type":"복합형","title":"추모곡 「님에게」","description":"소방인 조선호가 작사한 순직 소방관 추모곡. 순직소방공무원 정기추모식에서 불리며, 순직한 소방인들을 기억하고 기리는 뜻을 담고 있다.","costs":[[2,0,2,1]],"conditionText":"화재 진압 2개 + 응급 처치 2개 + 현장 지원 1개"},
  {"id":"M17","type":"복합형","title":"국립대전현충원 소방공무원 묘역","description":"국가와 국민을 위해 헌신하다 순직한 소방공무원들이 국가의 예우 속에 안장되는 국립묘지의 소방공무원 묘역이다.","costs":[[2,1,0,2]],"conditionText":"화재 진압 2개 + 인명 구조 1개 + 현장 지원 2개"},
  {"id":"M18","type":"복합형","title":"의용소방대의 날 · 3월 19일","description":"매년 3월 19일, 지역사회의 안전을 위해 봉사해 온 의용소방대의 헌신과 공로를 기리기 위해 정한 법정기념일이다.","costs":[[2,0,1,2]],"conditionText":"화재 진압 2개 + 응급 처치 1개 + 현장 지원 2개"},
  {"id":"M19","type":"복합형","title":"소방관 이병곤길","description":"서해대교 주탑 화재 진압 중 순직한 이병곤 소방령의 이름과 희생을 기억하기 위해 평택에 지정된 명예도로다.","costs":[[1,2,2,0]],"conditionText":"화재 진압 1개 + 인명 구조 2개 + 응급 처치 2개"},
  {"id":"M20","type":"복합형","title":"눈부신 외출","description":"순직 소방공무원 부모님들이 함께 여행하며 서로의 아픔을 나누고 마음을 돌볼 수 있도록 마련된 유가족 치유 프로그램이다.","costs":[[0,2,2,1]],"conditionText":"인명 구조 2개 + 응급 처치 2개 + 현장 지원 1개"},
  {"id":"M21","type":"복합형","title":"순직소방공무원 합동안장식","description":"순직 소방공무원들을 국립대전현충원에 함께 모시는 안장 행사. 헌화와 분향, 묵념 등의 추모 의식을 통해 고인의 희생을 기리고 영면을 기원한다.","costs":[[1,2,0,2]],"conditionText":"화재 진압 1개 + 인명 구조 2개 + 현장 지원 2개"},
  {"id":"M22","type":"복합형","title":"119메모리얼데이 기념곡 「영웅을 기억하며」","description":"119메모리얼데이를 위해 만들어진 기념곡. 가수 홍경민이 참여해 순직 소방관의 희생을 기억하고 유가족에게 위로를 전했다.","costs":[[0,2,1,2]],"conditionText":"인명 구조 2개 + 응급 처치 1개 + 현장 지원 2개"},
  {"id":"M23","type":"복합형","title":"전북119안전체험관 순직 소방공무원 추모시설","description":"임실 전북119안전체험관에 조성된 상설 추모시설. 전북에서 국민의 생명과 재산을 지키다 순직한 소방공무원들을 함께 기억하는 공간이다.","costs":[[1,0,2,2]],"conditionText":"화재 진압 1개 + 응급 처치 2개 + 현장 지원 2개"},
  {"id":"M24","type":"복합형","title":"순직소방관 롤링네임","description":"순직소방공무원 정기추모식의 마지막 순서에 상영되는 헌정영상. 어린이 합창단이 추모곡 「님에게」를 부르는 동안 소방활동 중 순직한 소방관과 의용소방대원의 이름이 한 분씩 화면에 이어진다.","costs":[[0,1,2,2]],"conditionText":"인명 구조 1개 + 응급 처치 2개 + 현장 지원 2개"},
  {"id":"M25","type":"균형형","title":"소방관 노명래길","description":"울산 화재 현장에서 인명수색 중 순직한 노명래 소방교의 희생정신을 기억하기 위해 울산에 지정된 명예도로다.","costs":[[2,1,1,1]],"conditionText":"화재 진압 2개 + 인명 구조 1개 + 응급 처치 1개 + 현장 지원 1개"},
  {"id":"M26","type":"균형형","title":"KBS 119상","description":"1996년부터 KBS가 재난 현장에서 국민의 생명과 안전을 지켜 온 소방관들의 헌신과 공로를 기리기 위해 마련한 상. 2026년에는 순직 소방공무원의 숭고한 희생을 기억하고 기리기 위한 ‘소방영웅상’이 새롭게 신설됐다.","costs":[[2,1,1,1]],"conditionText":"화재 진압 2개 + 인명 구조 1개 + 응급 처치 1개 + 현장 지원 1개"},
  {"id":"M27","type":"균형형","title":"경남소방헬기 추락 순직 소방인 위령비","description":"1996년 지리산에서 조난자 구조 임무 중 발생한 소방헬기 추락사고의 희생을 기리기 위해 산청에 세운 위령비다.","costs":[[1,2,1,1]],"conditionText":"화재 진압 1개 + 인명 구조 2개 + 응급 처치 1개 + 현장 지원 1개"},
  {"id":"M28","type":"균형형","title":"1인당 119원 기부 챌린지","description":"영화 〈소방관〉의 유료 관객 한 명당 119원을 적립해 공상 소방공무원의 치료와 회복을 돕는 기금으로 이어간 기부 캠페인이다.","costs":[[1,2,1,1]],"conditionText":"화재 진압 1개 + 인명 구조 2개 + 응급 처치 1개 + 현장 지원 1개"},
  {"id":"M29","type":"균형형","title":"순직 소방인 위패봉안식","description":"현충일에 새롭게 봉안되는 순직 소방인의 위패를 소방충혼탑에 모시고 그 이름과 희생을 기리는 추모 의식이다.","costs":[[1,1,2,1]],"conditionText":"화재 진압 1개 + 인명 구조 1개 + 응급 처치 2개 + 현장 지원 1개"},
  {"id":"M30","type":"균형형","title":"기억의 산책","description":"독도 임무 중 순직한 소방항공대원들이 근무하고 훈련했던 장소를 유가족과 동료들이 함께 걸으며 추억을 나누는 추모 프로그램이다.","costs":[[1,1,2,1]],"conditionText":"화재 진압 1개 + 인명 구조 1개 + 응급 처치 2개 + 현장 지원 1개"},
  {"id":"M31","type":"균형형","title":"석란정 순직 소방관 추모비","description":"2017년 강릉 석란정 화재 현장에서 순직한 이영욱 소방경과 이호현 소방교를 사고가 있었던 장소에서 기억하기 위해 세운 추모비다.","costs":[[1,1,1,2]],"conditionText":"화재 진압 1개 + 인명 구조 1개 + 응급 처치 1개 + 현장 지원 2개"},
  {"id":"M32","type":"균형형","title":"순직소방관 추모 백서","description":"순직 소방관과 대한민국의 추모 기록을 자료로 남겨 시간이 지나도 그 희생과 기억을 다시 찾을 수 있도록 한 기록물이다.","costs":[[1,1,1,2]],"conditionText":"화재 진압 1개 + 인명 구조 1개 + 응급 처치 1개 + 현장 지원 2개"},
  {"id":"M33","type":"집중형","title":"중앙119구조본부 추모공원","description":"중앙119구조본부 안에 마련된 추모공간. 독도 해상 응급환자 이송 임무 중 순직한 소방항공대원들을 유가족과 동료들이 함께 기억하는 장소다.","costs":[[3,2,0,0],[2,3,0,0]],"conditionText":"화재 진압 3개 + 인명 구조 2개 또는 화재 진압 2개 + 인명 구조 3개"},
  {"id":"M34","type":"집중형","title":"소방정신기념관","description":"순직소방공무원추모기념회가 운영하는 온라인 기록공간. 순직 소방인들의 이름과 기록을 모아 숭고한 소방정신을 기억하고 전한다.","costs":[[0,3,2,0],[0,2,3,0]],"conditionText":"인명 구조 3개 + 응급 처치 2개 또는 인명 구조 2개 + 응급 처치 3개"},
  {"id":"M35","type":"집중형","title":"故 이재곤 소방관 추모비","description":"1977년 남대문시장 화재 진압에 출동했다가 순직한 미8군 용산소방서 소속 故 이재곤 소방관을 기리기 위해 미8군이 세운 추모비다.","costs":[[0,0,3,2],[0,0,2,3]],"conditionText":"응급 처치 3개 + 현장 지원 2개 또는 응급 처치 2개 + 현장 지원 3개"},
  {"id":"M36","type":"집중형","title":"순직소방공무원 추모주간","description":"순직소방공무원추모기념회가 매년 10월 넷째 주를 중심으로 순직 소방공무원을 기억하는 기간. 정기추모식과 함께 그들의 희생과 소방정신을 되새긴다.","costs":[[2,0,0,3],[3,0,0,2]],"conditionText":"화재 진압 2개 + 현장 지원 3개 또는 화재 진압 3개 + 현장 지원 2개"}
];

const sum = a => a.reduce((s, x) => s + x, 0);

function randInt(n) {
  const limit = Math.floor(4294967296 / n) * n;
  const buf = new Uint32Array(1);
  let x;
  do {
    crypto.getRandomValues(buf);
    x = buf[0];
  } while (x >= limit);
  return x % n;
}

function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export const receive = (tokens, award) => tokens.map((v, i) => Math.min(CAPS[i], v + award[i]));
export const deficit = p => Math.min(...p.costs.map(c => sum(c.map((n, i) => Math.max(0, n - p.tokens[i])))));

export function payments(p) {
  const base = p.costs.filter(c => c.every((v, i) => v <= p.tokens[i])).map(c => [...c, 0]);
  if (base.length) return base;
  if (!p.tokens[4]) return [];
  return p.costs
    .filter(c => sum(c.map((v, i) => Math.max(0, v - p.tokens[i]))) === 1)
    .map(c => [...c.map((v, i) => Math.min(v, p.tokens[i])), 1]);
}

export function legalPayment(p, spent) {
  if (!Array.isArray(spent) || spent.length !== 5) return false;
  return payments(p).some(v => v.every((n, i) => n === spent[i]));
}

export function choosePayment(p) {
  const opts = payments(p);
  if (!opts.length) return null;
  const reserve = t => sum(t.slice(0, 4).map(n => n * 0.35 + (n > 0 ? 0.45 : 0))) + t[4] * 1.1;
  return opts
    .map(spent => ({ spent, v: reserve(p.tokens.map((n, i) => n - spent[i])) }))
    .sort((a, b) => b.v - a.v)[0].spent;
}

export function exactReward(q) {
  const v = [0, 0, 0, 0, 0];
  if (q <= 9) return v;
  if (q <= 17) { v[Math.floor((q - 10) / 2)] = 1; return v; }
  return q === 18 ? [1, 0, 1, 0, 0] : q === 19 ? [0, 1, 0, 1, 0] : [0, 0, 0, 0, 1];
}

export function winners(players, goal) {
  let ps = players.filter(p => p.completed >= goal);
  if (!ps.length) return [];
  const maxT = Math.max(...ps.map(p => sum(p.tokens)));
  ps = ps.filter(p => sum(p.tokens) === maxT);
  const maxS = Math.max(...ps.map(p => p.tokens[4]));
  return ps.filter(p => p.tokens[4] === maxS).map(p => p.id);
}

export function supply(g) {
  return STOCK.map((n, i) => n - g.players.reduce((a, p) => a + p.tokens[i], 0));
}

export function relayActor(g) {
  if (g.phase !== 'selection') return null;
  for (let i = 0; i < g.players.length; i++) {
    const p = g.players[(g.start + i) % g.players.length];
    if (!g.actions[p.id]) return p;
  }
  return null;
}

function decideAI(g, p) {
  const level = p.level || g.level || 'normal';
  const style = { support: 'needs', fiery: 'bold', analyst: 'precise', cool: 'cautious' }[p.persona] || 'needs';
  const actions = [];
  p.hand.forEach((power, cardIndex) => {
    g.events.forEach(e => {
      const other = (g.players.length - 1) / g.events.length;
      const succProb = 1 / (1 + Math.exp((e.difficulty - power - other * 2.3) / 1.35));
      const firstProb = Math.min(0.92, Math.max(0.12, 0.15 + power * 0.15));
      const val = award => {
        const after = { ...p, tokens: receive(p.tokens, award) };
        const d0 = deficit(p), d1 = deficit(after);
        return (d0 - d1) * 2.5 + (payments(after).length ? 4.5 : 0) +
          sum(after.tokens.map((x, i) => x - p.tokens[i])) * 0.25 +
          (after.tokens[4] - p.tokens[4]) * 1.8;
      };
      const exactBonus = Math.exp(-Math.abs(e.difficulty - power - 2.4) * 0.45) * 0.9;
      let score = succProb * (val(e.first) * firstProb + val(e.second) * (1 - firstProb)) - power * 0.08;
      if (style === 'bold') score += power * 0.5 + succProb * 0.6;
      else if (style === 'precise') score += exactBonus * 2.1 + (e.difficulty > power ? 0.25 : -0.45);
      else if (style === 'cautious') score += succProb * 1.6 - power * 0.25;
      else score += exactBonus * 0.8;
      const jitter = level === 'easy' ? 3.5 : level === 'normal' ? 1.1 : 0.25;
      score += (Math.random() - 0.5) * jitter;
      actions.push({ cardIndex, eventId: e.id, score });
    });
  });
  actions.sort((a, b) => b.score - a.score);
  return actions[0];
}

function awardTokens(g, p, val) {
  const sup = supply(g);
  const actual = val.map((n, i) => Math.min(n, sup[i]));
  const before = [...p.tokens];
  p.tokens = receive(p.tokens, actual);
  return p.tokens.map((n, i) => n - before[i]);
}

function drawExact(g) {
  if (!g.exactPool.length) {
    g.exactPool = [...g.exactDiscard];
    g.exactDiscard = [];
  }
  const [q] = g.exactPool.splice(randInt(g.exactPool.length), 1);
  g.exactDiscard.push(q);
  return q;
}

export function start(members, settings = {}) {
  const capacity = Math.max(3, Math.min(5, Number(settings.capacity) || members.length));
  const goal = Math.max(3, Math.min(7, Number(settings.goal) || 3));
  const rule = settings.rule === 'relay' ? 'relay' : 'classic';
  if (members.length !== capacity) throw Error('정원을 채운 뒤 시작할 수 있습니다. (친구를 초대하거나 AI를 추가하세요)');

  const memoryPool = shuffle(MEMORIES);
  const eventPool = shuffle(EVENTS);
  const defaultPersonas = ['support', 'fiery', 'analyst', 'cool'];

  const players = members.map((m, i) => {
    const mem = memoryPool.pop();
    const deck = shuffle(POWER_DECK);
    return {
      id: m.id,
      name: m.name,
      ai: !!m.bot,
      level: m.level || 'normal',
      persona: m.persona || defaultPersonas[i % 4],
      tokens: [0, 0, 0, 0, 0],
      completed: 0,
      completedIds: [],
      memoryId: mem.id,
      costs: mem.costs,
      hand: deck.splice(0, 3),
      deck,
      discard: []
    };
  });

  const g = {
    rule,
    level: 'normal',
    goal,
    round: 1,
    start: 0,
    phase: 'selection',
    players,
    events: eventPool.splice(0, capacity - 1).map(e => ({ ...e, waited: false })),
    eventPool,
    eventDiscard: [],
    memoryPool,
    exactPool: Array.from({ length: 20 }, (_, i) => i + 1),
    exactDiscard: [],
    actions: {},
    decisions: {},
    readyNext: [],
    facts: [],
    completions: [],
    winners: []
  };

  if (g.rule === 'relay') driveRelayAI(g);
  return g;
}

function resolveReveal(g) {
  g.phase = 'completion';
  g.facts = [];
  g.decisions = {};

  for (const e of g.events) {
    const choices = Object.values(g.actions).filter(a => a.eventId === e.id);
    if (!choices.length) continue;
    const total = sum(choices.map(a => a.power));
    const success = total >= e.difficulty;
    const exact = success && choices.length >= 2 && total === e.difficulty;

    const counts = {};
    choices.forEach(a => { counts[a.power] = (counts[a.power] || 0) + 1; });
    const ranked = success ? choices.filter(a => counts[a.power] === 1).sort((a, b) => b.power - a.power) : [];
    const cancelled = success ? choices.filter(a => counts[a.power] > 1).map(a => a.id) : [];

    const grants = {}, draws = {};
    ranked.slice(0, 2).forEach((a, i) => {
      const p = g.players.find(x => x.id === a.id);
      grants[a.id] = awardTokens(g, p, i === 0 ? e.first : e.second);
    });

    if (exact) {
      for (let k = 0; k < g.players.length; k++) {
        const p = g.players[(g.start + k) % g.players.length];
        if (choices.some(a => a.id === p.id)) {
          const q = drawExact(g);
          draws[p.id] = q;
          const gain = awardTokens(g, p, exactReward(q));
          grants[p.id] = gain.map((n, i) => n + (grants[p.id]?.[i] || 0));
        }
      }
    }

    g.facts.push({ id: e.id, total, success, exact, ranked, cancelled, choices, grants, draws });
  }

  for (const p of g.players) {
    if (p.ai) g.decisions[p.id] = choosePayment(p);
    else if (!payments(p).length) g.decisions[p.id] = null;
  }

  if (g.players.every(p => p.id in g.decisions)) {
    finalizeCompletions(g);
  }
}

function finalizeCompletions(g) {
  g.completions = [];
  for (const p of g.players) {
    const spent = g.decisions[p.id];
    if (spent) {
      p.tokens = p.tokens.map((n, i) => n - spent[i]);
      p.completed++;
      p.completedIds.push(p.memoryId);
      g.completions.push({ id: p.id, memoryId: p.memoryId, spent });
    }
  }
  g.winners = winners(g.players, g.goal);
  g.phase = g.winners.length ? 'ended' : 'result';
  g.readyNext = [];
}

function driveRelayAI(g) {
  while (g.phase === 'selection') {
    const cur = relayActor(g);
    if (!cur || !cur.ai) return;
    const move = decideAI(g, cur);
    g.actions[cur.id] = { id: cur.id, cardIndex: move.cardIndex, power: cur.hand[move.cardIndex], eventId: move.eventId };
    if (Object.keys(g.actions).length === g.players.length) {
      resolveReveal(g);
      return;
    }
  }
}

export function submitMove(g, playerId, { cardIndex, eventId }) {
  if (g.phase !== 'selection') throw Error('지금은 출동을 선택할 수 없습니다.');
  const p = g.players.find(x => x.id === playerId);
  if (!p) throw Error('참가자를 찾을 수 없습니다.');
  if (g.actions[playerId]) throw Error('이미 출동을 확정했습니다.');
  if (g.rule === 'relay' && relayActor(g)?.id !== playerId) throw Error('아직 내 출동 차례가 아닙니다.');
  if (!Number.isInteger(cardIndex) || cardIndex < 0 || cardIndex >= p.hand.length) throw Error('올바른 출동력 카드를 선택하세요.');
  if (!g.events.some(e => e.id === eventId)) throw Error('올바른 사건을 선택하세요.');

  g.actions[playerId] = { id: playerId, cardIndex, power: p.hand[cardIndex], eventId };

  if (g.rule === 'relay') {
    if (Object.keys(g.actions).length === g.players.length) resolveReveal(g);
    else driveRelayAI(g);
    return;
  }

  const humans = g.players.filter(x => !x.ai);
  if (humans.every(h => !!g.actions[h.id])) {
    for (const bot of g.players.filter(x => x.ai && !g.actions[x.id])) {
      const move = decideAI(g, bot);
      g.actions[bot.id] = { id: bot.id, cardIndex: move.cardIndex, power: bot.hand[move.cardIndex], eventId: move.eventId };
    }
    resolveReveal(g);
  }
}

export function submitComplete(g, playerId, spent) {
  if (g.phase !== 'completion') throw Error('지금은 기억 카드 완성 단계가 아닙니다.');
  const p = g.players.find(x => x.id === playerId);
  if (!p) throw Error('참가자를 찾을 수 없습니다.');
  if (playerId in g.decisions) throw Error('이미 선택을 완료했습니다.');

  const opts = payments(p);
  if (spent === null) {
    if (opts.some(v => v[4] === 0)) throw Error('기본 토큰 5개가 모이면 반드시 완성해야 합니다.');
    g.decisions[playerId] = null;
  } else {
    if (!legalPayment(p, spent)) throw Error('사용할 수 없는 토큰 조합입니다.');
    g.decisions[playerId] = spent;
  }

  if (g.players.every(x => x.id in g.decisions)) {
    finalizeCompletions(g);
  }
}

export function submitNext(g, playerId) {
  if (g.phase !== 'result') throw Error('지금은 다음 출동으로 넘어갈 수 없습니다.');
  if (!g.readyNext.includes(playerId)) g.readyNext.push(playerId);

  const humans = g.players.filter(x => !x.ai);
  if (humans.every(h => g.readyNext.includes(h.id))) {
    advanceRound(g);
  }
}

function advanceRound(g) {
  for (let k = 0; k < g.players.length; k++) {
    const p = g.players[(g.start + k) % g.players.length];
    if (g.completions.some(c => c.id === p.id) && g.memoryPool.length) {
      const m = g.memoryPool.pop();
      p.memoryId = m.id;
      p.costs = m.costs;
    }
  }
  for (const p of g.players) {
    const a = g.actions[p.id];
    p.hand.splice(a.cardIndex, 1);
    p.discard.push(a.power);
    if (!p.deck.length) {
      p.deck = shuffle(p.discard);
      p.discard = [];
    }
    p.hand.push(p.deck.pop());
  }
  const removed = [];
  g.events = g.events.map(e => {
    if (Object.values(g.actions).some(a => a.eventId === e.id) || e.waited) {
      removed.push(e.id);
      return null;
    }
    return { ...e, waited: true };
  });
  g.eventDiscard.push(...removed);
  g.events = g.events.map(e => {
    if (e) return e;
    if (!g.eventPool.length) {
      g.eventPool = shuffle(g.eventDiscard.map(id => EVENTS.find(x => x.id === id)));
      g.eventDiscard = [];
    }
    return { ...g.eventPool.pop(), waited: false };
  });
  g.round++;
  g.start = (g.start + 1) % g.players.length;
  g.phase = 'selection';
  g.actions = {};
  g.decisions = {};
  g.readyNext = [];
  g.facts = [];
  g.completions = [];
  if (g.rule === 'relay') driveRelayAI(g);
}

export function convertToAI(g, playerId) {
  const p = g.players.find(x => x.id === playerId);
  if (!p) return;
  p.ai = true;
  if (!p.name.endsWith(' (AI)')) p.name = `${p.name} (AI)`;
  if (g.phase === 'selection') {
    if (g.rule === 'relay') {
      driveRelayAI(g);
    } else {
      const humans = g.players.filter(x => !x.ai);
      if (humans.length && humans.every(h => !!g.actions[h.id])) {
        for (const bot of g.players.filter(x => x.ai && !g.actions[x.id])) {
          const move = decideAI(g, bot);
          g.actions[bot.id] = { id: bot.id, cardIndex: move.cardIndex, power: bot.hand[move.cardIndex], eventId: move.eventId };
        }
        resolveReveal(g);
      }
    }
  } else if (g.phase === 'completion' && !(playerId in g.decisions)) {
    g.decisions[playerId] = choosePayment(p);
    if (g.players.every(x => x.id in g.decisions)) finalizeCompletions(g);
  } else if (g.phase === 'result') {
    const humans = g.players.filter(x => !x.ai);
    if (humans.length && humans.every(h => g.readyNext.includes(h.id))) advanceRound(g);
  }
}

export function visible(g, viewerId) {
  if (!g) return null;
  const self = g.players.find(p => p.id === viewerId);
  const actionsPublic = g.phase === 'selection'
    ? (g.rule === 'relay'
        ? Object.values(g.actions).map(({ id, eventId }) => ({ id, eventId }))
        : [])
    : Object.values(g.actions);

  return {
    rule: g.rule,
    level: g.level,
    goal: g.goal,
    round: g.round,
    start: g.start,
    phase: g.phase,
    selfId: viewerId,
    actor: g.rule === 'relay' && g.phase === 'selection' ? (relayActor(g)?.id || null) : null,
    hand: self ? [...self.hand] : [],
    deckCount: self ? self.deck.length : 0,
    ownAction: g.actions[viewerId] ? { cardIndex: g.actions[viewerId].cardIndex, eventId: g.actions[viewerId].eventId } : null,
    paymentOptions: g.phase === 'completion' && self && !(viewerId in g.decisions) ? payments(self) : [],
    decisionMade: viewerId in g.decisions,
    readyNext: [...g.readyNext],
    humanCount: g.players.filter(p => !p.ai).length,
    supply: supply(g),
    eventCount: g.eventPool.length,
    exactCount: g.exactPool.length,
    memoryCount: g.memoryPool.length,
    events: g.events.map(e => ({ ...e })),
    actions: actionsPublic,
    facts: g.phase === 'selection' ? [] : g.facts,
    completions: g.completions,
    winners: g.winners,
    players: g.players.map(p => ({
      id: p.id,
      name: p.name,
      ai: p.ai,
      level: p.level,
      persona: p.persona,
      tokens: [...p.tokens],
      completed: p.completed,
      completedIds: [...p.completedIds],
      memoryId: p.memoryId,
      costs: p.costs,
      discard: [...p.discard],
      committed: !!g.actions[p.id]
    }))
  };
}
