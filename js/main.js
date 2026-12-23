(function () {
  'use strict';

  var slideshow = document.querySelector('[data-slideshow]');

  if (slideshow) {
    var slides = Array.prototype.slice.call(slideshow.querySelectorAll('[data-slide]'));
    var prevButton = slideshow.querySelector('[data-slide-prev]');
    var nextButton = slideshow.querySelector('[data-slide-next]');
    var status = slideshow.querySelector('[data-slide-status]');
    var current = 0;

    var showSlide = function (index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.hidden = i !== current;
      });
      if (status) {
        status.textContent = (current + 1) + ' / ' + slides.length;
      }
    };

    if (prevButton) {
      prevButton.addEventListener('click', function () {
        showSlide(current - 1);
      });
    }

    if (nextButton) {
      nextButton.addEventListener('click', function () {
        showSlide(current + 1);
      });
    }

    slideshow.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        showSlide(current - 1);
      } else if (event.key === 'ArrowRight') {
        showSlide(current + 1);
      }
    });

    showSlide(0);
  }

  var openTarget = function (hash) {
    if (!hash || hash.length < 2) {
      return;
    }
    var target = document.getElementById(hash.slice(1));
    if (!target) {
      return;
    }
    var details = target.querySelector('details');
    if (details) {
      details.open = true;
    }
  };

  window.addEventListener('hashchange', function () {
    openTarget(window.location.hash);
  });

  document.addEventListener('DOMContentLoaded', function () {
    openTarget(window.location.hash);
  });

  var navToggle = document.querySelector('.nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    var setMenu = function (open) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü mit den Inhalten dieser Seite öffnen');
      mainNav.hidden = !open;
    };

    navToggle.addEventListener('click', function () {
      setMenu(mainNav.hidden);
    });

    mainNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mainNav.hidden) {
        setMenu(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!mainNav.hidden && !mainNav.contains(event.target) && !navToggle.contains(event.target)) {
        setMenu(false);
      }
    });
  }

  var scrollLink = document.querySelector('.scroll-link');
  var hero = document.getElementById('willkommen');

  if (scrollLink && hero && 'IntersectionObserver' in window) {
    scrollLink.classList.add('is-floating');
    var heroObserver = new IntersectionObserver(function (entries) {
      scrollLink.hidden = !entries[0].isIntersecting;
    }, { rootMargin: '0px 0px -35% 0px' });
    heroObserver.observe(hero);
  }

  document.querySelectorAll('.main-nav a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var hash = link.getAttribute('href');
      openTarget(hash);
      var target = document.getElementById(hash.slice(1));
      var summary = target ? target.querySelector('summary') : null;
      if (summary) {
        summary.focus({ preventScroll: true });
      }
    });
  });
})();
