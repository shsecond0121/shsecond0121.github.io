const query = new URLSearchParams(location.search);
const kind = query.has('project') ? 'project' : 'career';
const record = detailRecord(kind,Number(query.get(kind)));
const back = document.getElementById('back');
back.href = withLang('index.html')+'#'+(kind==='project'?'projects':'exp');
document.querySelectorAll('a[href="index.html"]').forEach(function(a){a.href=withLang('index.html');});
back.textContent = t(kind==='project'?'← 프로젝트 목록':'← 경력 목록');
if(record) {
  document.title=record.title+' — Shsecond';
  fillDetail(record,{year:'year',title:'title',description:'description',tags:'tags',body:'text'});
} else {
  document.getElementById('title').textContent=t('해당 기록을 찾을 수 없습니다.');
}
applyI18n();
