/* ============================================
   Indian Polity - Main JavaScript
   ============================================ */

// --- Topic Data for Search ---
const TOPICS = [
  { title: "Home", url: "index.html", desc: "Welcome to Indian Polity Learning Platform" },
  { title: "About Indian Constitution", url: "pages/about-constitution.html", desc: "Overview of the Indian Constitution" },
  { title: "Historical Background", url: "pages/historical-background.html", desc: "History behind the Indian Constitution" },
  { title: "Making of the Constitution", url: "pages/making-of-constitution.html", desc: "How the Constitution was drafted" },
  { title: "Features of Indian Constitution", url: "pages/features.html", desc: "Key features and characteristics" },
  { title: "Preamble", url: "pages/preamble.html", desc: "Soul of the Indian Constitution" },
  { title: "Fundamental Rights", url: "pages/fundamental-rights.html", desc: "Rights guaranteed to citizens (Part III)" },
  { title: "Directive Principles (DPSP)", url: "pages/dpsp.html", desc: "Guidelines for state policy (Part IV)" },
  { title: "Fundamental Duties", url: "pages/fundamental-duties.html", desc: "Duties of citizens (Part IV-A)" },
  { title: "Union Government", url: "pages/union-government.html", desc: "Structure of central government" },
  { title: "State Government", url: "pages/state-government.html", desc: "Structure of state governments" },
  { title: "Parliament", url: "pages/parliament.html", desc: "Lok Sabha, Rajya Sabha & lawmaking" },
  { title: "President & Vice President", url: "pages/president.html", desc: "Head of state and constitutional roles" },
  { title: "Prime Minister & Council of Ministers", url: "pages/prime-minister.html", desc: "Executive power of India" },
  { title: "Judiciary", url: "pages/judiciary.html", desc: "Supreme Court, High Courts, judicial review" },
  { title: "Federal System", url: "pages/federal-system.html", desc: "Centre-state relations" },
  { title: "Emergency Provisions", url: "pages/emergency.html", desc: "National, state & financial emergencies" },
  { title: "Amendments", url: "pages/amendments.html", desc: "Key constitutional amendments" },
  { title: "Important Articles", url: "pages/important-articles.html", desc: "Must-know articles for UPSC" },
  { title: "Schedules", url: "pages/schedules.html", desc: "12 schedules of the Constitution" },
  { title: "Local Government", url: "pages/local-government.html", desc: "Panchayati Raj & Municipalities" },
  { title: "Constitutional Bodies", url: "pages/constitutional-bodies.html", desc: "UPSC, EC, CAG & more" },
  { title: "Non-Constitutional Bodies", url: "pages/non-constitutional-bodies.html", desc: "NITI Aayog, NHRC & more" },
  { title: "Election Process", url: "pages/election-process.html", desc: "How elections work in India" },
  { title: "Political Parties", url: "pages/political-parties.html", desc: "Party system in India" },
  { title: "Governance & Policies", url: "pages/governance.html", desc: "Governance models and key policies" },
  { title: "Previous Year Questions", url: "pages/pyq.html", desc: "UPSC PYQs on polity" },
  { title: "Notes", url: "pages/notes.html", desc: "Downloadable revision notes" },
  { title: "Quiz", url: "pages/quiz.html", desc: "Test your knowledge with MCQs" },
  { title: "Contact", url: "pages/contact.html", desc: "Get in touch" }
];

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initTheme();
  initSearch();
  initScrollAnimations();
  initBackToTop();
  initAccordions();
  initQuiz();
});

/* --- Loader --- */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hide');
      setTimeout(() => loader.remove(), 500);
    }, 400);
  });
}

/* --- Navbar --- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile menu
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

/* --- Theme Toggle --- */
function initTheme() {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(toggle, saved);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(toggle, next);
  });
}

function updateThemeIcon(btn, theme) {
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

/* --- Search --- */
function initSearch() {
  const btn = document.querySelector('.search-btn');
  const modal = document.querySelector('.search-modal');
  if (!btn || !modal) return;

  const input = modal.querySelector('input');
  const results = modal.querySelector('.search-results');

  btn.addEventListener('click', () => {
    modal.classList.add('active');
    setTimeout(() => input.focus(), 100);
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('active');
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      modal.classList.add('active');
      setTimeout(() => input.focus(), 100);
    }
  });

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    if (q.length < 2) { results.innerHTML = ''; return; }

    // Determine base path
    const isSubpage = window.location.pathname.includes('/pages/');
    const basePath = isSubpage ? '../' : '';

    const matches = TOPICS.filter(t =>
      t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)
    );

    results.innerHTML = matches.length === 0
      ? '<p style="padding:12px;color:var(--text-muted);">No results found</p>'
      : matches.map(t => `
        <a href="${basePath}${t.url}" class="search-result-item" style="display:block;text-decoration:none;color:inherit;">
          <h4>${t.title}</h4>
          <p>${t.desc}</p>
        </a>
      `).join('');
  });
}

/* --- Scroll Animations (AOS-like) --- */
function initScrollAnimations() {
  const elems = document.querySelectorAll('[data-aos]');
  if (!elems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => entry.target.classList.add('aos-animate'), delay);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elems.forEach(el => observer.observe(el));
}

/* --- Back to Top --- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* --- Accordions --- */
function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.accordion-body');
      const isActive = item.classList.contains('active');

      // Close siblings
      item.parentElement.querySelectorAll('.accordion-item.active').forEach(sibling => {
        if (sibling !== item) {
          sibling.classList.remove('active');
          sibling.querySelector('.accordion-body').style.maxHeight = '0';
        }
      });

      item.classList.toggle('active');
      body.style.maxHeight = isActive ? '0' : body.scrollHeight + 'px';
    });
  });
}

/* --- Quiz System --- */
function initQuiz() {
  const container = document.querySelector('.quiz-container');
  if (!container) return;

  container.addEventListener('click', (e) => {
    const option = e.target.closest('.quiz-option');
    if (!option || option.classList.contains('disabled')) return;

    const question = option.closest('.quiz-question');
    const options = question.querySelectorAll('.quiz-option');
    const correctAnswer = question.getAttribute('data-answer');
    const explanation = question.querySelector('.quiz-explanation');
    const selected = option.getAttribute('data-option');

    // Disable all options
    options.forEach(opt => {
      opt.classList.add('disabled');
      if (opt.getAttribute('data-option') === correctAnswer) {
        opt.classList.add('correct');
      }
    });

    if (selected !== correctAnswer) {
      option.classList.add('wrong');
    }

    if (explanation) explanation.classList.add('show');
    updateQuizScore();
  });
}

function updateQuizScore() {
  const scoreEl = document.getElementById('quiz-score');
  if (!scoreEl) return;
  const total = document.querySelectorAll('.quiz-question').length;
  const correct = document.querySelectorAll('.quiz-option.correct.disabled').length;
  const answered = document.querySelectorAll('.quiz-question:has(.quiz-option.disabled)').length;

  // Count correct selections
  let score = 0;
  document.querySelectorAll('.quiz-question').forEach(q => {
    const opts = q.querySelectorAll('.quiz-option.disabled');
    if (opts.length === 0) return;
    const correctOpt = q.getAttribute('data-answer');
    opts.forEach(o => {
      if (o.classList.contains('wrong')) return;
      if (o.getAttribute('data-option') === correctOpt && !o.classList.contains('wrong')) {
        // Check if user selected this
        const allOpts = q.querySelectorAll('.quiz-option');
        allOpts.forEach(ao => {
          if (ao.classList.contains('wrong')) score += 0;
        });
      }
    });
  });

  // Simpler score calculation
  const wrongCount = document.querySelectorAll('.quiz-option.wrong').length;
  score = answered - wrongCount;
  scoreEl.textContent = `Score: ${score} / ${total}`;
}

/* --- Bookmark (UI only) --- */
function toggleBookmark(el) {
  el.classList.toggle('bookmarked');
  const icon = el.querySelector('.bookmark-icon');
  if (icon) icon.textContent = el.classList.contains('bookmarked') ? '🔖' : '🏷️';
}
