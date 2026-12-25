import { searchIndex } from './src/search-index.js';

const types = ['全部', '文章', '教學影片'];
const $ = selector => document.querySelector(selector);
const index = JSON.parse($('#find').dataset.index);
const params = new URLSearchParams(location.search);
 let type=types.includes(params.get('type'))?params.get('type'):'全部';
 const input=$('#query');input.value=params.get('q')||'';
 function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
 function updateURL(){const q=new URLSearchParams();if(input.value.trim())q.set('q',input.value.trim());if(type!=='全部')q.set('type',type);try{history.replaceState(null,'',location.pathname+(q.size?'?'+q:''))}catch{}}
 const filters=$('#search-filters');
 types.forEach(t=>{const b=el('button','',t);b.type='button';b.dataset.type=t;b.onclick=()=>{type=t;render()};filters.append(b)});
 function render(){
  const results=searchIndex(index,input.value,type),list=$('#search-results');list.replaceChildren();
  filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===type)));
  $('#search-count').textContent='找到 '+results.length+' 筆結果';
  results.forEach(r=>{const row=el('article','search-result'),body=el('div','search-result-body'),a=el('a','search-title',r.title);a.href=r.url;body.append(el('small','label',r.type),a);const action=el('a','search-open','開啟');action.href=r.url;const status=el('div','search-result-end');status.append(action);row.append(body,status);list.append(row)});
  if(!results.length){const empty=el('div','search-empty');empty.append(el('h2','','找不到符合的標題'),el('p','','試著更換關鍵字，或取消類型篩選。'));const reset=el('button','slide-action','清除搜尋');reset.onclick=()=>{input.value='';type='全部';render();input.focus()};empty.append(reset);list.append(empty)}
  updateURL();
 }
 input.addEventListener('input',render);$('#search-form').onsubmit=e=>{e.preventDefault();render()};render();
