(function () {
  'use strict';

  var root = document.documentElement;
  var header = document.querySelector('.site-header');
  var themeToggle = document.getElementById('theme-toggle');
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var yearEl = document.getElementById('year');

  /* Theme toggle */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      /* storage unavailable — theme still applies for this page view */
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* Mobile navigation */
  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('open')) return;
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) closeNav();
    });
  }

  /* Header shadow on scroll */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Current year */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 3, 2) * 70 + 'ms';
      revealObserver.observe(el);
    });
  }

  /* Project list expand/collapse */
  var projectsGrid = document.getElementById('projects-grid');
  var projectsToggle = document.getElementById('projects-toggle');

  if (projectsGrid && projectsToggle) {
    var projectCards = projectsGrid.querySelectorAll('.project-card');
    var extraProjectCards = projectsGrid.querySelectorAll('.project-card:nth-child(n + 5)');
    var projectsToggleLabel = projectsToggle.querySelector('.toggle-label');

    function setProjectsExpanded(expanded) {
      projectsGrid.classList.toggle('is-collapsed', !expanded);
      projectsToggle.setAttribute('aria-expanded', String(expanded));
      if (projectsToggleLabel) {
        projectsToggleLabel.textContent = expanded
          ? 'Show fewer projects'
          : 'Show all ' + projectCards.length + ' projects';
      }
      if (expanded) {
        extraProjectCards.forEach(function (card) {
          card.classList.add('is-visible');
        });
      }
    }

    projectsToggle.addEventListener('click', function () {
      setProjectsExpanded(projectsToggle.getAttribute('aria-expanded') !== 'true');
    });
  }

  /* Active nav link highlighting */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            var isActive = link.getAttribute('href') === '#' + entry.target.id;
            link.classList.toggle('active', isActive);
            if (isActive) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }
})();
