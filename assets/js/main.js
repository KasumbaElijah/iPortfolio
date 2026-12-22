document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;

  /* 1. Theme Toggle Management (Syncs with anti-FOUC head script) */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function syncThemeButton(theme) {
    if (!themeToggleBtn) return;
    const isDark = theme === 'dark';
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute(
      'title',
      isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
    );
    themeToggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
    );
  }

  function applyTheme(theme, persist = true) {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try {
        localStorage.setItem('portfolio-theme', theme);
      } catch (e) {}
    }
    syncThemeButton(theme);
  }

  const initialTheme =
    root.getAttribute('data-theme') || (prefersDark.matches ? 'dark' : 'light');
  syncThemeButton(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Follow OS theme changes if user has not explicitly picked one
  if (prefersDark && prefersDark.addEventListener) {
    prefersDark.addEventListener('change', (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem('portfolio-theme');
      } catch (err) {}
      if (!saved) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  }

  /* 2. Floating Navbar Scroll State & Mobile Menu */
  const siteHeader = document.getElementById('site-header');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  function updateHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('scrolled', window.scrollY > 24);
  }

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  function setMenuOpen(open) {
    if (!hamburger || !navLinks) return;
    navLinks.classList.toggle('active', open);
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = !navLinks.classList.contains('active');
      setMenuOpen(isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        setMenuOpen(false);
        hamburger.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        navLinks.classList.contains('active') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* 3. Race-Free Project Category Filter */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = filterValue === 'all' || category === filterValue;

        card.classList.remove('is-filtering-in');
        if (shouldShow) {
          card.classList.remove('is-hidden');
          // Force reflow so staggered entrance replays cleanly
          void card.offsetWidth;
          card.classList.add('is-filtering-in');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  /* 4. Scroll-Spy Active Navigation Highlighting */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function setActiveNav(sectionId) {
    navAnchors.forEach((anchor) => {
      anchor.classList.toggle(
        'active',
        anchor.getAttribute('href') === `#${sectionId}`
      );
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -58% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* 5. Scroll-Reveal Animations (Reduced-Motion Safe) */
  const revealEls = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* 6. One-Click Copy Email Button */
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    let copyTimer = null;
    const copyLabel = copyBtn.querySelector('.copy-label');

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'kasumbaelijah8402@gmail.com';
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (err) {}
      }

      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          document.execCommand('copy');
          copied = true;
        } catch (err) {}
        document.body.removeChild(helper);
      }

      if (copied) {
        copyBtn.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copied!';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = 'Copy Email';
        }, 2200);
      }
    });
  }

  /* 7. Flagship Analytics Video Reel & Cinema Lightbox Modal */
  const inlineVideo = document.getElementById('flagship-demo-video');
  const inlinePlayTrigger = document.getElementById('inline-play-trigger');
  const mediaTabs = document.querySelectorAll('[data-media-tab]');
  const mediaPanels = document.querySelectorAll('[data-media-panel]');
  const demoModal = document.getElementById('demo-modal');
  const modalVideo = document.getElementById('modal-demo-video');
  const openModalTriggers = document.querySelectorAll('[data-open-demo-modal]');
  const closeModalTriggers = document.querySelectorAll('[data-close-demo-modal]');

  if (inlineVideo && inlinePlayTrigger) {
    inlinePlayTrigger.addEventListener('click', () => {
      inlinePlayTrigger.classList.add('is-hidden');
      inlineVideo.controls = true;
      try {
        inlineVideo.currentTime = 0;
      } catch (e) {}
      inlineVideo.play().catch(() => {});
    });

    inlineVideo.addEventListener('play', () => {
      inlinePlayTrigger.classList.add('is-hidden');
      inlineVideo.controls = true;
    });

    inlineVideo.addEventListener('ended', () => {
      inlineVideo.controls = false;
      inlinePlayTrigger.classList.remove('is-hidden');
    });
  }

  mediaTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-media-tab');
      mediaTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      mediaPanels.forEach((panel) => {
        const match = panel.getAttribute('data-media-panel') === target;
        panel.classList.toggle('is-active', match);
      });
      if (target !== 'video' && inlineVideo && !inlineVideo.paused) {
        inlineVideo.pause();
      }
    });
  });

  let lastFocusedEl = null;

  function openDemoModal() {
    if (!demoModal || !modalVideo) return;
    lastFocusedEl = document.activeElement;
    if (inlineVideo && !inlineVideo.paused) {
      inlineVideo.pause();
    }
    demoModal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      demoModal.classList.add('is-open');
    });
    try {
      modalVideo.currentTime = 0;
    } catch (e) {}
    modalVideo.play().catch(() => {});
    const closeBtn = demoModal.querySelector('.video-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDemoModal() {
    if (!demoModal || demoModal.hidden) return;
    demoModal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (modalVideo && !modalVideo.paused) {
      modalVideo.pause();
    }
    setTimeout(() => {
      if (!demoModal.classList.contains('is-open')) {
        demoModal.hidden = true;
      }
    }, 240);
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  openModalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', openDemoModal);
  });

  closeModalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', closeDemoModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && demoModal && !demoModal.hidden) {
      closeDemoModal();
    }
  });
});
