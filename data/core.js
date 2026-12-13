/* Concept Comics: shared data used by every subject file.
   Each subject file adds lessons with addLesson({...}).
   Lesson format:
     id, subject (id from syllabus.js), topic (number), title, emoji, mins, spec,
     terms: { 'term': 'definition' },
     steps: [
       {k:'p', cap, vis, lines:[{w:'z'|'k', t:'text', s:'simpler text'}], tip},   // panel
       {k:'c', q, o:[[answer, 1 or 0, explanation], ...]},                        // checkpoint
       {k:'r', points:[...], tip}                                               // recap
     ],
     design: { obj, prior, seq, mis:[...], dec:[...] }
   In text: [[term]] makes a tappable key term ([[term|shown words]] to show different words), **bold**, `code`.
*/
var LESSONS = {};
var SVG = {};
function addLesson(L){ LESSONS[L.id] = L; }

var AV = {
  z: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#ff5d8f" stroke="#1d1b2f" stroke-width="2.5"/><circle cx="24" cy="11" r="5.5" fill="#2b1d16"/><path d="M11 33c0-12 6-19 13-19s13 7 13 19z" fill="#2b1d16"/><circle cx="24" cy="27" r="10" fill="#c98b5b" stroke="#1d1b2f" stroke-width="1.5"/><circle cx="20.5" cy="26" r="1.5" fill="#1d1b2f"/><circle cx="27.5" cy="26" r="1.5" fill="#1d1b2f"/><path d="M20.5 30.5q3.5 3 7 0" stroke="#1d1b2f" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
  k: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#ffd23f" stroke="#1d1b2f" stroke-width="2.5"/><line x1="24" y1="9" x2="24" y2="14" stroke="#1d1b2f" stroke-width="2"/><circle cx="24" cy="8" r="2.6" fill="#ff5d8f" stroke="#1d1b2f" stroke-width="1.5"/><rect x="11" y="14" width="26" height="22" rx="7" fill="#3a86ff" stroke="#1d1b2f" stroke-width="2"/><rect x="15" y="18" width="18" height="11" rx="4" fill="#e8f1ff"/><circle cx="20" cy="23.5" r="2" fill="#1d1b2f"/><circle cx="28" cy="23.5" r="2" fill="#1d1b2f"/><path d="M20 32.5h8" stroke="#e8f1ff" stroke-width="2" stroke-linecap="round"/></svg>'
};
var NAMES = {z:'Zara', k:'Kip'};

/* arrow marker reused by diagrams */
var MK = '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1d1b2f"/></marker></defs>';

var CHECKLIST = [
  ['Will a 15-year-old understand this?','Plain words first; key terms are tappable; the Simpler switch rewrites hard lines.'],
  ['Are concepts introduced in the right order?','Each lesson moves from a real question → concrete idea → the rule → the hardest idea last.'],
  ['Is there too much on one page?','One idea per panel: a caption, one visual and two or three speech bubbles.'],
  ['Does the illustration really help?','Visuals show structure (equations, tables, code, diagrams), not decoration.'],
  ['Could it be simpler?','Checkpoints show where students go wrong, and every wrong answer explains the mistake.']
];
