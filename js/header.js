// ===== Element queries =====

// Old mobile elements (existing pages: index, about, athletes, etc.)
const dropdownBtn = document.getElementById('dropdown-btn');
const mobileNav = document.getElementById('mobile-nav');
const langBtnOption = document.querySelectorAll('.lang-btn-option');
const dropdownAthletesBtn = document.getElementById('dropdown-athletes-btn');
const athletesSubmenu = document.getElementById('athletes-submenu');
const athletesChevron = document.getElementById('athletes-chevron');
const languageBtn = document.getElementById('lang-btn');
const languageNav = document.getElementById('lang-nav');
const languageBtnDesktop = document.getElementById('lang-btn-desktop');
const languageNavDesktop = document.getElementById('lang-nav-desktop');
const athletesMenu = document.getElementById('athletes-menu');

// New mobile panel elements (hero-section-draft.html)
const mobileTopBar = document.getElementById('mobile-top-bar');
const mobileHamburger = document.getElementById('mobile-hamburger');
const mobilePanel = document.getElementById('mobile-panel');
const mobilePanelBackdrop = document.getElementById('mobile-panel-backdrop');
const mobilePanelClose = document.getElementById('mobile-panel-close');
const mobileLangBtn = document.getElementById('mobile-lang-btn');
const mobileLangNav = document.getElementById('mobile-lang-nav');
const mobileAthletesToggle = document.getElementById('mobile-athletes-toggle');
const mobileAthletesSubmenu = document.getElementById('mobile-athletes-submenu');
const mobileAthletesChevron = document.getElementById('mobile-athletes-chevron');
const panelLangBtn = document.getElementById('panel-lang-btn');

// ===== OLD: Toggle mobile nav (dropdown style) =====
if (dropdownBtn && mobileNav) {
  dropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileNav.classList.toggle('hidden');
    if (languageNav) languageNav.classList.add('hidden');
  });
}

// ===== OLD: Toggle mobile language menu =====
if (languageBtn && languageNav) {
  languageBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    languageNav.classList.toggle('hidden');
    if (mobileNav) mobileNav.classList.add('hidden');
  });
}

// ===== OLD: Toggle desktop language menu =====
if (languageBtnDesktop && languageNavDesktop) {
  languageBtnDesktop.addEventListener('click', (e) => {
    e.stopPropagation();
    languageNavDesktop.classList.toggle('hidden');
  });
}

// ===== OLD: Desktop athletes submenu click toggle (same behavior as mobile) =====
if (dropdownAthletesBtn && athletesSubmenu && athletesChevron) {
  dropdownAthletesBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isExpanded = dropdownAthletesBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      athletesSubmenu.classList.add('hidden');
      athletesChevron.classList.remove('rotate-90');
      dropdownAthletesBtn.setAttribute('aria-expanded', 'false');
    } else {
      athletesSubmenu.classList.remove('hidden');
      athletesChevron.classList.add('rotate-90');
      dropdownAthletesBtn.setAttribute('aria-expanded', 'true');
    }
  });
}

// ===== Close all language menus utility =====
const closeAllLangMenus = () => {
  if (languageNav) languageNav.classList.add('hidden');
  if (languageNavDesktop) languageNavDesktop.classList.add('hidden');
  if (mobileLangNav) mobileLangNav.classList.add('hidden');
};

langBtnOption.forEach((option) => {
  option.addEventListener('click', closeAllLangMenus);
});

// ===== Global click-outside handler =====
document.addEventListener('click', (e) => {
  // Close old dropdown mobile nav
  if (mobileNav && dropdownBtn &&
    !mobileNav.contains(e.target) && !dropdownBtn.contains(e.target)) {
    mobileNav.classList.add('hidden');
  }

  // Close old language menus
  const oldLangEls = [languageNav, languageNavDesktop, languageBtn, languageBtnDesktop];
  const clickedInsideOldLang = oldLangEls.some(el => el && el.contains(e.target));
  if (!clickedInsideOldLang) {
    if (languageNav) languageNav.classList.add('hidden');
    if (languageNavDesktop) languageNavDesktop.classList.add('hidden');
  }

  // Close old athletes submenu
  if (athletesSubmenu && athletesChevron && dropdownAthletesBtn &&
    !athletesSubmenu.contains(e.target) && !dropdownAthletesBtn.contains(e.target)) {
    athletesSubmenu.classList.add('hidden');
    athletesChevron.classList.remove('rotate-90');
    dropdownAthletesBtn.setAttribute('aria-expanded', 'false');
  }

  // Close mobile lang nav when clicking outside
  if (mobileLangNav) {
    const mobileLangTriggers = [mobileLangBtn, panelLangBtn, mobileLangNav];
    const clickedInsideMobileLang = mobileLangTriggers.some(el => el && el.contains(e.target));
    if (!clickedInsideMobileLang) {
      mobileLangNav.classList.add('hidden');
    }
  }
});

// ===== NEW: Mobile Panel open / close =====
function openMobilePanel() {
  if (!mobilePanel || !mobilePanelBackdrop) return;
  mobilePanel.classList.remove('-translate-x-full');
  mobilePanel.classList.add('translate-x-0');
  mobilePanelBackdrop.classList.remove('invisible', 'opacity-0');
  mobilePanelBackdrop.classList.add('opacity-100');
  document.body.style.overflow = 'hidden';
}

function closeMobilePanel() {
  if (!mobilePanel || !mobilePanelBackdrop) return;
  mobilePanel.classList.add('-translate-x-full');
  mobilePanel.classList.remove('translate-x-0');
  mobilePanelBackdrop.classList.add('invisible', 'opacity-0');
  mobilePanelBackdrop.classList.remove('opacity-100');
  document.body.style.overflow = '';
}

if (mobileHamburger) {
  mobileHamburger.addEventListener('click', openMobilePanel);
}

if (mobilePanelClose) {
  mobilePanelClose.addEventListener('click', closeMobilePanel);
}

if (mobilePanelBackdrop) {
  mobilePanelBackdrop.addEventListener('click', closeMobilePanel);
}

// ===== NEW: Athletes inline expand inside panel =====
if (mobileAthletesToggle && mobileAthletesSubmenu && mobileAthletesChevron) {
  mobileAthletesToggle.addEventListener('click', () => {
    mobileAthletesSubmenu.classList.toggle('hidden');
    mobileAthletesChevron.classList.toggle('rotate-90');
  });
}

// ===== NEW: Mobile lang toggle (top bar button) =====
if (mobileLangBtn && mobileLangNav) {
  mobileLangBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileLangNav.classList.toggle('hidden');
  });
}

// ===== NEW: Panel lang button (bottom of slide-in panel) =====
if (panelLangBtn && mobileLangNav) {
  panelLangBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileLangNav.classList.toggle('hidden');
  });
}

// ===== Contact page: change header text to dark so it reads against white background =====
if (window.location.pathname.includes('contact')) {
    if (mobileTopBar) mobileTopBar.classList.add('text-zinc-900');
    const leftSidebar = document.getElementById('left-sidebar');
    const rightSidebar = document.getElementById('right-sidebar');
    if (leftSidebar) leftSidebar.classList.add('text-zinc-900');
    if (rightSidebar) rightSidebar.classList.add('text-zinc-900');
}

// ===== NEW: Transparent → solid mobile top bar on scroll =====
if (mobileTopBar) {
  const updateTopBarBg = () => {
    if (window.scrollY > 50) {
      mobileTopBar.classList.add('bg-zinc-950');
    } else {
      mobileTopBar.classList.remove('bg-zinc-950');
    }
  };
  window.addEventListener('scroll', updateTopBarBg);
  updateTopBarBg();
}
