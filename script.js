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
const navEl = $('#nav'), hero = $('.hero'), after = $('.after'), foot = $('footer');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* divide um texto em palavras, mantendo <em> */
function splitWords(el) {
  let i = 0;
  const walk = (node, parent) => {
    node.childNodes.forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { parent.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t; parent.appendChild(s);
        });
      } else if (n.nodeName === 'BR') parent.appendChild(n.cloneNode());
      else { const c = n.cloneNode(false); parent.appendChild(c); walk(n, c); }
    });
  };
  const copy = el.cloneNode(false); walk(el, copy); el.innerHTML = copy.innerHTML;
}
splitWords($('.hero h1'));
const st = $('.statement h2'); splitWords(st);
const words = $$('.w', st);

/* efeito de scroll: hero encolhe sob a página; frase revela palavra a palavra */
let tick = false;
function onScroll() {
  tick = false;
  const vh = innerHeight, p = clamp(scrollY / vh);
  hero.style.setProperty('--p', p.toFixed(3));
  hero.style.transform = `scale(${1 - p * .08})`;
  hero.style.borderRadius = `${p * 28}px`;
  const r = st.getBoundingClientRect();
  const prog = clamp((vh * .85 - r.top) / (r.height + vh * .35));
  words.forEach((w, k) => {
    const a = clamp(prog * (words.length + 3) - k);
    w.style.opacity = (.12 + .88 * a).toFixed(2);
    w.style.filter = a < 1 ? `blur(${((1 - a) * 5).toFixed(1)}px)` : 'none';
  });
  navEl.classList.toggle('light', after.getBoundingClientRect().top < 50 && foot.getBoundingClientRect().top > 50);
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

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
