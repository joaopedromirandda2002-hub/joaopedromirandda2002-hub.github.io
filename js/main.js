/* =========================================================
   João Miranda · Portfólio — interações
   Para adicionar um vídeo: coloque os arquivos em media/v (completo),
   media/p (prévia de 6 s sem som) e media/poster (capa .webp)
   com o mesmo nome e acrescente um item em WORKS.
   ========================================================= */

const WA_NUMBER = '5512997319910';

const CATS = [
  { id: 'todos',    label: 'Todos' },
  { id: 'escola',   label: 'Escola' },
  { id: 'politica', label: 'Política' },
  { id: 'motion',   label: 'Motion' },
  { id: 'eventos',  label: 'Eventos' },
];

const WORKS = [
  { id: '22anos', title: '22 anos na cidade', client: 'COC São José', cats: ['escola', 'motion'], dur: 34.1,
    desc: 'Aniversário da escola contado com uma maquete 3D low-poly da cidade: câmera sobrevoando, contador animado e a fachada da escola surgindo no fim.',
    tags: ['Motion 3D', 'Tipografia animada', 'Sound design'] },
  { id: 'renan', title: 'Renan virou democrata?', client: 'Renan Santos', cats: ['politica', 'motion'], dur: 60.3,
    desc: 'Explicativo em motion com colagem de manchetes, recortes e tipografia de impacto, no ritmo da narração.',
    tags: ['Motion design', 'Colagem', 'Narração'] },
  { id: 'cinecoc', title: 'CineCOC 2026', client: 'COC São José', cats: ['escola'], dur: 41.9,
    desc: 'O itinerário de cinema apresentado pela Prof.ª Juliana. 23 tomadas de celular viraram 42 segundos.',
    tags: ['Reels', 'Entrevista', 'Legendas'] },
  { id: 'natal', title: 'O Natal chegou', client: 'COC São José', cats: ['escola'], dur: 18.1,
    desc: 'Reels de fim de ano com a árvore da escola, cortes curtos no ritmo da música e textos na tela.',
    tags: ['Reels', 'Data sazonal'] },
  { id: 'ninguem-p3', title: 'O que ninguém te conta · Parte 3', client: 'COC São José', cats: ['escola'], dur: 37.5,
    desc: 'Série de depoimentos com gancho forte logo no início e legenda que acompanha cada palavra.',
    tags: ['Série', 'Depoimento', 'Legenda animada'] },
  { id: 'matriculas', title: 'Matrículas 2027', client: 'COC São José', cats: ['escola', 'motion'], dur: 17.4,
    desc: 'Campanha de matrículas 100% animada: formas, tipografia e transições na identidade da escola.',
    tags: ['Motion design', 'Campanha'] },
  { id: 'socioemocional', title: 'O ano inteiro em uma palavra', client: 'COC São José', cats: ['escola'], dur: 51.0,
    desc: 'Projeto socioemocional: alunos resumem o ano em uma palavra, em uma montagem que vai crescendo até o fim.',
    tags: ['Reels', 'Projeto pedagógico'] },
  { id: 'enem', title: 'Boa prova, ENEM 2026', client: 'COC São José', cats: ['escola'], dur: 77.2,
    desc: 'Mensagens de apoio para o segundo dia do ENEM, com títulos animados e legendas.',
    tags: ['Reels', 'Data especial', 'Legendas'] },
  { id: 'premiacao', title: 'Premiação das Olimpíadas', client: 'COC São José', cats: ['escola', 'eventos'], dur: 71.3,
    desc: 'Cobertura da premiação com a fala do diretor Luiz Octávio. Voz tratada para tirar o ruído do pátio.',
    tags: ['Evento', 'Áudio tratado', 'Legendas'] },
  { id: 'ninguem-p2', title: 'O que ninguém te conta · Parte 2', client: 'COC São José', cats: ['escola'], dur: 34.3,
    desc: 'Segundo episódio da série, com a Melissa. Começo rápido para segurar quem está rolando o feed.',
    tags: ['Série', 'Depoimento'] },
  { id: 'terceirao', title: 'Último dia do terceirão', client: 'COC São José', cats: ['escola', 'eventos'], dur: 60.1,
    desc: 'O último dia de aula do 3º ano do ensino médio, contado em um minuto.',
    tags: ['Evento', 'Reels'] },
  { id: 'musica', title: 'Itinerário de música', client: 'COC São José', cats: ['escola'], dur: 58.2,
    desc: 'A Prof.ª Neca apresenta o itinerário de música e inglês, com cortes no ritmo da fala.',
    tags: ['Reels', 'Entrevista'] },
  { id: 'jm-social', title: 'Estratégia, constância, conteúdo', client: 'Projeto autoral', cats: ['motion'], dur: 63.0,
    desc: 'Apresentação do meu trabalho de social media em motion: interfaces em 3D preto e branco, tipografia e transições contínuas.',
    tags: ['Motion design', '3D', 'Autoral'] },
  { id: 'fernanda-master', title: 'Caso Banco Master', client: 'Fernanda Schmitt', cats: ['politica'], dur: 174.4,
    desc: 'Vídeo de opinião sobre o caso Banco Master, com inserts de imagens e legendas.',
    tags: ['Reels', 'Opinião', 'Inserts'] },
  { id: 'futsal', title: 'Torneio de futsal', client: 'COC São José', cats: ['escola', 'eventos'], dur: 13.8,
    desc: 'Story de divulgação do torneio de futsal, curto e direto.',
    tags: ['Stories', 'Esporte'] },
  { id: 'ninguem-p1', title: 'O que ninguém te conta · Parte 1', client: 'COC São José', cats: ['escola'], dur: 21.1,
    desc: 'O episódio que abriu a série de depoimentos da escola.',
    tags: ['Série', 'Depoimento'] },
  { id: 'fernanda-drogas', title: 'Missão: combate às drogas', client: 'Fernanda Schmitt', cats: ['politica'], dur: 105.7,
    desc: 'Resposta a um comentário de seguidor, com o comentário na tela e legendas de impacto.',
    tags: ['Reels', 'Resposta a comentário'] },
  { id: 'jm-motion', title: 'Do bruto ao viral', client: 'Projeto autoral', cats: ['motion'], dur: 36.5,
    desc: 'Meu cartão de visita em 36 segundos: colagem, botões em neon e claquete, tudo animado no ritmo da trilha.',
    tags: ['Motion design', 'Colagem', 'Autoral'] },
  { id: 'fernanda-mec', title: 'MEC e a saúde pública', client: 'Fernanda Schmitt', cats: ['politica'], dur: 182.8,
    desc: 'Opinião sobre a nova política de EaD, com print da notícia na tela e legendas.',
    tags: ['Reels', 'Opinião'] },
  { id: 'ozone', title: 'Bastidores Ozone y Life', client: 'Ozone y Life', cats: ['eventos'], dur: 13.5,
    desc: 'Bastidores do 6º Encontro Internacional de Ozonioterapia, onde fui filmmaker e cuidei da divulgação.',
    tags: ['Evento', 'Filmmaker'] },
];

/* ---------------- utilidades ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const fmt = s => { s = Math.round(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const waLink = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const media = id => ({ full: `media/v/${id}.mp4`, prev: `media/p/${id}.mp4`, poster: `media/poster/${id}.webp` });

document.getElementById('year').textContent = new Date().getFullYear();
const markLoaded = () => document.body.classList.add('loaded');
(document.fonts ? document.fonts.ready : Promise.resolve()).then(markLoaded);
setTimeout(markLoaded, 900);

/* ---------------- grid de trabalhos ---------------- */
const worksEl = $('#works');
const filtersEl = $('#filters');
let currentCat = 'todos';

function renderFilters() {
  filtersEl.innerHTML = CATS.map(c => {
    const n = c.id === 'todos' ? WORKS.length : WORKS.filter(w => w.cats.includes(c.id)).length;
    return `<button class="filter" role="tab" data-cat="${c.id}" aria-selected="${c.id === currentCat}">${c.label}<sup>${n}</sup></button>`;
  }).join('');
}

function renderWorks() {
  worksEl.innerHTML = WORKS.map((w, i) => {
    const m = media(w.id);
    return `
    <button class="work" data-id="${w.id}" data-i="${i}" aria-label="Assistir: ${w.title} (${w.client})">
      <div class="work-media">
        <img src="${m.poster}" alt="" loading="lazy" decoding="async" width="540" height="960">
        <video muted loop playsinline preload="none" data-src="${m.prev}"></video>
        <span class="work-cat">${CATS.find(c => c.id === w.cats[0]).label}</span>
        <span class="work-dur">${fmt(w.dur)}</span>
        <span class="work-play"><svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg></span>
        <span class="work-progress"></span>
      </div>
      <div>
        <span class="work-client">${w.client}</span>
        <p class="work-title">${w.title}</p>
      </div>
    </button>`;
  }).join('');
}

renderFilters();
renderWorks();

filtersEl.addEventListener('click', e => {
  const b = e.target.closest('.filter');
  if (!b || b.dataset.cat === currentCat) return;
  currentCat = b.dataset.cat;
  $$('.filter', filtersEl).forEach(f => f.setAttribute('aria-selected', f === b));
  $$('.work', worksEl).forEach((el, k) => {
    const w = WORKS[+el.dataset.i];
    const show = currentCat === 'todos' || w.cats.includes(currentCat);
    el.classList.toggle('out', !show);
    if (show) {
      el.classList.add('enter');
      setTimeout(() => el.classList.remove('enter'), 30 + k * 25);
    }
  });
});

function visibleList() {
  return WORKS.filter(w => currentCat === 'todos' || w.cats.includes(currentCat));
}

/* prévia ao passar o mouse (desktop) / ao aparecer na tela (celular) */
function startPreview(card) {
  const v = $('video', card);
  if (!v.src) v.src = v.dataset.src;
  v.currentTime = 0;
  const p = v.play();
  if (p) p.then(() => card.classList.add('playing')).catch(() => {});
}
function stopPreview(card) {
  const v = $('video', card);
  card.classList.remove('playing');
  if (!v.paused) v.pause();
}

if (finePointer) {
  worksEl.addEventListener('mouseover', e => {
    const c = e.target.closest('.work');
    if (c && !c.contains(e.relatedTarget)) startPreview(c);
  });
  worksEl.addEventListener('mouseout', e => {
    const c = e.target.closest('.work');
    if (c && !c.contains(e.relatedTarget)) stopPreview(c);
  });
} else if (!reduced) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => en.isIntersecting ? startPreview(en.target) : stopPreview(en.target));
  }, { threshold: 0.75 });
  $$('.work', worksEl).forEach(c => io.observe(c));
}

worksEl.addEventListener('click', e => {
  const c = e.target.closest('.work');
  if (c) openViewer(c.dataset.id);
});

$$('[data-open]').forEach(b => b.addEventListener('click', () => {
  openViewer(b.dataset.open, true);
}));

/* ---------------- viewer estilo Reels ---------------- */
const viewer = $('#viewer');
const vVideo = $('#vVideo');
const vStage = $('.v-stage', viewer);
const vProg = $('#vProg');
let list = [];
let idx = 0;
let muted = false;
let lastFocus = null;
let rafId = 0;

function openViewer(id, fromHero = false) {
  list = fromHero ? WORKS.slice() : visibleList();
  idx = Math.max(0, list.findIndex(w => w.id === id));
  lastFocus = document.activeElement;
  viewer.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  $$('.work.playing').forEach(stopPreview);
  pauseBackground(true);
  load(0);
  history.pushState({ viewer: true }, '', `#v=${list[idx].id}`);
  $('#vClose').focus({ preventScroll: true });
}

function closeViewer(fromPop = false) {
  if (viewer.hidden) return;
  viewer.hidden = true;
  vVideo.pause();
  vVideo.removeAttribute('src');
  vVideo.load();
  cancelAnimationFrame(rafId);
  document.documentElement.style.overflow = '';
  pauseBackground(false);
  if (!fromPop && location.hash.startsWith('#v=')) history.back();
  lastFocus?.focus?.({ preventScroll: true });
}

function load(dir) {
  const w = list[idx];
  const m = media(w.id);
  vStage.classList.remove('swap-up', 'swap-down', 'paused');
  void vStage.offsetWidth;
  if (dir) vStage.classList.add(dir > 0 ? 'swap-up' : 'swap-down');
  vVideo.poster = m.poster;
  vVideo.src = m.full;
  vVideo.muted = muted;
  vVideo.play().catch(() => { muted = true; vVideo.muted = true; vVideo.play().catch(() => {}); syncMute(); });
  $('#viewerBg').style.backgroundImage = `url(${m.poster})`;
  $('#vCount').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  $('#vClient').textContent = w.client;
  $('#vTitle').textContent = w.title;
  $('#vDesc').textContent = w.desc;
  $('#vTags').innerHTML = w.tags.map(t => `<span>${t}</span>`).join('');
  $('#vCta').href = waLink(`Olá, João! Vi o vídeo "${w.title}" no seu portfólio e quero um vídeo assim.`);
  syncMute();
  if (location.hash.startsWith('#v=')) history.replaceState({ viewer: true }, '', `#v=${w.id}`);
  // pré-carrega o próximo
  const next = list[(idx + 1) % list.length];
  if (next) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = media(next.id).poster; document.head.appendChild(l); }
  cancelAnimationFrame(rafId);
  const tick = () => {
    if (vVideo.duration) vProg.style.transform = `scaleX(${vVideo.currentTime / vVideo.duration})`;
    rafId = requestAnimationFrame(tick);
  };
  tick();
}

function go(d) {
  idx = (idx + d + list.length) % list.length;
  load(d);
}
function syncMute() { $('#vMute').textContent = muted ? '🔇' : '🔊'; }

vVideo.addEventListener('ended', () => go(1));
$('#vTap').addEventListener('click', () => {
  if (vVideo.paused) { vVideo.play(); vStage.classList.remove('paused'); }
  else { vVideo.pause(); vStage.classList.add('paused'); }
});
$('#vMute').addEventListener('click', () => { muted = !muted; vVideo.muted = muted; syncMute(); });
$('#vClose').addEventListener('click', () => closeViewer());
$('#vPrev').addEventListener('click', () => go(-1));
$('#vNext').addEventListener('click', () => go(1));
addEventListener('popstate', () => { if (!viewer.hidden) closeViewer(true); });

addEventListener('keydown', e => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') closeViewer();
  else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  else if (e.key === ' ') { e.preventDefault(); $('#vTap').click(); }
  else if (e.key.toLowerCase() === 'm') $('#vMute').click();
  else if (e.key === 'Tab') { // mantém o foco dentro do player
    const f = $$('button, a[href]', viewer).filter(x => x.offsetParent);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  }
});

let wheelLock = 0;
viewer.addEventListener('wheel', e => {
  e.preventDefault();
  const now = Date.now();
  if (now - wheelLock < 650 || Math.abs(e.deltaY) < 25) return;
  wheelLock = now;
  go(e.deltaY > 0 ? 1 : -1);
}, { passive: false });

let ty = null, tx = null, tt = 0;
viewer.addEventListener('touchstart', e => { ty = e.touches[0].clientY; tx = e.touches[0].clientX; tt = Date.now(); }, { passive: true });
viewer.addEventListener('touchend', e => {
  if (ty === null) return;
  const dy = e.changedTouches[0].clientY - ty;
  const dx = e.changedTouches[0].clientX - tx;
  ty = null;
  if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx) && Date.now() - tt < 800) {
    e.preventDefault();
    go(dy < 0 ? 1 : -1);
  }
});

/* abre direto se o link tiver #v=id (dá pra mandar o link de um vídeo) */
if (location.hash.startsWith('#v=')) {
  const id = location.hash.slice(3);
  if (WORKS.some(w => w.id === id)) {
    history.replaceState(null, '', location.pathname);
    addEventListener('load', () => openViewer(id, true));
  }
}

/* pausa vídeos de fundo enquanto o player está aberto */
function pauseBackground(pause) {
  $$('.hero-stage video, .tile-bg, #rawVideo').forEach(v => {
    if (pause) { v.dataset.wasPlaying = !v.paused; v.pause(); }
    else if (v.dataset.wasPlaying === 'true') v.play().catch(() => {});
  });
}

/* ---------------- bruto → editado ---------------- */
const rawStrip = $('#rawStrip');
const KEEP = [2, 5, 8, 11, 13, 15, 16, 18, 20, 22]; // tomadas que entraram no corte (ilustrativo)
rawStrip.innerHTML = Array.from({ length: 23 }, (_, i) =>
  `<img src="media/bruto/b${String(i + 1).padStart(2, '0')}.webp" alt="" loading="lazy" style="transition-delay:${i * 30}ms"${KEEP.includes(i + 1) ? ' class="keep"' : ''}>`).join('');

const rawVideo = $('#rawVideo');
const rawPhone = $('.raw-phone');
const toggle = $('.toggle');
let rawMode = 'editado';
function setRaw(mode) {
  rawMode = mode;
  $$('button', toggle).forEach(b => b.setAttribute('aria-selected', b.dataset.raw === mode));
  toggle.classList.toggle('is-bruto', mode === 'bruto');
  rawPhone.classList.toggle('is-bruto', mode === 'bruto');
  rawStrip.classList.toggle('cut', mode === 'editado');
  $('#rawLabel').textContent = mode === 'bruto' ? 'BRUTO · tomada 22 de 23' : 'EDITADO · 0:42';
  rawVideo.src = rawVideo.dataset[mode];
  rawVideo.play().catch(() => {});
}
$$('button', toggle).forEach(b => b.addEventListener('click', () => setRaw(b.dataset.raw)));
$('#rawSound').addEventListener('click', () => {
  rawVideo.muted = !rawVideo.muted;
  $('#rawSound').textContent = rawVideo.muted ? '🔇' : '🔊';
  if (!rawVideo.muted) rawVideo.play().catch(() => {});
});
new IntersectionObserver(([en]) => {
  if (en.isIntersecting) {
    rawStrip.classList.add('in');
    setTimeout(() => rawStrip.classList.toggle('cut', rawMode === 'editado'), 1200);
    if (!rawVideo.src) setRaw('editado'); else if (viewer.hidden) rawVideo.play().catch(() => {});
  } else rawVideo.pause();
}, { threshold: 0.35 }).observe($('#bruto'));

/* vídeo de fundo do bloco de serviços */
$$('.tile-bg').forEach(v => new IntersectionObserver(([en]) => {
  if (en.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduced) v.play().catch(() => {}); }
  else v.pause();
}, { threshold: 0.2 }).observe(v));

/* ---------------- reveal + contadores ---------------- */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    revealIO.unobserve(en.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  revealIO.observe(el);
});

const countIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now(), D = 1200;
    const step = t => {
      const p = Math.min(1, (t - t0) / D);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    if (!reduced) requestAnimationFrame(step);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach(el => countIO.observe(el));

/* ---------------- nav, progresso e timecode ---------------- */
const nav = $('#nav');
const scrubFill = $('.scrub-fill');
const tcEl = $('#tc');
const TOTAL = WORKS.reduce((s, w) => s + w.dur, 0); // a página "dura" o mesmo que todos os vídeos juntos
let lastY = scrollY, ticking = false;
const sections = $$('main section[id]');
const navLinks = $$('.nav-links a');

function onScroll() {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? y / max : 0;
  scrubFill.style.transform = `scaleX(${p})`;
  const t = p * TOTAL, f = Math.floor((t % 1) * 30);
  const hh = Math.floor(t / 3600), mm = Math.floor(t / 60) % 60, ss = Math.floor(t) % 60;
  tcEl.parentElement.classList.toggle('on', y > innerHeight * 0.7);
  tcEl.textContent = [hh, mm, ss, f].map(n => String(n).padStart(2, '0')).join(':');
  nav.classList.toggle('hide', y > lastY && y > 300 && mobileMenu.hidden);
  lastY = y;
  let cur = '';
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });

/* menu mobile */
const burger = $('.nav-burger');
const mobileMenu = $('#mobileMenu');
burger.addEventListener('click', () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  burger.setAttribute('aria-expanded', open);
  document.documentElement.style.overflow = open ? 'hidden' : '';
});
$$('a', mobileMenu).forEach(a => a.addEventListener('click', () => {
  mobileMenu.hidden = true;
  burger.setAttribute('aria-expanded', false);
  document.documentElement.style.overflow = '';
}));
onScroll();

/* ---------------- monte seu pedido ---------------- */
const builder = $('#builder');
builder.addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  const group = chip.parentElement;
  const on = chip.getAttribute('aria-pressed') !== 'true';
  if (group.classList.contains('single')) $$('.chip', group).forEach(c => c.setAttribute('aria-pressed', 'false'));
  chip.setAttribute('aria-pressed', on);
});
$$('.chip', builder).forEach(c => c.setAttribute('aria-pressed', 'false'));
$$('[data-plan]').forEach(a => a.addEventListener('click', () => {
  const g = $('[data-group="pacote"]', builder);
  $$('.chip', g).forEach(c => c.setAttribute('aria-pressed', c.textContent === a.dataset.plan));
}));
builder.addEventListener('submit', e => {
  e.preventDefault();
  const pick = g => $$(`[data-group="${g}"] .chip[aria-pressed="true"]`, builder).map(c => c.textContent);
  const nome = builder.nome.value.trim();
  const msg = builder.msg.value.trim();
  const lines = [`Olá, João!${nome ? ` Aqui é ${nome}.` : ''} Vi seu portfólio e quero um orçamento.`];
  const s = pick('servico'), p = pick('pacote'), z = pick('prazo');
  if (s.length) lines.push(`• Serviço: ${s.join(', ')}`);
  if (p.length) lines.push(`• Pacote: ${p[0]}`);
  if (z.length) lines.push(`• Prazo: ${z[0]}`);
  if (msg) lines.push(`• Sobre o projeto: ${msg}`);
  window.open(waLink(lines.join('\n')), '_blank', 'noopener');
});

/* ---------------- efeitos de ponteiro (só desktop) ---------------- */
if (finePointer && !reduced) {
  document.body.classList.add('has-cursor');
  const cursor = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  const setState = t => {
    if (!t || !t.closest) return;
    cursor.classList.toggle('is-play', !!t.closest('.work, .phone'));
    cursor.classList.toggle('is-link', !t.closest('.work, .phone') && !!t.closest('a, button, summary, input, textarea'));
  };
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    setState(e.target);
  });
  addEventListener('scroll', () => setState(document.elementFromPoint(mx, my)), { passive: true });
  (function loop() {
    rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseleave', () => cursor.style.opacity = 0);
  document.addEventListener('mouseenter', () => cursor.style.opacity = 1);

  // botões magnéticos
  $$('.magnetic').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener('mouseleave', () => { b.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1)'; b.style.transform = ''; setTimeout(() => b.style.transition = '', 500); });
  });

  // inclinação 3D + brilho que segue o mouse
  $$('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 5}deg) rotateY(${(px - 0.5) * 6}deg)`;
      el.style.setProperty('--gx', `${px * 100}%`);
      el.style.setProperty('--gy', `${py * 100}%`);
    });
    el.addEventListener('mouseleave', () => { el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 600); });
  });

  // parallax dos celulares do topo
  const stage = $('.hero-stage');
  const phones = $$('.phone', stage);
  addEventListener('mousemove', e => {
    if (scrollY > innerHeight) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    phones.forEach((p, i) => {
      const k = [18, 30, 22][i];
      p.style.setProperty('--mx', `${x * k}px`);
      p.style.setProperty('--my', `${y * k}px`);
    });
  });
}
