const id=Number(new URLSearchParams(location.search).get('id') ?? 0);
const group=new URLSearchParams(location.search).get('group');
const found=courses.findIndex(c=>c.id===group);
const i=group?(found>=0?found:0):(Number.isInteger(id)&&id>=0&&id<courses.length?id:0);
const c=courses[i];
const $=s=>document.querySelector(s);
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
document.title=c.title+' — Suguru.';
$('#category').textContent=c.tag;$('#course-title').textContent=c.title;$('#course-desc').textContent=c.desc;$('#year').textContent=new Date().getFullYear();
courses.forEach((course,index)=>{const a=el('a','course-link',course.title);a.href='course.html?id='+index+'&group='+encodeURIComponent(course.id);if(index===i)a.setAttribute('aria-current','page');$('#course-nav').append(a)});
function render(filter='all'){
 const list=$('#lessons');list.replaceChildren();
 c.items.forEach(([title,type,url],index)=>{
 if(filter!=='all'&&type!==filter)return;
 const row=el('article','lesson'),number=el('span','lesson-number',String(index+1).padStart(2,'0')),body=el('div','lesson-title');
 body.append(el('small','',type),el('h3','',title));
 const action=el(url?'a':'span',url?'lesson-open':'pending',url?'開啟資源 ↗':'準備中');
 if(url)action.href=/\.md$/i.test(url)?'reader.html?course='+i+'&group='+encodeURIComponent(c.id)+'&lesson='+index+'&resource='+encodeURIComponent(url):type==='簡報'&&/\.html?$/i.test(url)?'presentation.html?course='+i+'&group='+encodeURIComponent(c.id)+'&lesson='+index+'&resource='+encodeURIComponent(url):url;
 row.append(number,body,action);list.append(row);
 });
 if(!list.children.length)list.append(el('p','pending','此分類目前沒有資源。'));
}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));render(b.dataset.filter)});
render();
