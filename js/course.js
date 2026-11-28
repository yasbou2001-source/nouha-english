'use strict';
/* Nouha English — which language is being learnt (English or French). Loaded first: it also loads that course's content. */
const COURSES = {
  en: { id: 'en', name: 'English', brand: 'Nouha English', logo: 'NE', flag: '🇬🇧', da: 'lingliziya', bcp: 'en-US', key: 'nouha-english-v1', content: 'data/content.js' },
  fr: { id: 'fr', name: 'Français', brand: 'Nouha Français', logo: 'NF', flag: '🇫🇷', da: 'lfransawiya', bcp: 'fr-FR', key: 'nouha-french-v1', content: 'data/content_fr.js' },
};
const COURSE = (() => {
  let id = null;
  try { id = new URLSearchParams(location.search).get('course') || localStorage.getItem('nouha-course'); } catch (e) { /* storage blocked */ }
  if (COURSES[id]) { try { localStorage.setItem('nouha-course', id); } catch (e) { /* storage blocked */ } }
  return COURSES[id] || COURSES.en;
})();
function switchCourse(id) {
  try { localStorage.setItem('nouha-course', id); } catch (e) { /* storage blocked */ }
  location.href = `${location.pathname}?course=${id}#/home`;
}
document.documentElement.lang = COURSE.id;
document.write(`<script src="${COURSE.content}"><\/script>`);
