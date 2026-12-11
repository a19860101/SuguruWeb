const $=s=>document.querySelector(s);
const p=new URLSearchParams(location.search);let ci=Number(p.get('course')??0),li=Number(p.get('lesson')??2);
const group=p.get('group');
if(group)ci=courses.findIndex(c=>c.id===group);
const requested=p.get('resource');
const item=requested?courses[ci]?.items?.find(x=>x[2]===requested):courses[ci]?.items?.[li];
$('#slide-back').href='course.html?id='+(courses[ci]?ci:0)+'&group='+encodeURIComponent(courses[ci]?.id||courses[0].id);
const status=s=>$('#slide-status').textContent=s;
const stage=$('#slide-stage'),frame=$('#slide-frame');
function init(){
 if(!item||item[1]!=='簡報'||!item[2]){status('此簡報尚未上架。');return}
 const path=item[2];
 // Only explicitly registered, relative HTML presentations under slides/.
 if(!path.startsWith('slides/')||!/\.html?$/i.test(path)||path.split('/').some(x=>x==='..'||x==='.')||path.includes('\\')){status('簡報路徑不符合規範。');return}
 const safePath=path.split('/').map(encodeURIComponent).join('/');
 $('#slide-title').textContent=item[0];document.title=item[0]+' — Suguru.';
 frame.src=safePath;stage.hidden=false;
 for(const sel of ['#original','#download']){$(sel).href=safePath;$(sel).hidden=false}
 $('#fullscreen').disabled=false;status('簡報閱讀模式');
}
$('#fullscreen').onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}try{await stage.requestFullscreen()}catch{status('此瀏覽器不支援全螢幕，請使用另開簡報。')}};
document.addEventListener('fullscreenchange',()=>{$('#fullscreen').textContent=document.fullscreenElement?'退出全螢幕':'全螢幕播放 ⛶'});
init();
