import { FOUNDER_PHOTO_URI, FOUNDER_SIGNATURE_URI } from '../data/founderAssets.js';

// Enhances the Homepage Hero so the Founder Photo sits on the left side alongside
// a dedicated Message for Students and the cropped transparent signature on the right,
// and syncs the running Notice Ticker visibility with Study Mode.
function buildFounderSpotlightCard() {
  const wrap = document.createElement('div');
  wrap.id = 'ep-founder-spotlight';
  wrap.className = 'mx-auto mt-10 max-w-4xl rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-lg shadow-indigo-950/5 backdrop-blur-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900/90';
  wrap.innerHTML = `
    <div class="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 sm:gap-8">
      <!-- Left Side: Personal Photograph -->
      <div class="flex justify-center sm:col-span-5 md:col-span-4">
        <div class="relative w-full max-w-[220px] sm:max-w-[240px]">
          <div class="absolute -inset-2 rounded-[1.75rem] bg-gradient-to-tr from-slate-900/15 via-indigo-500/20 to-blue-400/20 blur-xl dark:from-indigo-600/25 dark:to-blue-500/20"></div>
          <div class="relative rounded-[1.6rem] bg-gradient-to-tr from-slate-900 via-indigo-600 to-blue-400 p-[3px] shadow-xl shadow-indigo-950/15">
            <div class="overflow-hidden rounded-[1.45rem] bg-white p-1 dark:bg-slate-900">
              <div class="relative overflow-hidden rounded-[1.2rem] bg-slate-100 dark:bg-slate-800">
                <img
                  src="${FOUNDER_PHOTO_URI}"
                  alt="Khushnoor — Founder &amp; Lead Educator, ExamPulse"
                  class="aspect-[5/6] w-full object-cover object-top"
                />
                <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent px-3.5 pt-8 pb-3 text-white">
                  <p class="font-display text-sm font-bold tracking-wide">Khushnoor</p>
                  <p class="text-[10px] font-medium text-indigo-200">Founder &amp; Lead Educator, ExamPulse</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side: Message for Students + Rotated & Cropped Signature -->
      <div class="flex flex-col justify-center text-left sm:col-span-7 md:col-span-8">
        <div class="inline-flex w-fit items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
          <span>Message for Students • संदेश</span>
        </div>

        <h2 class="mt-3 font-display text-lg font-extrabold leading-snug text-slate-900 sm:text-xl dark:text-white">
          Study Smarter, Stay Consistent, and Believe in Yourself
        </h2>

        <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          "Dear Students, board exam success comes from clear concepts and daily revision—not from clutter or stress. I created ExamPulse so every Class 6 to 12 student gets structured chapter-wise notes, formulas, MCQs, and subjective solutions 100% free and distraction-free."
        </p>

        <p class="mt-2 text-xs font-semibold text-indigo-700 sm:text-sm dark:text-indigo-300">
          "नियमित अभ्यास और सही दिशा ही बोर्ड परीक्षा में सफलता की कुंजी है। लगे रहिए, सफलता निश्चित है!"
        </p>

        <div class="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800">
          <div>
            <img
              src="${FOUNDER_SIGNATURE_URI}"
              alt="Khushnoor Signature"
              class="h-11 w-auto object-contain sm:h-12 dark:brightness-0 dark:invert"
            />
            <p class="mt-1 text-xs font-bold text-slate-800 dark:text-slate-200">Khushnoor</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Founder &amp; Lead Educator, ExamPulse</p>
          </div>
          <span class="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-[11px] font-bold text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950/60 dark:text-indigo-300">
            100% Free • Bihar Board &amp; NCERT
          </span>
        </div>
      </div>
    </div>
  `;
  return wrap;
}

function syncHeroAndNotice() {
  // Sync Notice Ticker with Study Mode banner
  const studyBanner = document.getElementById('study-mode-banner');
  const noticeTicker = document.getElementById('notice-ticker');
  if (studyBanner && noticeTicker) {
    const studyActive = !studyBanner.classList.contains('hidden');
    noticeTicker.classList.toggle('hidden', studyActive);
  }

  const mainEl = document.getElementById('app-main');
  if (!mainEl) return;

  // Apply crisp transparent dark-mode invert on About page signature too
  mainEl.querySelectorAll('img[alt="Khushnoor Signature"]').forEach((img) => {
    if (!img.classList.contains('dark:invert')) {
      img.classList.add('dark:brightness-0', 'dark:invert');
    }
    const box = img.parentElement;
    if (box && box.classList.contains('bg-white') && box.classList.contains('border-slate-200')) {
      box.classList.remove('bg-white', 'border', 'border-slate-200', 'px-4', 'shadow-sm');
      box.classList.add('py-1');
    }
  });

  // Transform Homepage Hero layout: center top CTA block, place Photo on Left + Message & Signature on Right
  const heroStartBtn = document.getElementById('hero-start-btn');
  if (!heroStartBtn || document.getElementById('ep-founder-spotlight')) return;

  const heroSection = heroStartBtn.closest('section');
  if (!heroSection) return;

  const grid = heroSection.querySelector('.grid.lg\\:grid-cols-12');
  if (!grid) return;

  const leftCol = grid.children[0];
  const rightCol = grid.children[1];
  if (!leftCol || !rightCol) return;

  // Center the main hero copy & stats cleanly
  grid.className = 'mx-auto max-w-4xl';
  leftCol.className = 'mx-auto max-w-3xl text-center';
  const ctaWrap = leftCol.querySelector('#hero-start-btn')?.parentElement;
  if (ctaWrap) {
    ctaWrap.classList.remove('lg:justify-start');
    ctaWrap.classList.add('justify-center');
  }
  const subtitle = leftCol.querySelector('p');
  if (subtitle) {
    subtitle.classList.remove('lg:mx-0');
    subtitle.classList.add('mx-auto');
  }
  leftCol.querySelectorAll('.lg\\:text-left').forEach((el) => {
    el.classList.remove('lg:text-left');
    el.classList.add('text-center');
  });

  // Replace the standalone right-column photo with the Left-Photo + Right-Message & Signature Spotlight Card
  rightCol.remove();
  grid.appendChild(buildFounderSpotlightCard());
}

function initEnhancer() {
  const mainEl = document.getElementById('app-main');
  const studyBanner = document.getElementById('study-mode-banner');
  if (!mainEl) {
    setTimeout(initEnhancer, 100);
    return;
  }
  const obs = new MutationObserver(() => syncHeroAndNotice());
  obs.observe(mainEl, { childList: true, subtree: false });
  if (studyBanner) {
    obs.observe(studyBanner, { attributes: true, attributeFilter: ['class'] });
  }
  syncHeroAndNotice();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initEnhancer);
} else {
  initEnhancer();
}
