{
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// 캔버스를 화면 해상도에 맞추고, 보일 때만 그린다
function stage(canvas, draw) {
  const g = canvas.getContext('2d');
  let on = false, raf = 0, last = 0;
  const fit = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * d; canvas.height = canvas.clientHeight * d;
    g.setTransform(d, 0, 0, d, 0, 0);
  };
  const loop = t => {
    const dt = Math.min((t - last) / 1000, .05); last = t;
    g.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    draw(g, canvas.clientWidth, canvas.clientHeight, dt, t / 1000);
    raf = on ? requestAnimationFrame(loop) : 0;
  };
  new ResizeObserver(fit).observe(canvas);
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }).observe(canvas);
}

/* ───── 푸터 로고 전구 ───── */
// 로고 이미지(999×277) 속 전구의 중심 좌표: x,y,x,y…
const XY = [31,244,35,227,39,209,44,190,46,246,48,171,53,153,57,135,61,117,65,99,68,245,70,81,74,63,76,222,78,46,80,201,82,27,85,171,89,153,93,135,97,118,98,200,101,100,101,171,102,27,103,82,110,66,115,84,116,172,117,200,119,101,120,27,123,119,127,137,130,155,134,172,137,27,138,200,140,44,143,219,144,62,147,234,149,81,151,248,154,99,158,117,162,135,167,154,167,247,170,172,175,190,180,209,183,228,187,247,212,192,212,247,213,26,213,44,213,63,213,81,213,100,213,119,213,137,213,155,213,173,213,211,213,229,231,247,232,26,251,27,251,189,251,208,251,247,252,61,252,80,252,98,252,118,252,170,253,150,267,214,269,27,269,150,269,247,270,60,271,120,282,212,285,28,285,65,285,115,286,150,290,246,293,81,293,99,295,200,298,166,299,184,302,34,309,238,311,128,316,48,322,118,322,140,323,227,326,63,329,102,330,82,332,154,332,209,335,191,337,173,361,64,361,119,361,137,361,156,362,27,362,45,362,82,362,101,362,175,362,192,362,210,362,229,363,247,382,26,383,247,399,26,400,81,400,100,400,170,401,62,401,119,401,150,401,189,401,210,402,247,417,26,418,60,418,149,418,215,419,120,422,247,433,26,433,63,434,115,434,211,436,153,440,246,441,80,441,98,445,198,447,166,450,184,453,31,458,241,460,128,468,42,469,138,472,228,473,113,476,58,480,76,480,95,481,153,482,210,486,172,486,191,499,246,501,228,505,209,508,191,512,172,517,154,519,248,521,136,525,118,529,99,534,81,536,241,537,62,541,221,542,45,544,201,545,27,548,172,552,155,556,136,561,118,562,27,564,100,565,201,566,172,567,64,571,81,575,99,579,117,581,26,581,201,582,136,586,155,591,172,595,28,596,202,597,45,600,223,601,63,605,82,605,244,610,100,614,119,618,137,622,155,625,248,627,173,632,192,636,210,642,229,646,247,657,95,657,113,657,132,657,151,657,169,657,188,657,207,658,227,658,246,677,98,693,92,706,97,715,112,717,209,717,227,718,131,718,150,718,170,718,189,718,247,763,32,763,56,763,95,763,113,763,132,763,151,763,170,763,189,763,227,763,247,764,208,803,96,821,96,832,208,832,227,833,60,833,78,833,97,833,152,833,171,833,190,834,115,834,134,837,244,848,97,856,247,866,96,892,166,893,187,895,148,896,206,899,129,900,225,905,113,910,240,912,167,915,99,926,246,929,167,931,93,945,97,945,245,948,167,956,111,961,234,962,130,965,149,966,167,968,216];
const bulbs = [];
for (let i = 0; i < XY.length; i += 2) bulbs.push({x: XY[i], y: XY[i + 1], v: 1, to: 1, next: Math.random() * 5, dying: 0, ph: Math.random() * 6.3});

if (!calm) stage(document.getElementById('bulbs'), (g, w, h, dt, t) => {
  const s = w / (999 * 1.08), ox = 999 * .04 * s, oy = 277 * .144 * s;
  for (const b of bulbs) {
    b.next -= dt;
    if (b.next <= 0) {
      if (b.dying > 0) { b.dying--; b.to = b.to > .5 ? .08 : 1; b.next = .1 + Math.random() * .25; }       // 파르르 떨림
      else if (b.to < .5) { b.to = 1; b.next = 2 + Math.random() * 6; }                                      // 다시 켜짐
      else if (Math.random() < .22) { b.dying = 3; b.next = .1; }
      else { b.to = Math.random() * .25; b.next = .35 + Math.random() * 1.3; }                               // 잠깐 꺼짐
    }
    b.v += (b.to - b.v) * Math.min(1, dt * (b.to > b.v ? 16 : 9));
    const v = b.v * (.9 + .1 * Math.sin(t * 2 + b.ph)), x = ox + b.x * s, y = oy + b.y * s;
    if (v < .97) {
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = `rgba(52,30,16,${(1 - v) * .93})`;
      g.beginPath(); g.arc(x, y, 6.6 * s, 0, 7); g.fill();
    }
    const r = 19 * s, a = g.createRadialGradient(x, y, 0, x, y, r);
    a.addColorStop(0, `rgba(255,226,170,${.55 * v})`); a.addColorStop(.35, `rgba(255,176,90,${.22 * v})`); a.addColorStop(1, 'rgba(255,150,60,0)');
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = a; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
});

/* ───── 티켓 반짝이: 마우스를 올린 동안 계속. 터치 기기에서는 은은하게 항상 ───── */
const ticket = document.getElementById('ticket'), touch = matchMedia('(hover:none)').matches;
const COLORS = ['#ffe094', '#fff6d6', '#e2ae69', '#ff7ac0', '#ffffff'];
let hot = false, bits = [], owed = 0;
ticket.addEventListener('pointerenter', () => { hot = true; owed = 45; });
ticket.addEventListener('pointerleave', () => hot = false);
ticket.addEventListener('focus', () => { if (ticket.matches(':focus-visible')) { hot = true; owed = 45; } });
ticket.addEventListener('blur', () => hot = false);

function star(g, n, r, k) {
  g.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r * k : r; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fill();
}
if (!calm) stage(document.getElementById('glitter'), (g, w, h, dt) => {
  // 캔버스 안에서 티켓이 차지하는 영역
  const L = w * .109, T = h * .209, W = w * .782, H = h * .582, u = Math.max(w / 1728, .42);
  owed += dt * (hot ? 75 : touch ? 9 : 0);
  while (owed >= 1 && bits.length < 260) {
    owed--;
    // 티켓 테두리의 임의 지점에서 바깥으로 튀어나온다
    const p = Math.random() * (W + H) * 2;
    let x, y, nx = 0, ny = 0;
    if (p < W) { x = L + p; y = T; ny = -1; }
    else if (p < W * 2) { x = L + p - W; y = T + H; ny = 1; }
    else if (p < W * 2 + H) { x = L; y = T + p - W * 2; nx = -1; }
    else { x = L + W; y = T + p - W * 2 - H; nx = 1; }
    const v = (60 + Math.random() * 190) * u, side = (Math.random() - .5) * 130 * u;
    bits.push({x, y, vx: nx * v + (ny ? side : 0), vy: ny * v + (nx ? side : 0) - 25 * u, life: 0, max: .9 + Math.random() * 1.2, r: (4 + Math.random() ** 2 * 15) * u,
      a: Math.random() * 6.3, spin: (Math.random() - .5) * 5, kind: Math.random(), c: COLORS[Math.random() * COLORS.length | 0], tw: 7 + Math.random() * 9});
  }
  owed = Math.min(owed, 60);
  g.globalCompositeOperation = 'lighter';
  bits = bits.filter(b => (b.life += dt) < b.max);
  for (const b of bits) {
    const drag = Math.exp(-1.7 * dt), q = b.life / b.max;
    b.vx *= drag; b.vy = b.vy * drag + 70 * u * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.spin * dt;
    g.save(); g.translate(b.x, b.y); g.rotate(b.a);
    g.globalAlpha = Math.min(1, (1 - q) * 1.8) * (.65 + .35 * Math.sin(b.life * b.tw));
    g.fillStyle = g.shadowColor = b.c; g.shadowBlur = 10 * u;
    if (b.kind < .45) star(g, 4, b.r * 1.25, .16);
    else if (b.kind < .75) star(g, 5, b.r * .85, .45);
    else { g.beginPath(); g.arc(0, 0, b.r * .28, 0, 7); g.fill(); }
    g.restore();
  }
});
}
