import { videoLibrary, videoCategories, youtubeUrl, embedUrl, videoThumbnail } from './videos-data.js';
const $=s=>document.querySelector(s);
let category='全部',kind='全部';
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function filters(target,values,get,set){const parent=$(target);parent.replaceChildren();values.forEach(value=>{const b=el('button','',value);b.type='button';b.setAttribute('aria-pressed',String(get()===value));b.onclick=()=>{set(value);render()};parent.append(b)})}
function play(v,scroll=true){const iframe=el('iframe');iframe.title=v.title;iframe.src=embedUrl(v);iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';$('#watch-stage').replaceChildren(iframe);$('#watch-title').textContent=v.title;$('#youtube-link').href=youtubeUrl(v);$('#watch-player').hidden=false;$('#watch-status').textContent='';if(scroll)$('#watch-player').scrollIntoView({behavior:'auto',block:'start'});history.replaceState(null,'','?id='+encodeURIComponent(v.id))}
function render(){
 filters('#video-filters',['全部',...videoCategories],()=>category,v=>category=v);
 filters('#type-filters',['全部','單支影片','播放清單'],()=>kind,v=>kind=v);
 const result=videoLibrary.filter(v=>(category==='全部'||v.category===category)&&(kind==='全部'||(kind==='單支影片'?v.type==='video':v.type==='playlist')));
 const list=$('#watch-list');list.replaceChildren();$('#video-count').textContent=result.length+' 項影音資源';
 result.forEach(v=>{const card=el('article','watch-card'),b=el('button','watch-card-button');b.type='button';b.append(videoThumbnail(v),el('small','watch-tag',v.category+' / '+(v.type==='playlist'?'播放清單':'影片')),el('h3','',v.title));b.onclick=()=>play(v);const link=el('a','watch-external','YouTube ↗');link.href=youtubeUrl(v);link.target='_blank';link.rel='noopener noreferrer';card.append(b,link);list.append(card)});
 if(!result.length)list.append(el('p','pending','此分類尚未新增影片。'));
}
$('#close-player').onclick=()=>{$('#watch-stage').replaceChildren();$('#watch-player').hidden=true;history.replaceState(null,'',location.pathname)};
$('#watch-fullscreen').onclick=async()=>{try{await $('#watch-stage').requestFullscreen()}catch{$('#watch-status').textContent='此瀏覽器無法全螢幕，請另開 YouTube。'}};
render();
const initial=videoLibrary.find(v=>v.id===new URLSearchParams(location.search).get('id'));if(initial)play(initial,false);
