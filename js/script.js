/* =====================================================================
   PORTFOLIO SCRIPT  -  Abhinav E Anil
   ---------------------------------------------------------------------
   This file has TWO jobs:
     PART 1 - DATA  : the lists you edit (skills, achievements, projects,
                      certificates, activities). Look for "EDIT ME".
     PART 2 - CODE  : the features that make the page interactive.
                      You don't need to change anything below the
                      "PART 2" line to customise your portfolio.

   Features in Part 2:
     1.  Helpers (small tools used everywhere)
     2.  Theme toggle (dark / light)
     3.  Navigation (hamburger menu, smooth scroll, active link)
     4.  Scroll effects (progress bar, back-to-top, reveal animations)
     5.  Hero (typing animation + floating code symbols)
     6.  Skills (editable)
     7.  Achievements (filter + counters)
     8.  Projects (expandable cards)
     9.  Certificates (preview window)
    10.  Activities timeline
    11.  Contact form validation
    12.  Placeholder-link guards + start-up
   ===================================================================== */

'use strict';

// Tell the CSS that JavaScript is running (used by the reveal animation).
document.documentElement.classList.add('js');


/* =====================================================================
   PART 1 - DATA  (EDIT ME)
   ===================================================================== */

/* ---------- Basic settings ---------- */
const CONFIG = {
  // 1. Put your resume PDF next to index.html and name it resume.pdf
  // 2. Then change this to true so the "Download Resume" button works.
  resumeReady: false,

  // Phrases that the hero section types out (one after another).
  typingPhrases: [
    'BCA Design Technology Student',
    'Aspiring Software Developer',
    'Python & Web Learner',
    'Curious Problem Solver'
  ]
};


/* ---------- Skills ----------
   level: 1 = Just starting, 2 = Beginner, 3 = Learning, 4 = Comfortable
   These starting levels are only SAMPLES. You can also change levels,
   add skills and remove skills right on the website (your changes are
   saved in your browser). To change the defaults, edit them here. */
const SKILL_LEVELS = [
  { label: 'Just starting', percent: 20 },
  { label: 'Beginner',      percent: 45 },
  { label: 'Learning',      percent: 70 },
  { label: 'Comfortable',   percent: 90 }
];

const DEFAULT_SKILLS = [
  { name: 'Programming Languages', icon: '⌨️', skills: [
    { name: 'C',          level: 2 },
    { name: 'Python',     level: 2 },
    { name: 'Java',       level: 1 },
    { name: 'JavaScript', level: 1 }
  ]},
  { name: 'Web Development', icon: '🌐', skills: [
    { name: 'HTML',       level: 2 },
    { name: 'CSS',        level: 2 },
    { name: 'JavaScript', level: 1 }
  ]},
  { name: 'CS Fundamentals', icon: '🧠', skills: [
    { name: 'Data Structures & Algorithms', level: 1 },
    { name: 'Object-Oriented Programming',  level: 1 },
    { name: 'Database Management Systems',  level: 1 },
    { name: 'Computer Networks',            level: 1 },
    { name: 'Operating Systems',            level: 1 }
  ]},
  { name: 'Tools & Platforms', icon: '🧰', skills: [
    { name: 'Git & GitHub', level: 1 },
    { name: 'VS Code',      level: 2 },
    { name: 'MySQL',        level: 1 },
    { name: 'Linux basics', level: 1 }
  ]}
];


/* ---------- Achievement categories ----------
   The "id" must match a "cat-..." colour class in style.css. */
const CATEGORIES = [
  { id: 'academic',    label: 'Academic',               icon: '🎓' },
  { id: 'programming', label: 'Programming',            icon: '💻' },
  { id: 'projects',    label: 'Projects',               icon: '🛠️' },
  { id: 'events',      label: 'Technical Events',       icon: '🏆' },
  { id: 'learning',    label: 'Learning',               icon: '📚' },
  { id: 'leadership',  label: 'Leadership & Community', icon: '🤝' }
];

/* ---------- Achievements ----------
   IMPORTANT: Every card below is a SAMPLE PLACEHOLDER (sample: true).
   None of them is a real achievement. To use the section:
     1. Replace the title / description / date with your real achievement.
     2. Change  sample: true  to  sample: false  (this removes the Sample label).
     3. Optional: proof: 'images/my-certificate.jpg'  (a picture of your proof)
     4. Optional: link:  'https://...'                (a public link)
     5. Delete the cards you don't need and copy a card to add more.   */
const ACHIEVEMENTS = [
  /* ----- Academic ----- */
  { category: 'academic', sample: true, title: 'Subject Topper',
    description: 'Template: write the subject, the semester and your rank or score when you earn this.',
    date: 'Add date', proof: '', link: '' },
  { category: 'academic', sample: true, title: 'Strong Semester Result',
    description: 'Template: add your SGPA or percentage and the semester. Delete this card if it does not apply.',
    date: 'Add date', proof: '', link: '' },

  /* ----- Programming ----- */
  { category: 'programming', sample: true, title: 'HackerRank Problem Solving',
    description: 'Template: mention how many problems you solved or the badge you earned, and link your profile.',
    date: 'Add date', proof: '', link: '' },
  { category: 'programming', sample: true, title: 'Coding Competition',
    description: 'Template: name the contest, the date and your result. Taking part counts too.',
    date: 'Add date', proof: '', link: '' },

  /* ----- Projects ----- */
  { category: 'projects', sample: true, title: 'Personal Portfolio Website',
    description: 'Template: this very site can count once you publish it. Add the live link when it is online.',
    date: 'Add date', proof: '', link: '' },
  { category: 'projects', sample: true, title: 'JavaScript Calculator',
    description: 'Template: say what it does and one thing you learned while building it.',
    date: 'Add date', proof: '', link: '' },

  /* ----- Technical events ----- */
  { category: 'events', sample: true, title: 'Hackathon Participation',
    description: 'Template: add the event name, your team, and what you built or learned.',
    date: 'Add date', proof: '', link: '' },
  { category: 'events', sample: true, title: 'Technical Workshop Attended',
    description: 'Template: add the workshop topic, who hosted it and your biggest takeaway.',
    date: 'Add date', proof: '', link: '' },

  /* ----- Learning ----- */
  { category: 'learning', sample: true, title: 'Online Course Completed',
    description: 'Template: NPTEL, Coursera, freeCodeCamp and others count. Add the course, platform and date.',
    date: 'Add date', proof: '', link: '' },
  { category: 'learning', sample: true, title: 'New Programming Language Learned',
    description: 'Template: name the language and the small program you wrote to practise it.',
    date: 'Add date', proof: '', link: '' },

  /* ----- Leadership & community ----- */
  { category: 'leadership', sample: true, title: 'Volunteered at a College Tech Event',
    description: 'Template: describe the event and the role you played behind the scenes.',
    date: 'Add date', proof: '', link: '' },
  { category: 'leadership', sample: true, title: 'Peer-Learning Session',
    description: 'Template: add the topic you helped classmates with and how many people joined.',
    date: 'Add date', proof: '', link: '' }
];


/* ---------- Projects ----------
   These are project IDEAS for a first-year student, not finished work.
   When you build one, add:  github: 'https://github.com/...'
                             demo:   'https://...'
   (and optionally image: 'images/project1.png'). */
const PROJECTS = [
  { title: 'Personal Portfolio Website', emoji: '🌐',
    description: 'A responsive website that introduces me, my skills and my work.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    learn: ['Page structure with semantic HTML', 'Layouts and responsive design', 'Adding interactivity with JavaScript'],
    github: '', demo: '', image: '' },
  { title: 'Simple Calculator', emoji: '🧮',
    description: 'A calculator that handles basic arithmetic with a clean button layout.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    learn: ['Handling button clicks', 'Working with numbers and operators', 'Basic input checking'],
    github: '', demo: '', image: '' },
  { title: 'Student Record Management System', emoji: '🗂️',
    description: 'A menu-driven program to add, search, update and delete student records.',
    tech: ['Python'],
    learn: ['Lists, dictionaries and functions', 'Reading and writing files', 'Designing a simple menu'],
    github: '', demo: '', image: '' },
  { title: 'To-Do List Application', emoji: '✅',
    description: 'Add, complete and delete tasks, with the list saved in the browser.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    learn: ['Changing the page with the DOM', 'Working with arrays', 'Saving data with localStorage'],
    github: '', demo: '', image: '' },
  { title: 'Library Management System', emoji: '📚',
    description: 'Keep track of books and members using a MySQL database.',
    tech: ['Python', 'MySQL'],
    learn: ['Designing database tables', 'Writing SQL queries', 'Connecting Python to a database'],
    github: '', demo: '', image: '' },
  { title: 'Number Guessing Game', emoji: '🎯',
    description: 'The computer picks a secret number and the player tries to guess it.',
    tech: ['Python'],
    learn: ['Loops and conditions', 'The random module', 'Taking user input'],
    github: '', demo: '', image: '' },
  { title: 'Tic-Tac-Toe Game', emoji: '⭕',
    description: 'A two-player game with win and draw detection.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    learn: ['Storing game state in an array', 'Checking for a winner', 'Handling player turns with events'],
    github: '', demo: '', image: '' }
];


/* ---------- Certificates ----------
   All SAMPLE placeholders. For a real one:
     title, issuer, date  -> your details
     image: 'images/python-cert.jpg'   (picture of the certificate)
     link:  'https://...'              (verification link, optional)
     sample: false                     (removes the Sample label)        */
const CERTIFICATES = [
  { title: 'Programming Fundamentals (C / Java)', icon: '💻', issuer: 'Add issuing organization', date: 'Add date', image: '', link: '', sample: true },
  { title: 'Python Programming',                  icon: '🐍', issuer: 'Add issuing organization', date: 'Add date', image: '', link: '', sample: true },
  { title: 'Web Development Basics',              icon: '🌐', issuer: 'Add issuing organization', date: 'Add date', image: '', link: '', sample: true },
  { title: 'Database / MySQL Basics',             icon: '🗄️', issuer: 'Add issuing organization', date: 'Add date', image: '', link: '', sample: true },
  { title: 'Technical Workshop Participation',    icon: '🛠️', issuer: 'Add issuing organization', date: 'Add date', image: '', link: '', sample: true },
  { title: 'Online Course Completion',            icon: '🎓', issuer: 'Add issuing organization', date: 'Add date', image: '', link: '', sample: true }
];


/* ---------- Workshops & activities (timeline) ----------
   Newest first. All SAMPLE placeholders. */
const ACTIVITIES = [
  { type: 'Workshop',        title: 'College Workshop',          date: 'Add date', sample: true,
    text: 'Template: write the workshop name, who hosted it and one thing you learned.' },
  { type: 'Seminar',         title: 'Technical Seminar',         date: 'Add date', sample: true,
    text: 'Template: add the topic, the speaker and why it interested you.' },
  { type: 'Bootcamp',        title: 'Coding Bootcamp',           date: 'Add date', sample: true,
    text: 'Template: add the bootcamp name, its length and what you built.' },
  { type: 'Hackathon',       title: 'Hackathon',                 date: 'Add date', sample: true,
    text: 'Template: add the event name, your team and your idea.' },
  { type: 'Department',      title: 'Department Activity',       date: 'Add date', sample: true,
    text: 'Template: describe the activity and your part in it.' },
  { type: 'Tech Fest',       title: 'Tech Fest',                 date: 'Add date', sample: true,
    text: 'Template: add the fest name and the events you joined.' },
  { type: 'Volunteering',    title: 'Volunteering',              date: 'Add date', sample: true,
    text: 'Template: describe how you helped and what you gained from it.' },
  { type: 'Peer Learning',   title: 'Peer-Learning Session',     date: 'Add date', sample: true,
    text: 'Template: add the topic you studied or taught with classmates.' }
];


/* =====================================================================
   PART 2 - CODE  (you do not need to edit below this line)
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. HELPERS
   --------------------------------------------------------------------- */

// Shortcuts for finding elements
const $  = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

// People who prefer less motion get calmer animations
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Names used to save things in the browser (localStorage)
const STORAGE = { theme: 'spidey-portfolio-theme', skills: 'spidey-portfolio-skills' };

// Create an element:  el('div', 'card big', 'Hello')
// We use textContent (not innerHTML) so typed text can never inject HTML.
function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Save / load data in the browser. try/catch because some browsers
// block storage in private mode; the page still works without it.
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* ignore */ }
}

// A short message that pops up at the bottom of the screen
let toastTimer;
function showToast(message) {
  let toast = $('#toast');
  if (!toast) {
    toast = el('div', 'toast');
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3800);
}

// Refuse "javascript:" links so a typo can never run code
function cleanUrl(url) {
  if (!url || /^\s*javascript:/i.test(url)) return '';
  return url;
}

// Build a button that is a real link when a URL exists,
// or a button that explains what to do when the URL is still empty.
function makeLinkButton(label, url, className, missingMessage) {
  const safeUrl = cleanUrl(url);
  if (safeUrl) {
    const link = el('a', className, label);
    link.href = safeUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }
  const button = el('button', className, label);
  button.type = 'button';
  button.addEventListener('click', () => showToast(missingMessage));
  return button;
}

// Show an image if a file name was given, otherwise (or if the file
// is missing) show a placeholder instead.
function imageOrPlaceholder(src, alt, buildPlaceholder) {
  if (!src) return buildPlaceholder();
  const img = el('img');
  img.src = src;
  img.alt = alt;
  img.loading = 'lazy';
  img.addEventListener('error', () => img.replaceWith(buildPlaceholder()));
  return img;
}


/* ---------------------------------------------------------------------
   2. THEME TOGGLE (dark / light)
   --------------------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const button = $('#theme-toggle');
  const icon = $('#theme-icon');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    icon.textContent = theme === 'dark' ? '☀' : '☾';
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  // Start with the saved choice, otherwise the dark navy look
  const saved = loadJSON(STORAGE.theme, 'dark');
  applyTheme(saved === 'light' ? 'light' : 'dark');

  button.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveJSON(STORAGE.theme, next);
  });
}


/* ---------------------------------------------------------------------
   3. NAVIGATION
   --------------------------------------------------------------------- */
function initNavigation() {
  const header = $('#site-header');
  const hamburger = $('#hamburger');
  const menu = $('#nav-links');

  // --- Hamburger menu ---
  function setMenu(open) {
    menu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  hamburger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

  // Close the menu after choosing a link
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  // ...or when clicking outside it
  document.addEventListener('click', (event) => {
    if (menu.classList.contains('open') && !header.contains(event.target)) setMenu(false);
  });
  // ...or when the window becomes wide enough for the normal menu
  window.addEventListener('resize', () => { if (window.innerWidth > 1000) setMenu(false); });

  // Escape closes the menu or the certificate window
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!$('#cert-modal').hidden) {
      closeModal();
    } else if (menu.classList.contains('open')) {
      setMenu(false);
      hamburger.focus();
    }
  });

  // --- Smooth scrolling for every link that starts with "#" ---
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (hash.length < 2) return;

    let target = null;
    try { target = document.querySelector(hash); } catch (error) { return; }
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', hash); } catch (error) { /* ignore */ }

    // Move keyboard focus to the section too (good for screen readers)
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
}


/* ---------------------------------------------------------------------
   4. SCROLL EFFECTS
   --------------------------------------------------------------------- */
let revealObserver = null;   // watches elements that should fade in

function initScrollEffects() {
  const header = $('#site-header');
  const progress = $('#scroll-progress');
  const backToTop = $('#back-to-top');
  const sections = $$('main section[id]');
  const navLinks = $$('.nav-link');
  let waiting = false;

  // Which section are we in? Highlight its menu link.
  function updateActiveLink() {
    const position = window.scrollY + header.offsetHeight + 120;
    let currentId = sections[0].id;

    sections.forEach((section) => {
      if (section.offsetTop <= position) currentId = section.id;
    });
    // At the very bottom of the page, the last section is "current"
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function onScroll() {
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle('scrolled', scrolled > 10);
    progress.style.width = (maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0) + '%';
    backToTop.classList.toggle('show', scrolled > 600);
    updateActiveLink();
    waiting = false;
  }

  // requestAnimationFrame keeps scrolling smooth (runs at most once per frame)
  window.addEventListener('scroll', () => {
    if (!waiting) { waiting = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // Back-to-top button
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  // --- Fade-in-on-scroll animation ---
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealElement(entry.target);
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
}

// Make one element visible (and start counters if it holds any)
function revealElement(element) {
  element.classList.add('visible');
  if (element.id === 'achievement-stats') animateCounters(element);
  // After the animation, remove the "reveal" class so the element goes back
  // to its normal styles (this keeps the card hover effects working).
  setTimeout(() => {
    element.style.transitionDelay = '';
    element.classList.remove('reveal');
  }, 1600);
}

// Start watching every ".reveal" element inside "root"
function watchReveals(root = document) {
  $$('.reveal:not(.visible)', root).forEach((element) => {
    if (revealObserver) revealObserver.observe(element);
    else revealElement(element);   // very old browsers: just show everything
  });
}

// Give cards in a grid a small delay each so they appear one by one
function stagger(element, index) {
  element.style.transitionDelay = (index % 6) * 70 + 'ms';
}


/* ---------------------------------------------------------------------
   5. HERO: typing animation + floating symbols
   --------------------------------------------------------------------- */
function initTyping() {
  const target = $('#typing-text');
  const phrases = CONFIG.typingPhrases;

  // With "reduce motion", just show the first phrase
  if (reduceMotion || phrases.length === 0) {
    target.textContent = phrases[0] || '';
    return;
  }

  let phraseIndex = 0;
  let letterCount = 0;
  let deleting = false;

  function tick() {
    const phrase = phrases[phraseIndex];
    letterCount += deleting ? -1 : 1;
    target.textContent = phrase.slice(0, letterCount);

    let delay = deleting ? 45 : 95;
    if (!deleting && letterCount === phrase.length) {
      deleting = true;        // finished typing: pause, then start deleting
      delay = 1600;
    } else if (deleting && letterCount === 0) {
      deleting = false;       // finished deleting: move to the next phrase
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  }
  tick();
}

function initFloatingSymbols() {
  const holder = $('#floating-symbols');
  if (reduceMotion) return;

  const symbols = ['{ }', '</>', ';', '01', '#', '( )', '=>', '[ ]', '&&', '++', 'if', 'int'];
  const count = window.innerWidth < 700 ? 10 : 18;

  for (let i = 0; i < count; i++) {
    const symbol = el('span', 'symbol', symbols[i % symbols.length]);
    symbol.style.left = Math.random() * 96 + '%';
    symbol.style.fontSize = 14 + Math.random() * 20 + 'px';
    symbol.style.animationDuration = 14 + Math.random() * 14 + 's';
    symbol.style.animationDelay = '-' + Math.random() * 20 + 's';  // negative = already mid-flight
    holder.appendChild(symbol);
  }
}


/* ---------------------------------------------------------------------
   6. SKILLS (editable)
   --------------------------------------------------------------------- */
let skillGroups = [];

function cloneData(data) { return JSON.parse(JSON.stringify(data)); }

// Make sure saved data looks right before using it
function isValidGroup(group) {
  return group && typeof group.name === 'string' && Array.isArray(group.skills) &&
    group.skills.every((skill) => skill && typeof skill.name === 'string' && skill.level >= 1 && skill.level <= SKILL_LEVELS.length);
}
function loadSkills() {
  const saved = loadJSON(STORAGE.skills, null);
  if (Array.isArray(saved) && saved.length > 0 && saved.every(isValidGroup)) return saved;
  return cloneData(DEFAULT_SKILLS);
}
function saveSkills() { saveJSON(STORAGE.skills, skillGroups); }

function setSkillMessage(text) { $('#skill-message').textContent = text; }

// Fill the "group" drop-down next to the Add button
function fillGroupSelect() {
  const select = $('#new-skill-group');
  const previous = select.value;
  select.textContent = '';
  skillGroups.forEach((group, index) => {
    const option = el('option', '', group.name);
    option.value = String(index);
    select.appendChild(option);
  });
  if (previous && Number(previous) < skillGroups.length) select.value = previous;
}

// Draw one skill row (name, level button, remove button, progress bar)
function buildSkillRow(skill, groupIndex, skillIndex) {
  const row = el('li', 'skill-item');

  const top = el('div', 'skill-top');
  top.appendChild(el('span', 'skill-name', skill.name));

  const controls = el('div', 'skill-controls');
  const levelButton = el('button', 'skill-level');
  levelButton.type = 'button';
  levelButton.title = 'Click to change your level';

  const removeButton = el('button', 'skill-remove', '×');
  removeButton.type = 'button';
  removeButton.setAttribute('aria-label', 'Remove ' + skill.name);
  removeButton.title = 'Remove this skill';

  controls.append(levelButton, removeButton);
  top.appendChild(controls);

  const bar = el('div', 'skill-bar');
  const fill = el('div', 'skill-fill');
  bar.appendChild(fill);
  row.append(top, bar);

  // Update the label and bar width to match the current level
  function paint() {
    const info = SKILL_LEVELS[skill.level - 1];
    levelButton.textContent = info.label;
    levelButton.setAttribute('aria-label', skill.name + ': ' + info.label + '. Click to change level.');
    fill.style.setProperty('--w', info.percent + '%');
  }
  paint();

  // Clicking the level label goes to the next level (1 -> 2 -> 3 -> 4 -> 1)
  levelButton.addEventListener('click', () => {
    skill.level = (skill.level % SKILL_LEVELS.length) + 1;
    paint();
    saveSkills();
  });

  // The × button removes the skill
  removeButton.addEventListener('click', () => {
    skillGroups[groupIndex].skills.splice(skillIndex, 1);
    saveSkills();
    renderSkills(true);
    setSkillMessage('Removed "' + skill.name + '". You can add it back any time.');
    // Put keyboard focus somewhere sensible after the list redraws
    const nextRemove = $$('.skill-group', $('#skills-grid'))[groupIndex].querySelector('.skill-remove');
    (nextRemove || $('#new-skill-name')).focus();
  });

  return row;
}

// Draw all the skill groups. "showAtOnce" skips the fade-in (used after edits).
function renderSkills(showAtOnce) {
  const grid = $('#skills-grid');
  grid.textContent = '';

  skillGroups.forEach((group, groupIndex) => {
    // After an edit the cards appear instantly (already "visible"),
    // otherwise they fade in when scrolled into view.
    const card = el('article', 'card skill-group ' + (showAtOnce ? 'visible' : 'reveal'));

    const title = el('h3', 'skill-group-title');
    title.append(el('span', 'icon', group.icon || '⭐'), document.createTextNode(group.name));
    card.appendChild(title);

    const list = el('ul', 'skill-list');
    if (group.skills.length === 0) {
      list.appendChild(el('li', 'muted', 'No skills here yet. Add one above!'));
    }
    group.skills.forEach((skill, skillIndex) => {
      list.appendChild(buildSkillRow(skill, groupIndex, skillIndex));
    });
    card.appendChild(list);

    if (!showAtOnce) stagger(card, groupIndex);
    grid.appendChild(card);
  });

  fillGroupSelect();
  watchReveals(grid);
}

function initSkills() {
  skillGroups = loadSkills();
  renderSkills(false);

  // "Add" form
  $('#add-skill-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = $('#new-skill-name');
    const name = input.value.trim();
    const group = skillGroups[Number($('#new-skill-group').value)];

    if (!name) { setSkillMessage('Please type a skill name first.'); input.focus(); return; }
    if (!group) { setSkillMessage('Please choose a group.'); return; }

    const duplicate = group.skills.some((skill) => skill.name.toLowerCase() === name.toLowerCase());
    if (duplicate) { setSkillMessage('"' + name + '" is already in ' + group.name + '.'); return; }

    group.skills.push({ name: name, level: 1 });
    saveSkills();
    renderSkills(true);
    input.value = '';
    input.focus();
    setSkillMessage('Added "' + name + '" to ' + group.name + '. Click its level label to change it.');
  });

  // "Reset skills" button
  $('#reset-skills').addEventListener('click', () => {
    if (!window.confirm('Reset all skills back to the original list?')) return;
    skillGroups = cloneData(DEFAULT_SKILLS);
    saveSkills();
    renderSkills(true);
    setSkillMessage('Skills have been reset.');
  });
}


/* ---------------------------------------------------------------------
   7. ACHIEVEMENTS (filter + counters)
   --------------------------------------------------------------------- */
let activeCategory = 'all';

// Small placeholder box shown where a proof image should go
function proofPlaceholder() {
  const box = el('div', 'proof-placeholder');
  box.append(el('span', 'big', '🏅'), el('span', '', 'Proof / certificate image'));
  return box;
}

function buildAchievementCard(item, index) {
  // If the category name is misspelled, fall back to the first category
  const category = CATEGORIES.find((c) => c.id === item.category) || CATEGORIES[0];

  const card = el('article', 'card achievement-card reveal cat-' + category.id + (item.sample ? ' is-sample' : ''));

  const proof = el('div', 'proof');
  proof.appendChild(imageOrPlaceholder(item.proof, 'Proof of achievement: ' + item.title, proofPlaceholder));
  card.appendChild(proof);

  const body = el('div', 'achievement-body');

  const meta = el('div', 'achievement-meta');
  meta.appendChild(el('span', 'badge badge-cat', category.label));
  if (item.sample) meta.appendChild(el('span', 'badge badge-sample', 'Sample'));
  meta.appendChild(el('span', 'achievement-date', item.date));
  body.appendChild(meta);

  body.appendChild(el('h3', '', item.title));
  body.appendChild(el('p', '', item.description));

  // Only show a link button when a real link was added
  if (cleanUrl(item.link)) {
    body.appendChild(makeLinkButton('View link', item.link, 'btn btn-outline btn-small', ''));
  }

  card.appendChild(body);
  stagger(card, index);
  return card;
}

function renderAchievements() {
  const grid = $('#achievement-grid');
  grid.textContent = '';

  const shown = ACHIEVEMENTS.filter((item) => activeCategory === 'all' || item.category === activeCategory);
  shown.forEach((item, index) => grid.appendChild(buildAchievementCard(item, index)));

  $('#achievement-empty').hidden = shown.length > 0;
  watchReveals(grid);
}

function renderAchievementFilters() {
  const bar = $('#achievement-filters');
  bar.textContent = '';

  const options = [{ id: 'all', label: 'All', icon: '✨' }].concat(CATEGORIES);
  options.forEach((option) => {
    const count = option.id === 'all'
      ? ACHIEVEMENTS.length
      : ACHIEVEMENTS.filter((item) => item.category === option.id).length;

    const button = el('button', 'filter-btn', option.icon + ' ' + option.label + ' (' + count + ')');
    button.type = 'button';
    button.dataset.category = option.id;
    button.setAttribute('aria-pressed', String(option.id === activeCategory));
    button.classList.toggle('active', option.id === activeCategory);
    bar.appendChild(button);
  });
}

function renderAchievementStats() {
  const samples = ACHIEVEMENTS.filter((item) => item.sample).length;
  const real = ACHIEVEMENTS.length - samples;

  const stats = [
    { value: CATEGORIES.length, label: 'Categories' },
    { value: samples,           label: 'Sample cards to replace' },
    { value: real,              label: 'Your real achievements' }
  ];

  const row = $('#achievement-stats');
  row.textContent = '';
  stats.forEach((stat) => {
    const box = el('div', 'stat');
    const number = el('span', 'stat-num', '0');
    number.dataset.target = String(stat.value);
    box.append(number, el('span', 'stat-label', stat.label));
    row.appendChild(box);
  });
}

// Count up from 0 to the target number
function animateCounters(container) {
  $$('.stat-num', container).forEach((number) => {
    const target = Number(number.dataset.target) || 0;
    if (reduceMotion || target === 0) { number.textContent = String(target); return; }

    const duration = 1200;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);      // starts fast, ends slow
      number.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function initAchievements() {
  renderAchievementStats();
  renderAchievementFilters();
  renderAchievements();

  // One click listener for all the filter buttons
  $('#achievement-filters').addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;
    activeCategory = button.dataset.category;
    $$('.filter-btn').forEach((other) => {
      const isActive = other === button;
      other.classList.toggle('active', isActive);
      other.setAttribute('aria-pressed', String(isActive));
    });
    renderAchievements();
  });
}


/* ---------------------------------------------------------------------
   8. PROJECTS (expandable cards)
   --------------------------------------------------------------------- */
function buildProjectCard(project, index) {
  const card = el('article', 'card project-card reveal');

  // Preview picture (or an emoji placeholder)
  const preview = el('div', 'project-preview');
  preview.appendChild(imageOrPlaceholder(project.image, 'Screenshot of ' + project.title,
    () => el('span', 'emoji', project.emoji || '💡')));
  if (!project.image) preview.appendChild(el('span', 'caption', 'Preview placeholder'));
  card.appendChild(preview);

  const body = el('div', 'project-body');

  const badges = el('div', 'achievement-meta');
  badges.appendChild(el('span', 'badge badge-sample', 'Sample idea'));
  body.appendChild(badges);

  body.appendChild(el('h3', '', project.title));
  body.appendChild(el('p', '', project.description));

  const tags = el('ul', 'tag-list');
  project.tech.forEach((tech) => tags.appendChild(el('li', 'tag', tech)));
  body.appendChild(tags);

  // "Details" toggle + hidden area
  const moreId = 'project-more-' + index;
  const toggle = el('button', 'link-btn', 'What I will practise ▾');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', moreId);

  const more = el('div', 'project-more');
  more.id = moreId;
  const inner = el('div', 'project-more-inner');
  const learnList = el('ul');
  project.learn.forEach((point) => learnList.appendChild(el('li', '', point)));
  inner.appendChild(learnList);
  more.appendChild(inner);

  toggle.addEventListener('click', () => {
    const open = card.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Hide details ▴' : 'What I will practise ▾';
  });
  body.append(toggle, more);

  // GitHub + Live Demo buttons
  const actions = el('div', 'project-actions');
  actions.appendChild(makeLinkButton('GitHub Repo', project.github, 'btn btn-outline btn-small',
    'No GitHub link yet. Add github: "https://..." to this project in script.js.'));
  actions.appendChild(makeLinkButton('Live Demo', project.demo, 'btn btn-primary btn-small',
    'No live demo yet. Add demo: "https://..." to this project in script.js.'));
  body.appendChild(actions);

  card.appendChild(body);
  stagger(card, index);
  return card;
}

function initProjects() {
  const grid = $('#project-grid');
  PROJECTS.forEach((project, index) => grid.appendChild(buildProjectCard(project, index)));
  watchReveals(grid);
}


/* ---------------------------------------------------------------------
   9. CERTIFICATES (preview window)
   --------------------------------------------------------------------- */
let lastFocused = null;   // remembers which button opened the window

function buildCertCard(cert, index) {
  const card = el('article', 'card cert-card reveal');

  const thumb = el('div', 'cert-thumb');
  thumb.appendChild(imageOrPlaceholder(cert.image, 'Certificate: ' + cert.title, () => el('span', 'seal', cert.icon || '🏅')));
  if (!cert.image) thumb.appendChild(el('span', 'caption', 'CERTIFICATE PLACEHOLDER'));
  card.appendChild(thumb);

  const body = el('div', 'cert-body');
  if (cert.sample) body.appendChild(el('span', 'badge badge-sample', 'Sample'));
  body.appendChild(el('h3', '', cert.title));
  body.appendChild(el('p', '', cert.issuer));
  body.appendChild(el('p', '', cert.date));

  const view = el('button', 'btn btn-outline btn-small', 'View Certificate');
  view.type = 'button';
  view.addEventListener('click', () => openModal(cert));
  body.appendChild(view);

  card.appendChild(body);
  stagger(card, index);
  return card;
}

function openModal(cert) {
  const modal = $('#cert-modal');
  lastFocused = document.activeElement;

  $('#modal-title').textContent = cert.title;
  $('#modal-meta').textContent = cert.issuer + ' · ' + cert.date;

  const preview = $('#modal-preview');
  preview.textContent = '';
  preview.style.whiteSpace = '';
  if (cert.image) {
    preview.appendChild(imageOrPlaceholder(cert.image, 'Certificate: ' + cert.title, () => {
      return el('span', '', 'Image not found. Check the file name in script.js.');
    }));
  } else {
    preview.appendChild(el('span', '', 'Your certificate image will appear here.\nAdd image: "images/file.jpg" in script.js.'));
    preview.style.whiteSpace = 'pre-line';
  }

  // Only show "Open original" when a link exists
  const link = $('#modal-link');
  const safeUrl = cleanUrl(cert.link);
  link.hidden = !safeUrl;
  if (safeUrl) link.href = safeUrl;

  modal.hidden = false;
  document.body.classList.add('no-scroll');
  $('#modal-close').focus();
}

function closeModal() {
  const modal = $('#cert-modal');
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocused) lastFocused.focus();   // give focus back to the button that opened it
}

function initCertificates() {
  const grid = $('#cert-grid');
  CERTIFICATES.forEach((cert, index) => grid.appendChild(buildCertCard(cert, index)));
  watchReveals(grid);

  // Close by clicking the X or the dark background
  $('#cert-modal').addEventListener('click', (event) => {
    if (event.target.closest('[data-close-modal]')) closeModal();
  });

  // Keep the Tab key inside the window while it is open
  $('#cert-modal').addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = $$('button, a[href]', $('#cert-modal')).filter((item) => !item.hidden);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
}


/* ---------------------------------------------------------------------
   10. ACTIVITIES TIMELINE
   --------------------------------------------------------------------- */
function initActivities() {
  const list = $('#activity-timeline');

  ACTIVITIES.forEach((activity, index) => {
    const item = el('li', 'timeline-item reveal');
    const dot = el('span', 'timeline-dot');
    dot.setAttribute('aria-hidden', 'true');

    const card = el('div', 'card');
    card.appendChild(el('p', 'timeline-date', activity.date));
    card.appendChild(el('h3', 'card-title', activity.title));
    card.appendChild(el('p', '', activity.text));
    card.appendChild(el('span', 'badge', activity.type));
    if (activity.sample) {
      card.appendChild(document.createTextNode(' '));
      card.appendChild(el('span', 'badge badge-sample', 'Sample'));
    }

    item.append(dot, card);
    stagger(item, index);
    list.appendChild(item);
  });
  watchReveals(list);
}


/* ---------------------------------------------------------------------
   11. CONTACT FORM VALIDATION
   There is no server, so nothing is "sent". After the checks pass we open
   the visitor's email app with the message already written.
   --------------------------------------------------------------------- */
const PLACEHOLDER_EMAIL = 'your.email@example.com';

function initContactForm() {
  const form = $('#contact-form');
  const status = $('#form-status');

  // Each rule returns an error message, or '' when the field is fine
  const rules = {
    name: (value) => value.length < 2 ? 'Please enter your name (at least 2 letters).' : '',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? '' : 'Please enter a valid email address.',
    subject: (value) => value.length < 3 ? 'Please add a short subject.' : '',
    message: (value) => {
      if (value.length < 10) return 'Your message should be at least 10 characters.';
      if (value.length > 1000) return 'Please keep your message under 1000 characters.';
      return '';
    }
  };

  function showError(fieldName, message) {
    const input = form.elements[fieldName];
    $('#err-' + fieldName).textContent = message;
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  // Check one field; returns true when it is valid
  function checkField(fieldName) {
    const message = rules[fieldName](form.elements[fieldName].value.trim());
    showError(fieldName, message);
    return message === '';
  }

  // Clear a field's error as soon as the visitor starts fixing it
  Object.keys(rules).forEach((fieldName) => {
    form.elements[fieldName].addEventListener('input', () => {
      if (form.elements[fieldName].hasAttribute('aria-invalid')) checkField(fieldName);
      status.textContent = '';
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Check every field (don't stop at the first mistake)
    const results = Object.keys(rules).map((fieldName) => ({ fieldName, ok: checkField(fieldName) }));
    const firstBad = results.find((result) => !result.ok);
    if (firstBad) {
      form.elements[firstBad.fieldName].focus();
      status.textContent = 'Please fix the highlighted fields.';
      return;
    }

    // The owner's email comes from the mailto link in the Contact section
    const mailLink = $('a[href^="mailto:"]');
    const ownerEmail = mailLink ? mailLink.getAttribute('href').replace('mailto:', '') : '';

    if (!ownerEmail || ownerEmail === PLACEHOLDER_EMAIL) {
      status.textContent = 'All fields look good! (Demo mode: add your real email in index.html to make this button open an email.)';
      return;
    }

    const subject = encodeURIComponent(form.elements.subject.value.trim());
    const body = encodeURIComponent(
      form.elements.message.value.trim() +
      '\n\n— ' + form.elements.name.value.trim() + ' (' + form.elements.email.value.trim() + ')'
    );
    status.textContent = 'Opening your email app…';
    window.location.href = 'mailto:' + ownerEmail + '?subject=' + subject + '&body=' + body;
    form.reset();
  });
}


/* ---------------------------------------------------------------------
   12. PLACEHOLDER-LINK GUARDS + SMALL EXTRAS + START-UP
   --------------------------------------------------------------------- */
function initLinkGuards() {
  // Resume button
  $('#resume-btn').addEventListener('click', (event) => {
    if (CONFIG.resumeReady) return;
    event.preventDefault();
    showToast('Resume not added yet: save resume.pdf next to index.html, then set resumeReady to true in script.js.');
  });

  // Links that still contain placeholder text explain what to change.
  // Once you replace the text in index.html, these links work normally.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href*="your-username"], a[href*="your.email@example.com"]');
    if (!link) return;
    event.preventDefault();
    showToast('This is a placeholder link. Replace "your-username" / "your.email@example.com" in index.html with your real details.');
  });
}

function init() {
  initTheme();
  initNavigation();
  initScrollEffects();
  initTyping();
  initFloatingSymbols();
  initSkills();
  initAchievements();
  initProjects();
  initCertificates();
  initActivities();
  initContactForm();
  initLinkGuards();

  $('#year').textContent = new Date().getFullYear();

  // Finally, start watching every element that should fade in
  watchReveals(document);
}

init();
