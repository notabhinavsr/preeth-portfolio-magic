const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
$('#y').textContent = new Date().getFullYear();

/* Loader → hero entrance */
addEventListener('load', () => setTimeout(() => {
  $('#loader').classList.add('out');
  document.body.classList.remove('loading');
  document.body.classList.add('ready');
  $$('.hero .rise').forEach((el, i) => el.style.animationDelay = `${0.3 + i * 0.12}s`);
}, 1800));

/* Nav background on scroll */
addEventListener('scroll', () => $('#nav').classList.toggle('solid', scrollY > 30), { passive: true });

/* Scroll reveals */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const sibs = [...e.target.parentElement.children].filter(c => c.matches('.reveal, .reveal-img'));
  e.target.style.transitionDelay = `${(sibs.indexOf(e.target) % 4) * 0.12}s`;
  e.target.classList.add('in');
  io.unobserve(e.target);
}), { threshold: 0.15 });
$$('.reveal, .reveal-img').forEach(el => io.observe(el));

/* Spotlight on highlight cards */
$$('.hl').forEach(c => c.addEventListener('mousemove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', `${e.clientX - r.left}px`);
  c.style.setProperty('--y', `${e.clientY - r.top}px`);
}));

/* Hero portrait tilt */
const hv = $('.hero-visual');
addEventListener('mousemove', e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  hv.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
});

/* Lightbox */
const lb = $('#lightbox');
$$('.g').forEach(g => g.addEventListener('click', () => { $('img', lb).src = $('img', g).src; lb.classList.add('open'); }));
lb.addEventListener('click', e => { if (e.target !== $('img', lb)) lb.classList.remove('open'); });
addEventListener('keydown', e => e.key === 'Escape' && lb.classList.remove('open'));

/* Magic dust: floating gold particles + cursor sparkles */
const cv = $('#fx'), cx = cv.getContext('2d');
let W, H, dust = [], sparks = [];
function size() {
  W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.scale(devicePixelRatio, devicePixelRatio);
  dust = Array.from({ length: Math.round(innerWidth / 25) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.3 + .3, vy: -(Math.random() * .25 + .05), vx: (Math.random() - .5) * .15, t: Math.random() * 6
  }));
}
size(); addEventListener('resize', size);
const fine = matchMedia('(pointer: fine)').matches;
let lx = 0, ly = 0;
if (fine) addEventListener('mousemove', e => {
  const d = Math.hypot(e.clientX - lx, e.clientY - ly);
  lx = e.clientX; ly = e.clientY;
  for (let i = 0; i < Math.min(3, d / 10); i++) sparks.push({
    x: lx, y: ly, vx: (Math.random() - .5) * 1.2, vy: (Math.random() - .5) * 1.2 + .3,
    life: 1, r: Math.random() * 1.8 + .6, hue: Math.random() < .8 ? '217,180,106' : '255,255,255'
  });
});
window.magicBurst = (x, y, n = 24, power = 4) => {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = Math.random() * power + 1;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, r: Math.random() * 2 + .8, hue: Math.random() < .8 ? '217,180,106' : '255,255,255' });
  }
};
addEventListener('click', e => magicBurst(e.clientX, e.clientY));
(function tick(t) {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of dust) {
    p.x += p.vx; p.y += p.vy;
    if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
    cx.fillStyle = `rgba(217,180,106,${.25 + Math.sin(t / 900 + p.t) * .2})`;
    cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
  }
  sparks = sparks.filter(s => (s.life -= .025) > 0);
  cx.shadowBlur = 10;
  for (const s of sparks) {
    s.x += s.vx; s.y += s.vy; s.vx *= .96; s.vy = s.vy * .96 + .03;
    cx.shadowColor = cx.fillStyle = `rgba(${s.hue},${s.life})`;
    cx.beginPath(); cx.arc(s.x, s.y, s.r * s.life, 0, 7); cx.fill();
  }
  cx.shadowBlur = 0;
  requestAnimationFrame(tick);
})(0);
