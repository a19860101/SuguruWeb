// 新增影片時填入 YouTube video ID 或 playlist ID。標題可自行修改。
const videoLibrary=[
 {id:'pARU-HVBNMw',type:'video',category:'DaVinci Resolve',title:'用 Anim Curves 做出流暢自然的動畫',label:'Motion / Anim Curves'},
{id:'IWWm22m2lZo',type:'video',category:'DaVinci Resolve',title:'流行的網格轉場',label:'Tutorial'},
 {id:'aaDQVQWEMVw',type:'video',category:'DaVinci Resolve',title:'DaVinci Resolve 教學 01',label:'Motion / Editing'},
 {id:'MC9taYTa4VE',type:'video',category:'DaVinci Resolve',title:'DaVinci Resolve 教學 02',label:'Creative / Tutorial'},
 {id:'PL9CS3JVs8W0M2PuL9dvNovcHoRqLvKlPz',type:'playlist',category:'DaVinci Resolve',title:'DaVinci Resolve 教學播放清單',label:'Learning / Playlist'}
];
const videoCategories=['Python','AI & Automation','DaVinci Resolve'];
function youtubeUrl(v){return v.type==='playlist'?'https://www.youtube.com/playlist?list='+encodeURIComponent(v.id):'https://www.youtube.com/watch?v='+encodeURIComponent(v.id)}
function embedUrl(v){return v.type==='playlist'?'https://www.youtube-nocookie.com/embed/videoseries?list='+encodeURIComponent(v.id):'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(v.id)}
function videoThumbnail(v){const box=document.createElement('div');box.className='video-art video-thumb';const label=document.createElement('span');label.textContent=v.label+' ↗';box.append(label);if(v.type==='video'){const img=document.createElement('img');img.src='https://i.ytimg.com/vi/'+encodeURIComponent(v.id)+'/hqdefault.jpg';img.alt='';img.loading='lazy';img.onerror=()=>img.remove();box.append(img)}const play=document.createElement('span');play.className='play-mark';play.textContent=v.type==='playlist'?'☰':'▶';box.append(play);return box}
