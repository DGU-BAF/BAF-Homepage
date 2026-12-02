/* ============================================================
   B.a.f — 공통 스크립트
   외부 의존성 없음 (Vanilla JS)
   ============================================================ */

/* ------------------------------------------------------------
   DATA — 내용 수정은 이 블록만 고치면 됩니다.
   ------------------------------------------------------------ */

/* 지원 안내
   — 구글 폼이 준비되면 url 을 채우고 open 을 true 로 바꾸면 버튼이 폼으로 연결됩니다. */
const APPLY = {
  label: '지원 안내',       /* 설정을 못 읽었을 때만 보이는 기본 문구 */
  url: ''                   /* 폼 주소 — 비우면 버튼이 비활성 상태가 됩니다 */
};

/* 신입 모집 팝업
   — until 까지는 지원 버튼이 label 로 바뀌고, 누르면 아래 내용으로 팝업이 뜹니다.
     지나면 버튼은 관리자 페이지 '지원 버튼 설정'대로 돌아갑니다.
   — 다음 모집 때는 이 블록과 지원서 파일(form.url)만 바꾸면 됩니다. */
const RECRUIT = {
  label: '20기 지원하기',
  until: '2026-12-17T23:59:59+09:00',   /* 서류 접수 마감 (한국 시각) */
  eyebrow: '동국대학교 유일의 빅데이터 분석 학회',   /* 제목 위 작은 글씨 */
  title: '비어플 20기 신입 학회원 모집',
  /* 모집 일정 — 팝업 위쪽에 가로 일정표로 보인다 (휴대폰에서는 세로 목록) */
  schedule: [
    ['서류 접수', '12/2(수) ~ 12/17(목) 23:59'],
    ['서류 합격 발표', '12/19(토)'],
    ['대면 면접', '12/22(화) ~ 12/23(수)'],
    ['최종 합격 발표', '12/26(토)'],
    ['신입 교육 OT', '1/9(토) 10:00 ~ 12:00'] ],
  sections: [
    { title: '비어플 활동', rows: [
      ['활동 시간', '매주 토요일 10:00 ~ 12:00'],
      ['활동 기간', '3학기 (필수 2학기 + 자율 1학기)'],
      ['활동 구성', '학기 중 프로젝트 / 여름방학 공모전 / 겨울방학 스터디 · 신입 교육'],
      ['기수 교류', '비어플의 밤 · 선배님 특강'] ] },
    { title: '지원 안내', rows: [
      ['지원 자격', '통계학과 재학생 중 남은 학기가 2학기 이상인 학부생'],
      ['지원 방법', '지원서 양식을 작성해 dgstatbaf@gmail.com으로 제출'],
      ['제출 파일명', '이름_비어플_20기_지원서.pdf'],
      ['선발 기준', '데이터 분석에 대한 관심과 열정, 문제 해결 능력'] ] }
  ],
  closing: '데이터 분석 경험이 많지 않아도 괜찮습니다. 학회 활동에 필요한 기초는 신입 세션에서 차근차근 배우고, 여러 기수의 학회원들과 함께 성장할 수 있습니다. 데이터 분석에 관심과 열정이 있는 통계학과 학우 여러분의 지원을 기다립니다!',
  form: { url: 'assets/baf-20th-application.docx?v=1', name: '20기_비어플_지원서_홍길동.docx' },
  email: 'dgstatbaf@gmail.com',
  subject: '이름_비어플_20기_지원서',   /* 메일 제목 — 지원자가 '이름'을 자기 이름으로 바꾼다 */
  file: '이름_비어플_20기_지원서.pdf'
};

/* 역대 임원진 (about.html #members) */
const EXECUTIVES = [
  { gen: 1,  years: '2017',      members: [
    { role: '회장', name: '김현중' }, { role: '총무', name: '오현지' },
    { role: '인사부장', name: '김준섭' }, { role: '교육부장', name: '양준혁' },
    { role: '홍보부장', name: '정아현' } ] },
  { gen: 2,  years: '2018',      members: [
    { role: '회장', name: '이동현' }, { role: '부회장', name: '윤현석' },
    { role: '부회장', name: '송주원' }, { role: '총무', name: '윤훈식' },
    { role: '인사부장', name: '유예은' } ] },
  { gen: 3,  years: '2019',      members: [
    { role: '회장', name: '양준혁' }, { role: '부회장', name: '황인욱' },
    { role: '총무', name: '양원직' }, { role: '인사부장', name: '박수진' },
    { role: '홍보부장', name: '김희수' } ] },
  { gen: 4,  years: '2020',      members: [
    { role: '회장', name: '박태렬' }, { role: '부회장', name: '김영석' } ] },
  { gen: 5,  years: '2020',      members: [
    { role: '회장', name: '김태현' }, { role: '부회장', name: '유혜림' },
    { role: '총무', name: '주현정' }, { role: '홍보부장', name: '김나형' },
    { role: '인사부장', name: '이채원' } ] },
  { gen: 6,  years: '2021',      members: [
    { role: '회장', name: '김이안' }, { role: '부회장', name: '신보람' },
    { role: '총무', name: '정유정' }, { role: '인사부장', name: '안수빈' } ] },
  { gen: 7,  years: '2022',      members: [
    { role: '회장', name: '조지환' }, { role: '부회장', name: '이승준' },
    { role: '총무', name: '김평진' }, { role: '인사부장', name: '정성훈' } ] },
  { gen: 8,  years: '2023',      members: [
    { role: '회장', name: '문성원' }, { role: '부회장', name: '이예슬' },
    { role: '총무', name: '이가린' }, { role: '홍보부장', name: '김동완' },
    { role: '교육부장', name: '류수민' }, { role: '교육부장', name: '조유솔' } ] },
  { gen: 9,  years: '2024',      members: [
    { role: '회장', name: '이선재' }, { role: '부회장', name: '양윤규' },
    { role: '총무', name: '김승원' }, { role: '홍보부장', name: '김민지' },
    { role: '교육부장', name: '성지수' } ] },
  { gen: 10, years: '2025', members: [
    { role: '회장',     name: '한지은', photo: 'assets/exec-president.jpg' },
    { role: '부회장',   name: '안재혁', photo: 'assets/exec-vice.jpg' },
    { role: '총무',     name: '육심호', photo: 'assets/exec-treasurer.jpg' },
    { role: '홍보부장', name: '신원철', photo: 'assets/exec-pr.jpg' },
    { role: '교육부장', name: '유영우', photo: 'assets/exec-edu.jpg' } ] },
  /* 사진과 한마디는 받는 대로 photo / quote 에 채우면 인사말 카드에 바로 반영됩니다. */
  { gen: 11, years: '2026', current: true, members: [
    { role: '회장',     name: '전동현', photo: 'assets/exec11-president.jpg',
      quote: '데이터는 혼자 공부할 수 있지만, 프로젝트는 혼자 못 합니다. 서로의 부족한 부분을 채워가며 끝까지 완성해내는 비어플을 만들겠습니다.' },
    { role: '부회장',   name: '유민서', photo: 'assets/exec11-vice.jpg',
      quote: '결측치는 줄이고, 인사이트는 더하면서 함께 성장하는 학회를 만들어가겠습니다.' },
    { role: '총무',     name: '박현준', photo: 'assets/exec11-treasurer.jpg',
      quote: '결과만큼이나 함께하는 과정도 즐거울 수 있도록 노력하겠습니다.' },
    { role: '홍보부장', name: '김규빈', photo: 'assets/exec11-pr.jpg',
      quote: '비어플의 다양한 활동과 이야기를 많은 사람들에게 전할 수 있도록 노력하겠습니다.' },
    { role: '교육부장', name: '강지호', photo: 'assets/exec11-edu1.jpg',
      quote: '학회원 모두가 함께 성장하고, 많은 것을 배워갈 수 있는 비어플이 되도록 노력하겠습니다.' },
    { role: '교육부장', name: '김태형', photo: 'assets/exec11-edu2.jpg',
      quote: '모두 함께 성장할 수 있도록 최선을 다하겠습니다.' } ] }
];

/* 자료실 (archive.html) */
const MATERIALS = [
  { type: 'edu', title: '크롤링 강의안',
    desc: '페이스북, 트위터에서 토큰을 부여받아 크롤링하는 방법부터 웹데이터 페이지 소스 활용까지 다룹니다.',
    author: '13 이동현', date: '2017.09.29', tags: ['Facebook', 'Twitter', '웹데이터'] },
  { type: 'edu', title: 'Textmining 문자열 정제 추가강의안',
    desc: 'R을 활용한 텍스트마이닝 문자열 정제 심화 내용을 다룹니다.',
    author: '13 이동현', date: '2017.09.29', tags: ['R', 'Textmining', '전처리'] },
  { type: 'edu', title: '기본적인 Textmining 입문강의안',
    desc: 'R 프로그램으로 시작하는 텍스트마이닝 입문 강의안입니다.',
    author: '13 이동현', date: '2017.09.15', tags: ['R', 'Textmining', '입문'] },
  { type: 'project', title: '인적자원분석 — 이직여부 예측',
    desc: '직원의 근무 이력과 만족도 지표로 이직 가능성을 예측한 프로젝트입니다.',
    problem: '이직은 채용·교육 비용으로 이어지지만, 어떤 직원이 왜 떠나는지는 사후에야 파악됩니다. 이직에 앞서 나타나는 신호를 데이터에서 찾고자 했습니다.',
    approach: '인사 데이터의 근속 연수, 직무 만족도, 초과근무, 급여 수준을 EDA로 살펴본 뒤 로지스틱 회귀분석과 랜덤 포레스트로 예측 모형을 만들고 두 모형의 성능을 비교했습니다.',
    result: '초과근무와 직무 만족도가 이직 여부를 가장 크게 갈랐고, 랜덤 포레스트가 더 높은 예측 성능을 보였습니다. 부서별로 위험 요인이 다르게 나타난 점도 확인했습니다.',
    author: '김현중, 이정, 박권수, 정아현', date: '2017.11.26',
    tags: ['EDA', '로지스틱 회귀분석', '랜덤 포레스트'] },
  { type: 'project', title: 'League of Legends 승패예측 및 연관성분석',
    desc: '경기 로그 텍스트를 마이닝해 승패에 기여하는 변수와 아이템 간 연관 규칙을 도출했습니다.',
    author: '이동현, 김준섭, 양준혁, 양동찬', date: '2017.11.26',
    tags: ['텍스트마이닝', '로지스틱 회귀분석', '연관성분석'] },
  { type: 'project', title: '유방암세포 진단결과 예측모형 구축',
    desc: '세포 형태 지표를 활용해 양성·악성을 분류하는 진단 예측모형을 설계했습니다.',
    author: '오현지, 황인욱, 황다연, 윤인선', date: '2017.11.26',
    tags: ['EDA', '로지스틱 회귀분석', '의사결정나무'] }
];

/* 전체공지 (notice.html) */
const NOTICES = [
  {
    tag: "필독",
    title: "비어플 출석 규칙",
    pinned: true,
    body:
      "학회 운영 시간은 매주 토요일 10:00 - 12:00입니다.\n\n10시 30분까지는 지각 처리, 그 이후는 결석으로 처리됩니다. (지각 시 벌금 3000원, 결석 시 벌금 10000원)\n\n허용되는 불참 사유 이외의 3번 결석 시 '삼진아웃'으로 비어플 퇴출이 진행됩니다. (허용되는 불참 사유 : 인턴, 자격증, 국가고시, 유고결석 사유)\n\n프리패스 기회를 1번 쓸 수 있습니다. 프리패스 기회란 유고결석 사유에 해당되지 않는 개인적인 사유일 때, 아무 조건 없이 사용할 수 있는 결석 면제권입니다. 사용하기 위해서는 해당 세션 3일 전까지 네이버 카페에 글을 등록해주세요."
  },
  {
    tag: "25-2학기",
    title: "B.a.f 프로젝트 공지",
    body:
      "투표 대상: 16, 17기(15기는 선택적으로 참여)\n\n투표 기한: 2024/08/29(금) 23:59\n\n투표 방법: 해당 글이 카카오톡 공지로 등록되면 댓글에 1지망과 2지망의 도메인을 작성해주시면 됩니다.\n\nex. 1지망-마케팅, 2지망-기타(의료)\n\n📌도메인:\n\n1. 금융 - 은행 채무불이행 예측, 카드거래 이상탐지 등\n\n2. 사회 - 자전거도로 입지선정, 지하철 유동인구 분석 등\n\n3. 마케팅 - 고객 세분화, 상품 추천 등\n\n4. 스포츠 - 프로야구 / e-스포츠 승률 예측 등\n\n5. 기타(의료, 환경, 공정"
  },
  {
    tag: "25-2학기",
    title: "비어플 17기 모집 공고",
    body:
      "안녕하세요. 통계학과 빅데이터 학회 '비어플(B.a.f)'의 9대 회장 이선재입니다☺️\n\n🔥앞으로 다가올 2025년 2학기부터 비어플의 일원으로서 열심히 활동하실 17기 학회원을 모집하려고 합니다!🔥\n\n비어플은 동국대 유일의 빅데이터 학회로, 순수한 학문적 열망을 가진 통계학과 학생들이 자발적으로 모여 설립한 학회입니다. 저희 학회의 정기 세션은 매주 토요일 오전 10시~12시이고, 주요 활동으로는 다음과 같이 <신입교육 세션>, <프로젝트>, <특강>, <비어플의 밤>이 있습니다.\n\n✔️신입교육 세션(여름/겨울방학)\n\n프로젝트 경험이 부족한 신입 기수를 대상으로, 기본적인 프로젝트 지식과 스킬을 학습하는 세션\n\n✔️프로젝트\n\n학기 프로젝트: 1학기(3월), 2학기(9월)에 도메인별로 팀을 꾸려 데이터 수집과 주제선정부터 인사이트 도출까지 전 과정을 직접 설계하는 팀 프로젝트\n\n공모전(여름방학): 학회원끼리 팀을 꾸려 데이터 분석 관련 공모전에 참가\n\n스터디(겨울방학): 심화적인 통계 이론 및 기술을 팀원들과 함께 공부해보는 활동\n\n✔️특강\n\n졸업하신 선배님들을 초청하여 취업 후기, 현직 관련 정보 등을 공유받을 수 있는 멘토링 강연\n\n✔️비어플의 밤\n\n비어플의 연례 행사로, 졸업하신 선배님들의 취업 특강과 더불어 회식을 통해 학회원들과 졸업 기수들의 대화의 장을 마련하는 시간\n\n비어플에 대해 더 자세한 정보를 얻고 싶다면, 홈페이지와 인스타를 참고해주시기 바랍니다!\n\n📌홈페이지: https://www.dgubaf.com/\n\n📌인스타: https://www.instagram.com/bafdgu/\n\n지원서는 dgstatbaf@gmail.com으로, \"이름_비어플_17기_지원서\" 로 제출해주시면 됩니다. 제출 기한은 6/22(일) 23:59 까지 입니다. 모집 일정은 다음과 같습니다.\n\n- 서류 합격자 발표 : 6/24(화) 개별 합/불 문자 전송\n\n- 대면 면접 : 6/30(월) 10분 내외 간단한 면접\n\n- 최종합격자 발표 : 7/1(화) 개별 합/불 문자 전송\n\n- 신입교육세션 오리엔테이션 : 7/5(토) 10:00 (선발된 신입 기수분들은 ❗️필수로 참여❗️해 주셔야 합니다.)\n\n* 선발 기준은 최소 2학기 재학한 통계학과 학생 중 '데이터 분석에 대한 관심 및 열정', 그리고 '문제 해결 능력'을 가진 모든 분들입니다. 활동 기간은 기본 3학기이나, 최소 2학기 이상 중단 없이 활동 가능한 인원 중입니다. (직전학기 지원자는 가산점을 받습니다)\n\n* 기타 문의사항은 회장 이선재, 부회장 양윤규에게로 연락 바랍니다."
  },
  {
    tag: "New",
    title: "수상 내역 수집 공지",
    body:
      "안녕하세요. 모든 학회원분들께 말씀드립니다. 저희 비어플은 회원님들의 업적을 기리고, 소속 회원들의 도전 의욕을 불태우기 위해 2024년도 수상 내역을 수집하고자 합니다. 아직 수상 경험이 없으신 분들도 향후 대회에서 입상하시게 되면, 저희에게 알려주시면 감사하겠습니다. 수집된 수상 내역은 비어플 홈페이지와 향후 개설될 카페에도 올라갈 예정입니다.\n\n아래는 수집에 대한 세부 사항입니다.\n\n* 대상: 비어플의 모든 기수\n\n* 제출 방법: https://forms.gle/V3dLgHmGFpxmcExn7 \n\n* 제출 기한 : 12/31(화) 23:59\n\n* 제출 내용: 수상자, 수상 대회(예: SAS 분석 챔피언십 등), 수상 종류(예: 대상, 최우수상 등), 수상 관련 사진 또는 기록(선택), 수상에 사용된 자료(선택)\n\n수집된 정보는 비어플 홍보 및 회원들의 도전 의지 고취에 활용될 예정입니다. 많은 참여 부탁드립니다. 감사합니다.🙇\n\n* 수상자의 경우 비어플 학회원이 한 명이라도 포함되면 됩니다. 홈페이지에 올라가다 보니 다른 수상자분들의 동의하에 제공해주시면 감사하겠습니다.\n\n* 세부적인 사항은 링크에 자세히 적혀있으니 확인해주시면 감사하겠습니다.\n\n* 추가적인 문의 사항은 임원진에게 연락 바랍니다."
  },
  {
    tag: "25-1학기",
    title: "비어플 16기 모집 공고",
    body:
      "안녕하세요. 통계학과 빅데이터 학회 '비어플(B.a.f)'의 9대 회장 이선재입니다☺️\n\n🔥앞으로 다가올 2025년 1학기부터 비어플의 일원으로서 열심히 활동하실 16기 학회원을 모집하려고 합니다!🔥\n\n비어플은 동국대 유일의 빅데이터 학회로, 순수한 학문적 열망을 가진 통계학과 학생들이 자발적으로 모여 설립한 학회입니다. 저희 학회의 정기 세션은 매주 토요일 오전 10시~12시이고, 주요 활동으로는 다음과 같이 <세션>, <프로젝트>, <특강>, <비어플의 밤>이 있습니다.\n\n✔️세션\n\n- 신입교육 세션: 프로젝트 경험이 부족한 신입 기수를 대상으로, 기본적인 프로젝트 지식과 스킬을 학습하는 세션\n\n- 피드백 세션: 프로젝트, 공모전, 스터디가 끝난 후, 부족한 부분을 보충하는 세션\n\n✔️프로젝트\n\n- 학기 프로젝트: 1학기(3월), 2학기(9월)에 특정 분석 주제를 가지고 데이터 분석을 해보는 팀 프로젝트\n\n- 공모전: 학회원이 참가를 희망하는 공모전이 개최될 시, 팀을 꾸려 대회에 참가\n\n- 스터디: 심화적인 통계 이론 및 기술을 팀원들과 함께 공부해보는 활동\n\n✔️특강\n\n- 졸업하신 선배님들을 초청하여 취업 후기, 현직 관련 정보 등을 공유받을 수 있는 멘토링 강연\n\n✔️비어플의 밤\n\n- 비어플의 연례 행사로, 졸업하신 선배님들의 취업 특강과 더불어 회식을 통해 학회원들과 졸업 기수들의 대화의 장을 마련하는 시간\n\n비어플에 대해 더 자세한 정보를 얻고 싶다면, 홈페이지와 인스타를 참고해주시기 바랍니다!\n\n📌홈페이지: https://www.dgubaf.com/\n\n📌인스타: https://www.instagram.com/bafdgu/\n\n지원서는 dgstatbaf@gmail.com으로, \"이름_비어플_16기_지원서\" 로 제출해주시면 됩니다. 제출 기한은 12/16(월) 23:59 까지 입니다. 서류 심사이며, 선발자는 12/23(월)에 개별 공지 예정입니다. 많은 관심과 지원 바랍니다!🤗\n\n선발 기준은 최소 2학기 재학한 통계학과 학생 중 '데이터 분석에 대한 관심 및 열정', 그리고 '문제 해결 능력'을 가진 모든 분들입니다. 활동 기간은 기본 3학기이나, 최소 2학기 이상 중단 없이 활동 가능한 인원 중입니다. (직전학기 지원자는 가산점을 받습니다)\n\n신입 OT는 01/11(토) 16:00입니다. 선발된 신입 기수분들은 ❗️필수로 참여❗️해 주셔야 합니다.\n\n** 기타 문의사항은 회장 이선재, 부회장 양윤규에게로 연락 바랍니다."
  },
  {
    tag: "24-2학기",
    title: "B.a.f 프로젝트 공지",
    body:
      "이번 프로젝트에서는 24-1학기 프로젝트와 마찬가지로, 학회원들의 보다 자유롭고 창의적인 진행을 위해 데이터 및 주제는 제공되지 않습니다. 세부 주제는 조원 확정 후 정하시면 됩니다. 이번 주 금요일 팀 확정 공지가 있을 예정입니다.\n\n투표 대상: 14, 15기(13기는 선택적으로 참여)\n\n투표 기한: 2024/09/04(수) 23:59\n\n투표 방법: 해당 글이 공지로 등록되면 댓글에 1지망과 2지망의 도메인을 작성해주시면 됩니다.\n\nex. 1지망-마케팅, 2지망-기타(환경)\n\n📌도메인:\n\n1. 금융 - 은행 채무불이행 예측, 카드거래 이상탐지 등 \n\n2. 사회 - 자전거도로 입지선정, 지하철 유동인구 분석 등 \n\n3. 마케팅 - 고객 세분화, 상품 추천 등\n\n4. 스포츠  - 프로야구 / e-스포츠  승률 예측 등 \n\n5. 기타(의료, 환경, 공정 등) - 위의 도메인이 아닌 경우\n\n* 원활한 조원 배치를 위해 도메인별 인원 제한이 있을 예정입니다. 특정 도메인에 인원이 많을 시 선착순으로 조원이 배정될 수 있습니다."
  },
  {
    tag: "24-1학기",
    title: "B.a.f 프로젝트 공지",
    body:
      "이번 프로젝트에서는 학회원들의 보다 자유롭고 창의적인 진행을 위해 데이터는 제공되지 않습니다. 세부 주제는 조원 확정 후 정하면 됩니다.\n\n투표 대상: 13, 14기(12기는 선택적으로 참여)\n\n투표 기한: 2024/03/03(일) 23:59:59 \n\n투표 방법: 해당 글이 공지로 등록되면 댓글에 1지망과 2지망의 주제를 작성해주시면 됩니다.\n\n📌주제:\n\n1. 게임 - 다양한 게임 데이터\n\n2. 금융 - 주식, 카드 소비, 보험 등 금융 데이터\n\n3. 의료 - 질병, 생존, 의약품 등 의료 데이터\n\n4. 쇼핑 - 상품 구매 등  쇼핑 데이터\n\n5. 환경 - 에너지, 기상 예측, 환경 오염 등 환경 데이터\n\n6. 사회 - 행복주택 입지선정, 지하철 등 사회 데이터\n\n7. 기타 - 위의 주제들이 아닌 데이터\n\n*  원활한 조원 배치를 위해 도메인별 인원 제한이 있을 예정입니다. 특정 도메인에 인원이 많을 시 선착순으로 조원이 배정될 수 있습니다."
  },
  {
    tag: "23-2학기",
    title: "❄️ 겨울방학 스터디 공지",
    body:
      "여러분 얼마 안 남은 2023년 연말 잘 보내시고 계신가요? 모두들 새해 복 많이 받으시길 바랍니다!!🙇\n\n이번주부터 겨울방학 스터디를 진행하려고 합니다.\n\n다음 노션 링크를 통해, 본인이 원하는 주제란에 '이름'과 '선택한 이유'를 적어주시면 됩니다. 최종 팀은 1/3(수)에 공지됩니다. \n\n📌노션 링크: https://www.notion.so/baf-dongguk/2023-021065c5853543b28d011b5aeeead04d?pvs=4  \n\n📌대상: 활동기수 (신입기수 14기 제외)\n\n📌마감 기한: 1/3(수) 오후 6시까지 \n\n각 팀별로 임원진이 한 명씩 배정되고, 팀 내에서 세부 주제와 커리큘럼을 직접 설정할 예정입니다. 자세한 사항은 1/6(토)에 안내드리겠습니다. \n\n* 각 주제의 투표 수에 따라 팀 구성은 바뀔 수 있습니다.\n\n** 궁금한 점이나 문의사항 있으신 분들은 임원진들에게 연락주시길 바랍니다."
  },
  {
    tag: "New",
    title: "비어플 14기 모집 공고",
    body:
      "안녕하세요. 통계학과 빅데이터 학회 '비어플(B.a.f)'의 8대 회장 문성원입니다☺️\n\n🔥앞으로 다가올 2024년부터 비어플의 일원으로서 열심히 활동하실 14기 학회원을 모집하려고 합니다!🔥\n\n 비어플은 동국대 유일의 빅데이터 학회로, 순수한 학문적 열망을 가진 통계학과 학생들이 자발적으로 모여 설립한 학회입니다. 저희 학회의 정기 세션은 매주 토요일 오전 10시~12시이고, 주요 활동으로는 다음과 같이 <세션>, <프로젝트>, <특강>, <비어플의 밤>이 있습니다.\n\n✔️세션\n\n- 신입교육 세션: 프로젝트 경험이 부족한 신입 기수를 대상으로, 기본적인 프로젝트 지식과 스킬을 학습하는 세션\n\n- 피드백 세션: 프로젝트, 공모전, 스터디가 끝난 후, 부족한 부분을 보충하는 세션\n\n✔️프로젝트\n\n- 학기 프로젝트: 1학기(3월), 2학기(9월)에 특정 분석 주제를 가지고 데이터 분석을 해보는 팀 프로젝트\n\n- 공모전: 학회원이 참가를 희망하는 공모전이 개최될 시, 팀을 꾸려 대회에 참가\n\n- 스터디: 심화적인 통계 이론 및 기술을 팀원들과 함께 공부해보는 활동\n\n✔️특강\n\n- 졸업하신 선배님들을 초청하여 취업 후기, 현직 관련 정보 등을 공유받을 수 있는 멘토링 강연\n\n✔️비어플의 밤\n\n- 비어플의 연례 행사로, 졸업하신 선배님들의 취업 특강과 더불어 회식을 통해 학회원들과 졸업 기수들의 대화의 장을 마련하는 시간\n\n 비어플에 대해 더 자세한 정보를 얻고 싶다면, 홈페이지와 인스타를 참고해주시기 바랍니다!\n\n📌홈페이지: https://www.dgubaf.com/ \n\n📌인스타: https://www.instagram.com/dgubaf/ \n\n 지원서는 dgstatbaf@gmail.com으로, \"이름_비어플_14기_지원서\" 로 제출해주시면 됩니다. 제출 기한은 12/22(금) 자정까지 입니다. 서류 심사이며, 선발자는 12/26(화)에 개별 공지 예정입니다.\n\n많은 관심과 지원 바랍니다!🤗\n\n* 선발 기준은 '데이터 분석에 대한 관심 및 열정', '문제 해결 능력', '남은 학기 수', 그리고 '참여 기회'입니다. 활동 기간은 기본 3학기이나, 최소 2학기 이상, 도중 중단 없이 활동 가능한 인원 중에서, 직전학기 지원자 이거나 기회가 적은 인원은 가산점을 받습니다.\n\n** 신입 OT는 12/29(금) 16:00입니다. 선발된 신입 기수분들은 ❗️필수로 참여❗️해 주셔야 합니다.\n\n*** 기타 문의사항은 회장 문성원, 부회장 이예슬에게로 연락 바랍니다."
  },
  {
    tag: "공지",
    title: "🏆 역대 수상 내역 수집 공지",
    body:
      "안녕하세요. 모든 학회원분들께 말씀드립니다. 저희 비어플은 회원님들의 업적을 기리고, 소속 회원들의 도전 의욕을 불태우기 위해 역대 수상 내역을 수집하고자 합니다. 아직 수상 경험이 없으신 분들도 향후 대회에서 입상하시게 되면, 저희에게 알려주시면 감사하겠습니다. 수집된 수상 내역은 비어플 홈페이지와 향후 개설될 카페에도 올라갈 예정입니다.\n\n아래는 수집에 대한 세부 사항입니다.\n\n* 대상: 비어플의 모든 기수\n\n* 제출 방법: https://forms.gle/oRmTLc5wSHGu3EJu9 \n\n* 제출 내용: 수상자, 수상 대회(예: SAS 분석 챔피언십 등), 수상 종류(예: 대상, 최우수상 등), 수상 관련 사진 또는 기록(선택), 수상에 사용된 자료(선택)\n\n수집된 정보는 비어플 홍보 및 회원들의 도전 의지 고취에 활용될 예정입니다. 많은 참여 부탁드립니다. 감사합니다.🙇\n\n* 수상자의 경우 비어플 학회원이 한 명이라도 포함되면 됩니다. 홈페이지에 올라가다 보니 다른 수상자분들의 동의하에 제공해주시면 감사하겠습니다.\n\n* 세부적인 사항은 링크에 자세히 적혀있으니 확인해주시면 감사하겠습니다.\n\n* 추가적인 문의 사항은 임원진에게 연락 바랍니다."
  },
  {
    tag: "23-2학기",
    title: "피드백 스터디 발표 공지",
    body:
      "안녕하세요. 이번 주 활동 공지입니다.\n\n피드백 스터디 발표는 10분~15분이고 모든 팀원이 내용을 숙지해야 합니다. 제출 방법은 아래의 링크를 통해 노션에 제출해주시면 됩니다.\n\n아래는 세부 사항입니다.\n\n일시: 12/2(토) 오전 10시\n\n장소: 과학관 AH실\n\n대상: 12, 13기\n\n제출 기한: ~ 12월 1일(금) 오후 11시\n\n공유링크: https://baf-dongguk.notion.site/15920d5b69e74149a6c68a125ac7893a?pvs=4 \n\n* 참석이 어려우신 분은 미리 연락 바랍니다."
  },
  {
    tag: "23-2학기",
    title: "프로젝트 일정변경 공지",
    body:
      "안녕하세요. 길었던 명절 연휴가 지나갔습니다. 모두 즐거운 연휴 되셨기를 바라고 일상 복귀에 잘 적응하시기를 바랍니다.\n\n최종 자료 제출 일정에 변경이 있어 안내드립니다. NH조의 공모전 마감이 17일이고, 연휴도 있었기 때문에 시간적 여유를 드리기 위해 프로젝트 최종 마감일을 조금 늦추려 합니다.\n\n기존 제출 일시 : ~2023.10.14.(토) 자정\n\n📌변경 후 제출 일시 : ~2023.10.18.(수) 자정\n\n제출 유형 : ppt를 pdf로 변환하여 제출\n\n제출 기한 : 2023.10.18.(수) 자정\n\n제출 링크 : https://plain-cosmonaut-e71.notion.site/9f7f571a7d764c259024ac5874176b2c?pvs=4  \n\n* ppt 이외의 양식은 허용되지 않으며 반드시 쪽수가 포함되어야 합니다.\n\n* 최종 발표 자료에는 코드가 포함되지 않아야 합니다.\n\n* 따로 문의하실 사항은 임원진에게 연락 바랍니다."
  }
];

/* 자주 묻는 질문 (notice.html #faq) */
const FAQS = [
  { q: '새로운 기수는 언제 모집하나요?',
    a: '신입 기수 모집은 매년 6월과 12월 중순에 진행됩니다. 모집 공고는 통계학과 학년별 단체 채팅방을 통해 안내되니 참고 바랍니다.' },
  { q: '학년 제한이 있나요?',
    a: '비어플 지원은 2학년 1학기까지를 수료하신 후 할 수 있습니다.' },
  { q: '세션은 어디서 진행되나요?',
    a: '세션은 대면으로 진행되며, 과학관 AH 실습실에서 10:00 – 12:00까지 진행합니다.' }
];

/* 설립 및 연혁 (about.html #history) */
const HISTORY = [
  { year: '2026', items: [
    '서울시 빅데이터 활용 경진대회 시각화부문 최우수상',
    '제21회 이과대학 재학생 연구프로젝트 경진대회 대상' ] },
  { year: '2025', items: [
    '한국문화관광연구원 관광데이터 분석 공모전 대상',
    '한국토지주택공사 국토도시 아이디어 공모전 최우수상',
    '제23회 통계청 논문공모전 장려상',
    '운수종사자 인지적 특성 데이터를 활용한 교통사고 위험 예측 AI 경진대회 대상',
    '스마트 해운물류 x AI 미션 챌린지 대상',
    '2025 날씨 빅데이터 콘테스트 최우수상',
    '2025 대한디지털헬스학회 춘계학술대회 우수상' ] },
  { year: '2024', items: [
    '2024 NH투자증권 빅데이터 경진대회 대상',
    '2024 관세청 공공데이터 활용·분석 경진대회 최우수상',
    '제 12회 빅콘테스트 데이터활용부문-부동산 최우수상',
    '2024 NH투자증권 빅데이터 경진대회 입선',
    '제19회 이과대학 재학생 연구프로젝트 경진대회 최우수상',
    { text: '제 4회 비어플의 밤', badge: 'EVENT' } ] },
  { year: '2023', items: [
    '2023 미래에셋증권 x 네이버클라우드 빅데이터 페스티벌 최우수상',
    '날씨 빅데이터 콘테스트 입선',
    'KSDC DB 양적자료 활용대회 최우수상',
    '휴대용 피부진단 데이터를 활용한 피부정밀진단 예측 AI 경진대회 최우수상',
    '통계 데이터 분석활용 대회 보고서부문 장려상',
    '제5회 서울교육 데이터 활용 아이디어 공모전 장려상',
    '제18회 이과대학 재학생 연구프로젝트 경진대회 최우수상',
    '동국대 x 네이버 부스트코스 데이터사이언스 2기 우수상',
    { text: '제 3회 비어플의 밤', badge: 'EVENT' } ] },
  { year: '2022', items: [
    'AI Hub 인공지능 학습용 데이터 활용 공모전 입상',
    { text: '제 2회 비어플의 밤', badge: 'EVENT' } ] },
  { year: '2021', items: [
    'kt 통신망 안정성 확보 AI 해커톤 최우수상',
    '2021 스마트농업 인공지능 경진대회 우수상',
    '상추 생육환경 생성 AI 공모전 2위',
    '제주도 교통량 예측 공모전 3위',
    '2021 민원 데이터 분석 경진대회 장려상' ] },
  { year: '2020', items: [
    '2020년 빅콘테스트 최우수상',
    '2020년 Samsung Card Data Competition 2위' ] },
  { year: '2019', items: [
    '제 17회 SAS 분석 챔피언십 대상',
    '제 17회 SAS 분석 챔피언십 금상',
    { text: '제 1회 비어플의 밤', badge: 'EVENT' } ] },
  { year: '2018', items: [
    '제 16회 SAS 분석 챔피언십 대상' ] },
  { year: '2017', items: [
    { text: '비어플 창립 — 동국대학교 통계학과 학부생 12인', badge: 'FOUNDED' } ] }
];

/* 역대 수상 내역 (notice.html 하단) */
const AWARDS = [
  { period: '2018 – 2020', items: [
    '제 16회 SAS 분석 챔피언십 대상',
    '제 17회 SAS 분석 챔피언십 대상',
    '2020년 빅콘테스트 최우수상',
    '제 17회 SAS 분석 챔피언십 금상',
    '2020년 Samsung Card Data Competition 2위' ] },
  { period: '2021 – 2022', items: [
    'kt 통신망 안정성 확보 AI 해커톤 최우수상',
    'AI Hub 인공지능 학습용 데이터 활용 공모전 입상',
    '2021 스마트농업 인공지능 경진대회 우수상',
    '상추 생육환경 생성 AI 공모전 2위',
    '제주도 교통량 예측 공모전 3위',
    '2021 민원 데이터분석 경진대회 장려상' ] },
  { period: '2023', items: [
    '2023 미래에셋증권 x 네이버클라우드 빅데이터 페스티벌 최우수상',
    '날씨 빅데이터 콘테스트 입선',
    'KSDC DB 양적자료 활용대회 최우수상',
    '휴대용 피부진단 데이터를 활용한 피부정밀진단 예측 AI 경진대회 최우수상',
    '제5회 서울교육 데이터 활용 아이디어 공모전 장려상',
    '제18회 이과대학 재학생 연구프로젝트 경진대회 최우수상',
    '동국대 X 네이버 부스트코스 데이터사이언스 2기 우수상' ] },
  { period: '2024', items: [
    '2024 NH투자증권 빅데이터 경진대회 대상',
    '2024 관세청 공공데이터 활용·분석 경진대회 최우수상',
    '제 12회 빅콘테스트 데이터활용부문-부동산 최우수상',
    '2024 NH투자증권 빅데이터 경진대회 입선',
    '제19회 이과대학 재학생 연구프로젝트 경진대회 최우수상' ] },
  { period: '2025', items: [
    '한국문화관광연구원 관광데이터 분석 공모전 대상',
    '한국토지주택공사 국토도시 아이디어 공모전 최우수상',
    '제23회 통계청 논문공모전 장려상',
    '운수종사자 인지적 특성 데이터를 활용한 교통사고 위험 예측 AI 경진대회 대상',
    '스마트 해운물류 x AI 미션 챌린지 대상',
    '2025 날씨 빅데이터 콘테스트 최우수상',
    '2025 대한디지털헬스학회 춘계학술대회 우수상' ] },
  { period: '2026', items: [
    '서울시 빅데이터 활용 경진대회 시각화부문 최우수상',
    '제21회 이과대학 재학생 연구프로젝트 경진대회 대상' ] }
];

/* ------------------------------------------------------------
   Helpers
   ------------------------------------------------------------ */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 번역 도우미 (i18n.js). 그 파일을 못 불러와도 한국어로는 동작한다 */
const { lang: LANG, isEn: IS_EN, t } = window.I18N || { lang: 'kor', isEn: false, t: (s) => s };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
/* 관리자 페이지에서 저장한 주소는 http(s) 로 시작할 때만 링크로 쓴다 (javascript: 같은 주소가 들어와도 눌러서 실행되지 않게) */
const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '');

/* 1 → 1st, 2 → 2nd, 11 → 11th (영어 기수 표기) */
const ordinal = (n) => {
  const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

/* 상 등급 단어에 색 강조: 대상=골드, 최우수상=블루, 우수상=하늘, 그 외=회색 (영문 번역도 같은 규칙) */
function prizeHTML(text) {
  const TIERS = [
    ['최우수상', 'blue'], ['우수상', 'sky'], ['대상', 'gold'], ['금상', 'gold'],
    ['장려상', 'gray'], ['입선', 'gray'], ['입상', 'gray'], ['2위', 'gray'], ['3위', 'gray'],
    ['Top Excellence Award', 'blue'], ['Excellence Award', 'sky'], ['Grand Prize', 'gold'],
    ['Gold Prize', 'gold'], ['Honorable Mention', 'gray'], ['Commendation', 'gray'],
    ['Prize Winner', 'gray'], ['2nd Place', 'gray'], ['3rd Place', 'gray']
  ];
  for (const [kw, tier] of TIERS) {
    const i = text.lastIndexOf(kw);
    if (i !== -1) {
      return `${esc(text.slice(0, i))}<span class="prize prize--${tier}">${esc(kw)}</span>${esc(text.slice(i + kw.length))}`;
    }
  }
  return esc(text);
}

/* ------------------------------------------------------------
   NAV — 플로팅 반투명 네비게이션
   ------------------------------------------------------------ */
function initNav() {
  const shell  = $('.nav-shell');
  const toggle = $('.nav-toggle');
  if (!shell) return;

  /* 현재 페이지 활성 표시 */
  const page = document.body.dataset.page;
  const active = $(`[data-page="${page}"]`, shell);
  if (active) active.classList.add('is-active');

  /* 스크롤 상태 */
  const onScroll = () => {
    document.documentElement.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 모바일 메뉴 (style.css 의 max-width:960px 와 같은 기준) */
  const mobile = window.matchMedia('(max-width:960px)');
  const setMenu = (open) => {
    document.documentElement.classList.toggle('nav-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', t(open ? '메뉴 닫기' : '메뉴 열기'));
    }
  };
  const closeMenu = () => {
    if (document.documentElement.classList.contains('nav-open')) setMenu(false);
  };
  if (toggle) {
    toggle.addEventListener('click', () => setMenu(!document.documentElement.classList.contains('nav-open')));
  }
  /* 메뉴를 연 채 창을 넓히면(태블릿 가로 전환 등) 토글 버튼이 사라지므로 닫아 둔다 */
  mobile.addEventListener('change', () => { if (!mobile.matches) closeMenu(); });

  /* 모바일에서 드롭다운은 탭으로 펼침 */
  $$('.nav-item.has-sub > .nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (!mobile.matches) return;
      e.preventDefault();
      link.parentElement.classList.toggle('is-open');
    });
  });

  /* 메뉴 내 링크(와 모집 팝업을 여는 지원 버튼) 클릭 시 닫기 */
  $$('.nav-sub a, .nav-item:not(.has-sub) > .nav-link, #applyBtn').forEach((a) => {
    a.addEventListener('click', closeMenu);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ------------------------------------------------------------
   LANG — 언어 선택 (번역은 i18n.js, 바꾸면 새로고침해서 다시 그린다)
   ------------------------------------------------------------ */
const LANGS = [
  { code: 'kor', label: 'KOR', name: '한국어',
    flag: `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><path d="M10 10a5 5 0 0 1 10 0z" fill="#cd2e3a"/><path d="M10 10a5 5 0 0 0 10 0z" fill="#0047a0"/><circle cx="12.5" cy="10" r="2.5" fill="#cd2e3a"/><circle cx="17.5" cy="10" r="2.5" fill="#0047a0"/><g fill="#000"><g transform="rotate(-56.3 5.5 4.4)"><rect x="3.5" y="2.6" width="4" height=".9"/><rect x="3.5" y="4" width="4" height=".9"/><rect x="3.5" y="5.4" width="4" height=".9"/></g><g transform="rotate(56.3 24.5 4.4)"><rect x="22.5" y="2.6" width="4" height=".9"/><rect x="22.5" y="4" width="4" height=".9"/><rect x="22.5" y="5.4" width="4" height=".9"/></g><g transform="rotate(56.3 5.5 15.6)"><rect x="3.5" y="13.8" width="4" height=".9"/><rect x="3.5" y="15.2" width="4" height=".9"/><rect x="3.5" y="16.6" width="4" height=".9"/></g><g transform="rotate(-56.3 24.5 15.6)"><rect x="22.5" y="13.8" width="4" height=".9"/><rect x="22.5" y="15.2" width="4" height=".9"/><rect x="22.5" y="16.6" width="4" height=".9"/></g></g></svg>` },
  { code: 'eng', label: 'ENG', name: 'English',
    flag: `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect width="30" height="1.54"/><rect y="3.08" width="30" height="1.54"/><rect y="6.15" width="30" height="1.54"/><rect y="9.23" width="30" height="1.54"/><rect y="12.31" width="30" height="1.54"/><rect y="15.38" width="30" height="1.54"/><rect y="18.46" width="30" height="1.54"/></g><rect width="12" height="10.77" fill="#3c3b6e"/><g fill="#fff"><circle cx="2" cy="2" r=".6"/><circle cx="6" cy="2" r=".6"/><circle cx="10" cy="2" r=".6"/><circle cx="4" cy="4.4" r=".6"/><circle cx="8" cy="4.4" r=".6"/><circle cx="2" cy="6.8" r=".6"/><circle cx="6" cy="6.8" r=".6"/><circle cx="10" cy="6.8" r=".6"/><circle cx="4" cy="9.2" r=".6"/><circle cx="8" cy="9.2" r=".6"/></g></svg>` }
];

function initLang() {
  const box = $('#langSwitch');
  if (!box) return;

  const cur = LANG;

  const render = () => {
    const now = LANGS.find((l) => l.code === cur) || LANGS[0];
    box.innerHTML = `
      <button class="lang-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="${t('언어 선택')}: ${now.name}">
        ${now.flag}<span>${now.label}</span>
        <svg class="nav-caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 8.6 1.2 3.8h9.6z"/></svg>
      </button>
      <div class="lang-menu" role="menu">
        ${LANGS.map((l) => `
          <button type="button" role="menuitemradio" aria-checked="${l.code === cur}" data-lang="${l.code}">
            ${l.flag}<span>${l.label}</span><small>${l.name}</small>
          </button>`).join('')}
      </div>`;
  };

  const setOpen = (open) => {
    box.classList.toggle('is-open', open);
    const btn = $('.lang-btn', box);
    if (btn) btn.setAttribute('aria-expanded', String(open));
  };

  box.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-lang]');
    if (opt) {
      setOpen(false);
      if (opt.dataset.lang === cur) return;
      try { localStorage.setItem('baf-lang', opt.dataset.lang); } catch (err) { return; }
      location.reload();
      return;
    }
    if (e.target.closest('.lang-btn')) setOpen(!box.classList.contains('is-open'));
  });
  document.addEventListener('click', (e) => { if (!box.contains(e.target)) setOpen(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  render();
}

/* ------------------------------------------------------------
   APPLY — 지원하기 버튼
   ------------------------------------------------------------ */
async function initApply() {
  const btn = $('#applyBtn');
  if (!btn) return;

  /* 모집 기간에는 관리자 설정 대신 모집 팝업 버튼이 된다 */
  if (Date.now() <= Date.parse(RECRUIT.until)) {
    initRecruit(btn);
    return;
  }

  /* 관리자 페이지에서 저장한 설정을 읽어온다 (실패하면 기본값 유지) */
  const cfg = { ...APPLY };
  let loaded = false;
  if (window.SUPABASE_URL && window.SUPABASE_ANON_KEY) {
    try {
      const res = await fetch(
        `${window.SUPABASE_URL}/rest/v1/settings?select=key,value`,
        { headers: { apikey: window.SUPABASE_ANON_KEY,
                     Authorization: `Bearer ${window.SUPABASE_ANON_KEY}` } });
      if (res.ok) {
        for (const { key, value } of await res.json()) {
          if (key === 'apply_label' && value) cfg.label = value;
          if (key === 'apply_url') cfg.url = safeUrl(value);
        }
        loaded = true;
      }
    } catch (e) { /* 네트워크 실패 시 기본값 유지 */ }
  }

  /* 버튼 문구는 관리자가 한국어로 입력하므로 영어에선 상태에 맞는 고정 문구를 쓴다
     (설정을 못 읽었으면 마감 여부를 모르니 한국어처럼 기본 문구를 둔다) */
  if (IS_EN) cfg.label = !loaded ? t(APPLY.label) : cfg.url ? 'Apply Now' : 'Applications Closed';

  /* 폼 주소가 없으면 회색 비활성 버튼 그대로 둔다 */
  if (!cfg.url) {
    btn.textContent = cfg.label;
    return;
  }

  /* 지원을 받는 중이면 링크로 바꾼다 */
  const link = document.createElement('a');
  link.className = 'btn btn--primary btn--sm';
  link.href = cfg.url;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = cfg.label;
  btn.replaceWith(link);
}

/* ------------------------------------------------------------
   RECRUIT — 신입 모집 팝업 (내용은 위 RECRUIT 데이터)
   ------------------------------------------------------------ */
function initRecruit(btn) {
  const R = RECRUIT;
  const dlg = document.createElement('dialog');
  dlg.className = 'recruit';
  dlg.id = 'recruitDialog';
  dlg.lang = 'ko';   /* 영어 화면에서도 모집 안내는 한국어 */
  dlg.setAttribute('aria-labelledby', 'recruitTitle');
  dlg.innerHTML = `
    <div class="recruit-head">
      <p class="eyebrow">${esc(R.eyebrow)}</p>
      <h2 id="recruitTitle">${esc(R.title)}</h2>
      <button class="recruit-close" type="button" aria-label="닫기">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <div class="recruit-body">
      <section class="recruit-schedule">
        <h3>모집 일정</h3>
        <ol>${R.schedule.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join('')}</ol>
      </section>
      <div class="recruit-info">
        ${R.sections.map((s) => `
          <section>
            <h3>${esc(s.title)}</h3>
            <dl>${s.rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
          </section>`).join('')}
      </div>
      <div class="recruit-actions">
        <section class="recruit-card recruit-card--download">
          <h3><span class="recruit-num">01</span>지원서 다운로드</h3>
          <a class="btn btn--primary btn--sm" href="${esc(R.form.url)}" download="${esc(R.form.name)}">지원서 다운로드 (.docx)</a>
        </section>
        <section class="recruit-card recruit-card--submit">
          <h3><span class="recruit-num">02</span>지원서 제출하기</h3>
          <p><strong>${esc(R.file)}</strong> 파일을 첨부해 제출.</p>
          <p class="recruit-mail">${esc(R.email)}</p>
          <div class="recruit-btns">
            <a class="btn btn--primary btn--sm" href="${esc(`mailto:${R.email}?subject=${encodeURIComponent(R.subject)}`)}">메일로 제출</a>
            <button class="btn btn--ghost btn--sm recruit-copy" type="button">주소 복사</button>
          </div>
        </section>
      </div>
      <p class="recruit-closing">${esc(R.closing)}</p>
    </div>`;
  document.body.appendChild(dlg);

  /* 회색 '지원 안내' 버튼을 파란 모집 버튼으로 */
  btn.textContent = IS_EN ? 'Apply Now' : R.label;
  btn.disabled = false;
  btn.classList.replace('btn--off', 'btn--primary');
  btn.setAttribute('aria-haspopup', 'dialog');

  /* 열려 있는 동안 뒤 페이지가 스크롤되지 않게 한다 (style.css 의 html.recruit-open) */
  btn.addEventListener('click', () => {
    dlg.showModal();
    document.documentElement.classList.add('recruit-open');
  });
  dlg.addEventListener('close', () => document.documentElement.classList.remove('recruit-open'));
  $('.recruit-close', dlg).addEventListener('click', () => dlg.close());

  /* 바깥(배경)을 누르면 닫는다. 안에서 글자를 끌다가 바깥에서 놓은 경우는 닫지 않는다 */
  let downOutside = false;
  dlg.addEventListener('pointerdown', (e) => { downOutside = e.target === dlg; });
  dlg.addEventListener('click', (e) => { if (downOutside && e.target === dlg) dlg.close(); });

  /* 주소 복사 — 클립보드를 못 쓰는 브라우저(일부 앱 안 브라우저)에서는
     주소를 선택해 두고 예전 방식으로 복사한다 (그것도 안 되면 선택된 주소를 직접 복사) */
  const copy = $('.recruit-copy', dlg);
  const copied = () => {
    copy.textContent = '복사됨';
    setTimeout(() => { copy.textContent = '주소 복사'; }, 2000);
  };
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(R.email);
      copied();
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents($('.recruit-mail', dlg));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      if (document.execCommand('copy')) copied();
    }
  });
}

/* ------------------------------------------------------------
   REVEAL — 스크롤 등장 애니메이션
   ------------------------------------------------------------ */
function initReveal() {
  const targets = $$('.reveal');
  if (!targets.length) return;
  if (reduceMotion() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const idx = Number(entry.target.dataset.revealIndex || 0);
      setTimeout(() => entry.target.classList.add('is-in'), idx * 70);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  targets.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------
   HERO — 파티클 네트워크 (index.html)
   ------------------------------------------------------------ */
function initHero() {
  const canvas = $('#heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = 0, h = 0, dpr = 1;
  let nodes = [];
  let rafId = null;
  let running = false;
  const pointer = { x: -9999, y: -9999, active: false };

  const LINK_DIST = () => Math.min(160, Math.max(110, w * 0.11));

  function densityCount() {
    const area = w * h;
    const base = Math.round(area / 13000);
    return Math.max(28, Math.min(w < 640 ? 42 : 110, base));
  }

  function seed() {
    const count = densityCount();
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.1 + Math.random() * 2.1
    }));
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    /* 휴대폰에서 주소창이 접히며 높이만 바뀔 때는 점을 다시 뿌리지 않는다 (화면이 튀지 않게) */
    const reseed = rect.width !== w || !nodes.length;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reseed) seed();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const maxDist = LINK_DIST();

    /* 연결선 */
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist > maxDist) continue;
        const alpha = (1 - dist / maxDist) * 0.34;
        ctx.strokeStyle = `rgba(13, 94, 186, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    /* 포인터 연결선 */
    if (pointer.active) {
      const reach = maxDist * 1.35;
      nodes.forEach((n) => {
        const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (dist > reach) return;
        ctx.strokeStyle = `rgba(77, 163, 255, ${((1 - dist / reach) * 0.5).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      });
    }

    /* 노드 */
    nodes.forEach((n) => {
      ctx.fillStyle = 'rgba(13, 94, 186, 0.55)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(77, 163, 255, 0.12)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function step() {
    nodes.forEach((n) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -20) n.x = w + 20;
      if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20;
      if (n.y > h + 20) n.y = -20;

      if (pointer.active) {
        const dx = n.x - pointer.x, dy = n.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 0.01) {
          const push = (1 - dist / 110) * 0.35;
          n.x += (dx / dist) * push;
          n.y += (dy / dist) * push;
        }
      }
    });
    draw();
    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (running || reduceMotion()) return;
    running = true;
    rafId = requestAnimationFrame(step);
  }
  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  resize();
  draw();

  if (reduceMotion()) return;   /* 정적 프레임 1장만 그리고 종료 */

  /* 리사이즈 디바운스 */
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); draw(); }, 180);
  });

  /* 포인터 */
  const hero = canvas.parentElement;
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  });
  hero.addEventListener('pointerleave', () => { pointer.active = false; });

  /* 화면 밖이면 루프 중단 (탭으로 돌아왔을 때도 히어로가 보일 때만 다시 돈다) */
  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      inView ? start() : stop();
    }, { threshold: 0 }).observe(canvas);
  } else {
    start();
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (inView) start();
  });
}

/* ------------------------------------------------------------
   HERO TAGLINE — 타이핑/삭제 반복 (index.html)
   ------------------------------------------------------------ */
function initHeroType() {
  const el = $('#heroType');
  if (!el) return;

  const PHRASES = ['세상을 읽습니다', '패턴을 찾아냅니다', '내일을 예측합니다'].map(t);
  const TYPE = 100;      /* 한 글자 입력 */
  const ERASE = 45;      /* 한 글자 삭제 */
  const HOLD = 1700;     /* 완성 후 멈춤 */
  const GAP = 320;       /* 다음 문구로 넘어가기 전 */

  /* 동작 줄이기 설정이면 첫 문구를 그대로 두고 끝낸다 */
  if (reduceMotion()) { el.textContent = PHRASES[0]; return; }

  let wi = 0, ci = 0, erasing = false, timer = null;

  const tick = () => {
    const word = PHRASES[wi];
    el.textContent = word.slice(0, ci);

    let wait;
    if (!erasing && ci < word.length) { ci++; wait = TYPE; }
    else if (!erasing)                { erasing = true; wait = HOLD; }
    else if (ci > 0)                  { ci--; wait = ERASE; }
    else { erasing = false; wi = (wi + 1) % PHRASES.length; wait = GAP; }

    timer = setTimeout(tick, wait);
  };

  const stop = () => { clearTimeout(timer); timer = null; };
  const play = () => { if (!timer) tick(); };

  /* 탭이 가려져 있거나 히어로가 화면 밖이면 멈춘다 */
  let inView = true;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (inView) play();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((en) => {
      inView = en[0].isIntersecting;
      inView ? play() : stop();
    }, { threshold: 0 }).observe(el);
  } else {
    play();
  }
}

/* ------------------------------------------------------------
   QUOTES — 인사말의 현 임원진 한마디 (about.html)
   ------------------------------------------------------------ */
function initQuotes() {
  const grid = $('#quoteGrid');
  if (!grid) return;

  const gen = EXECUTIVES.find((g) => g.current) || EXECUTIVES[EXECUTIVES.length - 1];
  const title = $('#quoteTitle');
  if (title) {
    title.textContent = IS_EN
      ? `Words from the ${ordinal(gen.gen)} Executive Board`
      : `${gen.gen}대 임원진의 한마디`;
  }

  grid.innerHTML = gen.members.map((m) => {
    /* 사진이 아직 없으면 이름 첫 글자로 대신한다 */
    const face = m.photo
      ? `<img src="${esc(m.photo)}" alt="${esc(t(m.role))} ${esc(m.name)}" width="180" height="180" loading="lazy">`
      : `<span class="qrow-blank" aria-hidden="true">${esc(m.name.slice(0, 1))}</span>`;
    const quote = m.quote
      ? `<p>${esc(t(m.quote))}</p>`
      : `<p class="qrow-todo">${esc(t('한마디 준비 중입니다.'))}</p>`;
    return `
      <figure class="qrow">
        ${face}
        <figcaption>
          <span class="qrow-role">${esc(t(m.role))}</span>
          <b class="qrow-name">${esc(m.name)}</b>
          ${quote}
        </figcaption>
      </figure>`;
  }).join('');
}

/* ------------------------------------------------------------
   MEMBERS (about.html)
   ------------------------------------------------------------ */
function initMembers() {
  const tabsBox = $('#genTabs');
  const grid = $('#memberGrid');
  const caption = $('#genCaption');
  if (!tabsBox || !grid) return;

  const ordered = [...EXECUTIVES].sort((a, b) => b.gen - a.gen);

  tabsBox.innerHTML = ordered.map((g) => `
    <button type="button" class="gen-tab" data-gen="${g.gen}" aria-pressed="false">
      ${IS_EN ? `${ordinal(g.gen)}${g.current ? ' · Current' : ''}` : `${g.gen}대${g.current ? ' · 현' : ''}`}
    </button>`).join('');

  function render(gen) {
    const g = ordered.find((x) => x.gen === gen);
    if (!g) return;
    grid.innerHTML = g.members.map((m) => {
      /* 사진이 있으면 사진을, 없으면 이름 첫 글자 아바타를 쓴다 */
      const face = m.photo
        ? `<img class="face" src="${esc(m.photo)}" alt="${esc(t(m.role))} ${esc(m.name)}" width="48" height="48" loading="lazy">`
        : `<div class="avatar" aria-hidden="true">${esc(m.name.slice(0, 1))}</div>`;
      return `
      <div class="member">
        ${face}
        <div>
          <div class="member-role">${esc(t(m.role))}</div>
          <div class="member-name">${esc(m.name)}</div>
        </div>
      </div>`;
    }).join('');
    if (caption) {
      caption.textContent = IS_EN
        ? `${ordinal(g.gen)} Executive Board · ${g.years}${g.current ? ' (Current)' : ''}`
        : `${g.gen}대 임원진 · ${g.years}${g.current ? ' (현 임원진)' : ''}`;
    }
    $$('.gen-tab', tabsBox).forEach((btn) => {
      const on = Number(btn.dataset.gen) === gen;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  tabsBox.addEventListener('click', (e) => {
    const btn = e.target.closest('.gen-tab');
    if (btn) render(Number(btn.dataset.gen));
  });

  render(ordered[0].gen);
}

/* ------------------------------------------------------------
   HISTORY (about.html)
   ------------------------------------------------------------ */
function initHistory() {
  const box = $('#timeline');
  if (!box) return;
  box.innerHTML = HISTORY.map((h) => `
    <div class="tl-item">
      <div class="tl-year">${esc(h.year)}</div>
      <ul class="tl-body">
        ${h.items.map((it) => {
          const text = t(typeof it === 'string' ? it : it.text);
          const badge = typeof it === 'string' ? '' : `<span class="tl-badge">${esc(it.badge)}</span>`;
          const body = typeof it === 'string' ? prizeHTML(text) : esc(text);
          return `<li>${body}${badge}</li>`;
        }).join('')}
      </ul>
    </div>`).join('');
}

/* ------------------------------------------------------------
   AWARDS MARQUEE — 홈, 3줄 흐르는 수상 내역
   ------------------------------------------------------------ */
function initAwardsMarquee() {
  const box = $('#awardsMarquee');
  if (!box) return;

  /* 연도별 묶음을 하나의 목록으로 편다 */
  const flat = [];
  AWARDS.forEach((g) => g.items.forEach((title) => flat.push({ period: g.period, title: t(title) })));

  /* 줄마다 다른 연도가 섞이도록 번갈아 나눈다 */
  const ROWS = 3;
  const rows = Array.from({ length: ROWS }, () => []);
  flat.forEach((a, i) => rows[i % ROWS].push(a));

  const TOP = /대상|최우수상|Grand Prize|Top Excellence/;   /* 상위 수상은 강조 */
  const SPEED = [64, 52, 74];                   /* 줄마다 다른 속도(초) */
  const OFFSET = [0, -18, -37];                 /* 시작 위치를 어긋나게 */

  const pill = (a) => `
    <span class="mq-item${TOP.test(a.title) ? ' mq-item--top' : ''}">
      <b>${esc(a.period)}</b>${esc(a.title)}
    </span>`;

  box.innerHTML = rows.map((items, r) => {
    /* 끊김 없이 이어지려면 같은 목록이 두 벌 필요하다 */
    const inner = items.map(pill).join('') + items.map(pill).join('');
    return `
      <div class="mq-row">
        <div class="mq-track" style="animation-duration:${SPEED[r]}s;animation-delay:${OFFSET[r]}s">${inner}</div>
      </div>`;
  }).join('');
}

/* ------------------------------------------------------------
   SCROLL PROGRESS — 서브탭 위 진행 바
   ------------------------------------------------------------ */
function initScrollProgress() {
  const bars = $$('[data-scroll-progress]');
  if (!bars.length) return;

  let ticking = false;
  const paint = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    bars.forEach((b) => { b.style.width = (p * 100).toFixed(2) + '%'; });
    ticking = false;
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(paint);
  };

  paint();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

/* ------------------------------------------------------------
   SUB TABS — about.html 섹션 스크롤 스파이
   ------------------------------------------------------------ */
function initSubTabs() {
  const bar = $('.subtabs');
  if (!bar) return;
  const links = $$('a', bar);
  const sections = links
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const scroller = $('.subtabs-scroll', bar);

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        const on = a.getAttribute('href') === `#${entry.target.id}`;
        a.classList.toggle('is-active', on);
        /* 휴대폰에서는 탭이 옆으로 넘친다. 지금 보는 섹션의 탭이 가려지지 않게 막대 안에서 가운데로 옮긴다 */
        if (on && scroller) {
          scroller.scrollTo({
            left: a.offsetLeft - scroller.offsetLeft - (scroller.clientWidth - a.offsetWidth) / 2,
            behavior: reduceMotion() ? 'auto' : 'smooth'
          });
        }
      });
    });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

  sections.forEach((s) => io.observe(s));
}

/* ------------------------------------------------------------
   ARCHIVE (archive.html) — 프로젝트 페이지
   ------------------------------------------------------------ */
/* 분류: 이 순서대로 분류 버튼이 놓이고, 처음에는 첫 번째가 선택된다 (key 는 DB materials.type 값) */
const MAT_CATS = [
  { key: 'project',     ko: '정규 프로젝트', en: 'Regular Projects' },
  { key: 'competition', ko: '공모전',       en: 'Competitions' },
  { key: 'study',       ko: '스터디',       en: 'Studies' },
  { key: 'edu',         ko: '교육자료',     en: 'Lecture Materials' }
];
const catName = (c) => (IS_EN ? c.en : c.ko);

/* 학기 표기: '2025-1' → 2025-1학기, '2025-여름' → 2025 여름방학 (형식이 다르면 그대로 보인다) */
const TERM_RE = /^(\d{4})-(1|2|여름|겨울)$/;
function termLabel(term) {
  const m = TERM_RE.exec(term || '');
  if (!m) return term || '';
  const [, y, s] = m;
  if (IS_EN) return `${y} ${{ '1': 'Spring', '여름': 'Summer', '2': 'Fall', '겨울': 'Winter' }[s]}`;
  return s === '1' || s === '2' ? `${y}-${s}학기` : `${y} ${s}방학`;
}
/* 최신 학기가 위로 오게 하는 정렬 키 (1학기 → 여름 → 2학기 → 겨울 순, 학기가 없으면 맨 아래) */
function termKey(term) {
  const m = TERM_RE.exec(term || '');
  return m ? Number(m[1]) * 10 + { '1': 1, '여름': 2, '2': 3, '겨울': 4 }[m[2]] : 0;
}

/* 정규 프로젝트 도메인: 이 순서를 먼저, 나머지는 가나다순, '기타'는 맨 뒤 */
const DOMAIN_ORDER = ['금융', '마케팅', '사회', '스포츠', '의료', '환경'];
const DOMAIN_EN = { '금융': 'Finance', '마케팅': 'Marketing', '사회': 'Society', '스포츠': 'Sports',
                    '의료': 'Healthcare', '환경': 'Environment', '기타': 'Others' };
const domainName = (d) => (IS_EN ? DOMAIN_EN[d] || d : d);
/* 도메인 배지 색 (style.css 의 .dom--*). 목록에 없는 도메인은 회색(etc) */
const DOMAIN_CLS = { '금융': 'finance', '마케팅': 'marketing', '사회': 'society', '스포츠': 'sports',
                     '의료': 'health', '환경': 'env', '기타': 'etc' };
function domainSort(a, b) {
  const rank = (d) => (d === '기타' ? 999 : DOMAIN_ORDER.indexOf(d) + 1 || 500);
  return rank(a) - rank(b) || a.localeCompare(b, 'ko');
}

/* ------------------------------------------------------------
   PDF 뷰어 — 항목을 펼치면 PDF.js 로 페이지를 그린다
   - 휴대폰 브라우저는 페이지 안에 PDF 를 잘 못 띄워서, 직접 그려 어디서나 같은 모양으로 보이게 한다
   - 라이브러리는 처음 펼칠 때만 불러온다
   - 화면 근처의 쪽만 그리고, 멀어진 쪽은 지워서 메모리를 아낀다
   ------------------------------------------------------------ */
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38';
const PDF_TXT = IS_EN
  ? { loading: 'Loading PDF…', error: 'Could not load the PDF.', open: 'Open in new tab', down: 'Download',
      lockMsg: 'Slides are for B.a.f members only.', lockPh: 'Member password', unlock: 'Unlock', lock: 'Lock',
      wrong: 'Incorrect password.', many: 'Too many attempts. Please try again later.',
      fail: 'Could not unlock. Please try again.', again: 'Please enter the password again.' }
  : { loading: 'PDF를 불러오는 중…', error: 'PDF를 불러오지 못했습니다.', open: '새 창에서 보기', down: '다운로드',
      lockMsg: '발표 자료는 학회원만 볼 수 있습니다.', lockPh: '학회원 비밀번호', unlock: '열기', lock: '잠그기',
      wrong: '비밀번호가 맞지 않습니다.', many: '시도가 너무 많습니다. 잠시 후 다시 해 주세요.',
      fail: '잠금을 풀지 못했습니다. 잠시 후 다시 시도해 주세요.', again: '다시 비밀번호를 입력해 주세요.' };

/* 학회원 잠금
   - PDF 는 비공개 저장소에 있다. 공용 학회원 계정(또는 운영진 계정)으로 로그인한 브라우저만
     1시간짜리 임시 주소를 받아 연다. 실제로 막는 것은 Supabase 정책이고, 여기서는 화면만 바꾼다
   - 잠그기는 이 브라우저만 로그아웃한다 (공용 계정이라 전체 로그아웃하면 다른 학회원도 잠긴다) */
const MEMBER_EMAIL = 'member@dgubaf.com';
const SIGN_TTL = 3600;   /* 임시 주소 유효시간(초) */
let pdfUnlocked = false;

/* Storage 주소에서 버킷 안 경로만 뽑는다 (admin.js storagePathFromUrl 과 같은 규칙) */
function storagePath(url) {
  const marker = '/materials/';
  const i = (url || '').indexOf(marker);
  if (i === -1) return '';
  const path = url.slice(i + marker.length);
  try { return decodeURIComponent(path); } catch (e) { return path; }   /* % 가 섞인 주소에도 목록이 멈추지 않게 */
}

let pdfjsLib = null;
function loadPdfjs() {
  if (!pdfjsLib) {
    pdfjsLib = import(`${PDFJS}/legacy/build/pdf.min.mjs`).then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = `${PDFJS}/legacy/build/pdf.worker.min.mjs`;
      return lib;
    });
    pdfjsLib.catch(() => { pdfjsLib = null; });   /* 실패하면 다음에 펼칠 때 다시 시도 */
  }
  return pdfjsLib;
}

function pdfViewerHTML(m) {
  /* 잠겨 있으면 비밀번호 칸만 보인다. 새 창·다운로드 주소는 펼칠 때 임시 주소로 채운다 */
  return `
    <div class="pdf-viewer${pdfUnlocked ? '' : ' is-locked'}" data-path="${esc(storagePath(m.file_url))}"
         data-name="${esc(m.file_name || '')}" data-title="${esc(m.title)}">
      <form class="pdf-lock">
        <p class="pdf-lock-msg">${PDF_TXT.lockMsg}</p>
        <div class="pdf-lock-row">
          <input type="password" name="password" autocomplete="current-password" required
                 placeholder="${PDF_TXT.lockPh}" aria-label="${PDF_TXT.lockPh}">
          <button type="submit" class="btn btn--primary btn--sm">${PDF_TXT.unlock}</button>
        </div>
        <p class="pdf-lock-error" role="alert" hidden></p>
      </form>
      <div class="pdf-bar">
        <span class="pdf-status">${PDF_TXT.loading}</span>
        <span class="pdf-links">
          <a class="pdf-open" target="_blank" rel="noopener" hidden>${PDF_TXT.open}</a>
          <a class="pdf-down" hidden>${PDF_TXT.down}</a>
          <button type="button" class="pdf-lock-btn">${PDF_TXT.lock}</button>
        </span>
      </div>
      <div class="pdf-pages"></div>
    </div>`;
}

async function openPdf(box) {
  if (box._pdf || box.classList.contains('is-locked')) return;
  const st = { off: false };
  box._pdf = st;
  const status = $('.pdf-status', box);
  const pages = $('.pdf-pages', box);
  try {
    /* 임시 주소를 받는 동안 PDF.js 도 함께 불러온다 */
    const [lib, view] = await Promise.all([
      loadPdfjs(),
      window.sb.storage.from('materials').createSignedUrl(box.dataset.path, SIGN_TTL)
    ]);
    if (st.off) return;
    if (view.error) {
      /* 로그인이 끊겼으면 잠금 칸으로 되돌리고, 로그인이 살아 있으면(파일이 없는 경우 등) 이 항목만 오류로 둔다 */
      const { data: auth } = await window.sb.auth.getSession();
      if (st.off) return;
      if (!auth.session) {
        await lockPdfs(PDF_TXT.again);
        return;
      }
      throw view.error;
    }
    const url = view.data.signedUrl;
    const open = $('.pdf-open', box);
    const dl = $('.pdf-down', box);
    open.href = url;
    /* 내려받기 주소는 직접 만든다 (라이브러리의 download 옵션은 한글 파일 이름을 두 번 인코딩한다) */
    dl.href = `${url}${url.includes('?') ? '&' : '?'}download=${encodeURIComponent(box.dataset.name)}`;
    open.hidden = dl.hidden = false;
    st.task = lib.getDocument({
      url,
      cMapUrl: `${PDFJS}/cmaps/`, cMapPacked: true,
      standardFontDataUrl: `${PDFJS}/standard_fonts/`,
      disableAutoFetch: true, isEvalSupported: false
    });
    const doc = st.doc = await st.task.promise;
    if (st.off) return;
    const first = (await doc.getPage(1)).getViewport({ scale: 1 });
    if (st.off) return;

    const n = doc.numPages;
    const title = esc(box.dataset.title);
    pages.innerHTML = Array.from({ length: n }, (_, i) => `
      <div class="pdf-page" data-page="${i + 1}" style="aspect-ratio:${first.width} / ${first.height}">
        <canvas role="img" aria-label="${title} ${i + 1}${IS_EN ? '' : '쪽'}"></canvas>
      </div>`).join('');

    /* 지금 보고 있는 쪽 번호 (맨 아래까지 내리면 마지막 쪽) */
    const count = () => {
      const y = pages.scrollTop + pages.clientHeight / 4;
      let cur = 1;
      for (const el of pages.children) {
        if (el.offsetTop > y) break;
        cur = Number(el.dataset.page);
      }
      if (pages.scrollTop + pages.clientHeight >= pages.scrollHeight - 2) cur = n;
      status.textContent = `${cur} / ${n}`;
    };
    count();
    pages.addEventListener('scroll', () => {
      if (st.raf) return;
      st.raf = requestAnimationFrame(() => { st.raf = 0; count(); });
    }, { passive: true });

    st.io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        en.target._want = en.isIntersecting;
        if (en.isIntersecting) drawPage(st, en.target);
        else clearPage(en.target);
      });
    }, { root: pages, rootMargin: '100% 0px' });
    $$('.pdf-page', pages).forEach((el) => st.io.observe(el));
  } catch (err) {
    if (st.off) return;
    console.error('PDF 불러오기 실패', err);
    status.textContent = PDF_TXT.error;
    box.classList.add('is-error');
  }
}

async function drawPage(st, el) {
  if (st.off || el._busy || el._done) return;
  el._busy = true;
  let cancelled = false;
  try {
    const page = await st.doc.getPage(Number(el.dataset.page));
    if (st.off || !el._want) return;
    const base = page.getViewport({ scale: 1 });
    el.style.aspectRatio = `${base.width} / ${base.height}`;
    const width = el.clientWidth || 800;
    const vp = page.getViewport({ scale: (width * Math.min(window.devicePixelRatio || 1, 2)) / base.width });
    const canvas = el.firstElementChild;
    canvas.width = Math.ceil(vp.width);
    canvas.height = Math.ceil(vp.height);
    el._task = page.render({ canvasContext: canvas.getContext('2d'), viewport: vp });
    await el._task.promise;
    el._done = true;
  } catch (err) {
    if (st.off) return;
    if (err && err.name === 'RenderingCancelledException') cancelled = true;
    else console.error('PDF 쪽 그리기 실패', err);
  } finally {
    el._busy = false;
    el._task = null;
    /* 그리던 중에 취소됐는데 다시 화면에 들어와 있으면 이어서 그린다 */
    if (cancelled && !st.off && el._want) drawPage(st, el);
  }
}

function clearPage(el) {
  if (el._task) el._task.cancel();
  if (!el._done) return;
  const canvas = el.firstElementChild;
  canvas.width = canvas.height = 0;
  el._done = false;
}

function closePdf(box) {
  const st = box._pdf;
  if (!st) return;
  st.off = true;
  box._pdf = null;
  if (st.io) st.io.disconnect();
  if (st.raf) cancelAnimationFrame(st.raf);
  const target = st.doc || st.task;
  if (target) target.destroy();
  const pages = $('.pdf-pages', box);
  pages.replaceWith(pages.cloneNode(false));   /* 쪽과 스크롤 리스너를 함께 비운다 */
  $('.pdf-status', box).textContent = PDF_TXT.loading;
  box.classList.remove('is-error');
  $$('.pdf-open, .pdf-down', box).forEach((a) => { a.removeAttribute('href'); a.hidden = true; });
}

/* 학회원 비밀번호로 잠금을 푼다. 성공하면 페이지의 모든 PDF 가 풀리고, 펼쳐 둔 항목은 바로 그린다 */
async function unlockPdfs(password) {
  if (!window.sb) return { ok: false, msg: PDF_TXT.fail };
  const { error } = await window.sb.auth.signInWithPassword({
    email: MEMBER_EMAIL,
    password: password.trim()   /* 단톡방에서 복사할 때 붙는 앞뒤 공백·줄바꿈 */
  });
  if (error) {
    console.error('잠금 해제 실패', error);
    if (error.status === 429) return { ok: false, msg: PDF_TXT.many };
    if (error.status === 400) return { ok: false, msg: PDF_TXT.wrong };
    return { ok: false, msg: PDF_TXT.fail };
  }
  pdfUnlocked = true;
  $$('.pdf-lock').forEach((f) => f.reset());   /* 입력한 비밀번호를 화면에 남기지 않는다 */
  $$('.pdf-viewer').forEach((b) => b.classList.remove('is-locked'));
  $$('.mat-item[open] .pdf-viewer').forEach(openPdf);
  return { ok: true };
}

/* 다시 잠근다 (msg 가 있으면 비밀번호 칸 아래에 보인다) */
async function lockPdfs(msg = '') {
  pdfUnlocked = false;
  $$('.pdf-viewer').forEach((b) => {
    closePdf(b);
    b.classList.add('is-locked');
    const err = $('.pdf-lock-error', b);
    err.textContent = msg;
    err.hidden = !msg;
  });
  if (window.sb) {
    const { error } = await window.sb.auth.signOut({ scope: 'local' });
    if (error) console.error('잠그기 실패', error);
  }
}

async function initArchive() {
  const list = $('#materialList');
  const chips = $('#materialFilters');
  if (!list || !chips) return;

  /* 자료 데이터: Supabase 우선, 없으면 하드코딩 폴백 */
  let materials = MATERIALS;
  if (window.sb) {
    const { data, error } = await window.sb.from('materials').select('*')
      .order('mat_date', { ascending: false, nullsFirst: false })
      .order('sort_order', { ascending: false });
    if (error) console.error('자료 불러오기 실패', error);
    else if (data) materials = data.map((m) => ({
      type: m.type, title: m.title, desc: m.description || '',
      author: m.author || '', date: m.mat_date || '', term: m.term || '', domain: m.domain || '',
      tags: m.tags || [], file_url: m.file_url, file_name: m.file_name,
      problem: m.problem || '', approach: m.approach || '',
      result: m.result || '', outputUrl: m.output_url || '',
      outputCaption: m.output_caption || ''
    }));
    /* 이미 로그인한 브라우저(학회원·운영진)는 잠금 없이 연다 */
    const { data: auth } = await window.sb.auth.getSession();
    pdfUnlocked = !!auth.session;
  }
  /* 최신 학기가 위로 (같은 학기 안에서는 불러온 순서 그대로) */
  materials = [...materials].sort((a, b) => termKey(b.term) - termKey(a.term));

  const isPdf = (m) => /\.pdf$/i.test(m.file_name || '') || /\.pdf($|\?)/i.test(m.file_url || '');

  /* 값이 있는 항목만 블록으로 그린다 */
  const block = (label, text) => text
    ? `<div class="mat-block"><h4>${label}</h4><p>${esc(text)}</p></div>` : '';

  const body = (m) => {
    const out = m.outputUrl ? `
      <div class="mat-block">
        <h4>Output</h4>
        <figure class="mat-output">
          <img src="${esc(m.outputUrl)}" alt="${esc(m.title)} ${IS_EN ? 'output' : '결과물'}" loading="lazy">
          ${m.outputCaption ? `<figcaption>${esc(m.outputCaption)}</figcaption>` : ''}
        </figure>
      </div>` : '';
    return [
      m.desc ? `<p class="mat-summary">${esc(m.desc)}</p>` : '',
      m.file_url && isPdf(m) ? pdfViewerHTML(m) : '',
      block('Problem', m.problem),
      block('Approach', m.approach),
      block('Insight / Result', m.result),
      out,
      block('Members', m.author),
      (m.tags || []).length ? `<div class="tags">${m.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : '',
      !isPdf(m) && safeUrl(m.file_url) ? `<a class="mat-file" href="${esc(m.file_url)}" target="_blank" rel="noopener">${t('자료 받기')}</a>` : ''
    ].join('');
  };

  const item = (m) => {
    const cat = MAT_CATS.find((c) => c.key === m.type);
    const when = m.term ? termLabel(m.term) : m.date;
    /* 왼쪽: 분류 배지 / 오른쪽: 학기(없으면 날짜) · 도메인(도메인마다 다른 색) 배지 */
    const meta = [
      when ? `<span class="row-badge">${esc(when)}</span>` : '',
      m.domain ? `<span class="row-badge dom--${DOMAIN_CLS[m.domain] || 'etc'}">${esc(domainName(m.domain))}</span>` : ''
    ].join('');
    return `
      <details class="mat-item">
        <summary>
          <span class="row-badge">${esc(cat ? catName(cat) : m.type)}</span>
          <span class="mat-title">${esc(m.title)}</span>
          ${meta ? `<span class="mat-meta">${meta}</span>` : ''}
        </summary>
        <div class="mat-body">${body(m)}</div>
      </details>`;
  };
  const empty = `<p class="empty">${t('해당 분류의 자료가 없습니다.')}</p>`;

  /* 분류 버튼: MAT_CATS 순서 ('전체' 없이, 처음에는 첫 번째 분류가 선택된다) */
  chips.innerHTML = MAT_CATS
    .map((c) => `<button type="button" class="chip" data-filter="${c.key}">${esc(catName(c))}</button>`)
    .join('');

  /* 정규 프로젝트를 고르면 그 아래에 학기·도메인 필터가 뜬다 (값은 자료에 있는 것만) */
  const sub = $('#projectFilters');
  const pick = { term: 'all', domain: 'all' };
  if (sub) {
    const projects = materials.filter((m) => m.type === 'project');
    const terms = [...new Set(projects.map((m) => m.term).filter(Boolean))].sort((a, b) => termKey(b) - termKey(a));
    const domains = [...new Set(projects.map((m) => m.domain).filter(Boolean))].sort(domainSort);
    const row = (key, label, values) => (values.length ? `
      <div class="subfilter" data-key="${key}">
        <span class="subfilter-label">${label}</span>
        ${[['all', t('전체')], ...values].map(([v, name]) =>
          `<button type="button" class="chip chip--sm" data-value="${esc(v)}">${esc(name)}</button>`).join('')}
      </div>` : '');
    sub.innerHTML = row('term', IS_EN ? 'Semester' : '학기', terms.map((v) => [v, termLabel(v)]))
      + row('domain', IS_EN ? 'Domain' : '도메인', domains.map((v) => [v, domainName(v)]));
  }

  let current = MAT_CATS[0].key;
  function render(type) {
    current = type;
    $$('.pdf-viewer', list).forEach(closePdf);   /* 다시 그리기 전에 열려 있던 PDF 를 정리 */
    let items = materials.filter((m) => m.type === type);
    if (type === 'project') {
      items = items.filter((m) => (pick.term === 'all' || m.term === pick.term)
        && (pick.domain === 'all' || m.domain === pick.domain));
    }
    list.innerHTML = items.length ? items.map(item).join('') : empty;

    $$('.chip', chips).forEach((c) => {
      const on = c.dataset.filter === type;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on);
    });
    if (sub) {
      sub.hidden = type !== 'project' || !sub.children.length;
      $$('.subfilter', sub).forEach((r) => $$('.chip', r).forEach((c) => {
        const on = c.dataset.value === pick[r.dataset.key];
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on);
      }));
    }
  }

  /* 한 번에 하나만 펼치고, 펼친 항목의 PDF 를 그린다 (접으면 정리) */
  list.addEventListener('toggle', (e) => {
    const d = e.target;
    if (d.tagName !== 'DETAILS') return;
    const box = $('.pdf-viewer', d);
    if (!d.open) {
      if (box) closePdf(box);
      return;
    }
    keepInPlace(d, () => $$('.mat-item[open]', list).forEach((o) => { if (o !== d) o.open = false; }));
    if (box) openPdf(box);
  }, true);

  /* 학회원 비밀번호 칸과 잠그기 버튼 (목록을 다시 그려도 동작하도록 목록에 건다) */
  list.addEventListener('submit', async (e) => {
    const form = e.target.closest('.pdf-lock');
    if (!form) return;
    e.preventDefault();
    const btn = $('button[type=submit]', form);
    const err = $('.pdf-lock-error', form);
    btn.disabled = true;
    err.hidden = true;
    const res = await unlockPdfs(form.elements.password.value);
    btn.disabled = false;
    if (!res.ok) {
      err.textContent = res.msg;
      err.hidden = false;
    }
  });
  list.addEventListener('click', (e) => {
    if (e.target.closest('.pdf-lock-btn')) lockPdfs();
  });

  chips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    if (chip.dataset.filter !== current) { pick.term = 'all'; pick.domain = 'all'; }   /* 분류를 바꾸면 학기·도메인은 처음으로 */
    render(chip.dataset.filter);
  });

  if (sub) {
    sub.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      pick[chip.closest('.subfilter').dataset.key] = chip.dataset.value;
      render('project');
    });
  }

  render(current);
}

/* ------------------------------------------------------------
   NOTICE (notice.html)
   ------------------------------------------------------------ */
async function initNotice() {
  const list = $('#noticeList');
  const input = $('#noticeSearch');
  const count = $('#noticeCount');
  const pager = $('#noticePager');
  if (!list) return;
  singleOpenDetails(list);

  const PER_PAGE = 10;
  let page = 1;
  let query = '';

  /* 공지 데이터: Supabase 우선, 없으면 하드코딩 폴백 */
  let notices = NOTICES;
  if (window.sb) {
    const { data, error } = await window.sb.from('notices').select('*')
      .order('pinned', { ascending: false })
      .order('sort_order', { ascending: false })
      .order('created_at', { ascending: false });
    if (error) console.error('공지 불러오기 실패', error);
    else if (data) notices = data;
  }

  /* 본문 속 링크는 눌러서 열 수 있게 한다
     (주소를 먼저 떼어 낸 뒤 조각마다 이스케이프한다 — 주소 바로 뒤의 따옴표·꺾쇠가 주소에 딸려 들어가지 않게) */
  const linkify = (text) => String(text)
    .split(/(https?:\/\/[^\s<>"']+[^\s<>"'.,)])/)
    .map((part, i) => (i % 2
      ? `<a href="${esc(part)}" target="_blank" rel="noopener">${esc(part)}</a>`
      : esc(part)))
    .join('');

  const filtered = () => {
    const key = query.trim().toLowerCase();
    return notices.filter((n) =>
      !key || (n.title + (n.tag || '') + n.body).toLowerCase().includes(key));
  };

  function drawPager(total) {
    if (!pager) return;
    const pages = Math.ceil(total / PER_PAGE);
    if (pages <= 1) { pager.innerHTML = ''; return; }
    /* attrs: 화살표 버튼의 읽어 줄 이름, 지금 페이지 표시 (화면 낭독기용) */
    const btn = (p, label, cls, disabled, attrs = '') =>
      `<button type="button" class="${cls}" data-goto="${p}"${attrs}${disabled ? ' disabled' : ''}>${label}</button>`;
    let html = btn(page - 1, '‹', 'pager-btn', page === 1, ` aria-label="${t('이전 페이지')}"`);
    for (let i = 1; i <= pages; i++) {
      html += btn(i, i, 'pager-num' + (i === page ? ' is-active' : ''), false, i === page ? ' aria-current="page"' : '');
    }
    html += btn(page + 1, '›', 'pager-btn', page === pages, ` aria-label="${t('다음 페이지')}"`);
    pager.innerHTML = html;
  }

  function render() {
    const items = filtered();
    const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
    if (page > pages) page = pages;

    if (count) {
      count.textContent = IS_EN
        ? `${items.length} ${items.length === 1 ? 'post' : 'posts'}`
        : `${items.length}건`;
    }

    const slice = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    list.innerHTML = slice.length ? slice.map((n) => `
      <details class="notice-item">
        <summary>
          ${n.tag ? `<span class="row-badge${n.pinned ? ' row-badge--hot' : ''}">${esc(n.tag)}</span>` : ''}
          <span class="notice-title">${esc(n.title)}</span>
        </summary>
        <div class="notice-body">${linkify(n.body)}</div>
      </details>`).join('') : `<p class="empty">${t('검색 결과가 없습니다.')}</p>`;

    drawPager(items.length);
  }

  if (input) {
    input.addEventListener('input', () => { query = input.value; page = 1; render(); });
  }
  if (pager) {
    pager.addEventListener('click', (e) => {
      const b = e.target.closest('[data-goto]');
      if (!b || b.disabled) return;
      page = Number(b.dataset.goto);
      render();
      /* 페이지를 넘기면 목록 맨 위가 보이도록 */
      const top = $('#notice');
      if (top) top.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* 불러오는 동안 검색창에 입력했거나 브라우저가 이전 입력을 되살렸으면 그 검색어로 시작한다 */
  if (input) query = input.value;
  render();
}

/* ------------------------------------------------------------
   FAQ (notice.html)
   ------------------------------------------------------------ */
async function initFaq() {
  const box = $('#faqList');
  if (!box) return;
  let faqs = FAQS;
  if (window.sb) {
    const { data, error } = await window.sb.from('faqs').select('*')
      .order('sort_order', { ascending: false });
    if (error) console.error('FAQ 불러오기 실패', error);
    else if (data) faqs = data.map((f) => ({ q: f.question, a: f.answer }));
  }
  box.innerHTML = faqs.map((f) => `
    <details class="faq-item">
      <summary>${esc(f.q)}</summary>
      <p>${esc(f.a)}</p>
    </details>`).join('');
  singleOpenDetails(box);
}

/* ------------------------------------------------------------
   AWARDS (notice.html)
   ------------------------------------------------------------ */
function initAwards() {
  const box = $('#awardsGrid');
  if (!box) return;
  box.innerHTML = AWARDS.map((a) => `
    <div class="award-group">
      <h3>${esc(a.period)}</h3>
      <ul>${a.items.map((i) => `<li>${prizeHTML(t(i))}</li>`).join('')}</ul>
    </div>`).join('');
}

/* 컨테이너 안 <details>를 한 번에 하나만 열리게 한다 (toggle은 버블 안 하므로 캡처로 위임) */
function singleOpenDetails(box) {
  if (!box) return;
  box.addEventListener('toggle', (e) => {
    const t = e.target;
    if (t.tagName === 'DETAILS' && t.open) {
      keepInPlace(t, () => box.querySelectorAll('details[open]').forEach((d) => {
        if (d === t) return;
        /* 접히는 애니메이션이 있으면 높이가 천천히 줄어 위치를 맞출 수 없으니, 다른 항목은 바로 접는다 */
        d.classList.add('no-anim');
        d.open = false;
        requestAnimationFrame(() => d.classList.remove('no-anim'));
      }));
    }
  }, true);
}

/* fn 이 위쪽 항목을 접어도 el 이 화면에서 같은 자리에 머물게 스크롤을 맞춘다
   (긴 항목을 열어 둔 채 아래 항목을 누르면 누른 항목이 화면 위로 밀려 올라가던 문제) */
function keepInPlace(el, fn) {
  const y = el.getBoundingClientRect().top;
  fn();
  const dy = el.getBoundingClientRect().top - y;
  if (dy) window.scrollBy({ top: dy, behavior: 'instant' });
}

/* ------------------------------------------------------------
   FOOTER 아코디언 — 모바일에서 3개 컬럼을 탭으로 접는다
   ------------------------------------------------------------ */
function initFooterAccordion() {
  const top = $('.footer-top');
  if (!top) return;
  const cols = [...top.children].filter((d) => d.querySelector('h4'));
  if (cols.length < 2) return;

  /* 3개 컬럼을 래퍼로 묶는다. 데스크탑에선 display:contents라 레이아웃 그대로. */
  const wrap = document.createElement('div');
  wrap.className = 'footer-cols';
  top.insertBefore(wrap, cols[0]);
  cols.forEach((c) => wrap.appendChild(c));

  /* 접히는 건 휴대폰(style.css 의 max-width:620px)에서만 — 데스크톱에선 버튼 역할을 붙이지 않는다 */
  const mobile = window.matchMedia('(max-width:620px)');
  const syncRoles = () => cols.forEach((col) => {
    const h = col.querySelector('h4');
    if (mobile.matches) {
      h.setAttribute('role', 'button');
      h.setAttribute('tabindex', '0');
      h.setAttribute('aria-expanded', String(col.classList.contains('is-open')));
    } else {
      ['role', 'tabindex', 'aria-expanded'].forEach((a) => h.removeAttribute(a));
    }
  });
  syncRoles();
  mobile.addEventListener('change', syncRoles);

  cols.forEach((col) => {
    const h = col.querySelector('h4');
    const toggle = () => {
      if (!mobile.matches) return;
      const willOpen = !col.classList.contains('is-open');
      cols.forEach((c) => c.classList.remove('is-open'));
      if (willOpen) col.classList.add('is-open');
      syncRoles();
    };
    h.addEventListener('click', toggle);
    h.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
}

/* ------------------------------------------------------------
   BOOT
   ------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initLang();
  initFooterAccordion();
  initApply();
  initHero();
  initHeroType();
  const pending = [
    initMembers(),
    initQuotes(),
    initHistory(),
    initArchive(),
    initNotice(),
    initFaq(),
    initAwards(),
  ];
  initAwardsMarquee();
  initSubTabs();
  initScrollProgress();
  initReveal();          /* 동적 렌더 이후에 관찰해야 하므로 마지막 */

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* 목록이 async로 늦게 채워지면 앵커 위치가 밀려 엉뚱한 섹션에 멈춘다.
     렌더가 끝난 뒤 해시 위치로 다시 스크롤해 보정한다. */
  if (location.hash) {
    Promise.allSettled(pending).then(() => {
      const el = document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    });
  }
});
