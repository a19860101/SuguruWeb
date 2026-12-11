// 編輯此處即可新增資料，第三欄填入實際講義、筆記或簡報路徑。
const updates=[['PYTHON','Pandas 資料整理與分析',0],['AI','認識 API 與自動化流程',1],['RESOLVE','DaVinci Resolve 影像創作',2]];
const $=s=>document.querySelector(s);
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function openCourse(i){location.href='course.html?id='+i+'&group='+encodeURIComponent(courses[i].id)}
courses.forEach((c,i)=>{const b=el('button','course'),bottom=el('span','bottom');bottom.append(el('span','','講義・筆記・簡報'),el('span','arrow','↗'));b.append(el('span','num',c.tag),el('h3','',c.title),el('p','',c.desc),bottom);b.onclick=()=>openCourse(i);$('#courses').append(b)});
videoLibrary.slice(0,3).forEach(v=>{const a=el('a','video');a.href='videos.html?id='+encodeURIComponent(v.id);a.append(videoThumbnail(v),el('h3','',v.title));$('#videos-list').append(a)});
updates.forEach(([tag,title,i])=>{const r=el('div','entry'),b=el('button','',title);b.onclick=()=>openCourse(i);r.append(el('span','',tag),b,el('span','','↗'));$('#updates').append(r)});
$('#year').textContent=new Date().getFullYear();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');ob.unobserve(e.target)}}),{threshold:.05});document.body.classList.add('motion');document.querySelectorAll('.resources,.section').forEach(n=>ob.observe(n))}
