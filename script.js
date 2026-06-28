/* ===================================================================
   INDONESIAN FREE MODEL — SCRIPT.JS
   - Navbar scroll state + mobile toggle
   - Smooth active link highlight
   - Scroll-triggered fade-in (IntersectionObserver)
   - FAQ accordion
=================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------
     1. NAVBAR — background saat scroll
  --------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  };
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  /* ---------------------------------------------------------------
     2. NAVBAR — toggle menu mobile
  --------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Tutup menu mobile saat link diklik
    navLinks.querySelectorAll('.navbar__link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }


  /* ---------------------------------------------------------------
     3. NAVBAR — highlight link aktif sesuai posisi scroll
  --------------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id], .hero[id]');
  const navAnchors = document.querySelectorAll('.navbar__link[href^="#"]');

  const setActiveLink = () => {
    let currentId = sections[0] ? sections[0].id : '';
    const scrollPos = window.scrollY + window.innerHeight * 0.3;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navAnchors.forEach((anchor) => {
      const targetId = anchor.getAttribute('href').replace('#', '');
      anchor.classList.toggle('active', targetId === currentId);
    });
  };
  setActiveLink();
  window.addEventListener('scroll', setActiveLink, { passive: true });


  /* ---------------------------------------------------------------
     4. FADE-IN ON SCROLL — IntersectionObserver
  --------------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    fadeEls.forEach((el) => fadeObserver.observe(el));
  } else {
    // Fallback jika browser tidak mendukung IntersectionObserver
    fadeEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Stagger ringan untuk grid feature cards supaya muncul berurutan
  const featureCards = document.querySelectorAll('.viewport-card');
  featureCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 90}ms`;
  });


  /* ---------------------------------------------------------------
     5. FAQ ACCORDION
  --------------------------------------------------------------- */
  const accordionItems = document.querySelectorAll('.accordion__item');

  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion__trigger');
    const panel = item.querySelector('.accordion__panel');

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Tutup semua item lain (gaya single-open accordion)
      accordionItems.forEach((otherItem) => {
        const otherTrigger = otherItem.querySelector('.accordion__trigger');
        const otherPanel = otherItem.querySelector('.accordion__panel');
        otherTrigger.setAttribute('aria-expanded', 'false');
        otherPanel.style.maxHeight = null;
      });

      // Toggle item yang diklik
      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

});
