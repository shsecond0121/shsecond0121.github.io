const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('v')}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(e=>o.observe(e));

function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function startCounts(){
    document.querySelectorAll('.count').forEach(el=>{
        const target=+el.dataset.target;
        const duration=1200;
        const start=performance.now();
        function tick(now){
            const p=Math.min((now-start)/duration,1);
            const ease=p<0.5?2*p*p:(1-Math.pow(-2*p+2,2)/2);
            el.textContent=Math.round(ease*target);
            if(p<1)requestAnimationFrame(tick);
            else el.textContent=target;
        }
        requestAnimationFrame(tick);
    });
}

function applyTlColor(yr){
    if(yr==='core') return;
    const c='55,55,55';
    const p=document.querySelector('.tl-panel.active');
    if(!p)return;
    p.querySelector('h3').style.color='rgb('+c+')';
    p.querySelectorAll('li').forEach(li=>{
        li.style.borderLeftColor='rgba('+c+',0.2)';
        li.style.setProperty('--dot','rgb('+c+')');
    });
}

function careerLi(c,showYear){
    const yr=showYear?' <span style="color:rgba(22,22,22,0.25);font-size:0.7rem;">'+c.year+'</span>':'';
    const month=c.date ? monthLabel(c.date) : (c.dateLabel||t('월 미상'));
    const prefix=showYear ? '' : '<span class="tl-month">'+month+'</span> ';
    const has=c.content&&c.content.trim();
    const body=c.featured?'<strong style="color:#191919;">'+esc(c.title)+'</strong>':esc(c.title);
    if(has)return '<li class="tl-clk" role="button" tabindex="0" data-id="'+c.id+'" title="'+t('자세히 보기')+'">'+prefix+body+yr+' <span class="tl-more">↗</span></li>';
    return '<li>'+prefix+body+yr+'</li>';
}

function renderTimeline(careers){
    const years=[...new Set(careers.map(c=>c.year))].sort((a,b)=>b-a);
    const yrC=Object.fromEntries(years.map(y=>[y,"55,55,55"]));
    const tlYears=document.getElementById('tlYears');
    const tlContent=document.getElementById('tlContent');

    tlYears.innerHTML='<button class="tl-yr active" data-year="core">'+t('핵심경력')+'</button>'
        +years.map(y=>'<button class="tl-yr" data-year="'+y+'" style="--c:'+yrC[y]+'">'+y+'</button>').join('');

    const featured=careers.filter(c=>c.featured);
    let html='<div class="tl-panel active" data-year="core"><h3 class="core-title">'+t('핵심경력')+'</h3><ul>'
        +featured.map(c=>careerLi(c,true)).join('')+'</ul></div>';
    years.forEach(y=>{
        const items=careers.filter(c=>c.year===y).sort((a,b)=>{
            if(!a.date || !b.date) return Number(Boolean(b.date))-Number(Boolean(a.date));
            return a.date.localeCompare(b.date);
        });
        html+='<div class="tl-panel" data-year="'+y+'"><h3>'+y+'</h3><ul>'
            +items.map(c=>careerLi(c,false)).join('')+'</ul></div>';
    });
    tlContent.innerHTML=html;

    // 본문 있는 경력 → 클릭 시 상세 팝업
    tlContent.querySelectorAll('li.tl-clk').forEach(li=>{
        li.addEventListener('click',()=>openCareer(+li.dataset.id,true));
    });

    document.querySelectorAll('.tl-yr').forEach(btn=>{
        btn.addEventListener('click',()=>{
            document.querySelectorAll('.tl-yr').forEach(b=>b.classList.remove('active'));
            document.querySelectorAll('.tl-panel').forEach(p=>p.classList.remove('active'));
            btn.classList.add('active');
            document.querySelector('.tl-panel[data-year="'+btn.dataset.year+'"]').classList.add('active');
            applyTlColor(btn.dataset.year);
        });
    });
}

// 수상명 → 메달 (대상·금상 🥇 / 은상 🥈 / 동상 🥉 / 장려·입선 🏅 / 그 외 🏆)
function awardIcon(award){
    if(/대상|금상|최우수|1등|Grand|Gold|First|1st/i.test(award))return '\u{1F947}';
    if(/은상|2등|Silver|Second|2nd/i.test(award))return '\u{1F948}';
    if(/동상|3등|Bronze|Third|3rd/i.test(award))return '\u{1F949}';
    if(/장려|입선|특별|Honorable|Merit|Special|Encouragement/i.test(award))return '\u{1F3C5}';
    return '\u{1F3C6}';
}

let allProjects=[];
const pjState={kind:'all',value:null,showAll:false}; // kind: all|featured|award|field|purpose
function renderProjects(projects){
    if(projects)allProjects=projects;
    const list=allProjects;

    // 필터 칩: 기본(전체/대표/수상) + 분야/목적은 누르면 아래로 펼쳐짐
    const groups={field:[...new Set(list.map(p=>p.field).filter(Boolean))],
                  purpose:[...new Set(list.map(p=>p.purpose).filter(Boolean))]};
    const groupLabel={field:t('분야'),purpose:t('목적')};
    const chip=(kind,value,label)=>{
        const active=pjState.kind===kind&&pjState.value===value;
        return '<button class="pj-filter'+(active?' active':'')+'" data-kind="'+kind+'" data-value="'+esc(value||'')+'">'+label+'</button>';
    };
    let html=chip('all',null,t('전체'))+chip('featured',null,t('★ 대표'))+chip('award',null,'&#127942; '+t('수상'));
    for(const g of ['field','purpose']){
        if(!groups[g].length)continue;
        const selected=pjState.kind===g?pjState.value:null;
        const open=pjState.openGroup===g;
        html+='<button class="pj-filter pj-group'+(selected?' active':'')+'" data-group="'+g+'">'
            +groupLabel[g]+(selected?': '+esc(selected):'')
            +' <span class="caret'+(open?' up':'')+'">▾</span></button>';
    }
    document.getElementById('pjFilters').innerHTML=html;

    // 펼쳐진 그룹의 세부 칩
    const sub=document.getElementById('pjSubFilters');
    if(pjState.openGroup&&groups[pjState.openGroup].length){
        sub.style.display='flex';
        sub.innerHTML=groups[pjState.openGroup].map(v=>chip(pjState.openGroup,v,esc(v))).join('');
    }else{
        sub.style.display='none';
        sub.innerHTML='';
    }

    document.querySelectorAll('#pjFilters .pj-filter:not(.pj-group)').forEach(b=>b.onclick=()=>{
        pjState.kind=b.dataset.kind;
        pjState.value=b.dataset.value||null;
        pjState.openGroup=null;
        renderProjects();
    });
    document.querySelectorAll('#pjFilters .pj-group').forEach(b=>b.onclick=()=>{
        pjState.openGroup=pjState.openGroup===b.dataset.group?null:b.dataset.group;
        renderProjects();
    });
    document.querySelectorAll('#pjSubFilters .pj-filter').forEach(b=>b.onclick=()=>{
        pjState.kind=b.dataset.kind;
        pjState.value=b.dataset.value||null;
        renderProjects();
    });

    // 보일 목록 ('전체'만 대표 기본 + 더보기, 나머지 필터는 전체에서 검색)
    let visible=list;
    if(pjState.kind==='featured')visible=list.filter(p=>p.featured);
    else if(pjState.kind==='award')visible=list.filter(p=>p.award);
    else if(pjState.kind==='field')visible=list.filter(p=>p.field===pjState.value);
    else if(pjState.kind==='purpose')visible=list.filter(p=>p.purpose===pjState.value);
    else if(!pjState.showAll){
        visible=list.filter(p=>p.featured);
        if(!visible.length)visible=list; // 대표 지정 전 fallback
    }

    const el=document.getElementById('pjCards');
    el.innerHTML=visible.map(p=>{
        const img=p.image_url
            ?'<img class="pjc-img'+(p.coverAlt?' pjc-img-contain':'')+'" src="'+esc(p.image_url)+'" alt="'+esc(p.coverAlt||p.title)+'">'
            :'<div class="pjc-art '+esc(p.art)+'" aria-hidden="true">'+esc(p.mark)+'</div>';
        const award=p.award?'<span class="pjc-award">'+awardIcon(p.award)+' '+esc(p.award)+'</span>':'';
        const tags=award+(p.tags||[]).map(t=>'<span>'+esc(t)+'</span>').join('');
        return '<a class="pjc" href="'+withLang('detail.html?project='+p.id)+'" data-id="'+p.id+'">'+img+'<div class="pjc-body"><div class="pjc-year'+(p.featured?' featured':'')+'">'+p.year+'</div>'
            +'<h3>'+esc(p.title)+'</h3><p>'+esc(p.description||'')+'</p>'
            +'<div class="pjc-tags">'+tags+'</div></div></a>';
    }).join('');
    // 클릭 → 팝업 (새 탭/휠클릭은 그대로 단독 페이지)
    el.querySelectorAll('.pjc').forEach(a=>a.addEventListener('click',e=>{
        if(e.metaKey||e.ctrlKey||e.shiftKey)return;
        e.preventDefault();
        openProject(+a.dataset.id,true);
    }));

    // 더보기 버튼: '전체'에서 대표 외 항목이 있을 때만
    const more=document.getElementById('pjMore');
    const hiddenCount=list.length-list.filter(p=>p.featured).length;
    if(pjState.kind==='all'&&list.filter(p=>p.featured).length&&hiddenCount>0){
        more.style.display='block';
        document.getElementById('pjMoreBtn').textContent=pjState.showAll
            ?t('대표 프로젝트만 보기 ↑')
            :t('전체 {n}개 보기 ↓',{n:list.length});
    }else{
        more.style.display='none';
    }
}
document.getElementById('pjMoreBtn').onclick=()=>{
    pjState.showAll=!pjState.showAll;
    renderProjects();
};

let heroTitles=[], heroTi=0;
function setHeroTitle(text,animate){
    const h=document.getElementById('heroTitle');
    const cube=h.querySelector('.cube');
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!cube||!animate||still){
        h.innerHTML='<span class="cube"></span>';
        const c=h.firstChild;
        heroTitles.forEach(t=>{
            const g=document.createElement('span');
            g.className='face ghost';
            g.setAttribute('aria-hidden','true');
            g.textContent=t;
            c.appendChild(g);
        });
        const f=document.createElement('span');
        f.className='face';
        f.textContent=text;
        c.appendChild(f);
        return;
    }
    const live=[...cube.querySelectorAll('.face:not(.ghost)')];
    const old=live[live.length-1];
    live.forEach(f=>{if(f!==old)f.remove();}); // 전환이 겹치면 이전 잔상 정리
    const nf=document.createElement('span');
    nf.className='face in';
    nf.textContent=text;
    cube.appendChild(nf);
    old.classList.remove('in');
    old.classList.add('out');
    nf.addEventListener('animationend',()=>{old.remove();nf.classList.remove('in');},{once:true});
}
function nextHeroTitle(){
    if(heroTitles.length<2)return;
    heroTi=(heroTi+1)%heroTitles.length;
    setHeroTitle(heroTitles[heroTi],true);
}

function renderSkills(groups){
    const skills=groups.flatMap(group=>group.tools);
    const middle=Math.ceil(skills.length/2);
    const rows=[skills.slice(0,middle), skills.slice(middle)];
    document.getElementById('skillsWrap').innerHTML=rows.map((row,i)=>{
        const items=row.map(skill=>'<span class="skt">'+esc(skill)+'</span>').join('');
        return '<div class="marquee-wrap reveal v"><div class="marquee-track'+(i?' marquee-reverse':'')+'">'
            +items+'<span class="skill-repeat" aria-hidden="true">'+items+'</span></div></div>';
    }).join('');
}

const indLinks=document.querySelectorAll('.page-ind a');
const sections=['hero','about','skills','exp','projects'];
const indEl=document.querySelector('.page-ind');
let hideTimer=null;
window.addEventListener('scroll',()=>{
    let curIdx=0;
    sections.forEach((id,i)=>{
        const el=document.getElementById(id);
        if(el&&el.getBoundingClientRect().top<=window.innerHeight*0.4) curIdx=i;
    });
    indLinks.forEach(a=>{
        const idx=+a.dataset.idx;
        const dist=Math.abs(idx-curIdx);
        a.classList.remove('active','near');
        if(dist===0) a.classList.add('active');
        else if(dist===1) a.classList.add('near');
    });
    indEl.classList.add('show');
    clearTimeout(hideTimer);
    hideTimer=setTimeout(()=>indEl.classList.remove('show'),1500);
});

const get = id => document.getElementById(id);
const drawer = get('drawerBg');
const modal = get('pjmBg');
const menu = get('menuBtn');
let returnFocus;

function setDrawer(open) {
    drawer.inert=!open;
    drawer.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    document.querySelector('.page').inert=open;
    indEl.inert=open;
    document.body.style.overflow=open?'hidden':'';
    if(open) drawer.querySelector('a').focus();
    else menu.focus({preventScroll:true});
}
menu.onclick=()=>setDrawer(true);
drawer.addEventListener('click',event=>{
    if(event.target===drawer||event.target.closest('a')) setDrawer(false);
});

function showRecord(kind,id,push){
    const item=detailRecord(kind,id);
    if(!item) return;
    const permalink=withLang('detail.html?'+kind+'='+id);
    fillDetail(item,{year:'dYear',title:'dTitle',description:'dDesc',tags:'dTags',body:'dContent'});
    get('dPermalink').href=permalink;
    returnFocus=document.activeElement;
    modal.classList.add('open');
    modal.scrollTop=0;
    document.body.style.overflow='hidden';
    get('pjmClose').focus({preventScroll:true});
    // Keep relative file previews usable on browsers that isolate file origins.
    if(push && location.protocol!=='file:') history.pushState({kind,id},'',permalink);
}
function openProject(id,push){showRecord('project',id,push);}
function openCareer(id,push){showRecord('career',id,push);}
function hideRecord(){
    modal.classList.remove('open');
    document.body.style.overflow='';
    returnFocus?.focus({preventScroll:true});
}
function dismissRecord(){
    hideRecord();
    if(history.state?.kind) history.back();
}
get('pjmClose').onclick=dismissRecord;
modal.addEventListener('click',event=>{if(event.target===modal) dismissRecord();});
window.addEventListener('popstate',event=>{
    if(event.state?.kind) showRecord(event.state.kind,event.state.id,false);
    else if(modal.classList.contains('open')) hideRecord();
});
document.addEventListener('keydown',event=>{
    const overlay = modal.classList.contains('open')?modal:drawer.classList.contains('open')?drawer:null;
    if(!overlay) {
        if(event.target.matches('.tl-clk')&&['Enter',' '].includes(event.key)){
            event.preventDefault();event.target.click();
        }
        return;
    }
    if(event.key==='Escape') {
        if(overlay===modal) dismissRecord(); else setDrawer(false);
    }
    if(event.key==='Tab'){
        const controls=[...overlay.querySelectorAll('button,a[href]')].filter(el=>el.getClientRects().length);
        const edge=event.shiftKey?controls[0]:controls.at(-1);
        if(document.activeElement===edge){
            event.preventDefault();
            (event.shiftKey?controls.at(-1):controls[0]).focus();
        }
    }
});
const facts = [
    ['이름',portfolio.profile.name],
    ['출생',portfolio.profile.birth],
    ['학력',portfolio.profile.education],
    ['전공',portfolio.profile.major+'\n'+portfolio.profile.specialization+t(' 심화전공')],
    ['대표경력',portfolio.experience.filter(item=>item.featured).map(item=>item.period+' · '+item.title+(item.advisor?t(' (지도교수 ')+item.advisor+')':''))],
    ['자격증',portfolio.certificates.map(item=>item.title).join('\n')],
    ['포지션',portfolio.profile.position]
];
for(const [key,value] of facts){
    const row=get('aboutTable').insertRow();
    if(key==='자격증') row.id='certificates';
    const label=document.createElement('th');
    label.scope='row';label.textContent=t(key);row.append(label);
    const cell=row.insertCell();
    if(key==='대표경력'){
        const list=document.createElement('ul');
        list.className='profile-careers';
        list.tabIndex=0;
        list.setAttribute('aria-label',t('대표경력'));
        for(const title of value){
            const item=document.createElement('li');
            item.textContent=title;
            list.append(item);
        }
        cell.append(list);
    }else{
        cell.textContent=value;
    }
}
heroTitles=portfolio.roles;
setHeroTitle(heroTitles[0],false);
get('heroDesc').textContent=portfolio.tagline;
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
setInterval(()=>{
    if(!reduceMotion.matches&&!document.hidden&&get('hero').getBoundingClientRect().bottom>0) nextHeroTitle();
},4800);
const totals=[new Date().getFullYear()-portfolio.startYear,projects.length,portfolio.experience.length];
document.querySelectorAll('.count').forEach((el,i)=>{
    el.dataset.target=totals[i];
    el.textContent=totals[i];
});
if(!reduceMotion.matches) startCounts();
renderSkills(portfolio.skills);
renderTimeline(careers);
renderProjects(projects);
applyI18n();
