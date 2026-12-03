const koreaItCourses = [
  {id:231, name:'Java 2', start:'2018.10.20', end:'2018.11.11', hours:32},
  {id:232, name:'C++', start:'2018.11.17', end:'2018.12.09', hours:32},
  {id:233, name:'JSP 1', start:'2019.01.19', end:'2019.02.17', hours:32},
  {id:234, name:'JSP 2', start:'2019.02.23', end:'2019.03.17', hours:32},
  {id:235, name:'C언어 1', start:'2019.03.23', end:'2019.04.14', hours:32},
  {id:236, name:'리눅스 1', start:'2019.04.27', end:'2019.05.26', hours:48},
  {id:237, name:'리눅스 1', start:'2019.08.31', end:'2019.09.29', hours:48},
  {id:238, name:'리눅스 2', start:'2019.10.05', end:'2019.10.27', hours:48}
];

// 아래 내용을 수정하면 소개, 집계 숫자, 연도 선택 목록이 함께 갱신됩니다.
const portfolio = {
  roles: ['사이버보안 전공 이소희', '정보보호 학부연구생 이소희'],
  tagline: '서울여자대학교에서 사이버보안을 전공하고, 지능정보보호학부에서 연구하고 있습니다.',
  startYear: 2013,
  profile: {
    name:'이소희', birth:'2005년', education:'現 서울여자대학교 정보보호학부 24학번 (3.03/4.5)\n前 신목고등학교 졸업 (2024년 2월)\n前 목동중학교 졸업 (2021년 2월)\n前 서울목동초등학교 졸업 (2018년 2월)',
    major:'정보보호학부', specialization:'사이버보안',
    position:'정보보호 연구 · AI 보안 · 소프트웨어 개발 · 프로젝트 팀장'
  },
  skills: [
    {group:'웹 개발 · 브라우저 보안', tools:['HTML', 'CSS', 'JavaScript', 'Web Crypto API', 'AES-GCM', 'SHA-256', 'Base64', 'localStorage', 'sessionStorage', 'iframe 샌드박스', 'XSS 방어']},
    {group:'터주 v2 · 확장 개발과 시험', tools:['Chrome 확장 (Manifest V3)', '서비스 워커', '콘텐츠 스크립트', 'Offscreen 문서', 'Gemini Nano', 'Chrome Prompt API', 'Node.js', 'Chrome DevTools Protocol']},
    {group:'로컬 AI 모델 실험', tools:['Python', 'PyTorch', 'Hugging Face Transformers', 'Qwen3Guard-Gen-0.6B', 'Kanana-2-1.3B-instruct']},
    {group:'응용 소프트웨어 · 모바일', tools:['pygame-ce', 'PyInstaller', 'Windows', 'MIT 앱 인벤터', 'WebViewer', '음성인식', '음성합성(TTS)']},
    {group:'하드웨어 · 통신', tools:['아두이노', '블루투스', 'GPS', '비콘', '3D 프린팅', '아두이노 창작드론']},
    {group:'교육 · 전공 실습', tools:['C', 'C++', 'Java', 'JSP', 'Linux', '스크래치', '엔트리', '자료구조', '알고리즘', '현대암호학 기초', '네트워크 보안', 'Windows 보안', '리버싱·악성코드 분석 기초', '개인정보 보호']}
  ],
  certificates: [
    {id:221, date:'2016.12.29', title:'정보기술자격(ITQ) 한글파워포인트', issuer:'한국생산성본부'},
    {id:222, date:'2011.06.27', title:'한자급수자격검정 준5급', issuer:'대한검정회'},
    {id:223, date:'2010.09.27', title:'한자급수자격검정 6급', issuer:'대한검정회'}
  ],
  awards: [
    {id:109,date:'2026.02.01',event:'2025년도 겨울방학 Programming GURU1 해커톤 대회',prize:'개인상 (Python)',issuer:'서울여자대학교 미래산업융합대학장',note:'Python 문제 풀이로 받은 개인상입니다.'},
    {id:101,date:'2026.08.20',event:'바롬종합설계프로젝트',prize:'우수프로젝트상',issuer:'서울여자대학교 바롬인성교육부장',note:'6인 팀 수상. 주제는 「윈도우 기반 어플리케이션을 활용한 아동 청소년 맞춤형 비만 및 심리통합 관리 프로젝트」입니다.'},
    {id:102,featured:false,date:'2024.02.07',event:'신목고등학교',prize:'졸업 우수상',issuer:'신목고등학교장',note:'3년 개근으로 수상했습니다.'},
    {id:103,featured:false,date:'2021.07.08',event:'신목고등학교',prize:'모범학생표창 (봉사부문)',issuer:'신목고등학교장',note:'공동체 의식과 성실한 봉사 자세를 인정받았습니다.'},
    {id:104,projectId:14,date:'2018.11.17',event:'삼성전자 주니어 소프트웨어 히어로즈',prize:'히어로즈상',issuer:'삼성전자 사회공헌사무국',note:'정이조팀의 일원으로 활동했습니다. 활동 기간은 2018년 7월 28일부터 11월 17일까지입니다.'},
    {id:105,projectId:13,date:'2018.11.10',event:'제14회 영재교육 창의적 산출물대회',prize:'융합정보분야 동상',issuer:'서울특별시강서양천교육지원청 · 서울특별시강서양천영재교육원'},
    {id:106,date:'2018.01.14',event:'4차 산업 인재육성 주니어 코딩 창의융합 겨울캠프',prize:'리더상',issuer:'강원도립대학교 총장',note:'팀 활동에서 리더 역할과 협업을 통해 작품을 발전시킨 점을 인정받았습니다.'},
    {id:107,projectId:12,date:'2017.11.29',event:'제3회 삼성전자 주니어 소프트웨어 창작대회',prize:'초등 부문 장려상',issuer:'삼성전자주식회사',note:'A.E.S.F.A팀으로 수상했습니다.'},
    {id:108,projectId:11,date:'2017.11.24',event:'제34회 한국정보올림피아드(KOI)',prize:'공모부문 초등부 은상',issuer:'한국정보화진흥원장',note:'2인 공동 수상입니다.'}
  ],
  experience: [
    {id:216, projectId:16, year:'2026', period:'2026학년도 1학기 ~ 현재', dateLabel:'1학기',
      title:'터주 v2 · PBL345 팀장 및 개발 (진행 중)', timelineFeatured:true,
      content:'서울여자대학교 종단형 PBL에서 PBL345 팀장으로 터주 v2 개발을 맡아 현재도 진행하고 있습니다.'},
    {id:231, year:'2019', date:'2019.10.27', period:'2018.10.20 ~ 2019.10.27',
      title:'Korea IT 수료 (C, Java, C++, JSP, 리눅스)', category:'교육 및 수료',
      content:'코리아아이티신촌학원에서 주말 과정 8개를 수료했습니다.',
      detail:[['교육기관','코리아아이티신촌학원'],
              ...koreaItCourses.map(course=>[course.name+' 주말 과정',course.start+' ~ '+course.end+' · '+course.hours+'시간',
                'assets/korea-it/'+course.id+'.png'])]},
    {id:201, year:'2026', date:'2026.09', period:'2026.09 ~ 현재', title:'서울여자대학교 지능정보보호학부 학부연구생', advisor:'최은정', content:'2026년 9월부터 최은정 교수님의 지도로 가드레일 분야를 연구하는 학부연구생 활동을 이어가고 있습니다.', featured:true},
    {id:225, projectId:17, year:'2022', date:'2022.03', period:'2022학년도 ~ 2023학년도 (고등학교 2~3학년)', title:'신목고등학교 이과동아리 PROÁCHE 활동 (2022학년도 부장)', content:'고등학교 2학년부터 3학년까지 이과동아리 PROÁCHE에서 활동했고, 2022학년도에는 부장으로 기술 탐구 활동과 팀 프로젝트를 이끌었습니다.', featured:false,
      detail:[['활동 기간','2022학년도 ~ 2023학년도 (고등학교 2~3학년)'],['역할','2022학년도 동아리 부장'],['활동 내용','2022학년도에 부장으로 기술 탐구 활동과 팀 프로젝트를 이끌었고, 팀원들과 Python 비트코인 자동 거래 프로그램을 개발해 교내에서 시연했습니다.']]},
    {id:206, year:'2021', date:'2021.03.17', period:'2021학년도 1학기', title:'신목고등학교 1학년 1학기 학급회장', content:'2021년 3월 17일 신목고등학교 1학년 10반 1학기 학급회장으로 임명되었습니다.', featured:false},
    {id:202, year:'2019', date:'2019.06.15', period:'2019.06 ~ 2019.09', title:'삼성전자 주니어 소프트웨어 히어로즈 수료', content:'2019년 6월 15일부터 9월 21일까지 팀원으로 활동하고 삼성전자 주니어 소프트웨어 히어로즈 과정을 수료했습니다.', featured:true},
    {id:203, year:'2018', date:'2018.07.28', period:'2018.07 ~ 2018.11', title:'삼성전자 주니어 소프트웨어 히어로즈', timelineFeatured:false, content:'정이조팀의 일원으로 활동하고 히어로즈상을 받았습니다.', featured:true},
    {id:207, year:'2018', date:'2018.11.10', period:'2018학년도', title:'서울특별시강서양천교육지원청 영재교육원 · 융합정보 수료', content:'융합정보(염경중) 영역의 1년 교육과정을 수료했습니다.', featured:true,
      detail:[['교육기관','서울특별시강서양천교육지원청 영재교육원'],['교육과정','2018학년도 융합정보(염경중) 영역 · 1년 과정'],['수료 당시 소속','목동중학교 1학년'],['수료일','2018년 11월 10일']]},
    {id:208, year:'2018', date:'2018.03.21', period:'2018학년도 1학기', title:'목동중학교 1학년 1학기 학급회장', content:'2018년 3월 21일 목동중학교 1학년 13반 1학기 학급회장으로 임명되었습니다.', featured:false},
    {id:204, year:'2018', date:'2018.01', period:'2018.01', title:'강원도립대학교 4차 산업 인재육성 주니어 코딩 창의융합 겨울캠프 멘토', content:'코딩을 처음 접하는 참가자에게 스크래치와 3D 프린팅을 가르치고, 팀원들과 드론 실험을 진행했습니다.', featured:false,
      detail:[['멘토 활동','코딩을 처음 접하는 참가자에게 스크래치로 기초 개념을 설명하고 3D 프린팅 수업을 진행했습니다.'],
              ['팀 프로젝트','영화에 등장하는 헬리캐리어에서 아이디어를 얻어 드론 위에 물건을 싣는 실험을 했습니다. A4 용지로 상판을 넓히고 무게중심을 조정했습니다. 휴대전화나 지갑을 올리자 10cm 이상 뜨기 어려웠고 종이도 하중을 견디지 못했습니다. 팀원들과 골격을 가볍게 하고 상판을 골판지로 바꾸면서 적재 위치와 무게중심의 관계를 살펴봤습니다.'],
              ['수료 및 수상','강원도립대학교 4차 산업 인재육성 주니어 코딩 창의융합 겨울캠프를 수료하고 리더상을 받았습니다.']],
      articleHtml:'<figure><img src="assets/camp-2018/before.png" alt="드론 개조 전 아이디어"></figure><figure><img src="assets/camp-2018/after.png" alt="상판을 넓힌 드론 아이디어"></figure><p><a href="detail.html?career=106">캠프 리더상 수상 기록 보기</a></p>'},
    {id:205, year:'2017', date:'2017.08.04', period:'2017.08', title:'삼성전자 주니어 소프트웨어 창작대회 부트캠프 수료', content:'창작대회 결선에 진출해 8월 4일부터 6일까지 부트캠프에 참여했습니다.', featured:false},
    {id:211, year:'2016', period:'2016년', title:'온라인 코딩파티 시즌2 참가', content:'2016년에 온라인 코딩파티 시즌2에 참가했습니다.'},
    {id:212, year:'2016', period:'2016년', title:'C언어 학습 시작', content:'2016년에 C언어를 배우기 시작했습니다.'},
    {id:213, year:'2016', period:'2016년', title:'앱인벤터 학습', content:'2016년에 앱인벤터를 학습했습니다.'},
    {id:214, year:'2013', date:'2013.03', period:'2013년 3월', title:'스크래치 학습 시작', content:'2013년 3월에 스크래치를 배우기 시작했습니다.'},
    {id:215, year:'2013', date:'2013.03', period:'2013년 3월', title:'엔트리 학습 시작', content:'2013년 3월에 엔트리를 배우기 시작했습니다.'},
    {id:209, year:'2014', date:'2014.12.03', period:'2014학년도', title:'서울특별시서부교육지원청 영재교육원 · 초등 수과학융합3영역 수료', content:'초등 수과학융합3영역 교육과정을 이수했습니다.', featured:true,
      detail:[['교육기관','서울특별시서부교육지원청 영재교육원'],['교육과정','2014학년도 초등 수과학융합3영역'],['수료 당시 소속','서울신북초등학교 3학년'],['수료일','2014년 12월 3일']]}
  ]
};

const baromAward = portfolio.awards.find(award=>award.id===101);
const projects = [
  {
    id:16, title:'터주 v2: 국어학 기반 한국어 청소년 생성형 AI 대화 가드레일', year:'2026–2027 예정',
    featured:true, field:'정보보안', purpose:'팀 프로젝트',
    image_url:'assets/project-16/cover.png',
    coverAlt:'터주 v2 시스템 구성도. 입력된 대화가 정규화, 출처 표시, 개인정보·비밀값 탐지, 공격 탐지, 위험 분류, 정책 결정을 거쳐 출력되는 흐름.',
    description:'청소년이 AI와 나누는 한국어 대화에서 위기 신호를 살피고, 전송 전에 개인정보를 가리는 브라우저 보호 도구.',
    tags:['메인 프로젝트','한국어 자연어 처리','Chrome 확장','개인정보 보호'],
    detail:[
      ['내가 맡은 역할','서울여자대학교 종단형 PBL 프로젝트에서 3인 팀 PBL345의 팀장과 개발을 맡았습니다. 지도교수는 최은정 교수님입니다.'],
      ['한국어 대화를 읽는 방법','같은 초성도 문맥에 따라 사과일 수도, 도움을 청하는 신호일 수도 있습니다. 팀은 국어학 문헌과 국문과 교수 자문을 바탕으로 표기 변형 사례 118개를 분석했습니다. 글자의 표기를 복원하고, 문맥 속 의미와 화자의 입장, 말의 대상을 함께 살펴 도움 요청과 가해 요청을 구분하는 모형을 설계했습니다.'],
      ['Chrome 확장 시연판','학생이 보내려는 글에 전화번호 같은 개인정보가 있으면 해당 부분을 가린 문장을 먼저 보여 줍니다. 학생은 내용을 확인해 보내거나 다시 쓸 수 있습니다. AI의 답변도 검사가 끝난 뒤 표시하며, 위험한 부분이 있으면 그 부분을 가린 사본을 보여 줍니다. 대화 원문은 판정 기록에 남기지 않도록 설계했습니다.'],
      ['개발 환경','Chrome 확장은 JavaScript로 개발하고 Node.js 자동 시험과 브라우저 수동 시험을 진행했습니다. 한국어 대화 판독에 사용할 로컬 모델 후보는 Python으로 실험했습니다.'],
      ['진행 현황과 다음 단계','2026년 12월 기준, ChatGPT 무료·유료 화면에서 입력 검사, 개인정보 가리기, 답변 검사를 시연하고 있습니다. 현재 Chrome 확장 제품판을 개발하고 있습니다. 코딩 에이전트 연동과 챗봇 서버 모듈은 설계 단계이며, 다음 평가에서는 독립적으로 분류한 자료를 이용해 위험한 대화를 놓치는 비율과 정상적인 대화를 잘못 막는 비율을 측정할 예정입니다.']
    ],
    articleHtml:'<p><a href="https://github.com/shsecond0121/teoju-v2" target="_blank" rel="noopener">터주 v2 GitHub 저장소</a></p>'
  },
{
  id:5, title:'냠냠건강탐험대: 아동·청소년 맞춤형 비만 및 심리통합 관리 프로젝트',
  description:'냠냠건강탐험대는 학생 캐릭터와 함께 달리며 건강한 음식 선택을 익히는 2D 러닝 게임입니다.',
  articleHtml:'<p><a href="https://github.com/shsecond0121/YumYumHealthExplorer" target="_blank" rel="noopener">GitHub 저장소 보기 · YumYumHealthExplorer</a></p>',
  year:baromAward.date.slice(0,4), field:'응용 소프트웨어', purpose:'팀 프로젝트',
  featured:true, award:baromAward.prize, tags:['Windows','6인 팀'],
  image_url:'assets/project-5/cover.png',
  coverAlt:'냠냠건강탐험대의 학교 스테이지에서 학생 캐릭터 위로 첫 출석 칭찬스티커가 표시된 게임 화면',
  detail:[['프로젝트 주제','윈도우 기반 어플리케이션을 활용한 아동 청소년 맞춤형 비만 및 심리통합 관리 프로젝트'],
          ['냠냠건강탐험대 소개','학교에서 출발한 학생이 길거리와 놀이터를 지나 집으로 달려갑니다. 플레이어는 점프와 슬라이드로 정크푸드를 피하고, 건강한 음식을 모으고, 생수를 마셔 갈증을 해소합니다. 네 스테이지에 등장하는 25종의 음식 중 먹어 본 항목은 도감에 컬러로 기록됩니다.'],
          ['내가 맡은 역할','저는 서울여자대학교 바롬종합설계프로젝트 4조 ‘올바롬’에서 냠냠건강탐험대의 기획, 설계, 디자인, 개발을 맡았습니다. 음식별 효과에 당·지방·나트륨 같은 식습관 요소를 반영해 교육 콘텐츠를 구성하고, Python과 pygame-ce로 게임을 구현했습니다.'],
          ['현장 교육','구립가재울지역아동센터에서 온·오프라인 융합 교육을 진행했습니다. 다문화 아동도 함께 즐길 수 있도록 게임에 한국어, 영어, 베트남어를 지원했습니다.'],
          ['수상',baromAward.date+' · '+baromAward.issuer+' · '+baromAward.prize]]
}, ...sharedProjects,
  {
    id:19, title:'Security Lab', year:'2025', field:'정보보안', purpose:'팀 프로젝트', mark:'Security Lab', art:'grid',
    articleHtml:'<p><a href="https://github.com/shsecond0121/security-lab" target="_blank" rel="noopener">GitHub 저장소 보기 · Security Lab</a></p>',
    description:'웹 보안 입문자가 브라우저에서 암호화와 비밀번호 보안을 실습하는 학습 플랫폼.', tags:['웹 보안','Web Crypto API','교육'],
    detail:[['제작 시기','2025년 2학기 (대학교 2학년)'],['과목 및 팀','서울여자대학교 웹페이지저작기초 기말 프로젝트로 보안보안 팀에서 제작했습니다.'],
            ['실습과 학습 기록','비밀번호 강도를 확인하고, 입력을 바꿨을 때 SHA-256 해시값이 얼마나 달라지는지 비교할 수 있습니다. Web Crypto API로 AES 암호화와 복호화를 실습하고, 퀴즈 결과와 배지, 학습 진척도를 브라우저에 저장하도록 구현했습니다. XSS 실습에서는 입력값을 샌드박스 iframe 안에서 렌더링해, HTML 인코딩을 적용했을 때와 하지 않았을 때의 차이를 비교할 수 있습니다.']]
  },
  {
    id:18, title:'THE Keyper', year:'2021', field:'모바일 앱', purpose:'팀 프로젝트', mark:'THE Keyper', art:'index',
    description:'음성으로 문자를 확인하고 전송하는 쪼수의 후속 앱.', tags:['음성인식','모바일 접근성'],
    detail:[['제작 시기','2021년 1학기 (고등학교 1학년)'],['프로젝트 및 역할','신목고등학교 공학동아리에서 쪼수를 발전시켰습니다. 운전자와 시각장애인처럼 화면을 보거나 손으로 조작하기 어려운 사용자를 위해 음성으로 문자를 확인하고 보내는 기능과 사용자별 화면 흐름을 개선했습니다.']],
    articleHtml:'<p><a href="detail.html?project=11">이전 프로젝트 쪼수 보기</a></p>'
  },
  {
    id:17, title:'Python 비트코인 자동 거래 프로그램', year:'2022', field:'응용 소프트웨어', purpose:'팀 프로젝트', mark:'Python', art:'form',
    description:'가격 데이터와 매매 조건을 연결해 교내에서 시연한 이과동아리 프로젝트.', tags:['Python','API','자동화'],
    detail:[['제작 시기','2022년 2학기 (고등학교 2학년)'],['개발 및 시연','신목고등학교 이과동아리 PROÁCHE에서 오픈소스를 활용해 팀원들과 프로그램을 개발했습니다. API로 가격 데이터를 수집하고, 설정한 조건에 따라 매매 로직이 동작하는 과정을 교내에서 시연했습니다.']]
  },
  {
    id:14, title:'MGNS (재난 블루투스 통신 앱)', year:'2018', field:'모바일 앱', purpose:'팀 프로젝트',
    image_url:'assets/project-14/01.webp',
    description:'전화와 인터넷이 끊겼을 때 가까이 있는 사람과 안부를 주고받는 블루투스 앱.',
    tags:['블루투스','재난 통신','음성 안내'], award:'히어로즈상',
    detail:[['공동 제작','이소희 · 이주호 | 2018 삼성전자 주니어 소프트웨어 히어로즈 정이조 팀'],
            ['작품 소개','2017년 포항지진을 계기로, 재난으로 통신망이 끊겼을 때 가족이나 지인에게 안부를 전할 방법을 고민했습니다. 정이조 팀은 휴대전화 두 대를 블루투스로 직접 연결하는 방식을 선택해 앱 화면과 통신 기능을 구현했습니다.']],
    articleHtml:`
      <h2>아이디어의 출발점</h2>
      <img src="assets/project-14/02.webp" loading="lazy" alt="포항지진 피해 현장을 담은 기획 자료">
      <p>재난 때 메신저로 안부를 확인하는 사례를 살펴보다가 한 가지 질문이 생겼습니다. 인터넷마저 끊기면 어떻게 연락할 수 있을까요? 저희는 근처에 있는 두 사람이 기지국을 거치지 않고 대화할 수 있는 상황에 집중했습니다.</p>
      <img src="assets/project-14/03.webp" loading="lazy" alt="지진 이후 안부 메시지가 전달되는 과정">
      <img src="assets/project-14/04.webp" loading="lazy" alt="블루투스를 이용한 근거리 연결 개념도">
      <h2>앱 실행과 음성 안내</h2>
      <p>앱을 열면 정이조 로고와 로딩 진행률이 나타납니다. 다음 화면에서는 사용법을 글과 음성(TTS)으로 안내하고, 하단 버튼을 누르면 채팅 화면으로 이동합니다.</p>
      <img src="assets/project-14/05.webp" loading="lazy" alt="MGNS 로딩 화면">
      <img src="assets/project-14/06.webp" loading="lazy" alt="MGNS 사용법과 음성 안내 화면">
      <h2>기기 연결과 채팅</h2>
      <p>한 사람은 ‘서버’를 선택해 연결을 기다리고, 다른 사람은 ‘클라이언트’를 선택해 블루투스 목록에서 상대 기기를 고릅니다. 대화창에는 연결과 해제 여부가 표시되고, 연결 중에는 서로 보낸 문자를 확인할 수 있습니다.</p>
      <img src="assets/project-14/07.webp" loading="lazy" alt="블루투스 기기를 선택하는 클라이언트 채팅 화면">
      <img src="assets/project-14/08.webp" loading="lazy" alt="상대방의 연결을 기다리는 서버 채팅 화면">
      <h2>링크 보내기</h2>
      <p>주소를 ‘링크’ 버튼으로 보내면 받는 기기가 일반 문자와 구분해 저장합니다. 저장한 주소는 앱 안의 웹뷰어로 열 수 있고, 새로고침하거나 음성으로 읽을 수 있습니다. 주소 자체는 블루투스로 전달되며, 외부 웹페이지를 불러오려면 인터넷 연결이 필요합니다.</p>
      <img src="assets/project-14/09.webp" loading="lazy" alt="받은 링크의 주소를 표시하는 내장 웹뷰어">
      <h2>실험에서 확인한 한계</h2>
      <p>테스트 중에는 상대 기기가 검색 목록에 나타나지 않을 때가 있었습니다. 블루투스 연결 범위를 벗어난 가족에게도 안부를 전하려면 추가 통신 수단이 필요해, 팀에서는 비콘이나 장거리 통신 장치를 후속 아이디어로 검토했습니다.</p>`
  },
  {
    id:13, title:'Funiture', year:'2018', field:'모바일 앱', purpose:'팀 프로젝트', mark:'Funiture', art:'form',
    description:'가구를 옮기기 전에 공간 배치를 화면으로 확인하는 앱.', tags:['MIT App Inventor','공간 배치'], award:'융합정보분야 동상',
    detail:[['프로젝트 및 역할','서울특별시강서양천교육지원청 영재교육원 융합정보 과정에서 양천 중딩 팀으로 제작했습니다. 사용자가 가구를 배치하고 결과를 확인할 수 있도록 기능과 화면 흐름을 설계했습니다. MIT App Inventor로 앱을 구현해 창의적 산출물대회에서 발표했습니다.']]
  }
];
projects.sort((a,b)=>parseInt(b.year,10)-parseInt(a.year,10));
const careers = [
  {id:1,year:String(portfolio.startYear),date:portfolio.startYear+'.03',title:'컴퓨터 사용 시작',content:'2013년 3월부터 컴퓨터를 사용하기 시작했습니다.',category:'경험 및 활동',featured:false},
  {id:218,year:'2024',date:'2024.02',title:'신목고등학교 졸업',content:'2024년 2월 신목고등학교를 졸업했습니다.',category:'학력',featured:false,detail:[['학교','신목고등학교'],['졸업 연월','2024년 2월']]},
  {id:219,year:'2024',date:'2024.03',title:'서울여자대학교 정보보호학부 입학',content:'2024년 3월 서울여자대학교 정보보호학부에 입학했습니다.',category:'학력',featured:false,detail:[['학교','서울여자대학교'],['학부','정보보호학부'],['입학 연월','2024년 3월']]},
  {id:224,year:'2021',date:'2021.03',title:'신목고등학교 입학',content:'2021년 3월 신목고등학교에 입학했습니다.',category:'학력',featured:false,detail:[['학교','신목고등학교'],['입학 연월','2021년 3월']]},
  {id:220,year:'2018',date:'2018.03',title:'목동중학교 입학',content:'2018년 3월 목동중학교에 입학했습니다.',category:'학력',featured:false,detail:[['학교','목동중학교'],['입학 연월','2018년 3월']]},
  {id:217,year:'2021',date:'2021.02',title:'목동중학교 졸업',content:'2021년 2월 목동중학교를 졸업했습니다.',category:'학력',featured:false,detail:[['학교','목동중학교'],['졸업 연월','2021년 2월']]},
  {id:210,year:'2018',date:'2018.02.13',title:'서울목동초등학교 졸업',content:'2018년 2월 13일 서울목동초등학교를 졸업했습니다.',category:'학력',featured:false,detail:[['학교','서울목동초등학교'],['졸업일','2018년 2월 13일']]},
  ...portfolio.experience.map(item=>({...item,featured:item.timelineFeatured??item.featured,category:item.category??'경험 및 활동',detail:item.detail??[['활동 기간',item.period],['활동 기록',item.content]]})),
  ...portfolio.certificates.map(item=>({...item,year:item.date.slice(0,4),content:item.issuer,category:'자격증',featured:false,detail:[['취득일',item.date],['발급기관',item.issuer]]})),
  ...portfolio.awards.map(award=>({
    id:award.id, date:award.date, year:award.date.slice(0,4), title:award.event+' · '+award.prize,
    content:award.prize, category:'수상', featured:award.featured??true,
    projectId:award.projectId,
    detail:[['수상일',award.date],['수상명',award.prize],['수여기관',award.issuer],
            ...(award.note?[['수상 내용',award.note]]:[])]
  }))
].sort((a,b)=>b.year.localeCompare(a.year));

function detailRecord(kind,id) {
  // 기존 개별 과정 링크도 통합 수료 기록으로 연결합니다.
  const recordId = kind==='career' && koreaItCourses.some(course=>course.id===id) ? 231 : id;
  const record = (kind==='project'?projects:careers).find(item=>item.id===recordId);
  if(!record) return null;
  if(kind==='project') {
    const award=portfolio.awards.find(item=>item.projectId===id);
    return award ? {...record,related:{kind:'career',id:award.id,label:'수상 이력',title:award.event+' · '+award.prize}} : record;
  }
  const project=record.projectId && projects.find(item=>item.id===record.projectId);
  return {...record,description:record.category,tags:[],detail:record.detail??[['활동 기록',record.content]],
          related:project ? {kind:'project',id:project.id,label:record.category==='수상'?'수상작':'프로젝트 기술서',title:project.title} : null};

}

function fillDetail(record,fields) {
  const get = key => document.getElementById(fields[key]);
  get('year').textContent=record.year;
  get('title').textContent=record.title;
  get('description').textContent=record.description;
  get('tags').replaceChildren(...[record.award,...record.tags].filter(Boolean).map(tag=>{
    const span=document.createElement('span');span.textContent=tag;return span;
  }));
  get('body').replaceChildren(...record.detail.flatMap(([title,text,imagePath])=>{
    const heading=document.createElement('h2');
    const paragraph=document.createElement('p');
    heading.textContent=title;paragraph.textContent=text;
    if(!imagePath) return [heading,paragraph];
    const image=document.createElement('img');
    image.src=imagePath;
    image.alt=title+' 수료증 ('+text+')';
    image.loading='lazy';
    return [heading,paragraph,image];
  }));
  if(record.related) {
    const related=record.related;
    const paragraph=document.createElement('p');
    const link=document.createElement('a');
    link.href='detail.html?'+related.kind+'='+related.id;
    link.textContent=related.title;
    paragraph.append(related.label+' · ',link);
    get('body').prepend(paragraph);
  }
  if(record.coverAlt) {
    const cover=document.createElement('img');
    cover.src=record.image_url;
    cover.alt=record.coverAlt;
    get('body').prepend(cover);
  }
  if(record.articleHtml) get('body').insertAdjacentHTML('beforeend',record.articleHtml);
}
