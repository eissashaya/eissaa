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
      toggle.addEventListener('click', function () {
        mobileMenu.classList.toggle('open');
        var icon = toggle.querySelector('i');
        if (icon) {
          var open = mobileMenu.classList.contains('open');
          icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        }
      });
      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileMenu.classList.remove('open');
          var icon = toggle.querySelector('i');
          if (icon) icon.className = 'fa-solid fa-bars';
        });
      });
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
