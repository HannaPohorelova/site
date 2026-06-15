/**
 * Massage Dao — Main JavaScript
 * Pure vanilla JS, no dependencies.
 * ─────────────────────────────────────────────
 * Features:
 *   1. Mobile hamburger menu
 *   2. Sticky navigation
 *   3. Smooth scroll with offset
 *   4. FAQ accordion (single-open)
 *   5. Floating messenger widget
 *   5.1 Scroll-to-top button
 *   6. Scroll-reveal animations (IntersectionObserver)
 *   7. Active nav-link highlighting
 *   8. prefers-reduced-motion respect
 *   9. Diploma lightbox (click to enlarge)
 * ─────────────────────────────────────────────
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ═══════════════════════════════════════════
   * 0. UTILITY — Reduced-motion detection
   * ═══════════════════════════════════════════ */
  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll behavior shorthand used throughout
  const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  /* ═══════════════════════════════════════════
   * 1. MOBILE HAMBURGER MENU
   * ═══════════════════════════════════════════
   * - Toggles .nav__menu--open on the menu element
   * - Toggles .nav__toggle--active on the burger button
   * - Closes when clicking a link or outside the menu
   * - Burger icon animates to X via the active class
   */
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu   = document.querySelector('.nav__menu--mobile') || document.querySelector('.nav__menu');
  const navOverlay = document.querySelector('.nav__overlay');

  /** Open / close the mobile menu */
  function toggleMenu(forceClose) {
    if (!navToggle || !navMenu) return;

    const shouldClose = forceClose === true || navMenu.classList.contains('nav__menu--open');

    navMenu.classList.toggle('nav__menu--open', !shouldClose);
    navToggle.classList.toggle('nav__toggle--active', !shouldClose);
    
    if (navOverlay) {
      navOverlay.classList.toggle('nav__overlay--visible', !shouldClose);
    }

    // Prevent body scroll while menu is open
    document.body.style.overflow = shouldClose ? '' : 'hidden';
  }

  if (navToggle) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });
  }

  // Close menu when clicking a nav link
  if (navMenu) {
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });
  }

  // Close menu when clicking on overlay or outside
  if (navOverlay) {
    navOverlay.addEventListener('click', () => toggleMenu(true));
  }

  document.addEventListener('click', (e) => {
    if (
      navMenu &&
      navMenu.classList.contains('nav__menu--open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      toggleMenu(true);
    }
  });

  /* ═══════════════════════════════════════════
   * 2. STICKY NAVIGATION
   * ═══════════════════════════════════════════
   * Adds .nav--scrolled when scrolled past 100 px.
   */
  const nav = document.querySelector('.nav') || document.querySelector('nav');
  const SCROLL_THRESHOLD = 100;

  function handleStickyNav() {
    if (!nav) return;
    nav.classList.toggle('nav--scrolled', window.scrollY > SCROLL_THRESHOLD);
  }

  window.addEventListener('scroll', handleStickyNav, { passive: true });
  // Run once on load in case page is already scrolled
  handleStickyNav();

  /* ═══════════════════════════════════════════
   * 3. SMOOTH SCROLL
   * ═══════════════════════════════════════════
   * All anchor links whose href starts with "#" scroll
   * smoothly to their target with an 80 px offset for
   * the sticky nav.
   */
  const NAV_HEIGHT_OFFSET = 80;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      // Ignore bare "#" links
      if (targetId === '#' || targetId.length < 2) return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const topPosition =
        targetEl.getBoundingClientRect().top +
        window.scrollY -
        NAV_HEIGHT_OFFSET;

      window.scrollTo({
        top: topPosition,
        behavior: scrollBehavior,
      });
    });
  });

  /* ═══════════════════════════════════════════
   * 4. FAQ ACCORDION
   * ═══════════════════════════════════════════
   * - Click .faq__question → toggle .faq__item--active on parent
   * - Smooth height animation on .faq__answer
   * - Only one item open at a time
   */
  const faqQuestions = document.querySelectorAll('.faq__question');

  faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
      const parentItem = question.closest('.faq__item');
      if (!parentItem) return;

      const answer  = parentItem.querySelector('.faq__answer');
      const isOpen  = parentItem.classList.contains('faq__item--active');

      // ── Close every other open item first ──
      document.querySelectorAll('.faq__item--active').forEach((openItem) => {
        if (openItem !== parentItem) {
          openItem.classList.remove('faq__item--active');
          const openAnswer = openItem.querySelector('.faq__answer');
          if (openAnswer) collapseAnswer(openAnswer);
        }
      });

      // ── Toggle the clicked item ──
      if (isOpen) {
        parentItem.classList.remove('faq__item--active');
        if (answer) collapseAnswer(answer);
      } else {
        parentItem.classList.add('faq__item--active');
        if (answer) expandAnswer(answer);
      }
    });
  });

  /** Smoothly expand an answer element */
  function expandAnswer(el) {
    // Read the natural height
    el.style.height = 'auto';
    el.style.overflow = 'hidden';
    const naturalHeight = el.scrollHeight + 'px';

    // Collapse to 0 immediately, then animate to natural height
    el.style.height = '0px';

    // Force reflow so the browser registers the starting height
    void el.offsetHeight;

    el.style.transition = prefersReducedMotion
      ? 'none'
      : 'height 0.35s ease';
    el.style.height = naturalHeight;

    // Clean up after transition
    const onEnd = () => {
      el.style.height = 'auto';
      el.style.overflow = '';
      el.removeEventListener('transitionend', onEnd);
    };
    el.addEventListener('transitionend', onEnd);
  }

  /** Smoothly collapse an answer element */
  function collapseAnswer(el) {
    // Lock current height so we can transition from it
    el.style.height = el.scrollHeight + 'px';
    el.style.overflow = 'hidden';

    void el.offsetHeight; // force reflow

    el.style.transition = prefersReducedMotion
      ? 'none'
      : 'height 0.35s ease';
    el.style.height = '0px';

    const onEnd = () => {
      el.style.overflow = '';
      el.removeEventListener('transitionend', onEnd);
    };
    el.addEventListener('transitionend', onEnd);
  }

  /* ═══════════════════════════════════════════
   * 5. FLOATING MESSENGER WIDGET
   * ═══════════════════════════════════════════
   * - Click .float-widget__trigger → toggle .float-widget--open
   * - Close when clicking outside
   * - Subtle animation handled via CSS class
   */
  const widgetTrigger = document.querySelector('.float-widget__trigger');
  const floatWidget   = document.querySelector('.float-widget');

  if (widgetTrigger && floatWidget) {
    widgetTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      floatWidget.classList.toggle('float-widget--open');
    });

    // Close when clicking outside the widget
    document.addEventListener('click', (e) => {
      if (
        floatWidget.classList.contains('float-widget--open') &&
        !floatWidget.contains(e.target)
      ) {
        floatWidget.classList.remove('float-widget--open');
      }
    });
  }

  /* ═══════════════════════════════════════════
   * 5.1 SCROLL-TO-TOP BUTTON
   * ═══════════════════════════════════════════
   * - Appears after scrolling past ~one screen
   * - Click returns to the top (respects reduced-motion)
   */
  const scrollTopBtn = document.querySelector('.scroll-top');

  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      scrollTopBtn.classList.toggle('scroll-top--visible', window.scrollY > 300);
    };

    toggleScrollTop();
    window.addEventListener('scroll', toggleScrollTop, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    });
  }

  /* ═══════════════════════════════════════════
   * 6. SCROLL-REVEAL ANIMATIONS
   * ═══════════════════════════════════════════
   * Elements with .fade-in receive .fade-in--visible
   * when they enter the viewport.
   * Uses IntersectionObserver; triggers once.
   *
   * If prefers-reduced-motion is active, all
   * .fade-in elements are made visible immediately.
   */
  const fadeElements = document.querySelectorAll('.fade-in');

  if (prefersReducedMotion) {
    // Skip animations — reveal everything instantly
    fadeElements.forEach((el) => el.classList.add('fade-in--visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in--visible');
            observer.unobserve(entry.target); // fire only once
          }
        });
      },
      { threshold: 0.15 }
    );

    fadeElements.forEach((el) => revealObserver.observe(el));
  }

  /* ═══════════════════════════════════════════
   * 7. ACTIVE NAV-LINK HIGHLIGHTING
   * ═══════════════════════════════════════════
   * Uses IntersectionObserver on each <section> that
   * has an id. The corresponding nav link (a[href="#id"])
   * gets the .nav__link--active class.
   */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__menu a[href^="#"]');

  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('id');
          const correspondingLink = document.querySelector(
            `.nav__menu a[href="#${id}"]`
          );

          if (entry.isIntersecting && correspondingLink) {
            // Remove active class from all links
            navLinks.forEach((link) =>
              link.classList.remove('nav__link--active')
            );
            // Add to the current one
            correspondingLink.classList.add('nav__link--active');
          }
        });
      },
      {
        // rootMargin accounts for the sticky nav and triggers
        // when a section is roughly in the upper-middle viewport
        rootMargin: `-${NAV_HEIGHT_OFFSET}px 0px -50% 0px`,
        threshold: 0,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ═══════════════════════════════════════════
   * 9. DIPLOMA LIGHTBOX
   * ═══════════════════════════════════════════
   * Click a certificate thumbnail (.about-page__diploma img)
   * to open it enlarged in an overlay. Close via the close
   * button, a click on the backdrop, or the Escape key.
   */
  const diplomaImgs = document.querySelectorAll('.about-page__diploma img');

  if (diplomaImgs.length) {
    // Build the lightbox once and reuse it
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML =
      '<button class="lightbox__close" type="button" aria-label="Закрыть">&times;</button>' +
      '<img class="lightbox__img" src="" alt="">';
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox__img');
    const lightboxClose = lightbox.querySelector('.lightbox__close');

    function openLightbox(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.classList.add('lightbox--open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('lightbox--open');
      document.body.style.overflow = '';
    }

    diplomaImgs.forEach((img) => {
      img.addEventListener('click', () => openLightbox(img.src, img.alt));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('lightbox--open')) {
        closeLightbox();
      }
    });
  }
}); // end DOMContentLoaded
