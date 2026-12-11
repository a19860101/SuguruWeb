// 搜尋索引由既有課程與影音清單即時建立，不需額外維護。
const types=['全部','課程','講義','筆記','簡報','影片','播放清單'];
function buildIndex(courseData,videoData){
 const result=[];
 courseData.forEach((c,i)=>{
  result.push({title:c.title,type:'課程',category:c.title,description:c.desc,url:'course.html?id='+i+'&group='+encodeURIComponent(c.id),ready:true});
  c.items.forEach(([title,type,path],j)=>{
   let url='course.html?id='+i+'&group='+encodeURIComponent(c.id);
   if(path)url=/\.md$/i.test(path)?'reader.html?course='+i+'&group='+encodeURIComponent(c.id)+'&lesson='+j+'&resource='+encodeURIComponent(path):type==='簡報'&&/\.html?$/i.test(path)?'presentation.html?course='+i+'&group='+encodeURIComponent(c.id)+'&lesson='+j+'&resource='+encodeURIComponent(path):path;
   result.push({title,type,category:c.title,description:c.desc,url,ready:!!path});
  });
 });
 videoData.forEach(v=>result.push({title:v.title,type:v.type==='playlist'?'播放清單':'影片',category:v.category,description:v.label,url:'videos.html?id='+encodeURIComponent(v.id),ready:true}));
 return result;
}
const normalize=s=>String(s).normalize('NFKC').toLowerCase().trim();
function searchIndex(index,query,type='全部'){
 const words=normalize(query).split(/\s+/).filter(Boolean);
 return index.filter(x=>(type==='全部'||x.type===type)&&words.every(w=>normalize([x.title,x.category,x.description,x.type].join(' ')).includes(w))).map((x,i)=>({x,i,score:words.reduce((n,w)=>n+(normalize(x.title).includes(w)?3:0)+(normalize(x.category).includes(w)?1:0),0)})).sort((a,b)=>b.score-a.score||a.i-b.i).map(x=>x.x);
}
if(typeof module!=='undefined')module.exports={buildIndex,searchIndex};
if(typeof document!=='undefined'){
 const $=s=>document.querySelector(s),index=buildIndex(courses,videoLibrary),params=new URLSearchParams(location.search);
 let type=types.includes(params.get('type'))?params.get('type'):'全部';
 const input=$('#query');input.value=params.get('q')||'';
 function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
 function updateURL(){const q=new URLSearchParams();if(input.value.trim())q.set('q',input.value.trim());if(type!=='全部')q.set('type',type);try{history.replaceState(null,'',location.pathname+(q.size?'?'+q:''))}catch{}}
 const filters=$('#search-filters');
 types.forEach(t=>{const b=el('button','',t);b.type='button';b.dataset.type=t;b.onclick=()=>{type=t;render()};filters.append(b)});
 function render(){
  const results=searchIndex(index,input.value,type),list=$('#search-results');list.replaceChildren();
  filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===type)));
  $('#search-count').textContent='找到 '+results.length+' 項資源';
  results.forEach(r=>{const row=el('article','search-result'),body=el('div','search-result-body'),a=el('a','search-title',r.title);a.href=r.url;body.append(el('small','label',r.category+' / '+r.type),a,el('p','',r.description));const action=el('a','search-open',r.ready?'開啟 ↗':'查看課程 ↗');action.href=r.url;const status=el('div','search-result-end');if(!r.ready)status.append(el('span','pending','教材準備中'));status.append(action);row.append(body,status);list.append(row)});
  if(!results.length){const empty=el('div','search-empty');empty.append(el('h2','','找不到相關資源'),el('p','','試著更換關鍵字，或取消類型篩選。'));const reset=el('button','slide-action','清除搜尋');reset.onclick=()=>{input.value='';type='全部';render();input.focus()};empty.append(reset);list.append(empty)}
  updateURL();
 }
 input.addEventListener('input',render);$('#search-form').onsubmit=e=>{e.preventDefault();render()};render();
}
