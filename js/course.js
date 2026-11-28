'use strict';
/* Nouha English — who is learning (Nouha or Chourouk) and which language (English or French).
   Loaded first: it also loads that course's content. Each person has her own progress in each language. */
const FLAGS = {
  en: '<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0 0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0 0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></svg>',
  fr: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#002395"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ED2939"/></svg>',
};
const COURSES = {
  en: { id: 'en', name: 'English', da: 'lingliziya', bcp: 'en-US', content: 'data/content.js' },
  fr: { id: 'fr', name: 'Français', da: 'lfransawiya', bcp: 'fr-FR', content: 'data/content_fr.js' },
};
// Nouha keeps the storage keys she has used from the start, so her progress is untouched.
const PROFILES = {
  nouha: { id: 'nouha', name: 'Nouha', color: '#0e7c7b', keys: { en: 'nouha-english-v1', fr: 'nouha-french-v1' } },
  chourouk: { id: 'chourouk', name: 'Chourouk', color: '#b5527a', pron: 'chou-rouk', spellPron: 'si-éytch-o-you-ar-o-you-kéy', keys: { en: 'chourouk-english-v1', fr: 'chourouk-french-v1' } },
};
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
const courseKeyOf = p => (p === 'nouha' ? 'nouha-course' : `nouha-course:${p}`); // last language each person used
const PARAMS = new URLSearchParams(location.search);
const PROFILE = PROFILES[PARAMS.get('p')] || PROFILES[lsGet('nouha-profile')] || null; // null on a first visit
const CHOSEN_COURSE = COURSES[PARAMS.get('course') || (PROFILE && lsGet(courseKeyOf(PROFILE.id)))] || null;
const READY = !!(PROFILE && CHOSEN_COURSE); // otherwise the welcome screen asks who and which language
const COURSE = CHOSEN_COURSE || COURSES.en; // placeholder before the choice, so the other scripts load safely
if (READY) {
  lsSet('nouha-profile', PROFILE.id); lsSet(courseKeyOf(PROFILE.id), COURSE.id);
  COURSE.key = PROFILE.keys[COURSE.id];
  COURSE.brand = `${PROFILE.name} · ${COURSE.name}`;
  document.documentElement.lang = COURSE.id;
  document.documentElement.style.setProperty('--me', PROFILE.color);
  document.write(`<script src="${COURSE.content}?v=${document.currentScript.src.split('v=')[1] || ''}"><\/script>`);
}
// The lessons are written with Nouha as the learner: for another person, put her own name in them.
function personalizeContent() {
  const c = window.NOUHA_CONTENT;
  if (!READY || !c || PROFILE.id === 'nouha') return;
  const spelled = PROFILE.name.toUpperCase().split('').join('-');
  const fix = s => s.replace(/N-O-U-H-A/g, spelled).replace(/én-o-you-éytch-éy/g, PROFILE.spellPron).replace(/nou-ha/g, PROFILE.pron).replace(/\bNouha\b/g, PROFILE.name);
  const walk = o => {
    if (Array.isArray(o)) o.forEach((v, i) => { o[i] = typeof v === 'string' ? fix(v) : walk(v); });
    else if (o && typeof o === 'object') for (const k of Object.keys(o)) o[k] = typeof o[k] === 'string' ? fix(o[k]) : walk(o[k]);
    return o;
  };
  walk(c);
}
function flagIcon(id) { const s = document.createElement('span'); s.className = 'flag'; s.innerHTML = FLAGS[id]; return s; }
function openApp(profile, course) {
  lsSet('nouha-profile', profile); lsSet(courseKeyOf(profile), course);
  location.href = `${location.pathname}?p=${profile}&course=${course}#/home`;
}
function switchCourse(id) { openApp(PROFILE.id, id); }
