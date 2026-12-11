const $=s=>document.querySelector(s);
const params=new URLSearchParams(location.search);
let ci=Number(params.get('course')??0),li=Number(params.get('lesson')??0);
const group=params.get('group');
if(group)ci=courses.findIndex(c=>c.id===group);
const requested=params.get('resource');
const item=requested?courses[ci]?.items?.find(x=>x[2]===requested):courses[ci]?.items?.[li];
const path=item?.[2]||'';
let currentText='',currentName='note.md',objectUrls=[];
$('#reader-back').href='course.html?id='+ (courses[ci]?ci:0)+'&group='+encodeURIComponent(courses[ci]?.id||courses[0].id);
function status(message){$('#reader-status').textContent=message}
function render(text,name,base){
 currentText=text;currentName=name;$('#download-note').disabled=false;
 // Obsidian YAML metadata and simple callouts.
 const front=text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
 const title=front?.[1].match(/^title:\s*(.+)$/m)?.[1]||text.match(/^#\s+(.+)$/m)?.[1]||name.replace(/\.md$/i,'');
 $('#reader-title').textContent=title;document.title=title+' — Suguru.';
 let body=front?text.slice(front[0].length):text;
 const note=$('#note');note.replaceChildren();$('#toc').replaceChildren();
 if(!window.marked||!window.DOMPurify){const pre=document.createElement('pre');pre.textContent=body;note.append(pre);status('Markdown 元件尚未載入，先顯示原始文字。請確認網路連線。');return}
 // Raw HTML is sanitized before display.
 note.innerHTML=DOMPurify.sanitize(marked.parse(body,{gfm:true,breaks:false}),{USE_PROFILES:{html:true},FORBID_TAGS:['style','form','iframe'],FORBID_ATTR:['style','id','name']});
 // Obsidian callout marker.
 note.querySelectorAll('blockquote').forEach(b=>{const p=b.querySelector('p');if(!p)return;const m=p.textContent.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/i);if(m)b.classList.add('callout')});
 note.querySelectorAll('a[href],img[src]').forEach(n=>{
 const attr=n.tagName==='IMG'?'src':'href',v=n.getAttribute(attr);
 if(!v||v.startsWith('#'))return;
 try{const u=new URL(v,base||location.href);if(['http:','https:','file:'].includes(u.protocol)&&(!u.protocol.startsWith('file')||location.protocol==='file:'))n.setAttribute(attr,u.href);else n.removeAttribute(attr)}catch{n.removeAttribute(attr)}
 });
 note.querySelectorAll('h1,h2,h3,h4').forEach((h,i)=>{if(i===0&&h.tagName==='H1'){h.remove();return}h.id='heading-'+i;const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;a.className='toc-'+h.tagName.toLowerCase();$('#toc').append(a)});
 note.querySelectorAll('pre code').forEach(code=>{if(window.hljs)try{hljs.highlightElement(code)}catch{}const b=document.createElement('button');b.className='copy-code';b.textContent='複製';b.onclick=async()=>{try{await navigator.clipboard.writeText(code.textContent);b.textContent='已複製'}catch{b.textContent='請手動選取複製'}};code.parentElement.prepend(b)});
 status('閱讀模式 · '+name);
}
$('#local-note').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{render(await f.text(),f.name,null);status('本機預覽 · '+f.name+'（相對圖片需透過網站載入）')}catch{status('無法讀取檔案')}};
$('#download-note').onclick=()=>{const u=URL.createObjectURL(new Blob([currentText],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=currentName;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('#print-note').onclick=()=>window.print();
(async()=>{if(!/\.md$/i.test(path)){status('請選擇 Markdown 教材或開啟本機筆記。');return}if(location.protocol==='file:'&&path==='notes/python-basics.md'){render(sampleNote,'python-basics.md',new URL(path.split('/').map(encodeURIComponent).join('/'),location.href));return}try{const u=new URL(path.split('/').map(encodeURIComponent).join('/'),location.href);if(u.origin!==location.origin)throw Error();const r=await fetch(u);if(!r.ok)throw Error();render(await r.text(),path.split('/').pop(),u)}catch{status('無法載入筆記。若直接開啟 HTML，請使用「開啟本機 Markdown」，或啟動本機伺服器。')}})();
