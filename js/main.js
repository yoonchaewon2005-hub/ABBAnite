{
/* ───── 여기만 고치면 되는 설정 ───── */
// 푸터 SNS 버튼 주소. 지금은 ABBA 공식 계정입니다. 비워 두면 '준비 중' 안내가 나옵니다.
const SNS = {
  Instagram: 'https://www.instagram.com/abba/',
  YouTube: 'https://www.youtube.com/channel/UCYPs4y5esNqx6ax1CxZws6Q',
  Spotify: 'https://open.spotify.com/artist/0LcJLqbBmaGUft1e9Mm8HV',
  X: 'https://x.com/ABBA',
};

const SERVICES = [
  ['youtube', 'ic-youtube', 'watch', 'https://www.youtube.com/results?search_query=ABBA'],
  ['spotify', 'ic-spotify', 'play', 'https://open.spotify.com/search/ABBA'],
  ['youtube music', 'ic-youtube-music', 'play', 'https://music.youtube.com/search?q=ABBA'],
  ['melon music', 'ic-melon', 'play', 'https://www.melon.com/search/total/index.htm?q=ABBA'],
  ['apple music', 'ic-apple', 'play', 'https://music.apple.com/kr/search?term=ABBA'],
  ['genie music', 'ic-genie', 'play', 'https://www.genie.co.kr/search/searchMain?query=ABBA'],
];

// disc: LP 위치(top/bottom), h/m/s: 제목·정보·이야기의 시안 좌표
const SONGS = [
  {t: 'Dancing Queen', img: 'dancing-queen', y: 1976, album: 'Arrival', g: 'Disco, Pop', disc: 'top', size: 45, h: 362, m: [42, 455], s: [261, 545, 290],
    story: 'ABBA를 대표하는 디스코 넘버,<br>젊음과 자유를 상징하는 명곡'},
  {t: 'Mamma Mia!', img: 'mamma-mia', y: 1975, album: 'ABBA', g: 'Pop Rock', disc: 'bottom', h: 24, m: [51, 127], s: [249, 217, 300], star: 1,
    story: '경쾌하고 중독적인 멜로디로<br>사랑의 설렘과 혼란을 노래한 곡'},
  {t: 'Waterloo', img: 'waterloo', y: 1974, album: 'Waterloo', g: 'Glam Rock', disc: 'top', h: 362, m: [31, 438], s: [233, 528, 326],
    story: '사랑의 항복을 전쟁에 빗댄 경쾌한 러브송으로, 유로비전 우승과 함께 ABBA를 세계적 무대로 이끈 대표곡'},
  {t: 'I Have a Dream', img: 'i-have-a-dream', y: 1979, album: 'Voulez-Vous', g: 'Pop Ballad', disc: 'bottom', size: 50, h: 20, m: [51, 127], s: [281, 217, 275], star: 1,
    story: '희망과 위로의 메시지를 담은<br>감성적인 발라드'},
  {t: 'Honey, Honey', img: 'honey-honey', y: 1974, album: 'Waterloo', g: 'Bubblegum Pop', disc: 'top', size: 52, h: 368, m: [44, 448], s: [233, 583, 310], star: 'up',
    story: '풋풋하고 달콤한 사랑 고백을 담은 초기 히트곡'},
];

const GOODS = [
  ['ABBA Star Metal Badge Set', 'badge', 'Hot Pink / Violet Black', '12,000w', 'ABBA의 시그니처 컬러와 라인 그래픽을 담은 메탈 뱃지 세트입니다. 핫핑크와 바이올렛 블랙 두 가지 옵션으로, 가방·파우치 등에 자연스럽게 매치하기 좋습니다. 미니멀한 사이즈로 일상적인 아이템에도 부담 없이 조합할 수 있는 점이 특징입니다.'],
  ['Mamma Mug', 'mug', 'White', '28,000w', '아침에 커피 한 잔을 들며 ABBA의 에너지를 떠올릴 수 있는 감성 머그입니다. 부드러운 화이트 톤과 멤버들의 시그니처 포즈가 하루의 기운을 가볍게 끌어올려줘요. 아침 루틴을 조금 더 즐겁게 만들어주는 데일리 아이템입니다.'],
  ['Dancing Queen Vintage Tee', 'tee', 'Black / White', '38,000w', 'ABBA의 대표 사진을 빈티지하게 재해석한 그래픽 티셔츠입니다. 화이트·블랙 두 가지 컬러로 제공되어 취향과 분위기에 맞게 선택이 가능합니다. 공연, 일상, 여행 어디서든 ABBA의 에너지를 표현할 수 있는 아이템입니다. ABBA 팬뿐 아니라 레트로 무드를 좋아하는 누구에게나 매력적으로 다가갑니다.'],
];

// 굿즈 프레임 선과 보석 위치 (시안 px)
const FRAMES = {
  badge: {w: 683, h: 687, d: 'M0 341V0H425M654 0H683V687H0V575', gems: [['heart', 447, -23], ['star', 516, -23], ['star', 586, -22], ['heart', -22, 369], ['heart', -22, 439], ['star', -22, 509]]},
  mug: {w: 649, h: 642, d: 'M38 642H0V0H649V385M258 642H649V608', gems: [['heart', 627, 407], ['heart', 627, 477], ['star', 627, 547], ['heart', 59, 619], ['star', 128, 619], ['star', 198, 620]]},
  tee: {w: 1222, h: 821, d: 'M0 432V0H1222V48M1222 282V821H0V678', gems: [['star', 1199, 71], ['heart', 1201, 140], ['heart', 1201, 210], ['heart', -22, 471], ['heart', -22, 541], ['star', -22, 611]]},
};

// 좌석 구역: 이름, x, y, w, h, 색 (배치도 729×357 기준)
const ZONES = [['A', 118, 94, 146, 66, '#7f15ac'], ['B', 291, 94, 146, 66, '#7f15ac'], ['C', 464, 94, 146, 66, '#7f15ac'], ['D', 118, 176, 146, 181, '#a174b4'], ['E', 291, 176, 146, 181, '#a174b4'], ['F', 464, 176, 146, 181, '#a174b4'], ['G', 0, 0, 91, 357, '#67576e'], ['H', 637, 0, 91, 357, '#67576e']];

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const k = n => `calc(${n}*var(--k))`;

/* ───── 목록 그리기 ───── */
$('#marquee').innerHTML = '<span>ABBAnite!<img src="assets/led-star.webp" alt=""></span>'.repeat(16);

$('#sns').innerHTML = Object.entries(SNS).map(([n, u]) => u ? `<a href="${u}" target="_blank" rel="noopener">${n}</a>` : `<button type="button">${n}</button>`).join('');
$$('#sns button').forEach(b => b.onclick = () => toast(`${b.textContent} 채널은 준비 중이에요`));

$('#services').innerHTML = SERVICES.map(([n, i, a, u]) => `<li><img src="assets/${i}.webp" width="107" height="107" alt=""><span>${n}</span><a href="${u}" target="_blank" rel="noopener" aria-label="${n}에서 ABBA ${a}">${a}</a></li>`).join('');

$('#cards').innerHTML = SONGS.map(s => `<article class="card">
  <div class="sleeve" style="top:${k(s.disc === 'top' ? 0 : 384)}"><button class="lp" type="button" aria-pressed="false" aria-label="${s.t} LP 돌리기"><img src="assets/lp-${s.img}.webp" width="329" height="329" alt="" draggable="false"></button></div>
  <h2 style="top:${k(s.h)}${s.size ? `;font-size:${k(s.size)}` : ''}">${s.t}</h2>
  <p class="meta" style="left:${k(s.m[0])};top:${k(s.m[1])}"><span><i>Release</i>${s.y}</span><span><i>Album</i>${s.album}</span><span><i>Genre</i>${s.g}</span></p>
  <p class="song" style="left:${k(s.s[0])};top:${k(s.s[1])};width:${k(s.s[2])}"><i>Song Story</i>${s.story}</p>
  <img class="gh" src="assets/gem-heart.webp" alt="">${s.star ? `<img class="gs" src="assets/gem-star.webp" alt=""${s.star === 'up' ? ` style="bottom:auto;top:${k(29)}"` : ''}>` : ''}
</article>`).join('');

$('#glist').innerHTML = GOODS.map(([n, i, c, p, t], x) => `<article class="item"><p class="no">00${x + 1}</p>
  <button type="button" aria-label="${n} 가까이 보기"><img src="assets/${i}.webp" alt="${n}"><img src="assets/${i}-hover.webp" alt=""></button>
  <h2>${n}</h2><p class="price"><span>${c}</span><b>${p}</b></p><p class="txt">${t}</p></article>`).join('');

/* ───── 화면 전환 (#main · #music · #goods, 메인 안의 #concert · #items) ───── */
const poster = $('#poster'), detail = $('#detail');
function route() {
  const h = location.hash.slice(1), v = h === 'music' || h === 'goods' ? h : 'main';
  $$('.view').forEach(e => e.hidden = e.id !== 'view-' + v);
  [poster, detail].forEach(d => d.open && d.close());
  $$('.lp').forEach(b => b.setAttribute('aria-pressed', false));
  const to = v === 'main' && h && h !== 'main' && document.getElementById(h);
  if (to) to.scrollIntoView({behavior: calm ? 'auto' : 'smooth'});
  else scrollTo({top: 0, behavior: 'instant'});
  if (v === 'music') arrows();
}
addEventListener('hashchange', route);
// 이미 같은 주소일 때도 메뉴가 다시 이동하도록
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
});

/* ───── 팝업 ───── */
$('.getticket').onclick = () => { poster.close(); sparkle(innerWidth / 2, innerHeight / 2, 16); };
$('.x').onclick = () => detail.close();
[poster, detail].forEach(d => d.addEventListener('click', e => e.target === d && d.close()));
detail.addEventListener('close', () => $('#disc').setAttribute('aria-pressed', false));
$('#ticket').onclick = () => { drawMap(); detail.showModal(); };

/* ───── 좌석 선택 ───── */
let seat = {z: 'B', r: 1, n: 3}, picked = false;
const map = $('#map');
function message() {
  $('#seatmsg').innerHTML = `고객님께서 ${picked ? '선택하신' : '예매하신'} 좌석은 <b>${seat.z}구역 ${seat.r}열 ${seat.n}번</b>입니다.<br>${picked ? '공연장에서 만나요!' : '구역을 눌러 다른 좌석도 골라보세요.'}`;
}
function drawMap() {
  map.classList.remove('pick');
  const box = (x, y, w, h) => `left:${x / 7.29}%;top:${y / 3.57}%;width:${w / 7.29}%;height:${h / 3.57}%`;
  map.innerHTML = `<div class="stage" style="${box(239, 0, 252, 72)}">STAGE</div>` + ZONES.map(([n, x, y, w, h, c]) => `<button type="button" class="zone${n === seat.z ? ' sel' : ''}" data-z="${n}" aria-label="${n}구역" style="${box(x, y, w, h)};background:${c}">${n}</button>`).join('');
  message();
}
function drawRows(z) {
  map.classList.add('pick');
  map.innerHTML = `<div class="rows"><header><span>${z}구역</span><button type="button" data-back>구역 다시 선택</button></header>` + [1, 2, 3].map(r => `<div class="row"><span>${r}열</span>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button type="button" data-r="${r}" data-n="${n}" aria-label="${r}열 ${n}번"${seat.z === z && seat.r === r && seat.n === n ? ' class="sel"' : ''}>${n}</button>`).join('')}</div>`).join('') + '</div>';
  map.dataset.zone = z;
  $('[data-back]').focus({preventScroll: true});
}
map.onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.z) drawRows(b.dataset.z);
  else if ('back' in b.dataset) drawMap();
  else {
    seat = {z: map.dataset.zone, r: +b.dataset.r, n: +b.dataset.n}; picked = true;
    $$('.row .sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
    message();
    const q = b.getBoundingClientRect(); sparkle(q.x + q.width / 2, q.y + q.height / 2, 8, detail);
  }
};

/* ───── 누르면 돌아가는 디스크 / 뒤집히는 사진 ───── */
const toggle = b => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
$('#disc').onclick = e => toggle(e.currentTarget);
$$('.lp').forEach(b => b.onclick = () => {
  if (moved) return;
  $$('.lp').forEach(o => o !== b && o.setAttribute('aria-pressed', false)); toggle(b);
});
$$('.story').forEach(b => b.onclick = () => b.setAttribute('aria-expanded', b.classList.toggle('on')));
$$('.story').forEach(b => b.onpointerleave = e => { if (e.pointerType === 'mouse') { b.classList.remove('on'); b.setAttribute('aria-expanded', false); } });
$$('.item button').forEach(b => b.onclick = () => b.classList.toggle('on'));
$$('.item button').forEach(b => b.onpointerleave = e => e.pointerType === 'mouse' && b.classList.remove('on'));

/* ───── 노래 카드 넘기기 ───── */
const cards = $('#cards');
let moved = false, grab = null;
const step = d => cards.scrollBy({left: d * (cards.children[1].offsetLeft - cards.children[0].offsetLeft), behavior: calm ? 'auto' : 'smooth'});
function arrows() {
  $('#prev').disabled = cards.scrollLeft < 8;
  $('#next').disabled = cards.scrollLeft > cards.scrollWidth - cards.clientWidth - 8;
}
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
cards.addEventListener('scroll', arrows, {passive: true});
addEventListener('resize', arrows);
cards.onkeydown = e => { const d = {ArrowLeft: -1, ArrowRight: 1}[e.key]; if (d) { e.preventDefault(); step(d); } };
cards.onpointerdown = e => { moved = false; if (e.pointerType === 'mouse') grab = {x: e.clientX, s: cards.scrollLeft}; };
addEventListener('pointermove', e => {
  if (!grab) return;
  if (Math.abs(e.clientX - grab.x) > 6) { moved = true; cards.classList.add('grab'); }
  if (moved) cards.scrollLeft = grab.s - (e.clientX - grab.x);
});
addEventListener('pointerup', () => {
  if (!grab) return;
  grab = null; cards.classList.remove('grab');
  if (moved) setTimeout(() => moved = false, 0);
});

/* ───── 드래그하는 보석: 놓으면 제자리로 돌아오며 하트 ↔ 별 ───── */
$$('.frame').forEach(f => {
  const c = FRAMES[f.dataset.frame];
  f.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 ${c.w} ${c.h}" preserveAspectRatio="none" aria-hidden="true"><path d="${c.d}"/></svg>` +
    c.gems.map(([g, x, y]) => `<span class="gem" data-g="${g}" style="left:${x / c.w * 100}%;top:${y / c.h * 100}%;width:max(${45 / c.w * 100}%,17px)"><img src="assets/gem-${g}.webp" alt="" draggable="false"></span>`).join(''));
});
$$('.gem').forEach(g => {
  let s = null;
  g.onpointerdown = e => { s = {x: e.clientX, y: e.clientY}; g.setPointerCapture(e.pointerId); g.classList.add('drag'); };
  g.onpointermove = e => { if (s) g.style.transform = `translate(${e.clientX - s.x}px,${e.clientY - s.y}px)`; };
  g.onpointerup = g.onpointercancel = e => {
    if (!s) return;
    s = null; g.classList.remove('drag'); g.style.transform = '';
    g.dataset.g = g.dataset.g === 'heart' ? 'star' : 'heart';
    $('img', g).src = `assets/gem-${g.dataset.g}.webp`;
    sparkle(e.clientX, e.clientY, 7);
  };
});

/* ───── 반짝이 · 알림 ───── */
function sparkle(x, y, n, host = document.body) {
  if (calm) return;
  // 열린 dialog 안에서는 transform 기준이 달라지지 않도록 dialog에 붙인다
  const o = host === document.body ? {x: 0, y: 0} : host.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const s = document.createElement('img'), a = Math.PI * 2 * i / n, r = 60 + Math.random() * 90;
    s.src = `assets/gem-${i % 2 ? 'star' : 'heart'}.webp`; s.alt = ''; s.className = 'spark';
    if (host !== document.body) s.style.position = 'absolute';
    s.style.left = x - o.x - 10 + 'px'; s.style.top = y - o.y - 10 + 'px';
    s.style.setProperty('--x', Math.cos(a) * r + 'px'); s.style.setProperty('--y', Math.sin(a) * r + 'px');
    s.onanimationend = () => s.remove();
    host.append(s);
  }
}
let timer;
function toast(t) {
  const e = $('#toast'); e.textContent = t; e.classList.add('on');
  clearTimeout(timer); timer = setTimeout(() => e.classList.remove('on'), 2200);
}

/* ───── 시작 ───── */
route();
if (!location.hash || location.hash === '#main') poster.showModal();
}
