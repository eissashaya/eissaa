/* ============================================================
   Eissa Shaya — Global interactions
   ============================================================ */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    /* ---- Navbar scrolled state ---- */
    var navbar = document.querySelector('.navbar-site');
    var onScroll = function () {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 8);
      if (backTop) backTop.classList.toggle('show', window.scrollY > 480);
    };
    var backTop = document.querySelector('.back-top');

    /* ---- Mobile menu ---- */
    var toggle = document.querySelector('.nav-toggle');
    var mobileMenu = document.querySelector('.nav-mobile');
    if (toggle && mobileMenu) {
      var setMenu = function (open) {
        mobileMenu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.classList.toggle('menu-open', open);
        var icon = toggle.querySelector('i');
        if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      };
      toggle.addEventListener('click', function () {
        setMenu(!mobileMenu.classList.contains('open'));
      });
      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
      });
      /* Close when tapping outside the panel */
      document.addEventListener('click', function (e) {
        if (mobileMenu.classList.contains('open') &&
            !e.target.closest('.nav-mobile') &&
            !e.target.closest('.navbar-site')) setMenu(false);
      });
      /* Close if resized up to desktop */
      window.addEventListener('resize', function () {
        if (window.innerWidth > 992 && mobileMenu.classList.contains('open')) setMenu(false);
      }, { passive: true });
    }

    /* ---- Reveal on scroll ---- */
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
      /* Safety net: never leave content invisible */
      setTimeout(function () {
        revealEls.forEach(function (el) { el.classList.add('visible'); });
      }, 3200);
    } else {
      revealEls.forEach(function (el) { el.classList.add('visible'); });
    }

    /* ---- Animated counters ---- */
    function animateCounter(el, target, suffix) {
      var duration = 1800, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    var counterEls = document.querySelectorAll('[data-counter]');
    if ('IntersectionObserver' in window && counterEls.length) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var el = e.target;
            animateCounter(el, parseInt(el.getAttribute('data-counter'), 10), el.getAttribute('data-suffix') || '+');
            cio.unobserve(el);
          }
        });
      }, { threshold: 0.4 });
      counterEls.forEach(function (el) { cio.observe(el); });
    }

    /* ---- Course TOC collapsible (mobile) ---- */
    var tocCard = document.querySelector('.toc-card');
    if (tocCard) {
      var tocToggle = tocCard.querySelector('.toc-toggle');
      if (tocToggle) {
        var setToc = function (collapsed) {
          tocCard.classList.toggle('collapsed', collapsed);
          tocToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        };
        /* Collapsed by default on phones/tablets to save vertical space */
        if (window.matchMedia('(max-width: 992px)').matches) setToc(true);
        tocToggle.addEventListener('click', function () {
          setToc(!tocCard.classList.contains('collapsed'));
        });
        tocToggle.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocToggle.click(); }
        });
      }

      /* Scroll-spy: highlight the section currently in view */
      var tocLinks = {};
      tocCard.querySelectorAll('a').forEach(function (a) {
        var href = a.getAttribute('href') || '';
        if (href.charAt(0) === '#') tocLinks[href.slice(1)] = a;
      });
      var blocks = document.querySelectorAll('.content-block[id]');
      if (blocks.length && 'IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              Object.keys(tocLinks).forEach(function (id) { tocLinks[id].classList.remove('active'); });
              var link = tocLinks[en.target.id];
              if (link) link.classList.add('active');
            }
          });
        }, { rootMargin: '-18% 0px -68% 0px' });
        blocks.forEach(function (b) { spy.observe(b); });
      }
    }

    /* ---- Current year ---- */
    document.querySelectorAll('.current-year').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    /* ---- Lightbox ---- */
    var lightbox = document.getElementById('lightboxOverlay');
    var lightboxImg = document.getElementById('lightboxImg');
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-lightbox]');
      if (trigger && lightbox && lightboxImg) {
        lightboxImg.src = trigger.getAttribute('data-lightbox');
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
    function closeLightbox() {
      if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'Escape' && mobileMenu) mobileMenu.classList.remove('open');
    });
    if (lightbox) lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
    var lbClose = document.querySelector('.lightbox-close');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);

    /* ---- Contact / newsletter forms (demo: WhatsApp handoff) ---- */
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
        var msg =
          'مرحبًا، أنا ' + get('cf-name') + '%0A' +
          'البريد: ' + get('cf-email') + '%0A' +
          (get('cf-phone') ? 'الهاتف: ' + get('cf-phone') + '%0A' : '') +
          'الموضوع: ' + get('cf-subject') + '%0A%0A' +
          get('cf-message');
        window.open('https://wa.me/967776295164?text=' + msg, '_blank');
      });
    }
    var newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = newsletterForm.querySelector('input[type="email"]');
        if (input && input.value.trim()) {
          var note = newsletterForm.querySelector('.form-note');
          if (note) { note.textContent = 'تم تسجيل بريدك بنجاح، شكرًا لاشتراكك!'; note.style.color = '#0ea5a4'; }
          input.value = '';
        }
      });
    }

    /* ---- Scroll listener (last) ---- */
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  });
})();
