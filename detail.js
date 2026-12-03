const query = new URLSearchParams(location.search);
const kind = query.has('project') ? 'project' : 'career';
const record = detailRecord(kind,Number(query.get(kind)));
const back = document.getElementById('back');
back.href = 'index.html#'+(kind==='project'?'projects':'exp');
back.textContent = kind==='project'?'← 프로젝트 목록':'← 경력 목록';
if(record) {
  document.title=record.title+' — Shsecond';
  fillDetail(record,{year:'year',title:'title',description:'description',tags:'tags',body:'text'});
} else {
  document.getElementById('title').textContent='해당 기록을 찾을 수 없습니다.';
}
