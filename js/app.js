'use strict';
/* Nouha English — router & bootstrap */
const ROUTES = {
  home: viewHome, lessons: viewLessons,
  lesson: (root, id, step) => viewLesson(root, id, step || 'dars'),
  practice: viewPractice, placement: viewPlacement,
  listen: viewListening, read: viewReading,
  speak: (root, tab, id) => viewSpeaking(root, tab || 'pron', id),
  write: (root, tab, id) => viewWriting(root, tab || 'dict', id),
  vocab: viewVocab, progress: viewProgress, settings: viewSettings, help: viewHelp,
};
const NAV = [
  ['home', 'Ddar', 'home'], ['lessons', 'Ddrous', 'book'], ['practice', 'Tamarin', 'bolt'], ['listen', 'Sma3', 'headphones'],
  ['read', '9raya', 'read'], ['speak', 'Klam', 'mic'], ['write', 'Ktaba', 'pen'], ['vocab', 'Kelmat', 'cards'], ['progress', 'Ttaqaddom', 'chart'],
];
// phone: 5 big tabs at the bottom; listening / reading / speaking / writing live under "Tamarin"
const BOTTOM_NAV = ['home', 'lessons', 'practice', 'vocab', 'progress'];
const NAV_PARENT = { lesson: 'lessons', placement: 'home', listen: 'practice', read: 'practice', speak: 'practice', write: 'practice' };
function buildNav() {
  const nav = $('#nav'); nav.innerHTML = '';
  NAV.forEach(([r, label, ic]) => nav.append(el('a', { href: `#/${r}`, 'data-route': r }, icon(ic), label)));
  const bottom = $('#bottom-nav'); bottom.innerHTML = '';
  NAV.filter(([r]) => BOTTOM_NAV.includes(r)).forEach(([r, label, ic]) => bottom.append(el('a', { href: `#/${r}`, 'data-route': r }, icon(ic), el('span', {}, label))));
}
function updateTopbar() {
  const s = Store.state;
  const lv = $('#top-level'); if (lv) lv.textContent = LEVELS[s.level];
  const st = $('#top-streak'); if (st) st.textContent = `🔥 ${s.streak.count}`;
}
function route() {
  Speech.stop();
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const name = parts[0] || 'home';
  if (name === '_') return; // transient reload route
  const fn = ROUTES[name] || viewHome;
  const app = $('#app'); app.innerHTML = '';
  const wrap = el('div', { class: 'wrap' }); app.append(wrap);
  if (!lessons().length) {
    wrap.append(el('div', { class: 'card notice' }, el('h2', {}, 'Lmo7tawa mazal ma tbna'), el('p', {}, 'Le contenu n\'est pas encore généré : lance "python tools/build.py" dans le dossier du site, puis recharge la page.')));
    return;
  }
  try { fn(wrap, ...parts.slice(1)); }
  catch (err) { console.error(err); wrap.append(el('div', { class: 'card' }, el('h2', {}, 'Oups, w9e3 chi mochkil'), el('p', { class: 'da' }, '3awdi 7emmli ssaf7a (F5). Ila b9a lmochkil, 9oli l yassi.'), el('pre', { style: 'white-space:pre-wrap;font-size:.8rem;color:var(--muted)' }, String(err && err.stack || err)))); }
  $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.route === name || (name === 'lesson' && a.dataset.route === 'lessons')));
  $$('#bottom-nav a').forEach(a => a.classList.toggle('active', a.dataset.route === (NAV_PARENT[name] || name)));
  window.scrollTo(0, 0); updateTopbar();
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-say]');
  if (!t) return;
  if (t.closest('.option')) return;
  e.stopPropagation();
  Speech.speak(t.dataset.say, t.dataset.slow ? { rate: 0.62 } : {});
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') Speech.stop(); });
function setupCourse() {
  document.title = `${PROFILE.name} — ${COURSE.id === 'fr' ? 'T3ellmi lfransawiya b darija' : 'T3ellmi lingliziya b darija'}`;
  $('#brand-logo').textContent = PROFILE.name[0]; $('#brand-name').textContent = COURSE.brand;
  const me = $('#who'); me.innerHTML = '';
  me.append(el('span', { class: 'who-avatar' }, PROFILE.name[0]), el('span', { class: 'who-name' }, PROFILE.name), el('span', { class: 'who-caret' }, '⇄'));
  me.title = 'Bdli chkoun kat3ellem (Nouha / Chourouk)';
  me.addEventListener('click', () => { location.href = `${location.pathname}?who=1`; });
  const sw = $('#course-switch'); sw.innerHTML = '';
  Object.values(COURSES).forEach(c => sw.append(el('button', {
    type: 'button', class: c.id === COURSE.id ? 'on' : '', 'aria-pressed': c.id === COURSE.id ? 'true' : 'false',
    title: c.id === COURSE.id ? `Daba kat3ellmi ${c.da}` : `Bdli l ${c.da}`,
    onClick: () => { if (c.id !== COURSE.id) switchCourse(c.id); },
  }, flagIcon(c.id), el('span', {}, c.id.toUpperCase()))));
}
/* start screen: who is learning, then which language */
function viewWelcome(step, who) {
  document.body.classList.add('welcome-mode');
  document.title = 'Nouha & Chourouk — T3ellmo lingliziya w lfransawiya b darija';
  const app = $('#app'); app.innerHTML = '';
  const wrap = el('div', { class: 'wrap welcome' }); app.append(wrap);
  if (step !== 'lang') {
    const card = p => el('button', { class: 'lang-card who-card', style: `--me:${p.color}`, onClick: () => viewWelcome('lang', p) },
      el('div', { class: 'who-big' }, p.name[0]), el('div', { class: 'lc-name' }, p.name), el('div', { class: 'lc-go' }, 'Ana →'));
    wrap.append(el('div', { class: 'welcome-logo' }, '👋'), el('h1', {}, 'Mer7ba bikom!'),
      el('p', { class: 'da welcome-lead' }, 'Chkoun li ghadi tt3ellem daba?'),
      el('div', { class: 'lang-cards' }, card(PROFILES.nouha), card(PROFILES.chourouk)),
      el('p', { class: 'da small muted' }, 'Kol wa7da 3ndha ttaqaddom dyalha bou7dha, f lingliziya w f lfransawiya.'));
    return;
  }
  const last = lsGet(courseKeyOf(who.id));
  const card = c => el('button', { class: 'lang-card' + (c.id === last ? ' last' : ''), onClick: () => openApp(who.id, c.id) },
    flagIcon(c.id), el('div', { class: 'lc-name' }, c.id === 'en' ? 'Lingliziya' : 'Lfransawiya'), el('div', { class: 'lc-sub' }, c.name),
    c.id === last ? el('div', { class: 'lc-last' }, 'Akhir merra') : null, el('div', { class: 'lc-go' }, c.id === last ? 'Kemmli →' : 'Bdi →'));
  wrap.append(el('div', { class: 'welcome-logo', style: `background:${who.color}` }, who.name[0]), el('h1', {}, `Mer7ba ${who.name}! 😊`),
    el('p', { class: 'da welcome-lead' }, 'Chno bghiti tt3ellmi? Kolchi mchrou7 b darija, b sot w b lmicro.'),
    el('div', { class: 'lang-cards' }, card(COURSES.en), card(COURSES.fr)),
    el('button', { class: 'btn btn-ghost', onClick: () => viewWelcome() }, '← Machi ana'));
}
function boot() {
  if (!READY || PARAMS.get('who')) return viewWelcome();
  personalizeContent();
  setupCourse();
  Store.load();
  document.documentElement.classList.toggle('big', !!Store.state.settings.bigText);
  Speech.init();
  Store.touchDay();
  buildNav();
  window.addEventListener('hashchange', route);
  if (!location.hash) location.hash = '#/home';
  route();
  if (Store.state.seedJustApplied) { delete Store.state.seedJustApplied; Store.save(); toast(`Mar7ba ${Store.state.name}! Ttaqaddom dyalek rje3 ✓`); }
}
document.addEventListener('DOMContentLoaded', boot);
