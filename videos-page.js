import { videoLibrary, videoCategories, youtubeUrl, embedUrl } from './videos-data.js';

const $ = selector => document.querySelector(selector);
const cards = [...document.querySelectorAll('[data-video]')];
let category = '全部', kind = '全部';

function filterButtons(target, labels, select) {
  const buttons = labels.map(label => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed', String(label === '全部'));
    button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      select(label);
      update();
    };
    return button;
  });
  $(target).replaceChildren(...buttons);
}

function update() {
  for (const card of cards) {
    const label = card.dataset.kind === 'video' ? '單支影片' : '播放清單';
    card.hidden = (category !== '全部' && category !== card.dataset.category) ||
      (kind !== '全部' && kind !== label);
  }
  const count = cards.filter(c => !c.hidden).length;
  $('#video-count').textContent = count + ' 項影音資源';
  $('#watch-list .pending').hidden = count > 0;
}

function play(video, scroll = true) {
  const iframe = document.createElement('iframe');
  iframe.title = video.title;
  iframe.src = embedUrl(video);
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  $('#watch-stage').replaceChildren(iframe);
  $('#watch-title').textContent = video.title;
  $('#youtube-link').href = youtubeUrl(video);
  $('#watch-player').hidden = false;
  $('#watch-status').textContent = '';
  if (scroll) $('#watch-player').scrollIntoView({ block: 'start' });
  history.replaceState(null, '', '?id=' + encodeURIComponent(video.id));
}

for (const card of cards) {
  card.querySelector('a.card').onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    play(videoLibrary.find(v => v.id === card.dataset.video));
  };
}
$('#close-player').onclick = () => {
  $('#watch-stage').replaceChildren();
  $('#watch-player').hidden = true;
  history.replaceState(null, '', location.pathname);
};
$('#watch-fullscreen').onclick = async () => {
  try { await $('#watch-stage').requestFullscreen(); }
  catch { $('#watch-status').textContent = '此瀏覽器無法全螢幕，請另開 YouTube。'; }
};

const categories = new Set([...videoCategories, ...videoLibrary.map(v => v.category)]);
filterButtons('#video-filters', ['全部', ...categories], value => { category = value; });
filterButtons('#type-filters', ['全部', '單支影片', '播放清單'], value => { kind = value; });
update();
const initial = videoLibrary.find(v => v.id === new URLSearchParams(location.search).get('id'));
if (initial) play(initial, false);
