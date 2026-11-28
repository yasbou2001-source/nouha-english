'use strict';
/* Nouha English — which language is being learnt (English or French). Loaded first: it also loads that course's content. */
const FLAGS = {
  en: '<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0 0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0 0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></svg>',
  fr: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#002395"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ED2939"/></svg>',
};
const COURSES = {
  en: { id: 'en', name: 'English', brand: 'Nouha English', logo: 'NE', da: 'lingliziya', bcp: 'en-US', key: 'nouha-english-v1', content: 'data/content.js' },
  fr: { id: 'fr', name: 'Français', brand: 'Nouha Français', logo: 'NF', da: 'lfransawiya', bcp: 'fr-FR', key: 'nouha-french-v1', content: 'data/content_fr.js' },
};
let COURSE_CHOSEN = false; // false on a first visit: the welcome screen asks which language to learn
const COURSE = (() => {
  let id = null;
  try { id = new URLSearchParams(location.search).get('course') || localStorage.getItem('nouha-course'); } catch (e) { /* storage blocked */ }
  if (COURSES[id]) { COURSE_CHOSEN = true; try { localStorage.setItem('nouha-course', id); } catch (e) { /* storage blocked */ } }
  return COURSES[id] || COURSES.en;
})();
function flagIcon(id) { const s = document.createElement('span'); s.className = 'flag'; s.innerHTML = FLAGS[id]; return s; }
function switchCourse(id) {
  try { localStorage.setItem('nouha-course', id); } catch (e) { /* storage blocked */ }
  location.href = `${location.pathname}?course=${id}#/home`;
}
document.documentElement.lang = COURSE.id;
document.write(`<script src="${COURSE.content}"><\/script>`);
