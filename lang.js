(function(){
  var asked=new URLSearchParams(location.search).get('lang');
  var lang=asked==='en'||asked==='ko'?asked:null;
  try{
    if(lang) localStorage.setItem('lang',lang);
    else lang=localStorage.getItem('lang');
  }catch(e){}
  if(lang!=='en') lang='ko';
  window.LANG=lang;
  document.documentElement.lang=lang;
  var suffix=lang==='en'?'.en':'';
  document.write('<script defer src="shared-projects'+suffix+'.js"><\/script><script defer src="content'+suffix+'.js"><\/script>');
})();

var I18N_EN={
  'Shsecond — 개인 포트폴리오':'Shsecond — Personal Portfolio',
  'Shsecond의 약력, 기술 스택, 활동과 프로젝트 기술서':'Profile, tech stack, activities, and project write-ups of Shsecond',
  '메뉴':'Menu',
  '바로가기':'Quick links',
  '블로그':'Blog',
  '현재 섹션':'Current section',
  '약력':'Profile',
  '기술':'Skills',
  '경력':'Experience',
  '프로젝트':'Projects',
  '경력 보러 가기 →':'View experience →',
  '컴퓨터를 시작한 지':'Years with computers',
  '년':'yrs',
  '프로젝트의 수':'Projects',
  '개':'',
  '경험 및 활동':'Experience & Activities',
  '인적사항':'About',
  '약력 소개':'Profile',
  'Shsecond 증명사진':'Shsecond profile photo',
  '연락처':'Contact',
  '기술 역량':'Skills',
  '기술 스택':'Tech Stack',
  '세부 경력':'Experience',
  '프로젝트 기술서':'Project Write-ups',
  '닫기':'Close',
  '단독 페이지로 열기 ↗':'Open as a page ↗',
  '자세히 보기':'View details',
  '핵심경력':'Highlights',
  '월 미상':'Month unknown',
  '분야':'Field',
  '목적':'Purpose',
  '전체':'All',
  '★ 대표':'★ Featured',
  '수상':'Awards',
  '대표 프로젝트만 보기 ↑':'Show featured only ↑',
  '전체 {n}개 보기 ↓':'Show all {n} ↓',
  '이름':'Name',
  '출생':'Born',
  '학력':'Education',
  '전공':'Major',
  '대표경력':'Key experience',
  '자격증':'Certificates',
  '포지션':'Position',
  ' 심화전공':' (Intensive Major)',
  ' (지도교수 ':' (Advisor: ',
  '← 목록으로':'← Back to list',
  '← 프로젝트 목록':'← Projects',
  '← 경력 목록':'← Experience',
  '해당 기록을 찾을 수 없습니다.':'Record not found.',
  '언어 선택':'Language'
};

function t(text,vars){
  var out=window.LANG==='en'&&Object.prototype.hasOwnProperty.call(I18N_EN,text)?I18N_EN[text]:text;
  if(vars) for(var k in vars) out=out.split('{'+k+'}').join(vars[k]);
  return out;
}

function withLang(url){
  return window.LANG==='en'?url+(url.indexOf('?')<0?'?':'&')+'lang=en':url;
}

function monthLabel(date){
  var m=Number(date.slice(5,7));
  if(window.LANG!=='en') return m+'월';
  return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1];
}

function applyI18n(){
  document.title=t(document.title);
  var meta=document.querySelector('meta[name="description"]');
  if(meta) meta.content=t(meta.content);
  document.querySelectorAll('[data-i18n]').forEach(function(el){el.textContent=t(el.textContent.trim());});
  document.querySelectorAll('[aria-label],[title],img[alt]').forEach(function(el){
    ['aria-label','title','alt'].forEach(function(a){
      if(el.hasAttribute(a)&&el.getAttribute(a)) el.setAttribute(a,t(el.getAttribute(a)));
    });
  });
  document.querySelectorAll('.lang-switch button').forEach(function(b){
    b.setAttribute('aria-pressed',String(b.dataset.lang===window.LANG));
    b.onclick=function(){
      if(b.dataset.lang===window.LANG) return;
      try{localStorage.setItem('lang',b.dataset.lang);}catch(e){}
      var u=new URL(location.href);
      u.searchParams.set('lang',b.dataset.lang);
      location.replace(u.href);
    };
  });
}
