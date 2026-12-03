const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* reveal ao rolar */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* hero: chips trocam a foto de fundo */
const bg = $$('#heroBg img'), chips = $$('#chips .chip'), cap = $('#heroCap');
let cur = 0, timer;
function showHero(i) {
  cur = i;
  bg.forEach((im, k) => im.classList.toggle('on', k === i));
  chips.forEach((c, k) => c.classList.toggle('on', k === i));
  cap.textContent = bg[i].dataset.cap;
}
function auto() { clearInterval(timer); timer = setInterval(() => showHero((cur + 1) % bg.length), 6000); }
chips.forEach(c => {
  c.addEventListener('click', () => { showHero(+c.dataset.i); auto(); });
  c.addEventListener('mouseenter', () => { showHero(+c.dataset.i); auto(); });
});
auto();

/* nav claro sobre fundos claros */
const navEl = $('#nav'), hero = $('.hero'), foot = $('footer');
function navTheme() {
  const h = hero.getBoundingClientRect().bottom, f = foot.getBoundingClientRect().top;
  navEl.classList.toggle('light', h < 50 && f > 50);
}
addEventListener('scroll', navTheme, { passive: true });
navTheme();

/* menu mobile */
const burger = $('#burger');
const closeMenu = () => { navEl.classList.remove('open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = ''; };
burger.addEventListener('click', () => {
  const open = navEl.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
$$('#menu a').forEach(a => a.addEventListener('click', closeMenu));

/* filtros do portfólio */
const tiles = $$('.tile');
$$('#filters .f').forEach(b => b.addEventListener('click', () => {
  $$('#filters .f').forEach(x => x.classList.toggle('on', x === b));
  tiles.forEach(t => t.classList.toggle('hide', b.dataset.f !== 'all' && t.dataset.cat !== b.dataset.f));
}));

/* lightbox */
const lb = $('#lb'), lbi = $('#lbi');
const closeLb = () => { lb.hidden = true; lbi.removeAttribute('src'); };
tiles.forEach(t => t.addEventListener('click', () => { const im = $('img', t); lbi.src = im.src; lbi.alt = im.alt; lb.hidden = false; }));
lb.addEventListener('click', closeLb);
addEventListener('keydown', e => { if (e.key === 'Escape') { closeLb(); closeMenu(); } });
