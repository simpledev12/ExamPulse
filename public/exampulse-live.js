import { FOUNDER_PHOTO_URI, FOUNDER_SIGNATURE_URI } from '../data/founderAssets.js';
import { enrichExamPulseCurriculum } from '../data/bsebClass9MathsComplete.js';

const FOUNDER_PHOTO_SRC = FOUNDER_PHOTO_URI;
const FOUNDER_SIG_SRC = FOUNDER_SIGNATURE_URI;

const PDF_BOOK_PREVIEW_URL = 'https://drive.google.com/file/d/1oN6MwReVrY8pJ_OYGJm95878H-U1Dt_b/preview';
const PDF_BOOK_DOWNLOAD_URL = 'https://drive.google.com/uc?export=download&id=1oN6MwReVrY8pJ_OYGJm95878H-U1Dt_b';
const WEB_BOOK_URL = './class-9-math-book-hindi.html';
const HOTS_PRINT_URL = './class-9-math-subjective-50.html';

const SPECIAL_CLASS9_IDS = new Set([
  'ch-bseb-9-math-complete-pdf-book',
  'ch-hots-50-9-bseb'
]);

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

const ICONS = {
  notes: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`,
  mcq: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  subjective: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  board: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  timer: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M12 5V2"/></svg>`,
  download: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  book: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
  bookmark: (filled) => `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
  checkCircle: (filled) => filled
    ? `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clip-rule="evenodd"/></svg>`
    : `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>`,
  arrowRight: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  math: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/></svg>`,
  science: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 9V3"/><path d="M14 9V3"/><path d="M10 9 4.5 19.5A2 2 0 0 0 6.2 22h11.6a2 2 0 0 0 1.7-2.5L14 9Z"/><path d="M7.5 15h9"/></svg>`,
  pdf: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15v-2h1.5a1 1 0 1 1 0 2H9Z"/></svg>`,
  flame: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`
};

async function bootExamPulse() {
  const res = await fetch('./data/mockData.json');
  const rawMockData = await res.json();
  const mockData = enrichExamPulseCurriculum(rawMockData);

  // Build flat search index across all classes, subjects, chapters, concepts, formulas, MCQs & subjective Q&A
  const searchIndex = [];
  for (const cls of mockData.classes) {
    for (const sub of cls.subjects) {
      for (const ch of sub.chapters) {
        const conceptText = (ch.notes?.keyConcepts || []).map(k => `${k.heading} ${k.body}`).join(' ');
        const formulaText = (ch.notes?.formulas || []).join(' ');
        searchIndex.push({
          type: 'chapter',
          classId: cls.id,
          className: cls.name,
          subjectId: sub.id,
          subjectName: sub.name,
          chapterId: ch.id,
          tab: 'notes',
          title: ch.title,
          subtitle: `${cls.name} • ${sub.name} • Ch ${ch.number}`,
          haystack: `${cls.name} ${sub.name} ${ch.title} ${ch.notes?.summary || ''} ${conceptText} ${formulaText}`.toLowerCase()
        });
        for (const mcq of (ch.objectiveQuestions || [])) {
          searchIndex.push({
            type: 'mcq',
            classId: cls.id,
            className: cls.name,
            subjectId: sub.id,
            subjectName: sub.name,
            chapterId: ch.id,
            tab: 'objective',
            title: mcq.question,
            subtitle: `${cls.name} • ${ch.title} • Objective MCQ`,
            haystack: `${mcq.question} ${(mcq.options || []).join(' ')} ${mcq.explanation || ''}`.toLowerCase()
          });
        }
        for (const sq of (ch.subjectiveQuestions || [])) {
          searchIndex.push({
            type: 'subjective',
            classId: cls.id,
            className: cls.name,
            subjectId: sub.id,
            subjectName: sub.name,
            chapterId: ch.id,
            tab: 'subjective',
            title: sq.question,
            subtitle: `${cls.name} • ${ch.title} • ${sq.type || 'Subjective Q&A'}`,
            haystack: `${sq.question} ${sq.solution || ''} ${sq.type || ''}`.toLowerCase()
          });
        }
      }
    }
  }

  const state = {
    activePage: 'home', // 'home' | 'classes' | 'chapter-view' | 'mock-tests' | 'about' | 'contact'
    darkMode: readStorage('ep_darkMode', false),
    studyMode: readStorage('ep_studyMode', false),
    completed: readStorage('ep_completed', {}),
    bookmarks: readStorage('ep_bookmarks', {}),
    recent: readStorage('ep_recent', []),

    selectedClassId: 'class-9',
    selectedSubjectId: 'maths-9',
    class9Tab: 'maths', // 'maths' | 'science' | 'pdf-library'
    class9Filter: 'all', // 'all' | 'ch1-6' | 'ch7-11' | 'ch12-15' | 'bookmarked' | 'completed'
    class9Search: '',
    class9PdfInlineOpen: false,

    selectedChapterId: 'ch-statistics-9-bseb',
    activeChapterTab: 'notes', // 'notes' | 'objective' | 'subjective' | 'practice'
    pdfExpanded: false,
    mcqSelections: {},
    mcqRevealed: {},
    subjectiveOpen: {},
    allSubjectiveOpen: false,

    selectedTestId: mockData.mockTests[0].id,
    currentQuestionIdx: 0,
    testAnswers: {},
    testMarked: {},
    timeLeft: mockData.mockTests[0].durationSeconds,
    testSubmitted: false,
    showScoreModal: false,

    contactSubmitted: false,
    searchQuery: ''
  };

  let timerInterval = null;

  function getCurrentClass() {
    return mockData.classes.find(c => c.id === state.selectedClassId) || mockData.classes[3];
  }

  function getCurrentSubject() {
    const cls = getCurrentClass();
    return cls.subjects.find(s => s.id === state.selectedSubjectId) || cls.subjects[0];
  }

  function getCurrentChapter() {
    const sub = getCurrentSubject();
    return (sub && sub.chapters.find(ch => ch.id === state.selectedChapterId)) || (sub && sub.chapters[0]);
  }

  function getCurrentTest() {
    return mockData.mockTests.find(t => t.id === state.selectedTestId) || mockData.mockTests[0];
  }

  function findChapterMeta(chapterId) {
    for (const cls of mockData.classes) {
      for (const sub of cls.subjects) {
        const ch = sub.chapters.find(item => item.id === chapterId);
        if (ch) return { cls, sub, ch };
      }
    }
    return null;
  }

  function getClassProgress(cls) {
    const allChapters = cls.subjects.flatMap(s => s.chapters || []).filter(ch => !SPECIAL_CLASS9_IDS.has(ch.id));
    const total = allChapters.length;
    const done = allChapters.filter(ch => !!state.completed[ch.id]).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, pct };
  }

  function recordRecentChapter(classId, subjectId, chapterId, tab) {
    const filtered = state.recent.filter(item => item.chapterId !== chapterId);
    filtered.unshift({ classId, subjectId, chapterId, tab: tab || 'notes', ts: Date.now() });
    state.recent = filtered.slice(0, 6);
    writeStorage('ep_recent', state.recent);
  }

  function toggleCompleted(chapterId) {
    if (state.completed[chapterId]) {
      delete state.completed[chapterId];
    } else {
      state.completed[chapterId] = true;
    }
    writeStorage('ep_completed', state.completed);
  }

  function toggleBookmark(chapterId) {
    if (state.bookmarks[chapterId]) {
      delete state.bookmarks[chapterId];
    } else {
      state.bookmarks[chapterId] = true;
    }
    writeStorage('ep_bookmarks', state.bookmarks);
  }

  function syncUrlHash() {
    let targetHash = '#home';
    if (state.activePage === 'classes') {
      if (state.selectedClassId === 'class-9') {
        targetHash = `#class/class-9/${state.class9Tab}`;
      } else {
        targetHash = `#class/${state.selectedClassId}/${state.selectedSubjectId}`;
      }
    } else if (state.activePage === 'chapter-view') {
      targetHash = `#chapter/${state.selectedClassId}/${state.selectedSubjectId}/${state.selectedChapterId}/${state.activeChapterTab}`;
    } else if (state.activePage === 'mock-tests') {
      targetHash = `#mock-tests/${state.selectedTestId}`;
    } else if (state.activePage === 'about') {
      targetHash = '#about';
    } else if (state.activePage === 'contact') {
      targetHash = '#contact';
    }
    if (window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
  }

  function applyHashRoute() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw || raw === 'home') {
      state.activePage = 'home';
      return;
    }
    const parts = raw.split('/');
    if (parts[0] === 'classes') {
      state.activePage = 'classes';
    } else if (parts[0] === 'class' && parts[1]) {
      const cls = mockData.classes.find(c => c.id === parts[1]);
      if (cls) {
        state.selectedClassId = cls.id;
        if (cls.id === 'class-9') {
          if (parts[2] === 'science' || parts[2] === 'science-9') {
            state.class9Tab = 'science';
            state.selectedSubjectId = 'science-9';
          } else if (parts[2] === 'pdf-library') {
            state.class9Tab = 'pdf-library';
            state.selectedSubjectId = 'maths-9';
          } else {
            state.class9Tab = 'maths';
            state.selectedSubjectId = 'maths-9';
          }
        } else {
          const sub = cls.subjects.find(s => s.id === parts[2]) || cls.subjects[0];
          if (sub) state.selectedSubjectId = sub.id;
        }
        state.activePage = 'classes';
      }
    } else if (parts[0] === 'chapter' && parts[1] && parts[2] && parts[3]) {
      const cls = mockData.classes.find(c => c.id === parts[1]);
      const sub = cls?.subjects.find(s => s.id === parts[2]);
      const ch = sub?.chapters.find(item => item.id === parts[3]);
      if (cls && sub && ch) {
        state.selectedClassId = cls.id;
        state.selectedSubjectId = sub.id;
        state.selectedChapterId = ch.id;
        state.activeChapterTab = parts[4] || 'notes';
        state.activePage = 'chapter-view';
      }
    } else if (parts[0] === 'mock-tests') {
      if (parts[1]) {
        const t = mockData.mockTests.find(x => x.id === parts[1]);
        if (t) {
          state.selectedTestId = t.id;
          state.timeLeft = t.durationSeconds;
        }
      }
      state.activePage = 'mock-tests';
    } else if (parts[0] === 'about' || parts[0] === 'about-me') {
      state.activePage = 'about';
    } else if (parts[0] === 'contact') {
      state.activePage = 'contact';
    }
  }

  function formatTime(secs) {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return String(mins).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
  }

  function startOrStopMockTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (state.activePage === 'mock-tests' && !state.testSubmitted) {
      timerInterval = setInterval(() => {
        if (state.timeLeft <= 1) {
          state.timeLeft = 0;
          state.testSubmitted = true;
          state.showScoreModal = true;
          clearInterval(timerInterval);
          timerInterval = null;
          renderApp();
        } else {
          state.timeLeft -= 1;
          const timerEl = document.getElementById('live-timer-display');
          if (timerEl) {
            timerEl.textContent = formatTime(state.timeLeft);
          }
        }
      }, 1000);
    }
  }

  function updateReadingProgress() {
    const wrap = document.getElementById('reading-progress-wrap');
    const bar = document.getElementById('reading-progress-bar');
    if (!wrap || !bar) return;
    if (state.activePage === 'chapter-view') {
      wrap.classList.remove('hidden');
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = `${pct}%`;
    } else {
      wrap.classList.add('hidden');
      bar.style.width = '0%';
    }
  }

  function openChapter(classId, subjectId, chapterId, tab = 'notes') {
    state.selectedClassId = classId;
    state.selectedSubjectId = subjectId;
    state.selectedChapterId = chapterId;
    state.activeChapterTab = tab;
    state.allSubjectiveOpen = false;
    state.pdfExpanded = false;
    state.activePage = 'chapter-view';
    recordRecentChapter(classId, subjectId, chapterId, tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
  }

  function selectClassAndOpenDashboard(classId) {
    const found = mockData.classes.find(c => c.id === classId) || mockData.classes[0];
    state.selectedClassId = found.id;
    if (found.id === 'class-9') {
      state.class9Tab = 'maths';
      state.selectedSubjectId = 'maths-9';
    } else if (found.subjects[0]) {
      state.selectedSubjectId = found.subjects[0].id;
      if (found.subjects[0].chapters[0]) {
        state.selectedChapterId = found.subjects[0].chapters[0].id;
      }
    }
    state.activePage = 'classes';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
  }

  function resetMockTest(testId) {
    const t = mockData.mockTests.find(x => x.id === (testId || state.selectedTestId)) || mockData.mockTests[0];
    state.selectedTestId = t.id;
    state.currentQuestionIdx = 0;
    state.testAnswers = {};
    state.testMarked = {};
    state.timeLeft = t.durationSeconds;
    state.testSubmitted = false;
    state.showScoreModal = false;
    renderApp();
  }

  // ==================== VIEW 1: HOMEPAGE ====================
  function renderContinueLearningHtml() {
    const validRecent = state.recent
      .map(item => ({ ...item, meta: findChapterMeta(item.chapterId) }))
      .filter(item => item.meta);
    const bookmarkedList = Object.keys(state.bookmarks)
      .map(id => findChapterMeta(id))
      .filter(Boolean);

    if (validRecent.length === 0 && bookmarkedList.length === 0) return '';

    const latest = validRecent[0];
    const recentCards = validRecent.slice(0, 3).map(item => {
      const isDone = !!state.completed[item.chapterId];
      return `
        <button type="button" data-quick-open-class="${item.classId}" data-quick-open-sub="${item.subjectId}" data-quick-open-ch="${item.chapterId}" data-quick-open-tab="${item.tab}"
          class="quick-open-ch-btn group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 text-left transition-all hover:border-indigo-400 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
              <span>${escapeHtml(item.meta.cls.name)}</span>
              <span>•</span>
              <span class="truncate">${escapeHtml(item.meta.sub.name)}</span>
              ${isDone ? '<span class="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Done</span>' : ''}
            </div>
            <p class="mt-0.5 truncate text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">${escapeHtml(item.meta.ch.title)}</p>
          </div>
          <span class="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600">${ICONS.arrowRight}</span>
        </button>
      `;
    }).join('');

    const bookmarkPills = bookmarkedList.slice(0, 4).map(meta => `
      <button type="button" data-quick-open-class="${meta.cls.id}" data-quick-open-sub="${meta.sub.id}" data-quick-open-ch="${meta.ch.id}" data-quick-open-tab="notes"
        class="quick-open-ch-btn inline-flex max-w-full items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-1.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
        <span class="text-amber-500">${ICONS.bookmark(true)}</span>
        <span class="truncate">${escapeHtml(meta.cls.name)}: ${escapeHtml(meta.ch.title)}</span>
      </button>
    `).join('');

    return `
      <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 via-white to-slate-50/80 p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/20">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Your Study Workspace</span>
              <h2 class="text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">Continue Learning</h2>
            </div>
            ${latest ? `
              <button type="button" data-quick-open-class="${latest.classId}" data-quick-open-sub="${latest.subjectId}" data-quick-open-ch="${latest.chapterId}" data-quick-open-tab="${latest.tab}"
                class="quick-open-ch-btn inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700">
                <span>Resume Last Chapter</span>
                ${ICONS.arrowRight}
              </button>
            ` : ''}
          </div>
          ${validRecent.length > 0 ? `<div class="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">${recentCards}</div>` : ''}
          ${bookmarkedList.length > 0 ? `
            <div class="mt-4 border-t border-slate-200/70 pt-3.5 dark:border-slate-800">
              <p class="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">Bookmarked Chapters (${bookmarkedList.length})</p>
              <div class="flex flex-wrap gap-2">${bookmarkPills}</div>
            </div>
          ` : ''}
        </div>
      </section>
    `;
  }

  function renderHomeView() {
    const classDescriptions = {
      'class-6': 'Build strong fundamentals in Maths and Science with clear chapter notes.',
      'class-7': 'Structured NCERT & State Board concepts for middle-stage mastery.',
      'class-8': 'Pre-high school foundation chapters with formulas and practice Q&A.',
      'class-9': 'Complete BSEB & NCERT dashboard — all 15 Maths chapters, Science, HOTS & PDF library.',
      'class-10': 'High-priority board exam preparation across Science, Maths & Social Science.',
      'class-11': 'Senior secondary conceptual depth with formula sheets and derivations.',
      'class-12': 'Board Exam + competitive foundation with Physics & Mathematics modules.'
    };

    const classCardsHtml = mockData.classes.map(cls => {
      const progress = getClassProgress(cls);
      const isClass9 = cls.id === 'class-9';
      const subPills = cls.subjects.slice(0, 3).map(s => `
        <span class="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">${escapeHtml(s.name)}</span>
      `).join('');

      const moduleLabel = isClass9
        ? `${cls.subjects.length} Subjects • ${progress.total} Chapters + PDF Library`
        : `${cls.subjects.length} ${cls.subjects.length === 1 ? 'Subject' : 'Subjects'} • ${progress.total} ${progress.total === 1 ? 'Chapter' : 'Chapters'}`;

      return `
        <button type="button" data-select-class="${cls.id}"
          class="class-card-btn group relative flex flex-col justify-between overflow-hidden rounded-2xl border ${isClass9 ? 'border-indigo-300 bg-gradient-to-b from-indigo-50/40 to-white ring-1 ring-indigo-600/10 dark:border-indigo-700/80 dark:from-indigo-950/30 dark:to-slate-900' : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-slate-900'} p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-950/5">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl ${isClass9 ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/25' : 'bg-slate-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white dark:bg-slate-800 dark:text-indigo-400'} transition-colors">
                ${ICONS.board}
              </span>
              <span class="rounded-full ${isClass9 ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'} px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">
                ${isClass9 ? 'Complete Hub' : escapeHtml(cls.level)}
              </span>
            </div>

            <h3 class="mt-4 font-display text-xl font-extrabold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              ${escapeHtml(cls.name)}
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              ${escapeHtml(classDescriptions[cls.id] || cls.level)}
            </p>
            <div class="mt-3.5 flex flex-wrap gap-1.5">${subPills}</div>
          </div>

          <div class="mt-5 space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            ${progress.done > 0 ? `
              <div>
                <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <span>Progress</span>
                  <span class="text-emerald-600 dark:text-emerald-400">${progress.done}/${progress.total} (${progress.pct}%)</span>
                </div>
                <div class="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div class="h-full rounded-full bg-emerald-500" style="width:${progress.pct}%"></div>
                </div>
              </div>
            ` : ''}
            <div class="flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span class="text-slate-600 dark:text-slate-400 font-semibold">${moduleLabel}</span>
              <span class="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">Explore ${ICONS.arrowRight}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    const features = [
      { icon: ICONS.notes, title: 'Chapter-wise Notes', desc: 'Concise, structured revision notes with highlighted formulas, theorems, and concept summaries.' },
      { icon: ICONS.mcq, title: 'Objective Questions', desc: 'Interactive board-pattern MCQs with instant answer verification and step-by-step explanations.' },
      { icon: ICONS.subjective, title: 'Subjective Q&A', desc: 'Exam-ready 2-mark, 3-mark, 5-mark, and HOTS answers formatted clearly with MathJax equations.' },
      { icon: ICONS.board, title: 'Board Exam Preparation', desc: 'Carefully organized for Bihar Board (BSEB) and NCERT curricula with chapter weightage clarity.' },
      { icon: ICONS.timer, title: 'Mock Tests', desc: 'Timed exam simulator with question navigator palette, review flags, and instant scorecard analysis.' },
      { icon: ICONS.download, title: 'Free Study Materials', desc: 'Access downloadable chapter notes, printable HOTS sets, and complete PDF books — 100% free.' }
    ];

    const featureCardsHtml = features.map(f => `
      <div class="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700">
        <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950/80 dark:text-indigo-400">
          ${f.icon}
        </div>
        <h3 class="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">${f.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">${f.desc}</p>
      </div>
    `).join('');

    return `
      <div class="ep-fade-in space-y-16 pb-20 sm:space-y-20">
        <!-- PREMIUM HERO SECTION WITH FOUNDER PERSONAL PHOTO -->
        <section class="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20 dark:border-slate-800/80 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
          <div class="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-600/15"></div>
          <div class="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/10"></div>

          <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">

              <!-- Hero Copy & CTAs -->
              <div class="text-center lg:col-span-7 lg:text-left">
                <div class="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-3.5 py-1.5 text-xs font-bold text-indigo-700 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-300">
                  <span class="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400"></span>
                  <span>Class 6 to 12 • Bihar Board (BSEB) &amp; NCERT</span>
                </div>

                <h1 class="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] dark:text-white">
                  Your Smartest Way to <span class="bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-blue-400">Ace Board Exams</span>
                </h1>

                <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-300">
                  Everything you need to prepare smarter – Chapter-wise Notes, MCQs, Subjective Questions and Mock Tests.
                </p>

                <div class="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
                  <button type="button" id="hero-start-btn" class="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500">
                    <span>Start Learning</span>
                    ${ICONS.arrowRight}
                  </button>
                  <button type="button" id="hero-mock-btn" class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-500">
                    ${ICONS.timer}
                    <span>Take a Mock Test</span>
                  </button>
                </div>

                <div class="mt-9 grid grid-cols-3 gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 shadow-sm sm:gap-5 sm:p-4 dark:border-slate-800 dark:bg-slate-900/80">
                  <div class="text-center lg:text-left">
                    <p class="font-display text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">Class 6–12</p>
                    <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">Structured Syllabus</p>
                  </div>
                  <div class="border-x border-slate-200 px-2 text-center lg:px-4 lg:text-left dark:border-slate-800">
                    <p class="font-display text-lg font-extrabold text-indigo-600 sm:text-xl dark:text-indigo-400">All-in-One</p>
                    <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">Notes, MCQs &amp; Q&amp;A</p>
                  </div>
                  <div class="text-center lg:text-left">
                    <p class="font-display text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">100% Free</p>
                    <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">Zero Distractions</p>
                  </div>
                </div>
              </div>

              <!-- Personal Photograph Frame (Founder Visual) -->
              <div class="flex flex-col items-center justify-center lg:col-span-5">
                <div class="relative mx-auto w-full max-w-[280px] sm:max-w-[310px]">
                  <div class="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-slate-900/15 via-indigo-500/20 to-blue-400/20 blur-2xl dark:from-indigo-600/25 dark:to-blue-500/20"></div>
                  <div class="relative rounded-[1.85rem] bg-gradient-to-tr from-slate-900 via-indigo-600 to-blue-400 p-[3px] shadow-2xl shadow-indigo-950/15">
                    <div class="overflow-hidden rounded-[1.7rem] bg-white p-1.5 dark:bg-slate-900">
                      <div class="relative overflow-hidden rounded-[1.35rem] bg-slate-100 dark:bg-slate-800">
                        <img
                          src="${FOUNDER_PHOTO_SRC}"
                          alt="Khushnoor — Founder &amp; Lead Educator, ExamPulse"
                          class="aspect-[5/6] w-full object-cover object-top"
                        />
                        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent px-4 pt-10 pb-3.5 text-white">
                          <p class="font-display text-sm font-bold tracking-wide">${escapeHtml(mockData.siteMeta.founder.name)}</p>
                          <p class="text-[11px] font-medium text-indigo-200">${escapeHtml(mockData.siteMeta.founder.role)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- DYNAMIC CONTINUE LEARNING / BOOKMARKS (Only if student has history) -->
        ${renderContinueLearningHtml()}

        <!-- CLASS SELECTION DASHBOARD (CLASS 6 TO CLASS 12) -->
        <section id="classes-grid" class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Select Your Class</span>
              <h2 class="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Class 6 to Class 12 Study Dashboard
              </h2>
            </div>
            <p class="text-sm text-slate-500 dark:text-slate-400">Choose your class to explore subjects, chapters, and study resources.</p>
          </div>

          <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            ${classCardsHtml}
          </div>
        </section>

        <!-- FEATURE HIGHLIGHTS (6 CARDS) -->
        <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Platform Highlights</span>
            <h2 class="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Built for Focused, Stress-Free Board Preparation
            </h2>
            <p class="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Clean study tools designed so you spend time mastering concepts instead of fighting cluttered pages.
            </p>
          </div>
          <div class="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            ${featureCardsHtml}
          </div>
        </section>
      </div>
    `;
  }

  // ==================== VIEW 2A: DEDICATED CLASS 9 DASHBOARD ====================
  function renderClass9DashboardView() {
    const cls = mockData.classes.find(c => c.id === 'class-9');
    const mathsSub = cls.subjects.find(s => s.id === 'maths-9');
    const sciSub = cls.subjects.find(s => s.id === 'science-9');

    const regularMathsChapters = (mathsSub?.chapters || []).filter(ch => !SPECIAL_CLASS9_IDS.has(ch.id));
    const hotsChapter = (mathsSub?.chapters || []).find(ch => ch.id === 'ch-hots-50-9-bseb');
    const pdfBookChapter = (mathsSub?.chapters || []).find(ch => ch.id === 'ch-bseb-9-math-complete-pdf-book');
    const sciChapters = sciSub?.chapters || [];

    const progress = getClassProgress(cls);
    const totalMcqs = cls.subjects.reduce((sum, s) => sum + s.chapters.reduce((a, ch) => a + (ch.objectiveQuestions?.length || 0), 0), 0);
    const totalSubj = cls.subjects.reduce((sum, s) => sum + s.chapters.reduce((a, ch) => a + (ch.subjectiveQuestions?.length || 0), 0), 0);

    const classPillsHtml = mockData.classes.map(c => {
      const active = c.id === 'class-9';
      return `
        <button type="button" data-switch-class="${c.id}" class="switch-class-btn rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
          active
            ? 'bg-white text-slate-900 shadow-sm'
            : 'bg-white/10 text-indigo-100 hover:bg-white/20'
        }">${escapeHtml(c.name)}</button>
      `;
    }).join('');

    const renderChapterCard = (subId, ch) => {
      const isDone = !!state.completed[ch.id];
      const isBookmarked = !!state.bookmarks[ch.id];
      const conceptsCount = ch.notes?.keyConcepts?.length || 0;
      const mcqCount = ch.objectiveQuestions?.length || 0;
      const subjCount = ch.subjectiveQuestions?.length || 0;
      const isSpecialHighlight = ch.id === 'ch-statistics-9-bseb' || ch.id === 'ch-probability-9-bseb';

      return `
        <div class="group flex flex-col justify-between rounded-2xl border ${isDone ? 'border-emerald-300/90 bg-emerald-50/20 dark:border-emerald-800/70 dark:bg-emerald-950/10' : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-slate-900'} p-5 shadow-sm transition-all duration-200 hover:border-indigo-400 hover:shadow-md">
          <div>
            <div class="flex items-start justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white dark:bg-indigo-600">Ch ${ch.number}</span>
                ${ch.weightage ? `<span class="rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">${escapeHtml(ch.weightage)}</span>` : ''}
                ${isSpecialHighlight ? `<span class="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Detailed Notes + Q&amp;A</span>` : ''}
              </div>
              <div class="flex shrink-0 items-center gap-1">
                <button type="button" data-toggle-bookmark="${ch.id}" aria-label="Bookmark chapter" title="${isBookmarked ? 'Remove bookmark' : 'Bookmark chapter'}"
                  class="toggle-bookmark-btn flex h-8 w-8 items-center justify-center rounded-lg border transition ${isBookmarked ? 'border-amber-300 bg-amber-50 text-amber-500 dark:border-amber-700 dark:bg-amber-950/60' : 'border-slate-200 bg-slate-50 text-slate-400 hover:text-amber-500 dark:border-slate-700 dark:bg-slate-800'}">
                  ${ICONS.bookmark(isBookmarked)}
                </button>
                <button type="button" data-toggle-complete="${ch.id}" aria-label="Mark chapter complete" title="${isDone ? 'Completed' : 'Mark as completed'}"
                  class="toggle-complete-btn flex h-8 w-8 items-center justify-center rounded-lg border transition ${isDone ? 'border-emerald-300 bg-emerald-50 text-emerald-600 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' : 'border-slate-200 bg-slate-50 text-slate-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-800'}">
                  ${ICONS.checkCircle(isDone)}
                </button>
              </div>
            </div>

            <h3 class="mt-3 font-display text-base font-bold leading-snug text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              ${escapeHtml(ch.title)}
            </h3>

            <div class="mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>${conceptsCount} Topics</span>
              <span>•</span>
              <span>${mcqCount} MCQs</span>
              <span>•</span>
              <span>${subjCount} Subjective Q&amp;A</span>
              ${ch.duration ? `<span>•</span><span>${escapeHtml(ch.duration)}</span>` : ''}
            </div>
          </div>

          <div class="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            <button type="button" data-open-sub="${subId}" data-open-chapter="${ch.id}" data-open-tab="notes"
              class="open-chapter-btn inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700">
              Notes
            </button>
            <button type="button" data-open-sub="${subId}" data-open-chapter="${ch.id}" data-open-tab="objective"
              class="open-chapter-btn inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              MCQs (${mcqCount})
            </button>
            <button type="button" data-open-sub="${subId}" data-open-chapter="${ch.id}" data-open-tab="subjective"
              class="open-chapter-btn inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
              Subjective (${subjCount})
            </button>
          </div>
        </div>
      `;
    };

    let tabBodyHtml = '';

    if (state.class9Tab === 'maths') {
      const q = state.class9Search.trim().toLowerCase();
      const filtered = regularMathsChapters.filter(ch => {
        if (state.class9Filter === 'ch1-6' && !(ch.number >= 1 && ch.number <= 6)) return false;
        if (state.class9Filter === 'ch7-11' && !(ch.number >= 7 && ch.number <= 11)) return false;
        if (state.class9Filter === 'ch12-15' && !(ch.number >= 12 && ch.number <= 15)) return false;
        if (state.class9Filter === 'bookmarked' && !state.bookmarks[ch.id]) return false;
        if (state.class9Filter === 'completed' && !state.completed[ch.id]) return false;
        if (q && !(`${ch.title} ch ${ch.number} अध्याय ${ch.number}`).toLowerCase().includes(q)) return false;
        return true;
      });

      const filterPills = [
        { id: 'all', label: `All Chapters (${regularMathsChapters.length})` },
        { id: 'ch1-6', label: 'Ch 1–6' },
        { id: 'ch7-11', label: 'Ch 7–11' },
        { id: 'ch12-15', label: 'Ch 12–15' },
        { id: 'bookmarked', label: 'Bookmarked' },
        { id: 'completed', label: 'Completed' }
      ].map(p => `
        <button type="button" data-c9-filter="${p.id}" class="c9-filter-btn rounded-xl px-3 py-1.5 text-xs font-bold transition ${
          state.class9Filter === p.id
            ? 'bg-slate-900 text-white dark:bg-indigo-600'
            : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
        }">${p.label}</button>
      `).join('');

      tabBodyHtml = `
        <!-- FEATURED CLASS 9 MATHS PREP RESOURCES (Relocated from Homepage) -->
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <!-- 205-Page Complete Hindi PDF Book Card -->
          <div class="rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-5 text-white shadow-md">
            <div class="flex items-center justify-between gap-2">
              <span class="rounded-full bg-amber-400/20 px-3 py-0.5 text-[11px] font-bold text-amber-300 border border-amber-400/30">205 Pages • Hindi PDF Book</span>
              <span class="text-xs font-semibold text-indigo-200">1.14 MB</span>
            </div>
            <h3 class="mt-3 font-display text-lg font-extrabold leading-snug text-white">
              बिहार बोर्ड कक्षा 9 गणित — संपूर्ण नोट्स एवं सूत्र PDF पुस्तक (सभी 15 अध्याय)
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-indigo-100/90">
              सभी 15 अध्यायों के नोट्स, महा-सूत्र संग्रह, प्रमेय-उपपत्ति, 150+ हल उदाहरण, 225+ MCQs और 100-अंक मॉडल पेपर।
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <button type="button" id="c9-open-pdf-library-btn" class="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300">
                Read 205-Page PDF Here
              </button>
              <a href="${PDF_BOOK_DOWNLOAD_URL}" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-500">
                Download PDF
              </a>
              <a href="${WEB_BOOK_URL}" class="rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/20">
                Open Web Book ↗
              </a>
            </div>
          </div>

          <!-- 50 HOTS Subjective Questions Card -->
          <div class="rounded-2xl border border-amber-200/90 bg-gradient-to-br from-amber-50/80 via-white to-indigo-50/60 p-5 shadow-sm dark:border-amber-900/60 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/20">
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                ${ICONS.flame} Master HOTS Set • Ch 1–6 &amp; 12–14
              </span>
              <span class="text-xs font-bold text-slate-500 dark:text-slate-400">50 Questions</span>
            </div>
            <h3 class="mt-3 font-display text-lg font-extrabold leading-snug text-slate-900 dark:text-white">
              50 कठिन सब्जेक्टिव प्रश्न बैंक एवं चरणबद्ध हल (HOTS Set)
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              बिहार बोर्ड परीक्षा के लिए चुने गए 50 उच्च-स्तरीय सब्जेक्टिव प्रश्न, उत्तर कुंजी तथा चरणबद्ध MathJax हल के साथ।
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              ${hotsChapter ? `
                <button type="button" data-open-sub="maths-9" data-open-chapter="${hotsChapter.id}" data-open-tab="subjective"
                  class="open-chapter-btn rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700">
                  Open 50 HOTS in App
                </button>
              ` : ''}
              <a href="${HOTS_PRINT_URL}" class="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Printable Sheet ↗
              </a>
              <button type="button" id="c9-mock-test-btn" class="rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                Class 9 Mock Test
              </button>
            </div>
          </div>
        </div>

        <!-- CHAPTER SEARCH & FILTER BAR -->
        <div class="mt-8 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/70">
          <div class="flex flex-wrap items-center gap-1.5">${filterPills}</div>
          <div class="relative w-full sm:w-64">
            <input type="text" id="c9-chapter-search" value="${escapeHtml(state.class9Search)}" placeholder="Filter chapters (e.g. सांख्यिकी, बहुपद)..."
              class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
          </div>
        </div>

        <!-- MATHEMATICS CHAPTER CARDS (CH 1 - 15) -->
        <div class="mt-6">
          ${filtered.length > 0
            ? `<div class="grid grid-cols-1 gap-4 md:grid-cols-2">${filtered.map(ch => renderChapterCard('maths-9', ch)).join('')}</div>`
            : `<div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">No chapters match this filter. Try switching back to "All Chapters".</div>`
          }
        </div>
      `;
    } else if (state.class9Tab === 'science') {
      tabBodyHtml = `
        <div class="space-y-6">
          <div class="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Class 9 Science (विज्ञान) — Physics, Chemistry &amp; Biology</h2>
            <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Currently available chapters are listed below with complete revision notes, formulas, objective MCQs, and subjective Q&amp;A. Additional Chemistry and Biology chapters will be added as they are published.
            </p>
          </div>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            ${sciChapters.map(ch => renderChapterCard('science-9', ch)).join('')}
          </div>
        </div>
      `;
    } else {
      // DEDICATED CLASS 9 PDF LIBRARY
      const webBookChapterLinks = regularMathsChapters.map(ch => `
        <a href="${WEB_BOOK_URL}#ch${ch.number}" class="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <span class="truncate">Ch ${ch.number}: ${escapeHtml(ch.title.replace(/^अध्याय \d+:\s*/, ''))}</span>
          <span class="ml-2 shrink-0 text-indigo-500">↗</span>
        </a>
      `).join('');

      tabBodyHtml = `
        <div class="space-y-6">
          <!-- Primary 205-Page PDF Book with Responsive Inline Viewer -->
          <div class="rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="rounded-full bg-indigo-600 px-3 py-0.5 text-[11px] font-bold text-white">Complete Textbook PDF</span>
                  <span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">205 Pages • 1.14 MB • BSEB Hindi</span>
                </div>
                <h2 class="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                  बिहार बोर्ड कक्षा 9 गणित — संपूर्ण नोट्स एवं सूत्र PDF पुस्तक (सभी 15 अध्याय)
                </h2>
                <p class="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                  Includes chapter-wise theory notes, formula compendium, theorem proofs, 150+ solved examples, 225+ MCQs, and a 100-mark model paper.
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                <button type="button" id="toggle-c9-inline-pdf-btn" class="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500">
                  ${state.class9PdfInlineOpen ? 'Hide Inline PDF Viewer' : 'Preview 205-Page PDF'}
                </button>
                <a href="${PDF_BOOK_DOWNLOAD_URL}" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500">
                  Download PDF (1.14 MB)
                </a>
                <a href="${WEB_BOOK_URL}" class="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Web Reader ↗
                </a>
              </div>
            </div>

            ${state.class9PdfInlineOpen ? `
              <div class="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-700">
                <iframe src="${PDF_BOOK_PREVIEW_URL}" class="h-[520px] w-full border-0 sm:h-[640px]" allow="autoplay" title="BSEB Class 9 Mathematics 205-Page Hindi PDF Book"></iframe>
              </div>
            ` : ''}
          </div>

          <!-- Printable Sheets & Chapter Notes Downloads -->
          <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400">${ICONS.flame}</span>
                <h3 class="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">50 कठिन सब्जेक्टिव प्रश्न (HOTS)</h3>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Printable HTML / PDF sheet covering Ch 1–6 &amp; Ch 12–14 with step-by-step board solutions.</p>
              </div>
              <div class="mt-4 flex flex-wrap gap-2">
                <a href="${HOTS_PRINT_URL}" class="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700">Open Printable Sheet ↗</a>
              </div>
            </div>

            <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-400">${ICONS.notes}</span>
                <h3 class="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">Ch 14: सांख्यिकी (Statistics Notes)</h3>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Complete Hindi + English Markdown notes file with formulas, 15 MCQs, and 20 Subjective Q&amp;A.</p>
              </div>
              <div class="mt-4 flex flex-wrap gap-2">
                <a href="./public/notes/Class9_Maths_BSEB_Ch14_Statistics.md" download="Class9_Maths_BSEB_Ch14_Statistics_Notes.md" class="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700">Download Notes (.md)</a>
              </div>
            </div>

            <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div>
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400">${ICONS.notes}</span>
                <h3 class="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">Ch 15: प्रायिकता (Probability Notes)</h3>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Complete BSEB Class 9 Probability notes file with solved examples and practice questions.</p>
              </div>
              <div class="mt-4 flex flex-wrap gap-2">
                <a href="./public/notes/Class9_Maths_BSEB_Ch15_Probability.md" download="Class9_Maths_BSEB_Ch15_Probability_Notes.md" class="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700">Download Notes (.md)</a>
              </div>
            </div>
          </div>

          <!-- Chapter-wise Web Book Quick Links -->
          <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <h3 class="font-display text-base font-bold text-slate-900 dark:text-white">Chapter-Wise Web Book Direct Links (Ch 1–15)</h3>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Jump straight to any chapter inside the Class 9 Hindi Mathematics Web Book.</p>
            <div class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">${webBookChapterLinks}</div>
          </div>
        </div>
      `;
    }

    return `
      <div class="ep-fade-in mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <!-- CLASS 9 DEDICATED HEADER -->
        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-6 text-white shadow-xl sm:p-8">
          <div class="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl"></div>
          <div class="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
            <div>
              <button type="button" id="back-to-home-btn" class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300 hover:text-white">
                ${ICONS.arrowLeft} Back to Home
              </button>
              <h1 class="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Class 9 – Complete Study Dashboard
              </h1>
              <p class="mt-1.5 text-xs font-semibold tracking-wide text-indigo-200 sm:text-sm">
                Bihar Board (BSEB) | NCERT | Complete Exam Preparation
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">${classPillsHtml}</div>
          </div>

          <!-- Live Stats & Progress Strip -->
          <div class="relative mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
            <div class="rounded-xl bg-white/5 px-3.5 py-2.5 border border-white/10">
              <p class="text-[11px] font-medium text-indigo-200">Syllabus Chapters</p>
              <p class="mt-0.5 font-display text-lg font-extrabold text-white">${regularMathsChapters.length} Maths • ${sciChapters.length} Science</p>
            </div>
            <div class="rounded-xl bg-white/5 px-3.5 py-2.5 border border-white/10">
              <p class="text-[11px] font-medium text-indigo-200">Practice Bank</p>
              <p class="mt-0.5 font-display text-lg font-extrabold text-white">${totalMcqs} MCQs • ${totalSubj} Q&amp;A</p>
            </div>
            <div class="rounded-xl bg-white/5 px-3.5 py-2.5 border border-white/10">
              <p class="text-[11px] font-medium text-indigo-200">PDF &amp; HOTS</p>
              <p class="mt-0.5 font-display text-lg font-extrabold text-white">205p Book + 50 HOTS</p>
            </div>
            <div class="rounded-xl bg-white/5 px-3.5 py-2.5 border border-white/10">
              <div class="flex items-center justify-between text-[11px] font-medium text-indigo-200">
                <span>Your Progress</span>
                <span class="font-bold text-emerald-300">${progress.pct}%</span>
              </div>
              <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div class="h-full rounded-full bg-emerald-400 transition-all" style="width:${progress.pct}%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- SUBJECT & PDF LIBRARY TABS -->
        <div class="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button type="button" data-c9-tab="maths" class="c9-tab-btn flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
            state.class9Tab === 'maths'
              ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/15 dark:border-indigo-500 dark:bg-indigo-950/40'
              : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900'
          }">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${state.class9Tab === 'maths' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}">${ICONS.math}</span>
            <div class="min-w-0">
              <p class="font-display text-sm font-extrabold text-slate-900 dark:text-white">Mathematics (गणित)</p>
              <p class="text-xs text-slate-500 dark:text-slate-400">${regularMathsChapters.length} Chapters + 50 HOTS</p>
            </div>
          </button>

          <button type="button" data-c9-tab="science" class="c9-tab-btn flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
            state.class9Tab === 'science'
              ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/15 dark:border-indigo-500 dark:bg-indigo-950/40'
              : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900'
          }">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${state.class9Tab === 'science' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}">${ICONS.science}</span>
            <div class="min-w-0">
              <p class="font-display text-sm font-extrabold text-slate-900 dark:text-white">Science (विज्ञान)</p>
              <p class="text-xs text-slate-500 dark:text-slate-400">Physics, Chem, Bio (${sciChapters.length} Active)</p>
            </div>
          </button>

          <button type="button" data-c9-tab="pdf-library" class="c9-tab-btn flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
            state.class9Tab === 'pdf-library'
              ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/15 dark:border-indigo-500 dark:bg-indigo-950/40'
              : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900'
          }">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${state.class9Tab === 'pdf-library' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}">${ICONS.pdf}</span>
            <div class="min-w-0">
              <p class="font-display text-sm font-extrabold text-slate-900 dark:text-white">PDF Library (पुस्तकालय)</p>
              <p class="text-xs text-slate-500 dark:text-slate-400">205p Book, Notes &amp; Sheets</p>
            </div>
          </button>
        </div>

        <div class="mt-7">
          ${tabBodyHtml}
        </div>
      </div>
    `;
  }

  // ==================== VIEW 2B: STANDARD CLASS DASHBOARD (CLASSES 6-8, 10-12) ====================
  function renderStandardClassDashboardView() {
    const currentClass = getCurrentClass();
    const currentSubject = getCurrentSubject();
    const progress = getClassProgress(currentClass);

    const classPillsHtml = mockData.classes.map(cls => {
      const active = cls.id === currentClass.id;
      return `
        <button type="button" data-switch-class="${cls.id}" class="switch-class-btn rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
          active
            ? 'bg-slate-900 text-white shadow-sm dark:bg-indigo-600'
            : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
        }">${escapeHtml(cls.name)}</button>
      `;
    }).join('');

    const subjectsHtml = currentClass.subjects.map(sub => {
      const isSelected = currentSubject && sub.id === currentSubject.id;
      return `
        <button type="button" data-select-subject="${sub.id}" class="subject-card-btn flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
          isSelected
            ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/15 dark:border-indigo-500 dark:bg-indigo-950/40'
            : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900'
        }">
          <div>
            <div class="flex items-center justify-between">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl ${
                isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }">${ICONS.book}</span>
              <span class="rounded-lg bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400">${escapeHtml(sub.code)}</span>
            </div>
            <h3 class="mt-3.5 font-display text-base font-bold text-slate-900 dark:text-white">${escapeHtml(sub.name)}</h3>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${escapeHtml(sub.description)}</p>
          </div>
          <div class="mt-4 flex items-center justify-between border-t border-slate-200/60 pt-3 text-xs font-semibold text-indigo-600 dark:border-slate-800 dark:text-indigo-400">
            <span>${sub.chapters.length} ${sub.chapters.length === 1 ? 'Chapter' : 'Chapters'}</span>
            <span>${isSelected ? 'Selected ✓' : 'Open →'}</span>
          </div>
        </button>
      `;
    }).join('');

    const chaptersHtml = (currentSubject ? currentSubject.chapters : []).map(ch => {
      const isDone = !!state.completed[ch.id];
      const isBookmarked = !!state.bookmarks[ch.id];
      return `
        <div class="flex flex-col justify-between gap-4 rounded-2xl border ${isDone ? 'border-emerald-300/90 bg-emerald-50/20 dark:border-emerald-800/70' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'} p-5 shadow-sm transition-all hover:border-indigo-400 sm:flex-row sm:items-center">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-lg bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white dark:bg-indigo-600">Chapter ${ch.number}</span>
              <span class="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">${escapeHtml(ch.weightage)}</span>
              <span class="text-xs text-slate-500 dark:text-slate-400">${escapeHtml(ch.duration)}</span>
            </div>
            <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(ch.title)}</h3>
            <div class="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span>${ch.notes.keyConcepts.length} Topics</span>
              <span>•</span>
              <span>${ch.objectiveQuestions.length} MCQs</span>
              <span>•</span>
              <span>${ch.subjectiveQuestions.length} Subjective Q&amp;A</span>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-toggle-bookmark="${ch.id}" aria-label="Bookmark chapter" class="toggle-bookmark-btn flex h-9 w-9 items-center justify-center rounded-xl border ${isBookmarked ? 'border-amber-300 bg-amber-50 text-amber-500' : 'border-slate-200 bg-slate-50 text-slate-400 hover:text-amber-500 dark:border-slate-700 dark:bg-slate-800'}">
              ${ICONS.bookmark(isBookmarked)}
            </button>
            <button type="button" data-toggle-complete="${ch.id}" aria-label="Mark chapter complete" class="toggle-complete-btn flex h-9 w-9 items-center justify-center rounded-xl border ${isDone ? 'border-emerald-300 bg-emerald-50 text-emerald-600' : 'border-slate-200 bg-slate-50 text-slate-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-800'}">
              ${ICONS.checkCircle(isDone)}
            </button>
            <button type="button" data-open-sub="${currentSubject.id}" data-open-chapter="${ch.id}" data-open-tab="notes" class="open-chapter-btn rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700">Notes</button>
            <button type="button" data-open-sub="${currentSubject.id}" data-open-chapter="${ch.id}" data-open-tab="objective" class="open-chapter-btn rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">MCQs (${ch.objectiveQuestions.length})</button>
            <button type="button" data-open-sub="${currentSubject.id}" data-open-chapter="${ch.id}" data-open-tab="subjective" class="open-chapter-btn rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">Subjective (${ch.subjectiveQuestions.length})</button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="ep-fade-in mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
          <div>
            <button type="button" id="back-to-home-btn" class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400">
              ${ICONS.arrowLeft} Back to Home
            </button>
            <h1 class="mt-1.5 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              ${escapeHtml(currentClass.name)} — Study Dashboard
            </h1>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">${escapeHtml(currentClass.level)} • ${escapeHtml(currentClass.boardTag)} • ${progress.done}/${progress.total} Completed</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">${classPillsHtml}</div>
        </div>

        <div class="mt-8">
          <h2 class="font-display text-lg font-bold text-slate-900 dark:text-white">Subjects (${currentClass.subjects.length})</h2>
          <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">${subjectsHtml}</div>
        </div>

        <div class="mt-10">
          <h2 class="font-display text-lg font-bold text-slate-900 dark:text-white">Chapters in ${escapeHtml(currentClass.name)} ${currentSubject ? escapeHtml(currentSubject.name) : ''}</h2>
          <div class="mt-4 space-y-3.5">${chaptersHtml}</div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 3: CHAPTER READING VIEW ====================
  function renderChapterView() {
    const currentClass = getCurrentClass();
    const currentSubject = getCurrentSubject();
    const ch = getCurrentChapter();
    if (!ch) return '';

    const isDone = !!state.completed[ch.id];
    const isBookmarked = !!state.bookmarks[ch.id];

    // Sibling prev/next chapters
    const chapterList = currentSubject?.chapters || [];
    const currentIdx = chapterList.findIndex(item => item.id === ch.id);
    const prevCh = currentIdx > 0 ? chapterList[currentIdx - 1] : null;
    const nextCh = currentIdx >= 0 && currentIdx < chapterList.length - 1 ? chapterList[currentIdx + 1] : null;

    const tabs = [
      { id: 'notes', label: 'Overview & Notes', badge: `${ch.notes?.keyConcepts?.length || 0} Topics` },
      { id: 'objective', label: 'Objective MCQs', badge: `${ch.objectiveQuestions?.length || 0}` },
      { id: 'subjective', label: 'Subjective Q&A', badge: `${ch.subjectiveQuestions?.length || 0}` },
      { id: 'practice', label: 'Practice Test', badge: 'Timed' }
    ];

    const tabsHtml = tabs.map(t => {
      const active = state.activeChapterTab === t.id;
      return `
        <button type="button" data-chapter-tab="${t.id}" class="chapter-tab-btn flex flex-1 min-w-[120px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all sm:text-sm ${
          active
            ? 'bg-slate-900 text-white shadow-sm dark:bg-indigo-600'
            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
        }">
          <span>${t.label}</span>
          <span class="rounded-full px-2 py-0.5 text-[10px] ${
            active ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
          }">${t.badge}</span>
        </button>
      `;
    }).join('');

    let tabContentHtml = '';

    if (state.activeChapterTab === 'notes') {
      const conceptsHtml = (ch.notes?.keyConcepts || []).map(c => `
        <article class="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
          <h3 class="font-display text-base font-bold text-indigo-700 dark:text-indigo-400">${escapeHtml(c.heading)}</h3>
          <p class="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">${escapeHtml(c.body)}</p>
        </article>
      `).join('');

      const formulasHtml = (ch.notes?.formulas || []).map(f => `
        <li class="rounded-xl border border-amber-200/70 bg-white px-4 py-2.5 font-mono text-xs shadow-sm sm:text-sm dark:border-amber-900/40 dark:bg-slate-900">${escapeHtml(f)}</li>
      `).join('');

      const downloadHref = ch.downloadUrl || '';
      const isExternal = downloadHref.startsWith('http');
      const downloadAttr = downloadHref.endsWith('.md') ? `download="${escapeHtml(ch.downloadName || 'Chapter_Notes.md')}"` : '';
      const downloadLabel = downloadHref.includes('.html')
        ? 'Open Printable / Web Sheet ↗'
        : (isExternal ? 'Download PDF ↗' : 'Download Notes');

      tabContentHtml = `
        <div class="mt-6 space-y-6">
          <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <h2 class="font-display text-lg font-extrabold text-slate-900 dark:text-white">Chapter Overview (अध्याय का सारांश)</h2>
            <p class="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">${escapeHtml(ch.notes?.summary || '')}</p>

            <div class="mt-6 space-y-4">${conceptsHtml}</div>

            ${formulasHtml ? `
              <div class="mt-7 rounded-2xl border border-amber-200/90 bg-amber-50/70 p-5 dark:border-amber-900/50 dark:bg-amber-950/20">
                <div class="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">Important Formulas &amp; Rules (महत्वपूर्ण सूत्र)</div>
                <ul class="mt-3 space-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">${formulasHtml}</ul>
              </div>
            ` : ''}
          </div>

          <!-- Download / Print Companion Card -->
          <div class="rounded-2xl border border-indigo-200/90 bg-indigo-50/50 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/20">
            <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div class="flex items-start gap-3.5">
                <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-xs font-extrabold text-white shadow-sm">PDF</div>
                <div class="min-w-0">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Study Handout &amp; PDF Resource</span>
                  <h3 class="truncate text-sm font-bold text-slate-900 sm:text-base dark:text-white">${escapeHtml(ch.pdfFileName || ch.title)}</h3>
                  <p class="text-xs text-slate-500 dark:text-slate-400">${ch.pdfPages ? `${ch.pdfPages} Pages • ` : ''}${escapeHtml(ch.pdfSize || 'Board Handout')}</p>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                ${downloadHref ? `
                  <a href="${escapeHtml(downloadHref)}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''} ${downloadAttr} class="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700">${downloadLabel}</a>
                ` : ''}
                <button type="button" id="print-chapter-pdf-btn" class="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">Print / Save PDF</button>
                ${ch.id === 'ch-bseb-9-math-complete-pdf-book' ? `
                  <button type="button" id="toggle-pdf-preview-btn" class="rounded-xl border border-indigo-300 bg-white px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300">
                    ${state.pdfExpanded ? 'Hide Inline PDF' : 'Read PDF Inline'}
                  </button>
                ` : ''}
              </div>
            </div>
            ${state.pdfExpanded && ch.id === 'ch-bseb-9-math-complete-pdf-book' ? `
              <div class="mt-4 overflow-hidden rounded-xl border border-slate-300 bg-slate-950 dark:border-slate-700">
                <iframe src="${PDF_BOOK_PREVIEW_URL}" class="h-[540px] w-full border-0" allow="autoplay" title="BSEB Class 9 Math 205-Page PDF"></iframe>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    } else if (state.activeChapterTab === 'objective') {
      const mcqs = ch.objectiveQuestions || [];
      const answeredCount = mcqs.filter(m => state.mcqSelections[m.id] !== undefined).length;
      const correctCount = mcqs.filter(m => state.mcqSelections[m.id] === m.correctIndex).length;

      const mcqsHtml = mcqs.length === 0
        ? `<div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">No objective MCQs are currently listed for this module.</div>`
        : mcqs.map((mcq, qIdx) => {
          const chosenIdx = state.mcqSelections[mcq.id];
          const isRevealed = !!state.mcqRevealed[mcq.id];
          const isAnswered = chosenIdx !== undefined;
          const isCorrect = chosenIdx === mcq.correctIndex;

          const optionsHtml = mcq.options.map((opt, optIdx) => {
            const isThisSelected = chosenIdx === optIdx;
            const isThisCorrect = mcq.correctIndex === optIdx;
            let cardStyle = 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/50';
            if (isRevealed) {
              if (isThisCorrect) {
                cardStyle = 'border-emerald-500 bg-emerald-50/90 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200';
              } else if (isThisSelected && !isThisCorrect) {
                cardStyle = 'border-rose-500 bg-rose-50/90 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200';
              }
            } else if (isThisSelected) {
              cardStyle = 'border-indigo-600 bg-indigo-50/80 text-indigo-950 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-white';
            }

            return `
              <button type="button" data-mcq-id="${escapeHtml(mcq.id)}" data-opt-idx="${optIdx}" class="mcq-option-btn flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition-all ${cardStyle}">
                <div class="flex items-center gap-3">
                  <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${isThisSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300'}">
                    ${String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>${escapeHtml(opt)}</span>
                </div>
                ${isRevealed && isThisCorrect ? '<span class="shrink-0 text-xs font-bold text-emerald-600 dark:text-emerald-400">✓ Correct</span>' : ''}
                ${isRevealed && isThisSelected && !isThisCorrect ? '<span class="shrink-0 text-xs font-bold text-rose-600 dark:text-rose-400">✗ Wrong</span>' : ''}
              </button>
            `;
          }).join('');

          return `
            <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div class="flex items-center justify-between gap-2">
                <span class="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">Question ${qIdx + 1}</span>
                <span class="text-xs font-semibold text-slate-400">1 Mark • MCQ</span>
              </div>
              <p class="mt-3 text-base font-bold leading-snug text-slate-900 dark:text-white">${escapeHtml(mcq.question)}</p>
              <div class="mt-4 space-y-2.5">${optionsHtml}</div>
              <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <div class="text-xs font-semibold">
                  ${isAnswered
                    ? (isCorrect
                        ? `<span class="text-emerald-600 dark:text-emerald-400">✓ Correct! Option ${String.fromCharCode(65 + chosenIdx)} is right.</span>`
                        : `<span class="text-amber-600 dark:text-amber-400">Selected ${String.fromCharCode(65 + chosenIdx)} — tap "Show Answer" to check.</span>`)
                    : '<span class="text-slate-400">Select an option above</span>'}
                </div>
                <button type="button" data-toggle-answer="${escapeHtml(mcq.id)}" class="toggle-answer-btn rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300">
                  ${isRevealed ? 'Hide Answer' : 'Show Answer'}
                </button>
              </div>
              ${isRevealed ? `
                <div class="mt-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
                  <p class="font-bold">Correct Answer: ${String.fromCharCode(65 + mcq.correctIndex)} (${escapeHtml(mcq.options[mcq.correctIndex])})</p>
                  <p class="mt-1">${escapeHtml(mcq.explanation)}</p>
                </div>
              ` : ''}
            </div>
          `;
        }).join('');

      tabContentHtml = `
        <div class="mt-6 space-y-4">
          ${mcqs.length > 0 ? `
            <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div class="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Attempted: <strong class="text-slate-900 dark:text-white">${answeredCount}/${mcqs.length}</strong> • Correct: <strong class="text-emerald-600 dark:text-emerald-400">${correctCount}</strong>
              </div>
              <button type="button" id="reset-ch-mcqs-btn" class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">Reset Practice</button>
            </div>
          ` : ''}
          ${mcqsHtml}
        </div>
      `;
    } else if (state.activeChapterTab === 'subjective') {
      const sqs = ch.subjectiveQuestions || [];
      const subjHtml = sqs.length === 0
        ? `<div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">No subjective questions are currently listed for this module.</div>`
        : sqs.map((sq, idx) => {
          const isOpen = !!state.subjectiveOpen[sq.id];
          let tableHtml = '';
          if (sq.table && sq.table.headers && sq.table.rows) {
            const ths = sq.table.headers.map(h => `<th class="border border-slate-300 bg-slate-100 px-3 py-1.5 text-center text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">${escapeHtml(h)}</th>`).join('');
            const trs = sq.table.rows.map(r => `
              <tr>
                <th class="border border-slate-300 bg-slate-50 px-3 py-1.5 text-center text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">${escapeHtml(r[0])}</th>
                ${r.slice(1).map(c => `<td class="border border-slate-300 px-3 py-1.5 text-center text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300">${escapeHtml(c)}</td>`).join('')}
              </tr>
            `).join('');
            tableHtml = `
              <div class="mt-3 overflow-x-auto">
                <table class="w-full max-w-xl border-collapse rounded-lg overflow-hidden">
                  <thead><tr>${ths}</tr></thead>
                  <tbody>${trs}</tbody>
                </table>
              </div>
            `;
          }

          return `
            <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div class="p-5 sm:p-6">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">${escapeHtml(sq.type || 'Subjective')}</span>
                  <span class="text-xs font-semibold text-slate-400">Q#${sq.qNo || (idx + 1)}</span>
                </div>
                <h3 class="mt-3 whitespace-pre-line text-base font-bold leading-snug text-slate-900 dark:text-white">${escapeHtml(sq.question)}</h3>
                ${tableHtml}
                <div class="mt-4 flex flex-wrap items-center gap-2.5">
                  <button type="button" data-toggle-subj="${escapeHtml(sq.id)}" class="toggle-subj-btn rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-200">
                    ${isOpen ? 'Hide Solution ▲' : 'View Solution ▼'}
                  </button>
                  ${isOpen && sq.answer ? `<span class="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300">Answer: ${escapeHtml(sq.answer)}</span>` : ''}
                </div>
              </div>
              ${isOpen ? `
                <div class="border-t border-slate-200 bg-indigo-50/40 px-5 py-5 sm:px-6 dark:border-slate-800 dark:bg-indigo-950/20">
                  ${sq.answer ? `<p class="mb-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">✓ Answer Key: ${escapeHtml(sq.answer)}</p>` : ''}
                  <p class="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Step-by-Step Model Solution</p>
                  <p class="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-800 dark:text-slate-200">${escapeHtml(sq.solution)}</p>
                </div>
              ` : ''}
            </div>
          `;
        }).join('');

      tabContentHtml = `
        <div class="mt-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 class="font-display text-base font-bold text-slate-900 dark:text-white">Subjective &amp; Important Questions (${sqs.length})</h2>
              <p class="text-xs text-slate-500 dark:text-slate-400">Reveal solutions one-by-one or expand all for quick revision.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="toggle-all-subj-btn" class="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-600 dark:bg-indigo-600">
                ${state.allSubjectiveOpen ? 'Collapse All' : 'Expand All'}
              </button>
              ${ch.downloadUrl && ch.downloadUrl.includes('.html') ? `
                <a href="${escapeHtml(ch.downloadUrl)}" class="rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-300">Printable Sheet ↗</a>
              ` : ''}
            </div>
          </div>
          ${subjHtml}
        </div>
      `;
    } else {
      // Practice Test tab
      const matchingTest = mockData.mockTests.find(t => t.classLabel.toLowerCase().includes(currentClass.name.toLowerCase())) || mockData.mockTests[0];
      tabContentHtml = `
        <div class="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <span class="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">Timed Exam Practice</span>
          <h2 class="mt-3 font-display text-xl font-extrabold text-slate-900 dark:text-white">Ready to Test Your Preparation?</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Take the timed board-pattern mock test with live countdown timer, question navigator palette, review flags, and instant scorecard analysis.
          </p>
          <div class="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <p class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Recommended Mock Test</p>
            <p class="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">${escapeHtml(matchingTest.title)}</p>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${matchingTest.questions.length} Questions • ${Math.round(matchingTest.durationSeconds / 60)} Minutes • ${matchingTest.totalMarks} Marks</p>
          </div>
          <div class="mt-5 flex flex-wrap gap-3">
            <button type="button" data-launch-test="${matchingTest.id}" class="launch-test-btn inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-indigo-700">
              ${ICONS.timer} Start Timed Mock Test
            </button>
            <button type="button" data-chapter-tab="objective" class="chapter-tab-btn rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Practice Chapter MCQs (${ch.objectiveQuestions?.length || 0})
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="ep-fade-in mx-auto max-w-5xl px-4 py-7 sm:px-6 lg:px-8">
        <!-- Chapter Header Card -->
        <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button type="button" id="back-to-dashboard-btn" class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400">
              ${ICONS.arrowLeft} Back to ${escapeHtml(currentClass.name)} • ${currentSubject ? escapeHtml(currentSubject.name) : ''}
            </button>
            <div class="flex items-center gap-2">
              <button type="button" data-toggle-bookmark="${ch.id}" class="toggle-bookmark-btn inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                isBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }">
                ${ICONS.bookmark(isBookmarked)}
                <span>${isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>
              <button type="button" data-toggle-complete="${ch.id}" class="toggle-complete-btn inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                isDone
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }">
                ${ICONS.checkCircle(isDone)}
                <span>${isDone ? 'Completed' : 'Mark Complete'}</span>
              </button>
            </div>
          </div>

          <div class="mt-4 flex flex-wrap items-center gap-2">
            <span class="rounded-lg bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white dark:bg-indigo-600">Chapter ${ch.number}</span>
            ${ch.weightage ? `<span class="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">${escapeHtml(ch.weightage)}</span>` : ''}
            ${ch.duration ? `<span class="text-xs font-medium text-slate-500 dark:text-slate-400">• ${escapeHtml(ch.duration)}</span>` : ''}
          </div>
          <h1 class="mt-2 font-display text-xl font-extrabold leading-snug text-slate-900 sm:text-3xl dark:text-white">${escapeHtml(ch.title)}</h1>
          <div class="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">${tabsHtml}</div>
        </div>

        ${tabContentHtml}

        <!-- SMOOTH PREV / NEXT CHAPTER NAVIGATION -->
        ${(prevCh || nextCh) ? `
          <div class="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
            ${prevCh ? `
              <button type="button" data-open-sub="${currentSubject.id}" data-open-chapter="${prevCh.id}" data-open-tab="notes"
                class="open-chapter-btn group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900">
                <span class="text-slate-400 group-hover:text-indigo-600">${ICONS.arrowLeft}</span>
                <div class="min-w-0">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Previous Chapter</p>
                  <p class="truncate text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white">${escapeHtml(prevCh.title)}</p>
                </div>
              </button>
            ` : '<div></div>'}
            ${nextCh ? `
              <button type="button" data-open-sub="${currentSubject.id}" data-open-chapter="${nextCh.id}" data-open-tab="notes"
                class="open-chapter-btn group flex items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-right transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900">
                <div class="min-w-0">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Next Chapter</p>
                  <p class="truncate text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white">${escapeHtml(nextCh.title)}</p>
                </div>
                <span class="text-slate-400 group-hover:text-indigo-600">${ICONS.arrowRight}</span>
              </button>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== VIEW 4: UPGRADED MOCK TEST INTERFACE ====================
  function renderMockTestView() {
    const test = getCurrentTest();
    const totalQuestions = test.questions.length;
    const activeQ = test.questions[state.currentQuestionIdx] || test.questions[0];
    const attemptedCount = Object.keys(state.testAnswers).length;
    const correctCount = test.questions.reduce((acc, q) => acc + (state.testAnswers[q.id] === q.correctIndex ? 1 : 0), 0);
    const totalScore = correctCount * test.marksPerCorrect;
    const progressPct = Math.round((attemptedCount / totalQuestions) * 100);
    const isLowTime = state.timeLeft <= 120 && !state.testSubmitted;

    const testPillsHtml = mockData.mockTests.map(t => `
      <button type="button" data-select-test="${t.id}" class="select-test-btn rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
        t.id === test.id
          ? 'bg-slate-900 text-white shadow-sm dark:bg-indigo-600'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
      }">${escapeHtml(t.classLabel)}: ${escapeHtml(t.subject)}</button>
    `).join('');

    const optionsHtml = activeQ.options.map((opt, idx) => {
      const isSelected = state.testAnswers[activeQ.id] === idx;
      const isCorrect = activeQ.correctIndex === idx;
      let optStyle = 'border-slate-200 bg-slate-50/70 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-800/60';
      if (state.testSubmitted) {
        if (isCorrect) {
          optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200';
        } else if (isSelected && !isCorrect) {
          optStyle = 'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200';
        }
      } else if (isSelected) {
        optStyle = 'border-indigo-600 bg-indigo-50/90 text-indigo-950 ring-2 ring-indigo-600/15 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-white';
      }

      return `
        <button type="button" data-test-opt="${idx}" class="test-option-btn flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-all ${optStyle}">
          <span class="flex items-center gap-3">
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
              isSelected ? 'bg-indigo-600 text-white' : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }">${String.fromCharCode(65 + idx)}</span>
            <span>${escapeHtml(opt)}</span>
          </span>
          ${state.testSubmitted && isCorrect ? '<span class="shrink-0 text-xs font-bold text-emerald-600">✓ Correct</span>' : ''}
          ${state.testSubmitted && isSelected && !isCorrect ? '<span class="shrink-0 text-xs font-bold text-rose-600">✗ Wrong</span>' : ''}
        </button>
      `;
    }).join('');

    const paletteHtml = test.questions.map((q, idx) => {
      const isCurrent = idx === state.currentQuestionIdx;
      const isAnswered = state.testAnswers[q.id] !== undefined;
      const isMarked = !!state.testMarked[q.id];
      let pStyle = 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300';
      if (isCurrent) {
        pStyle = 'border-indigo-600 bg-indigo-600 text-white ring-2 ring-indigo-600/30';
      } else if (isMarked) {
        pStyle = 'border-amber-400 bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300';
      } else if (isAnswered) {
        pStyle = 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300';
      }
      return `
        <button type="button" data-jump-q="${idx}" class="jump-q-btn flex h-10 w-full items-center justify-center rounded-xl border text-xs font-extrabold transition-all ${pStyle}">
          ${idx + 1}
        </button>
      `;
    }).join('');

    return `
      <div class="ep-fade-in mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <!-- Exam Top Bar -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div class="flex flex-wrap items-center gap-2">${testPillsHtml}</div>
              <h1 class="mt-2.5 font-display text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">${escapeHtml(test.title)}</h1>
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <div class="flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-sm font-extrabold ${
                isLowTime
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-300'
                  : 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300'
              }">
                ${ICONS.timer}
                <span id="live-timer-display">${formatTime(state.timeLeft)}</span>
              </div>
              ${!state.testSubmitted ? `
                <button type="button" id="submit-test-top-btn" class="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 sm:text-sm">Submit Test</button>
              ` : `
                <button type="button" id="open-score-modal-btn" class="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700">View Scorecard</button>
                <button type="button" id="retake-test-top-btn" class="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">Retake</button>
              `}
            </div>
          </div>
          <div class="mt-4">
            <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span>Progress: ${attemptedCount} of ${totalQuestions} answered</span>
              <span>${progressPct}%</span>
            </div>
            <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div class="h-full rounded-full bg-indigo-600 transition-all" style="width:${progressPct}%"></div>
            </div>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Question Card -->
          <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div class="flex items-center gap-2">
                  <span class="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-indigo-600">Q ${state.currentQuestionIdx + 1} / ${totalQuestions}</span>
                  <span class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">${escapeHtml(activeQ.section)}</span>
                </div>
                <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">+${test.marksPerCorrect} Marks</span>
              </div>
              <h2 class="mt-5 text-base font-bold leading-relaxed text-slate-900 sm:text-lg dark:text-white">${escapeHtml(activeQ.question)}</h2>
              <div class="mt-5 space-y-2.5">${optionsHtml}</div>
              ${state.testSubmitted ? `
                <div class="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 text-xs leading-relaxed text-slate-800 sm:text-sm dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-slate-200">
                  <p class="font-bold text-indigo-700 dark:text-indigo-300">Explanation</p>
                  <p class="mt-1">${escapeHtml(activeQ.explanation)}</p>
                </div>
              ` : ''}
            </div>

            <div class="mt-7 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
              <button type="button" id="prev-q-btn" ${state.currentQuestionIdx === 0 ? 'disabled' : ''} class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                ${ICONS.arrowLeft} Previous
              </button>
              <div class="flex items-center gap-2">
                ${!state.testSubmitted && state.testAnswers[activeQ.id] !== undefined ? `
                  <button type="button" id="clear-q-btn" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-600 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">Clear</button>
                ` : ''}
                <button type="button" id="mark-review-btn" class="rounded-xl border px-3.5 py-2.5 text-xs font-bold ${
                  state.testMarked[activeQ.id]
                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }">
                  ${state.testMarked[activeQ.id] ? 'Marked for Review' : 'Mark for Review'}
                </button>
              </div>
              <button type="button" id="next-q-btn" ${state.currentQuestionIdx === totalQuestions - 1 ? 'disabled' : ''} class="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white disabled:opacity-40 dark:bg-indigo-600">
                Next ${ICONS.arrowRight}
              </button>
            </div>
          </div>

          <!-- Navigator Palette -->
          <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 class="font-display text-base font-bold text-slate-900 dark:text-white">Question Palette</h3>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Tap any number to jump directly.</p>
            <div class="mt-4 grid grid-cols-5 gap-2">${paletteHtml}</div>
            <div class="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <div class="flex items-center justify-between">
                <span class="flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-emerald-500"></span> Answered</span>
                <span class="font-bold">${attemptedCount}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span> Marked for Review</span>
                <span class="font-bold">${Object.values(state.testMarked).filter(Boolean).length}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></span> Unanswered</span>
                <span class="font-bold">${totalQuestions - attemptedCount}</span>
              </div>
            </div>
            ${!state.testSubmitted ? `
              <button type="button" id="submit-test-side-btn" class="mt-5 w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700">Submit Mock Test</button>
            ` : ''}
          </div>
        </div>

        ${state.showScoreModal ? `
          <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
            <div class="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <h3 class="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Mock Test Scorecard</h3>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${escapeHtml(test.title)}</p>
              <div class="mt-5 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-700 to-indigo-600 p-5 text-white shadow-lg">
                <p class="text-[11px] font-bold uppercase tracking-wider text-indigo-200">Final Score</p>
                <p class="mt-1 font-display text-4xl font-extrabold">${totalScore} / ${test.totalMarks}</p>
                <p class="mt-1 text-xs text-indigo-100">Accuracy: ${Math.round((correctCount / totalQuestions) * 100)}% (${correctCount}/${totalQuestions} Correct)</p>
              </div>
              <div class="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div class="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                  <p class="text-slate-500 dark:text-slate-400">Attempted</p>
                  <p class="mt-0.5 text-base font-extrabold text-slate-900 dark:text-white">${attemptedCount}</p>
                </div>
                <div class="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950/50">
                  <p class="text-emerald-600 dark:text-emerald-400">Correct</p>
                  <p class="mt-0.5 text-base font-extrabold text-emerald-700 dark:text-emerald-300">${correctCount}</p>
                </div>
                <div class="rounded-xl bg-rose-50 p-3 dark:bg-rose-950/50">
                  <p class="text-rose-600 dark:text-rose-400">Incorrect</p>
                  <p class="mt-0.5 text-base font-extrabold text-rose-700 dark:text-rose-300">${attemptedCount - correctCount}</p>
                </div>
              </div>
              <div class="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button type="button" id="close-score-modal-btn" class="flex-1 rounded-xl bg-indigo-600 py-3 text-xs font-bold text-white hover:bg-indigo-700">Review Solutions</button>
                <button type="button" id="retake-modal-btn" class="flex-1 rounded-xl border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">Retake Test</button>
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== VIEW 5: ABOUT PAGE ====================
  function renderAboutView() {
    const f = mockData.siteMeta.founder;
    const highlightsHtml = f.highlights.map(h => `
      <div class="flex items-start gap-2.5 rounded-xl border border-slate-200/90 bg-white p-3.5 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <span class="mt-0.5 text-indigo-600 dark:text-indigo-400">${ICONS.checkCircle(true)}</span>
        <span>${escapeHtml(h)}</span>
      </div>
    `).join('');

    return `
      <div class="ep-fade-in mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <section class="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-indigo-50/30 to-slate-50 p-6 shadow-sm sm:p-10 lg:p-12 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30">
          <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div class="flex flex-col items-center lg:col-span-5">
              <div class="relative w-full max-w-[270px]">
                <div class="rounded-[1.75rem] bg-gradient-to-tr from-slate-900 via-indigo-600 to-blue-400 p-[3px] shadow-xl">
                  <div class="overflow-hidden rounded-[1.6rem] bg-white dark:bg-slate-900">
                    <img src="${FOUNDER_PHOTO_SRC}" alt="Khushnoor — Founder of ExamPulse" class="aspect-[5/6] w-full object-cover object-top" />
                    <div class="bg-slate-900 px-4 py-3 text-center text-white">
                      <p class="font-display text-sm font-bold">${escapeHtml(f.name)}</p>
                      <p class="text-[11px] text-indigo-300">${escapeHtml(f.role)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="space-y-5 lg:col-span-7">
              <span class="inline-flex items-center rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">About ExamPulse &amp; Founder</span>
              <h1 class="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Making Board Exam Preparation Simple, Structured &amp; Accessible for Every Student
              </h1>
              <div class="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
                <p class="text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">"${escapeHtml(f.bio)}"</p>
              </div>
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">${highlightsHtml}</div>
              <div class="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Signed with commitment,</p>
                  <div class="mt-2 inline-block rounded-xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
                    <img src="${FOUNDER_SIG_SRC}" alt="Khushnoor Signature" class="h-11 w-auto object-contain" />
                  </div>
                  <p class="mt-1 text-xs font-bold text-slate-800 dark:text-slate-200">${escapeHtml(f.name)} • Founder, ExamPulse</p>
                </div>
                <div class="rounded-2xl border border-indigo-200 bg-indigo-50/80 px-4 py-3 text-xs text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200">
                  <p class="font-bold">Student-First Philosophy</p>
                  <p class="mt-0.5 opacity-85">Zero Ads • Zero Distractions • 100% Free</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  // ==================== VIEW 6: CONTACT PAGE ====================
  function renderContactView() {
    return `
      <div class="ep-fade-in mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div class="text-center">
          <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Contact &amp; Support</span>
          <h1 class="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">Get in Touch with ExamPulse</h1>
          <p class="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Have a question about a chapter, spotted a typo in a formula, or want to request notes for a specific subject? Reach out below.
          </p>
        </div>

        <div class="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div class="space-y-4 lg:col-span-5">
            <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 class="font-display text-base font-bold text-slate-900 dark:text-white">Direct Community Channels</h2>
              <p class="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                ExamPulse is hosted openly on GitHub Pages. You can request chapters, report bugs, or suggest new mock tests directly via GitHub.
              </p>
              <div class="mt-4 space-y-2.5">
                <a href="https://github.com/simpledev12/ExamPulse/issues" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-800 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <span>Request Chapters / Report Issues</span>
                  <span>GitHub ↗</span>
                </a>
                <a href="https://github.com/simpledev12/ExamPulse" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-800 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <span>ExamPulse Source Repository</span>
                  <span>View ↗</span>
                </a>
              </div>
            </div>

            <div class="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/30">
              <p class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">Location &amp; Focus</p>
              <p class="mt-1 text-sm font-bold text-slate-900 dark:text-white">Bihar, India</p>
              <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Focused on Bihar Board (BSEB) and NCERT Class 6 to 12 board exam preparation in Hindi &amp; English medium.
              </p>
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <h2 class="font-display text-base font-bold text-slate-900 dark:text-white">Send a Message or Chapter Request</h2>
            ${state.contactSubmitted ? `
              <div class="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                <p class="font-bold">Ready to submit via GitHub Issues!</p>
                <p class="mt-1">Your message has been prepared. Click below to open a pre-filled chapter request or feedback ticket on GitHub.</p>
                <button type="button" id="reset-contact-btn" class="mt-3 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700">Write Another Message</button>
              </div>
            ` : `
              <form id="contact-form" class="mt-4 space-y-4">
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label for="contact-name" class="block text-xs font-bold text-slate-700 dark:text-slate-300">Your Name</label>
                    <input id="contact-name" type="text" required placeholder="e.g. Rahul Kumar" class="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
                  </div>
                  <div>
                    <label for="contact-class" class="block text-xs font-bold text-slate-700 dark:text-slate-300">Class / Board</label>
                    <select id="contact-class" class="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white">
                      <option>Class 9 (BSEB / NCERT)</option>
                      <option>Class 10 (BSEB / NCERT)</option>
                      <option>Class 11</option>
                      <option>Class 12</option>
                      <option>Class 6–8</option>
                      <option>Other / General</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label for="contact-msg" class="block text-xs font-bold text-slate-700 dark:text-slate-300">Message / Doubt / Chapter Request</label>
                  <textarea id="contact-msg" rows="4" required placeholder="Write your question, chapter request, or feedback..." class="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"></textarea>
                </div>
                <button type="submit" class="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500">
                  Submit via GitHub Issues ${ICONS.arrowRight}
                </button>
              </form>
            `}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== GLOBAL SEARCH MODAL ====================
  function renderSearchResults(query) {
    const container = document.getElementById('search-results-container');
    if (!container) return;
    const q = (query || '').trim().toLowerCase();

    if (!q) {
      // Show helpful quick suggestions (no homepage clutter, just search helper!)
      const quickTopics = ['सांख्यिकी', 'प्रायिकता', 'बहुपद', 'Motion', 'Trigonometry', 'HOTS'];
      container.innerHTML = `
        <div class="space-y-4 p-2">
          <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">Type any chapter name, topic, formula, or question in English or Hindi.</p>
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Popular Searches</p>
            <div class="mt-2 flex flex-wrap gap-2">
              ${quickTopics.map(t => `<button type="button" data-search-suggest="${escapeHtml(t)}" class="search-suggest-btn rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">${escapeHtml(t)}</button>`).join('')}
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll('.search-suggest-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const input = document.getElementById('global-search-input');
          if (input) {
            input.value = btn.getAttribute('data-search-suggest') || '';
            input.focus();
            renderSearchResults(input.value);
          }
        });
      });
      return;
    }

    const matches = searchIndex.filter(item => item.haystack.includes(q)).slice(0, 18);
    if (matches.length === 0) {
      container.innerHTML = `<div class="p-8 text-center text-sm text-slate-500 dark:text-slate-400">No results found for "<strong class="text-slate-800 dark:text-white">${escapeHtml(query)}</strong>". Try another keyword.</div>`;
      return;
    }

    const badgeColors = {
      chapter: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
      mcq: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
      subjective: 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
    };

    container.innerHTML = `
      <p class="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">${matches.length} Matching Results</p>
      <div class="space-y-1.5">
        ${matches.map(m => `
          <button type="button" data-sr-class="${m.classId}" data-sr-sub="${m.subjectId}" data-sr-ch="${m.chapterId}" data-sr-tab="${m.tab}"
            class="search-result-btn flex w-full items-start justify-between gap-3 rounded-xl border border-transparent p-3 text-left transition hover:border-indigo-200 hover:bg-indigo-50/50 dark:hover:border-indigo-800 dark:hover:bg-indigo-950/30">
            <div class="min-w-0">
              <p class="line-clamp-2 text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(m.title)}</p>
              <p class="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">${escapeHtml(m.subtitle)}</p>
            </div>
            <span class="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${badgeColors[m.type]}">${m.type}</span>
          </button>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('.search-result-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        closeSearchModal();
        openChapter(
          btn.getAttribute('data-sr-class'),
          btn.getAttribute('data-sr-sub'),
          btn.getAttribute('data-sr-ch'),
          btn.getAttribute('data-sr-tab')
        );
      });
    });
  }

  function openSearchModal() {
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('global-search-input');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderSearchResults(input ? input.value : '');
    if (input) setTimeout(() => input.focus(), 40);
  }

  function closeSearchModal() {
    const modal = document.getElementById('search-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  // ==================== HEADER & GLOBAL UI SYNC ====================
  function updateHeaderAndGlobalUI() {
    const root = document.documentElement;
    const moonEl = document.getElementById('theme-icon-moon');
    const sunEl = document.getElementById('theme-icon-sun');
    if (state.darkMode) {
      root.classList.add('dark');
      if (moonEl) moonEl.classList.add('hidden');
      if (sunEl) sunEl.classList.remove('hidden');
    } else {
      root.classList.remove('dark');
      if (moonEl) moonEl.classList.remove('hidden');
      if (sunEl) sunEl.classList.add('hidden');
    }

    const studyBanner = document.getElementById('study-mode-banner');
    const footer = document.getElementById('app-footer');
    const studyBtn = document.getElementById('study-mode-btn');
    const studyLabel = document.getElementById('study-mode-label');
    const mobileStudyStatus = document.getElementById('mobile-study-status');

    if (state.studyMode) {
      if (studyBanner) studyBanner.classList.remove('hidden');
      if (footer) footer.classList.add('hidden');
      if (studyLabel) studyLabel.textContent = 'Focus ON';
      if (studyBtn) {
        studyBtn.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-700');
      }
      if (mobileStudyStatus) mobileStudyStatus.textContent = 'ON';
    } else {
      if (studyBanner) studyBanner.classList.add('hidden');
      if (footer) footer.classList.remove('hidden');
      if (studyLabel) studyLabel.textContent = 'Study Mode';
      if (studyBtn) {
        studyBtn.classList.remove('border-emerald-500', 'bg-emerald-50', 'text-emerald-700');
      }
      if (mobileStudyStatus) mobileStudyStatus.textContent = 'OFF';
    }

    const navHighlight = state.activePage === 'chapter-view' ? 'classes' : state.activePage;
    document.querySelectorAll('.nav-btn').forEach(btn => {
      const target = btn.getAttribute('data-nav');
      if (target === navHighlight) {
        btn.className = 'nav-btn rounded-xl px-3.5 py-2 text-sm font-semibold transition-all bg-slate-900 text-white shadow-sm dark:bg-indigo-600';
      } else {
        btn.className = 'nav-btn rounded-xl px-3.5 py-2 text-sm font-semibold transition-all text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white';
      }
    });

    document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
      const target = btn.getAttribute('data-nav');
      if (target === navHighlight) {
        btn.className = 'mobile-nav-btn flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold bg-slate-900 text-white dark:bg-indigo-600';
      } else {
        btn.className = 'mobile-nav-btn flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800';
      }
    });
  }

  function renderApp() {
    updateHeaderAndGlobalUI();
    syncUrlHash();
    const mainEl = document.getElementById('app-main') || document.getElementById('root');
    if (!mainEl) return;

    if (state.activePage === 'home') {
      mainEl.innerHTML = renderHomeView();
    } else if (state.activePage === 'classes') {
      mainEl.innerHTML = state.selectedClassId === 'class-9'
        ? renderClass9DashboardView()
        : renderStandardClassDashboardView();
    } else if (state.activePage === 'chapter-view') {
      mainEl.innerHTML = renderChapterView();
    } else if (state.activePage === 'mock-tests') {
      mainEl.innerHTML = renderMockTestView();
    } else if (state.activePage === 'about') {
      mainEl.innerHTML = renderAboutView();
    } else if (state.activePage === 'contact') {
      mainEl.innerHTML = renderContactView();
    }

    bindDynamicEvents();
    startOrStopMockTimer();
    updateReadingProgress();

    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([mainEl]).catch(() => {});
    }
  }

  // ==================== DYNAMIC EVENT BINDINGS ====================
  function bindDynamicEvents() {
    const heroStartBtn = document.getElementById('hero-start-btn');
    if (heroStartBtn) {
      heroStartBtn.addEventListener('click', () => {
        const grid = document.getElementById('classes-grid');
        if (grid) grid.scrollIntoView({ behavior: 'smooth' });
      });
    }

    const heroMockBtn = document.getElementById('hero-mock-btn');
    if (heroMockBtn) {
      heroMockBtn.addEventListener('click', () => {
        state.activePage = 'mock-tests';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderApp();
      });
    }

    document.querySelectorAll('.quick-open-ch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        openChapter(
          btn.getAttribute('data-quick-open-class'),
          btn.getAttribute('data-quick-open-sub'),
          btn.getAttribute('data-quick-open-ch'),
          btn.getAttribute('data-quick-open-tab') || 'notes'
        );
      });
    });

    document.querySelectorAll('.class-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectClassAndOpenDashboard(btn.getAttribute('data-select-class'));
      });
    });

    document.querySelectorAll('.switch-class-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectClassAndOpenDashboard(btn.getAttribute('data-switch-class'));
      });
    });

    document.querySelectorAll('.c9-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-c9-tab');
        state.class9Tab = tab;
        state.selectedSubjectId = tab === 'science' ? 'science-9' : 'maths-9';
        renderApp();
      });
    });

    document.querySelectorAll('.c9-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.class9Filter = btn.getAttribute('data-c9-filter');
        renderApp();
      });
    });

    const c9SearchInput = document.getElementById('c9-chapter-search');
    if (c9SearchInput) {
      c9SearchInput.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.class9Search = e.target.value;
        renderApp();
        const fresh = document.getElementById('c9-chapter-search');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }

    const c9OpenPdfLib = document.getElementById('c9-open-pdf-library-btn');
    if (c9OpenPdfLib) {
      c9OpenPdfLib.addEventListener('click', () => {
        state.class9Tab = 'pdf-library';
        state.class9PdfInlineOpen = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderApp();
      });
    }

    const toggleC9Pdf = document.getElementById('toggle-c9-inline-pdf-btn');
    if (toggleC9Pdf) {
      toggleC9Pdf.addEventListener('click', () => {
        state.class9PdfInlineOpen = !state.class9PdfInlineOpen;
        renderApp();
      });
    }

    const c9MockBtn = document.getElementById('c9-mock-test-btn');
    if (c9MockBtn) {
      c9MockBtn.addEventListener('click', () => {
        resetMockTest('test-bseb-9-maths');
        state.activePage = 'mock-tests';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderApp();
      });
    }

    document.querySelectorAll('.subject-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedSubjectId = btn.getAttribute('data-select-subject');
        const sub = getCurrentSubject();
        if (sub && sub.chapters[0]) {
          state.selectedChapterId = sub.chapters[0].id;
        }
        renderApp();
      });
    });

    document.querySelectorAll('.open-chapter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-open-sub') || state.selectedSubjectId;
        const chId = btn.getAttribute('data-open-chapter');
        const tab = btn.getAttribute('data-open-tab') || 'notes';
        openChapter(state.selectedClassId, subId, chId, tab);
      });
    });

    document.querySelectorAll('.toggle-bookmark-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleBookmark(btn.getAttribute('data-toggle-bookmark'));
        renderApp();
      });
    });

    document.querySelectorAll('.toggle-complete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCompleted(btn.getAttribute('data-toggle-complete'));
        renderApp();
      });
    });

    const backHomeBtn = document.getElementById('back-to-home-btn');
    if (backHomeBtn) {
      backHomeBtn.addEventListener('click', () => {
        state.activePage = 'home';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderApp();
      });
    }

    const backDashBtn = document.getElementById('back-to-dashboard-btn');
    if (backDashBtn) {
      backDashBtn.addEventListener('click', () => {
        state.activePage = 'classes';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderApp();
      });
    }

    document.querySelectorAll('.chapter-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeChapterTab = btn.getAttribute('data-chapter-tab');
        recordRecentChapter(state.selectedClassId, state.selectedSubjectId, state.selectedChapterId, state.activeChapterTab);
        renderApp();
      });
    });

    const printPdfBtn = document.getElementById('print-chapter-pdf-btn');
    if (printPdfBtn) {
      printPdfBtn.addEventListener('click', () => window.print());
    }

    const pdfBtn = document.getElementById('toggle-pdf-preview-btn');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        state.pdfExpanded = !state.pdfExpanded;
        renderApp();
      });
    }

    document.querySelectorAll('.mcq-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-mcq-id');
        state.mcqSelections[qId] = parseInt(btn.getAttribute('data-opt-idx'), 10);
        renderApp();
      });
    });

    document.querySelectorAll('.toggle-answer-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qId = btn.getAttribute('data-toggle-answer');
        state.mcqRevealed[qId] = !state.mcqRevealed[qId];
        renderApp();
      });
    });

    const resetMcqsBtn = document.getElementById('reset-ch-mcqs-btn');
    if (resetMcqsBtn) {
      resetMcqsBtn.addEventListener('click', () => {
        const ch = getCurrentChapter();
        (ch?.objectiveQuestions || []).forEach(m => {
          delete state.mcqSelections[m.id];
          delete state.mcqRevealed[m.id];
        });
        renderApp();
      });
    }

    document.querySelectorAll('.toggle-subj-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sqId = btn.getAttribute('data-toggle-subj');
        state.subjectiveOpen[sqId] = !state.subjectiveOpen[sqId];
        renderApp();
      });
    });

    const toggleAllSubjBtn = document.getElementById('toggle-all-subj-btn');
    if (toggleAllSubjBtn) {
      toggleAllSubjBtn.addEventListener('click', () => {
        state.allSubjectiveOpen = !state.allSubjectiveOpen;
        const ch = getCurrentChapter();
        (ch?.subjectiveQuestions || []).forEach(sq => {
          state.subjectiveOpen[sq.id] = state.allSubjectiveOpen;
        });
        renderApp();
      });
    }

    document.querySelectorAll('.launch-test-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        resetMockTest(btn.getAttribute('data-launch-test'));
        state.activePage = 'mock-tests';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderApp();
      });
    });

    // Mock Test Events
    document.querySelectorAll('.select-test-btn').forEach(btn => {
      btn.addEventListener('click', () => resetMockTest(btn.getAttribute('data-select-test')));
    });

    document.querySelectorAll('.test-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.testSubmitted) return;
        const test = getCurrentTest();
        const activeQ = test.questions[state.currentQuestionIdx];
        state.testAnswers[activeQ.id] = parseInt(btn.getAttribute('data-test-opt'), 10);
        renderApp();
      });
    });

    const clearQBtn = document.getElementById('clear-q-btn');
    if (clearQBtn) {
      clearQBtn.addEventListener('click', () => {
        const test = getCurrentTest();
        const activeQ = test.questions[state.currentQuestionIdx];
        delete state.testAnswers[activeQ.id];
        renderApp();
      });
    }

    document.querySelectorAll('.jump-q-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currentQuestionIdx = parseInt(btn.getAttribute('data-jump-q'), 10);
        renderApp();
      });
    });

    const prevQBtn = document.getElementById('prev-q-btn');
    if (prevQBtn) {
      prevQBtn.addEventListener('click', () => {
        if (state.currentQuestionIdx > 0) {
          state.currentQuestionIdx -= 1;
          renderApp();
        }
      });
    }

    const nextQBtn = document.getElementById('next-q-btn');
    if (nextQBtn) {
      nextQBtn.addEventListener('click', () => {
        const test = getCurrentTest();
        if (state.currentQuestionIdx < test.questions.length - 1) {
          state.currentQuestionIdx += 1;
          renderApp();
        }
      });
    }

    const markBtn = document.getElementById('mark-review-btn');
    if (markBtn) {
      markBtn.addEventListener('click', () => {
        const test = getCurrentTest();
        const activeQ = test.questions[state.currentQuestionIdx];
        state.testMarked[activeQ.id] = !state.testMarked[activeQ.id];
        renderApp();
      });
    }

    [document.getElementById('submit-test-top-btn'), document.getElementById('submit-test-side-btn')].forEach(b => {
      if (b) {
        b.addEventListener('click', () => {
          state.testSubmitted = true;
          state.showScoreModal = true;
          renderApp();
        });
      }
    });

    const openScoreBtn = document.getElementById('open-score-modal-btn');
    if (openScoreBtn) {
      openScoreBtn.addEventListener('click', () => {
        state.showScoreModal = true;
        renderApp();
      });
    }

    const closeScoreBtn = document.getElementById('close-score-modal-btn');
    if (closeScoreBtn) {
      closeScoreBtn.addEventListener('click', () => {
        state.showScoreModal = false;
        renderApp();
      });
    }

    [document.getElementById('retake-test-top-btn'), document.getElementById('retake-modal-btn')].forEach(b => {
      if (b) b.addEventListener('click', () => resetMockTest(state.selectedTestId));
    });

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('contact-name')?.value || '').trim();
        const cls = (document.getElementById('contact-class')?.value || '').trim();
        const msg = (document.getElementById('contact-msg')?.value || '').trim();
        const title = encodeURIComponent(`[ExamPulse Feedback] ${cls} — ${name}`);
        const body = encodeURIComponent(`**Name:** ${name}\n**Class/Board:** ${cls}\n\n**Message:**\n${msg}`);
        window.open(`https://github.com/simpledev12/ExamPulse/issues/new?title=${title}&body=${body}`, '_blank', 'noopener,noreferrer');
        state.contactSubmitted = true;
        renderApp();
      });
    }

    const resetContactBtn = document.getElementById('reset-contact-btn');
    if (resetContactBtn) {
      resetContactBtn.addEventListener('click', () => {
        state.contactSubmitted = false;
        renderApp();
      });
    }
  }

  // ==================== STATIC SHELL EVENT BINDINGS ====================
  const closeMobileDrawer = () => {
    const drawer = document.getElementById('mobile-drawer');
    const openIcon = document.getElementById('mobile-menu-icon-open');
    const closeIcon = document.getElementById('mobile-menu-icon-close');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (drawer) drawer.classList.add('hidden');
    if (openIcon) openIcon.classList.remove('hidden');
    if (closeIcon) closeIcon.classList.add('hidden');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  };

  const brandBtn = document.getElementById('brand-home-btn');
  if (brandBtn) {
    brandBtn.addEventListener('click', () => {
      state.activePage = 'home';
      closeMobileDrawer();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderApp();
    });
  }

  document.querySelectorAll('.nav-btn, .mobile-nav-btn, .footer-nav-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-nav');
      if (target) {
        state.activePage = target;
        closeMobileDrawer();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderApp();
      }
    });
  });

  document.querySelectorAll('.footer-class-link').forEach(btn => {
    btn.addEventListener('click', () => {
      selectClassAndOpenDashboard(btn.getAttribute('data-class-jump'));
    });
  });

  const toggleStudyMode = () => {
    state.studyMode = !state.studyMode;
    writeStorage('ep_studyMode', state.studyMode);
    renderApp();
  };

  const studyModeBtn = document.getElementById('study-mode-btn');
  if (studyModeBtn) studyModeBtn.addEventListener('click', toggleStudyMode);

  const mobileStudyBtn = document.getElementById('mobile-study-mode-btn');
  if (mobileStudyBtn) {
    mobileStudyBtn.addEventListener('click', () => {
      closeMobileDrawer();
      toggleStudyMode();
    });
  }

  const exitStudyBtn = document.getElementById('exit-study-mode-btn');
  if (exitStudyBtn) exitStudyBtn.addEventListener('click', toggleStudyMode);

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      writeStorage('ep_darkMode', state.darkMode);
      renderApp();
    });
  }

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const drawer = document.getElementById('mobile-drawer');
      const openIcon = document.getElementById('mobile-menu-icon-open');
      const closeIcon = document.getElementById('mobile-menu-icon-close');
      if (!drawer) return;
      const isHidden = drawer.classList.toggle('hidden');
      if (openIcon) openIcon.classList.toggle('hidden', !isHidden);
      if (closeIcon) closeIcon.classList.toggle('hidden', isHidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  // Global Search Modal listeners
  const globalSearchBtn = document.getElementById('global-search-btn');
  if (globalSearchBtn) globalSearchBtn.addEventListener('click', openSearchModal);

  const closeSearchBtn = document.getElementById('close-search-modal-btn');
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearchModal);

  const searchModal = document.getElementById('search-modal');
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearchModal();
    });
  }

  const searchInput = document.getElementById('global-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearchModal();
    } else if ((e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
      e.preventDefault();
      openSearchModal();
    }
  });

  // Back-to-top + Reading Progress scroll listener
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  window.addEventListener('scroll', () => {
    updateReadingProgress();
    if (backToTopBtn) {
      if ((window.scrollY || 0) > 320) {
        backToTopBtn.classList.remove('hidden');
        backToTopBtn.classList.add('flex');
      } else {
        backToTopBtn.classList.add('hidden');
        backToTopBtn.classList.remove('flex');
      }
    }
  }, { passive: true });

  window.addEventListener('hashchange', () => {
    applyHashRoute();
    renderApp();
  });

  // Initial boot
  applyHashRoute();
  renderApp();
}

bootExamPulse();
