/**
 * Everything for Everyone Free - main.js
 * Lightweight vanilla JavaScript (zero external dependencies).
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  highlightActiveNav();
  initCurrentYear();
  initGuideSearch();
});

/**
 * Mobile Navigation Menu Toggle with ARIA state handling
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (!toggleBtn || !siteNav) return;

  function toggleMenu(open) {
    const shouldOpen = typeof open === 'boolean' ? open : toggleBtn.getAttribute('aria-expanded') !== 'true';
    toggleBtn.setAttribute('aria-expanded', String(shouldOpen));
    siteNav.classList.toggle('is-open', shouldOpen);
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close menu on pressing Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
      toggleMenu(false);
      toggleBtn.focus();
    }
  });

  // Close when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (
      siteNav.classList.contains('is-open') &&
      !siteNav.contains(e.target) &&
      !toggleBtn.contains(e.target)
    ) {
      toggleMenu(false);
    }
  });

  // Close mobile nav after clicking any nav link
  const navLinks = siteNav.querySelectorAll('a');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768 && siteNav.classList.contains('is-open')) {
        toggleMenu(false);
      }
    });
  });

  // Reset menu state if viewport is resized beyond mobile threshold
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && siteNav.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });
}

/**
 * Auto-highlight current navigation link matching the pathname
 */
function highlightActiveNav() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.site-nav a');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;

    // Check if link matches current page (ignoring fragments)
    const cleanHref = href.split('#')[0];
    if (!cleanHref) return;

    const isMatch =
      currentPath.endsWith(cleanHref) ||
      (currentPath.endsWith('/') && cleanHref.endsWith('index.html')) ||
      (cleanHref === 'index.html' && (currentPath.endsWith('/') || currentPath.endsWith('/index.html')));

    if (isMatch) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');

      // If link is inside dropdown, also mark parent trigger active
      const dropdownParent = link.closest('.nav-dropdown');
      if (dropdownParent) {
        const trigger = dropdownParent.querySelector('.nav-dropdown-trigger');
        if (trigger) trigger.classList.add('active');
      }
    }
  });
}

/**
 * Populate dynamic current year in footer
 */
function initCurrentYear() {
  const yearEls = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  yearEls.forEach((el) => {
    el.textContent = currentYear;
  });
}

/**
 * All 12 Guides Dataset for Instant Client-Side Search
 */
const ALL_GUIDES = [
  {
    id: 1,
    title: 'Free AI Tools Every Student & Worker Can Use Today',
    url: 'guides/free-ai-tools.html',
    pillar: 'Digital & AI',
    pillarColor: 'var(--pillar-ai)',
    badge: 'Guide #1 · 10 Min Read',
    desc: 'Verified 100% free AI tools across writing, coding, visual design, and research with clear safety protocols.',
    keywords: 'ai artificial intelligence chatgpt gemini claude canva perplexity notebooklm writing coding prompt study safety'
  },
  {
    id: 2,
    title: 'How to Spot Scams, Phishing & Fake Links',
    url: 'guides/spot-scams-phishing.html',
    pillar: 'Digital & AI',
    pillarColor: 'var(--pillar-ai)',
    badge: 'Guide #2 · 5 Min Read',
    desc: 'Learn how to inspect sender domains, preview hidden URLs, identify fake urgency tactics, and protect your accounts.',
    keywords: 'scams phishing fake links security safety passwords otp 2fa verification cyber delivery fraud telegram whatsapp'
  },
  {
    id: 3,
    title: 'Building Your First Resume & Portfolio for Free',
    url: 'guides/free-resume-portfolio.html',
    pillar: 'Skills & Career',
    pillarColor: 'var(--pillar-career)',
    badge: 'Guide #3 · 10 Min Read',
    desc: 'Structure a clean 1-page ATS-friendly CV, write action-based achievement bullets, and host a free portfolio.',
    keywords: 'resume cv portfolio ats job interview google docs canva github pages cloudflare career work hiring'
  },
  {
    id: 4,
    title: 'Self-Taught Coding & Design Roadmap (Zero Cost)',
    url: 'guides/zero-cost-coding-design.html',
    pillar: 'Skills & Career',
    pillarColor: 'var(--pillar-career)',
    badge: 'Guide #4 · 8 Min Read',
    desc: 'A structured 3-phase path to go from beginner to building real websites and UI designs without bootcamps.',
    keywords: 'coding web development design figma html css javascript git github the odin project cs50 freecodecamp mdn programming'
  },
  {
    id: 5,
    title: 'How to Write Professional Emails That Get Replies',
    url: 'guides/professional-emails.html',
    pillar: 'Skills & Career',
    pillarColor: 'var(--pillar-career)',
    badge: 'Guide #5 · 5 Min Read',
    desc: 'Master the 3-part email formula, write actionable subject lines, and use copy-paste templates for jobs and follow-ups.',
    keywords: 'email professional email job application follow up templates communication writing career outreach etiquette'
  },
  {
    id: 6,
    title: 'Simple Zero-Based Monthly Budget Template',
    url: 'guides/zero-based-budget.html',
    pillar: 'Life & Finance',
    pillarColor: 'var(--pillar-finance)',
    badge: 'Guide #6 · 7 Min Read',
    desc: 'Learn the zero-based formula (Income − Expenses = 0), structure Needs vs. Wants vs. Savings, and use a monthly checklist.',
    keywords: 'budget money finance zero based budgeting savings debt 50 30 20 personal finance spreadsheet expenses emergency fund'
  },
  {
    id: 7,
    title: 'Organizing Personal Documents & Passwords Safely',
    url: 'guides/personal-docs-passwords.html',
    pillar: 'Life & Finance',
    pillarColor: 'var(--pillar-finance)',
    badge: 'Guide #7 · 6 Min Read',
    desc: 'Set up a 3-folder system for physical and cloud documents, secure accounts with Bitwarden, and enforce app-based 2FA.',
    keywords: 'passwords bitwarden security 2fa personal documents backup emergency organization legal finance identification'
  },
  {
    id: 8,
    title: 'Bodyweight Strength Routine (No Gym Needed)',
    url: 'guides/bodyweight-strength.html',
    pillar: 'Health & Habits',
    pillarColor: 'var(--pillar-health)',
    badge: 'Guide #8 · 15 Min/Day',
    desc: 'Build functional strength and endurance at home with a 3-day full-body calisthenics circuit and form safety cues.',
    keywords: 'fitness exercise workout calisthenics bodyweight strength pushups squats plank lunges health gym physical'
  },
  {
    id: 9,
    title: 'Evidence-Based Sleep & Daily Focus Checklist',
    url: 'guides/sleep-focus-checklist.html',
    pillar: 'Health & Habits',
    pillarColor: 'var(--pillar-health)',
    badge: 'Guide #9 · 5 Min Read',
    desc: 'Master circadian synchronization with morning sunlight, an evening 45-minute screen blackout, and 25/5 Pomodoro focus.',
    keywords: 'sleep focus habits pomodoro circadian rhythm morning light bedtime screen time deep work productivity caffeine'
  },
  {
    id: 10,
    title: 'Nutrition Basics on a Tight Budget',
    url: 'guides/budget-nutrition.html',
    pillar: 'Health & Habits',
    pillarColor: 'var(--pillar-health)',
    badge: 'Guide #10 · 6 Min Read',
    desc: 'Construct nutrient-dense meals with the 3-part plate formula (Protein + Fiber + Complex Carbs) and budget staples.',
    keywords: 'nutrition food healthy eating budget groceries meal prep protein lentils eggs oats cooking diet hydration'
  },
  {
    id: 11,
    title: 'Best 100% Free Alternatives to Paid Software',
    url: 'guides/free-software-alternatives.html',
    pillar: 'Free Tools & Software',
    pillarColor: 'var(--pillar-tools)',
    badge: 'Guide #11 · 7 Min Read',
    desc: 'Break free from expensive subscriptions with verified zero-cost alternatives to Photoshop, MS Office, Premiere, and Notion.',
    keywords: 'software foss alternatives free tools photopea gimp libreoffice davinci resolve obsidian inkscape audacity open source'
  },
  {
    id: 12,
    title: 'Open-Source Utilities for Study, Video & Work',
    url: 'guides/open-source-utilities.html',
    pillar: 'Free Tools & Software',
    pillarColor: 'var(--pillar-tools)',
    badge: 'Guide #12 · 6 Min Read',
    desc: 'Essential open-source tools for study and daily digital workflows: VLC, OBS Studio, HandBrake, 7-Zip, and Anki.',
    keywords: 'utilities open source vlc obs studio handbrake 7zip anki study screen recording video compression flashcards tools'
  },
  {
    id: 13,
    title: 'Automotive & Spare Parts Catalog',
    url: 'pillars/automotive.html',
    pillar: 'Automotive',
    pillarColor: 'var(--pillar-automotive)',
    badge: 'Pillar 06 · Interactive Catalog',
    desc: 'Searchable open database of verified vehicle replacement parts, OEM numbers, cross-references, and DIY maintenance specs.',
    keywords: 'automotive spare parts car repair vehicle oil filter brake pads air filter spark plug timing belt shock absorber alternator suspension electrical brakes engine maintenance denso bosch kyb moog gates diy mechanic'
  }
];

/**
 * Initialize Instant Client-Side Guide Search
 */
function initGuideSearch() {
  const searchInput = document.getElementById('guide-search-input');
  const clearBtn = document.getElementById('search-clear-btn');
  const resultsGrid = document.getElementById('search-results-grid');
  const statusEl = document.getElementById('search-status');

  if (!searchInput || !resultsGrid) return;

  function handleSearch() {
    const rawQuery = searchInput.value;
    const query = rawQuery.trim().toLowerCase();

    if (!query) {
      resultsGrid.style.display = 'none';
      resultsGrid.innerHTML = '';
      if (statusEl) statusEl.textContent = '';
      if (clearBtn) clearBtn.style.display = 'none';
      return;
    }

    if (clearBtn) clearBtn.style.display = 'block';

    const matches = ALL_GUIDES.filter((guide) => {
      const searchBlob = `${guide.title} ${guide.pillar} ${guide.desc} ${guide.keywords}`.toLowerCase();
      return query.split(/\s+/).every((term) => searchBlob.includes(term));
    });

    if (statusEl) {
      statusEl.textContent = `Showing ${matches.length} guide${matches.length === 1 ? '' : 's'} matching "${rawQuery.trim()}"`;
    }

    resultsGrid.style.display = 'grid';

    if (matches.length === 0) {
      resultsGrid.innerHTML = `
        <div class="search-empty-state">
          <p style="font-size: 1.1rem; font-weight: 600; color: var(--color-text-white); margin-bottom: var(--space-xs);">
            No matching guides found for "${escapeHtml(rawQuery.trim())}"
          </p>
          <p style="font-size: var(--font-size-sm); margin-bottom: 0;">
            Try searching for broader keywords like <strong>AI</strong>, <strong>resume</strong>, <strong>coding</strong>, <strong>budget</strong>, <strong>sleep</strong>, or <strong>FOSS</strong>.
          </p>
        </div>
      `;
      return;
    }

    resultsGrid.innerHTML = matches.map((guide) => `
      <a href="${guide.url}" class="search-result-card" style="--card-pillar-color: ${guide.pillarColor};">
        <div class="search-result-top">
          <span class="badge" style="color: ${guide.pillarColor}; border-color: ${guide.pillarColor}; font-size: 0.72rem;">${escapeHtml(guide.pillar)}</span>
          <span style="font-size: 0.75rem; color: var(--color-text-dim);">${escapeHtml(guide.badge)}</span>
        </div>
        <h4 class="search-result-title">${escapeHtml(guide.title)} →</h4>
        <p class="search-result-desc">${escapeHtml(guide.desc)}</p>
      </a>
    `).join('');
  }

  searchInput.addEventListener('input', handleSearch);

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      handleSearch();
      searchInput.focus();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      handleSearch();
      searchInput.blur();
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
