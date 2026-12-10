/* =========================================================
   João Miranda · Portfólio — interações
   Para adicionar um vídeo: coloque os arquivos em media/v (completo),
   media/p (prévia de 6 s sem som) e media/poster (capa .webp)
   com o mesmo nome e acrescente um item em WORKS.
   ========================================================= */

const WA_NUMBER = '5512997319910';

// cores do site, usadas em rodízio nos cards e no player
const COLORS = ['var(--wine)', 'var(--sky)', 'var(--pista)', 'var(--gold)', 'var(--ube)', 'var(--clay)'];

// o que cada vídeo é: nome do formato + conceito (curto para os cards, completo para o topo e o player)
const TYPES = {
  reels:   { name: 'Reels',            short: 'Vídeo vertical curto, feito para prender.',
             long: 'Vídeo vertical de até um minuto e pouco: gancho nos primeiros segundos, cortes no ritmo da fala e legenda que acompanha cada palavra.' },
  motion:  { name: 'Motion design',    short: 'Texto, forma e imagem em movimento.',
             long: 'Animação de textos, formas e imagens para explicar uma ideia ou dar identidade ao vídeo, sem depender de filmagem.' },
  motion3d:{ name: 'Motion 3D',        short: 'Cenas montadas em 3D, com câmera livre.',
             long: 'Cenas construídas em 3D, com a câmera passeando por lugares e objetos de um jeito que a filmagem não alcança.' },
  edit:    { name: 'Edit',             short: 'Edição no ritmo da música.',
             long: 'Vídeo montado em cima da batida da música, com transições, efeitos e cortes sincronizados para chamar atenção.' },
  cortes:  { name: 'Cortes',           short: 'O melhor trecho de um vídeo longo.',
             long: 'Trechos tirados de jogos, lives e vídeos longos, reeditados em vertical com títulos e ritmo próprio para circular sozinhos.' },
  podcast: { name: 'Corte de podcast', short: 'O melhor momento de uma conversa.',
             long: 'O momento mais forte de um podcast, entrevista ou programa, em vertical, com legenda em destaque e imagens que ilustram a fala.' },
  campanha:{ name: 'Vídeo de campanha', short: 'Mensagem direta para a campanha.',
             long: 'Peça para campanha política ou institucional: mensagem curta, número ou chamada em destaque e a identidade da candidatura.' },
  evento:  { name: 'Cobertura de evento', short: 'O clima do evento em segundos.',
             long: 'Edição de bastidores: o clima do evento resumido em poucos segundos, pronto para postar no mesmo dia.' },
};
const T = w => TYPES[w.type];

// wide: true = vídeo horizontal ou quadrado (o player se ajusta ao formato)
const WORKS = [
  { id: '22anos', type: 'motion3d', title: '22 anos na cidade', client: 'COC São José', dur: 34.1,
    desc: 'Aniversário da escola contado com uma maquete 3D low-poly da cidade: câmera sobrevoando, contador animado e a fachada da escola surgindo no fim.',
    tags: ['Motion 3D', 'Tipografia animada', 'Sound design'] },
  { id: 'renan', type: 'motion', title: 'Renan virou democrata?', client: 'Renan Santos', dur: 60.3,
    desc: 'Explicativo em motion com colagem de manchetes, recortes e tipografia de impacto, no ritmo da narração.',
    tags: ['Motion design', 'Colagem', 'Narração'] },
  { id: 'fernanda-charretes', type: 'reels', title: 'Libertamos os cavalos', client: 'Fernanda Schmitt', dur: 142.6,
    desc: 'Resposta sobre o fim das charretes, gravada ao ar livre, com título de impacto e legenda palavra a palavra.',
    tags: ['Reels', 'Opinião', 'Legenda animada'] },
  { id: 'matriculas', type: 'motion', title: 'Matrículas 2027', client: 'COC São José', dur: 17.4,
    desc: 'Campanha de matrículas 100% animada: formas, tipografia e transições na identidade da escola.',
    tags: ['Motion design', 'Campanha'] },
  { id: 'futebol-pilhado', type: 'podcast', title: 'Quebra-pau ao vivo: Pilhado x Mauro', client: 'Corte de programa', dur: 64.5,
    desc: 'Corte de programa esportivo em tela dividida, com manchete fixa, lance inserido no meio da discussão e legenda em destaque.',
    tags: ['Corte', 'Tela dividida', 'Legendas'] },
  { id: 'fernanda-guto', type: 'reels', title: 'Collab com Guto', client: 'Fernanda Schmitt', dur: 58.4,
    desc: 'Collab em formato de lista: as propostas aparecem uma a uma, com título animado a cada ponto.',
    tags: ['Reels', 'Collab', 'Títulos animados'] },
  { id: 'jm-social', type: 'motion', title: 'Estratégia, constância, conteúdo', client: 'Projeto autoral', dur: 63.0,
    desc: 'Apresentação do meu trabalho de social media em motion: interfaces em 3D preto e branco, tipografia e transições contínuas.',
    tags: ['Motion design', '3D', 'Autoral'] },
  { id: 'jm-pop', type: 'edit', title: 'Edit pop', client: 'Projeto autoral', dur: 11.4, wide: true,
    desc: 'Peça quadrada em motion com estética pop, cores fortes e transições rápidas.',
    tags: ['Edit', 'After Effects'] },
  { id: 'ninguem-p1', type: 'reels', title: 'O que ninguém te conta · Parte 1', client: 'COC São José', dur: 21.1,
    desc: 'O episódio que abriu a série de depoimentos da escola.',
    tags: ['Série', 'Depoimento'] },
  { id: 'fernanda-cowboy', type: 'reels', title: 'De chapéu de cowboy', client: 'Fernanda Schmitt', dur: 113.4,
    desc: 'Fala direta para a câmera, com cortes no ritmo da fala e legenda palavra a palavra.',
    tags: ['Reels', 'Legenda animada'] },
  { id: 'jm-futebol', type: 'edit', title: 'Edit de futebol', client: 'Projeto autoral', dur: 29.0, wide: true,
    desc: 'Edit horizontal com tipografia, lances de jogo e transições no ritmo da música.',
    tags: ['Edit', 'Futebol', '16:9'] },
  { id: 'sabrina', type: 'podcast', title: 'Sabrina Carpenter · Espresso', client: 'Edit', dur: 27.1,
    desc: 'Trecho de entrevista com legenda animada palavra a palavra e inserts que ilustram a fala.',
    tags: ['Legenda animada', 'Inserts'] },
  { id: 'fernanda-master', type: 'reels', title: 'Caso Banco Master', client: 'Fernanda Schmitt', dur: 174.4,
    desc: 'Vídeo de opinião sobre o caso Banco Master, com inserts de imagens e legendas.',
    tags: ['Reels', 'Opinião', 'Inserts'] },
  { id: 'antes-depois', type: 'cortes', title: 'Antes e depois', client: 'Corte de futebol', dur: 31.2,
    desc: 'Corte vertical em formato antes e depois, com títulos grandes e imagens inseridas a cada virada.',
    tags: ['Corte', 'Futebol', 'Títulos'] },
  { id: 'jm-motion', type: 'motion', title: 'Do bruto ao viral', client: 'Projeto autoral', dur: 36.5,
    desc: 'Meu cartão de visita em 36 segundos: colagem, botões em neon e claquete, tudo animado no ritmo da trilha.',
    tags: ['Motion design', 'Colagem', 'Autoral'] },
  { id: 'fernanda-euvoto', type: 'campanha', title: 'Eu voto 14', client: 'Fernanda Schmitt', dur: 24.4, wide: true,
    desc: 'Vídeo de campanha com o número da candidata e imagens de rua do dia de mobilização.',
    tags: ['Campanha', 'Rua'] },
  { id: 'fernanda-drogas', type: 'reels', title: 'Missão: combate às drogas', client: 'Fernanda Schmitt', dur: 105.7,
    desc: 'Resposta a um comentário de seguidor, com o comentário na tela e legendas de impacto.',
    tags: ['Reels', 'Resposta a comentário'] },
  { id: 'sglow', type: 'edit', title: 'Edit com VFX', client: 'Edit', dur: 13.3, wide: true,
    desc: 'Edit curta em formato quadrado, com efeitos visuais e transições.',
    tags: ['VFX', 'Edit'] },
  { id: 'fernanda-mec', type: 'reels', title: 'MEC e a saúde pública', client: 'Fernanda Schmitt', dur: 182.8,
    desc: 'Opinião sobre a nova política de EaD, com print da notícia na tela e legendas.',
    tags: ['Reels', 'Opinião'] },
  { id: 'ozone', type: 'evento', title: 'Bastidores Ozone y Life', client: 'Ozone y Life', dur: 13.5,
    desc: 'Bastidores do 6º Encontro Internacional de Ozonioterapia, editados para a divulgação do evento.',
    tags: ['Evento', 'Bastidores'] },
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
document.getElementById('videoCount').textContent = WORKS.length;
const markLoaded = () => document.body.classList.add('loaded');
(document.fonts ? document.fonts.ready : Promise.resolve()).then(markLoaded);
setTimeout(markLoaded, 900);

/* ---------------- vitrine do topo ---------------- */
// cada destaque pinta o topo com uma cor e mostra uma palavra gigante ao fundo
const SHOW = [
// tone: cor usada no modo all black (fundo preto, detalhes coloridos)
  { id: 'fernanda-charretes', word: 'Reels',   bg: '#7a1f2e', fg: '#f6efe6', tone: '#e0566b' },
  { id: 'renan',              word: 'Motion',  bg: '#9dc0e0', fg: '#14202b', tone: '#9dc0e0' },
  { id: '22anos',             word: '3D',      bg: '#a9bd73', fg: '#1a2010', tone: '#a9bd73' },
  { id: 'sabrina',            word: 'Podcast', bg: '#e6b545', fg: '#2a1c05', tone: '#e6b545' },
  { id: 'antes-depois',       word: 'Cortes',  bg: '#4d3192', fg: '#f1ecff', tone: '#9b7cf2' },
  { id: 'jm-pop',             word: 'Edit',    bg: '#1d1b19', fg: '#f3eee6', tone: '#f1ede6' },
];
const SHOW_MS = 7000;
const show = $('#inicio');
const showVideo = $('#showVideo');
const themeMeta = $('meta[name="theme-color"]');
const pad2 = n => String(n).padStart(2, '0');
const isDark = () => document.documentElement.classList.contains('dark');
let si = 0, showTimer = 0, showVisible = true, swapTimer = 0;

$('#showTotal').textContent = pad2(SHOW.length);
$('#showThumbs').innerHTML = SHOW.map((s, i) => {
  const w = WORKS.find(x => x.id === s.id);
  return `<button class="thumb" role="tab" type="button" data-i="${i}" aria-label="${T(w).name}" aria-selected="false"><img src="${media(s.id).poster}" alt="" width="46" height="46"></button>`;
}).join('');
show.style.setProperty('--dur', `${SHOW_MS}ms`);

function applyShow() {
  const s = SHOW[si], w = WORKS.find(x => x.id === s.id), m = media(s.id);
  show.style.setProperty('--bg', s.bg);
  show.style.setProperty('--fg', s.fg);
  show.style.setProperty('--tone', s.tone);
  themeMeta.content = isDark() ? '#000000' : s.bg;
  $('#showWord').textContent = s.word;
  $('#showN').textContent = pad2(si + 1);
  $('#showBig').textContent = pad2(si + 1);
  $('#showName').textContent = T(w).name;
  $('#showDesc').textContent = T(w).long;
  $('#showDur').textContent = fmt(w.dur);
  showVideo.poster = m.poster;
  showVideo.src = m.prev;
  if (showVisible && viewer.hidden) showVideo.play().catch(() => {});
  $$('.thumb').forEach((t, k) => t.setAttribute('aria-selected', k === si));
  show.classList.remove('swap');
  restartShowTimer();
}
function setShow(i, instant = false) {
  si = (i + SHOW.length) % SHOW.length;
  clearTimeout(swapTimer);
  if (instant || reduced) return applyShow();
  show.classList.add('swap');
  swapTimer = setTimeout(applyShow, 380);
}
function restartShowTimer() {
  clearTimeout(showTimer);
  show.classList.remove('timing');
  if (reduced || !showVisible || !viewer.hidden) return;
  void show.offsetWidth;
  show.classList.add('timing');
  showTimer = setTimeout(() => setShow(si + 1), SHOW_MS);
}
$('#showThumbs').addEventListener('click', e => {
  const t = e.target.closest('.thumb');
  if (t) setShow(+t.dataset.i);
});
$('#showPhone').addEventListener('click', () => openViewer(SHOW[si].id));
$('#showPlay').addEventListener('click', () => openViewer(SHOW[si].id));

/* ---------------- grid de trabalhos ---------------- */
const worksEl = $('#works');
function renderWorks() {
  worksEl.innerHTML = WORKS.map((w, i) => {
    const m = media(w.id);
    return `
    <button class="work" data-id="${w.id}" data-i="${i}" style="--c:${COLORS[i % COLORS.length]}" aria-label="Assistir: ${T(w).name}">
      <div class="work-media">
        <img src="${m.poster}" alt="" loading="lazy" decoding="async" width="540" height="960">
        <video muted loop playsinline preload="none" data-src="${m.prev}"></video>
        <span class="work-dur">${fmt(w.dur)}</span>
        <span class="work-play"><svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg></span>
        <span class="work-progress"></span>
      </div>
      <div class="work-text">
        <p class="work-title">${T(w).name}</p>
        <p class="work-concept">${T(w).short}</p>
      </div>
    </button>`;
  }).join('');
}

renderWorks();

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

/* ---------------- galeria de exemplos ----------------
   No computador a seção fica presa na tela e a rolagem da página
   passa os vídeos para o lado. No celular vira carrossel de arrastar. */
const exPin = $('#exPin');
const exWin = $('#exWindow');
const exBar = $('#exBar');
const exSec = $('#trabalhos');
const exCards = $$('.work', worksEl);
const EX_N = exCards.length;
const exDesktop = () => matchMedia('(min-width: 861px)').matches;
let exIdx = -1, exStep = 0, exScrollStep = 0, exCur = 0, exTarget = 0, exRaf = 0, exVisible = false;

$('#exTotal').textContent = String(EX_N).padStart(2, '0');

function exPlayActive() {
  exCards.forEach((c, k) => { if (k !== exIdx) stopPreview(c); });
  const c = exCards[exIdx];
  if (c && exVisible && viewer.hidden && !reduced) startPreview(c);
}
function exSetActive(i, force = false) {
  i = Math.max(0, Math.min(EX_N - 1, i));
  if (i === exIdx && !force) return;
  exIdx = i;
  exCards.forEach((c, k) => c.classList.toggle('active', k === i));
  const w = WORKS[i];
  $('#exN').textContent = String(i + 1).padStart(2, '0');
  $('#exName').textContent = T(w).name;
  $('#exConcept').textContent = T(w).long;
  $('#exDur').textContent = fmt(w.dur);
  exSec.style.setProperty('--c', COLORS[i % COLORS.length]);
  exSec.classList.toggle('at-start', i === 0);
  exSec.classList.toggle('at-end', i === EX_N - 1);
  exPlayActive();
}
function exProgress() {
  const total = exPin.offsetHeight - innerHeight;
  return total > 0 ? Math.min(1, Math.max(0, -exPin.getBoundingClientRect().top / total)) : 0;
}
function exTick() {
  exCur += (exTarget - exCur) * (reduced ? 1 : 0.16);
  if (Math.abs(exTarget - exCur) < 0.002) exCur = exTarget;
  worksEl.style.transform = `translate3d(${-exCur * exStep}px,0,0)`;
  exRaf = exCur !== exTarget ? requestAnimationFrame(exTick) : 0;
}
function exUpdate() {
  if (!exDesktop()) return;
  const f = exProgress() * (EX_N - 1);
  exTarget = f;
  if (!exRaf) exRaf = requestAnimationFrame(exTick);
  exBar.style.transform = `scaleX(${f / (EX_N - 1)})`;
  exSetActive(Math.round(f));
}
/* coloca as setas nas bordas do vídeo em destaque */
function exArrows() {
  const stage = $('#exStage'), c = exCards[0], m = $('.work-media', c);
  const top = exWin.offsetTop + c.offsetTop + m.offsetTop + m.offsetHeight / 2;
  const left = exDesktop() ? exWin.offsetLeft + c.offsetLeft : (stage.clientWidth - c.offsetWidth) / 2;
  stage.style.setProperty('--ay', `${top}px`);
  stage.style.setProperty('--al', `${left}px`);
  stage.style.setProperty('--ar', `${left + c.offsetWidth}px`);
}
function exLayout() {
  exStep = exCards[1].offsetLeft - exCards[0].offsetLeft;
  exArrows();
  if (exDesktop()) {
    exScrollStep = Math.max(240, innerHeight * 0.36);
    exPin.style.height = `${innerHeight + (EX_N - 1) * exScrollStep}px`;
    exUpdate();
  } else {
    exPin.style.height = '';
    worksEl.style.transform = '';
    exOnSwipe();
  }
}
function exOnSwipe() {
  if (exDesktop()) return;
  const i = Math.round(exWin.scrollLeft / exStep);
  exBar.style.transform = `scaleX(${i / (EX_N - 1)})`;
  exSetActive(i);
}
function exGo(i) {
  i = Math.max(0, Math.min(EX_N - 1, i));
  if (exDesktop()) scrollTo({ top: exPin.getBoundingClientRect().top + scrollY + i * exScrollStep + 1, behavior: reduced ? 'auto' : 'smooth' });
  else exWin.scrollTo({ left: i * exStep, behavior: reduced ? 'auto' : 'smooth' });
}
addEventListener('scroll', exUpdate, { passive: true });
exWin.addEventListener('scroll', exOnSwipe, { passive: true });
addEventListener('resize', () => exLayout());
$('#exPrev').addEventListener('click', () => exGo(exIdx - 1));
$('#exNext').addEventListener('click', () => exGo(exIdx + 1));
$('#exPlay').addEventListener('click', () => openViewer(WORKS[exIdx].id));
addEventListener('keydown', e => {
  if (!exVisible || !viewer.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); exGo(exIdx + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); exGo(exIdx - 1); }
});
worksEl.addEventListener('click', e => {
  const c = e.target.closest('.work');
  if (!c) return;
  const i = +c.dataset.i;
  if (i === exIdx) openViewer(c.dataset.id); else exGo(i);
});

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
  list = WORKS.slice();
  idx = Math.max(0, list.findIndex(w => w.id === id));
  lastFocus = document.activeElement;
  viewer.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  $$('.work.playing').forEach(stopPreview);
  pauseBackground(true);
  clearTimeout(showTimer);
  show.classList.remove('timing');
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
  restartShowTimer();
  exPlayActive();
  if (!fromPop && location.hash.startsWith('#v=')) history.back();
  lastFocus?.focus?.({ preventScroll: true });
}

function load(dir) {
  const w = list[idx];
  const m = media(w.id);
  vStage.classList.remove('swap-up', 'swap-down', 'paused');
  void vStage.offsetWidth;
  if (dir) vStage.classList.add(dir > 0 ? 'swap-up' : 'swap-down');
  vStage.classList.toggle('wide', !!w.wide);
  vStage.style.removeProperty('--ar');
  vVideo.poster = m.poster;
  vVideo.src = m.full;
  vVideo.muted = muted;
  vVideo.play().catch(() => { muted = true; vVideo.muted = true; vVideo.play().catch(() => {}); syncMute(); });
  $('#viewerBg').style.backgroundImage = `url(${m.poster})`;
  $('#vCount').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  $('#vTitle').textContent = T(w).name;
  $('#vDesc').textContent = T(w).long;
  $('#vTags').innerHTML = w.tags.map(t => `<span>${t}</span>`).join('');
  $('#vCta').href = waLink(`Olá, João! Vi o exemplo de ${T(w).name} ("${w.title}") no seu portfólio e quero um vídeo assim.`);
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
vVideo.addEventListener('loadedmetadata', () => {
  if (vVideo.videoWidth) vStage.style.setProperty('--ar', (vVideo.videoWidth / vVideo.videoHeight).toFixed(4));
});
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

/* liga a vitrine e a galeria (dependem do player já criado) */
setShow(0, true);
exLayout();
exSetActive(0, true);
new IntersectionObserver(([en]) => {
  exVisible = en.isIntersecting;
  if (exVisible) exPlayActive(); else exCards.forEach(stopPreview);
}, { threshold: 0, rootMargin: "-20% 0px -20% 0px" }).observe(exSec);
new IntersectionObserver(([en]) => {
  showVisible = en.isIntersecting;
  if (showVisible && viewer.hidden) { showVideo.play().catch(() => {}); restartShowTimer(); }
  else { showVideo.pause(); clearTimeout(showTimer); show.classList.remove('timing'); }
}, { threshold: 0.25 }).observe(show);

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
  $$('#showVideo, .tile-bg, #rawVideo').forEach(v => {
    if (pause) { v.dataset.wasPlaying = !v.paused; v.pause(); }
    else if (v.dataset.wasPlaying === 'true') v.play().catch(() => {});
  });
}

/* ---------------- bruto → editado ---------------- */
const rawStrip = $('#rawStrip');
const KEEP = [1, 3, 5, 6, 8, 10, 11]; // tomadas que entraram no corte (ilustrativo)
rawStrip.innerHTML = Array.from({ length: 12 }, (_, i) =>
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
  $('#rawLabel').textContent = mode === 'bruto' ? 'BRUTO · tomada 6 de 12' : 'EDITADO · 0:21';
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
let lastY = scrollY, ticking = false;
const sections = $$('main section[id]');
const navLinks = $$('.nav-links a');

function onScroll() {
  const y = scrollY;
  nav.classList.toggle('hide', y > lastY && y > 300 && mobileMenu.hidden);
  lastY = y;
  let cur = '';
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  nav.style.setProperty('--read', max > 0 ? (scrollY / max).toFixed(4) : 0);
}, { passive: true });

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

/* ---------------- modo all black ---------------- */
const themeBtn = $('#themeBtn');
function syncThemeBtn() {
  const d = isDark();
  themeBtn.setAttribute('aria-pressed', d);
  themeBtn.setAttribute('aria-label', d ? 'Voltar ao modo claro' : 'Ativar modo all black');
  themeBtn.title = d ? 'Modo claro' : 'Modo all black';
  themeMeta.content = d ? '#000000' : SHOW[si].bg;
}
themeBtn.addEventListener('click', () => {
  const d = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('tema', d ? 'dark' : 'light'); } catch (e) {}
  syncThemeBtn();
});
syncThemeBtn();
