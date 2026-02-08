/**
 * Portfolio - Rawan Ghonamy
 * - Dark / Light mode toggle
 * - Arabic / English toggle (data-en, data-ar)
 * - Mobile navbar menu
 * - Smooth scrolling for section links
 * - Image fallbacks (photo, projects, certificates)
 */

(function () {
  'use strict';

  var THEME_KEY = 'portfolio-theme';
  var LANG_KEY = 'portfolio-lang';
  var THEME_DARK = 'dark';
  var THEME_LIGHT = 'light';
  var LANG_EN = 'en';
  var LANG_AR = 'ar';

  var doc = document;
  var html = doc.documentElement;

  // ---------- Theme ----------
  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || THEME_DARK;
    } catch (_) {
      return THEME_DARK;
    }
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  function initTheme() {
    setTheme(getStoredTheme());
  }

  function toggleTheme() {
    var current = html.getAttribute('data-theme') || THEME_DARK;
    setTheme(current === THEME_DARK ? THEME_LIGHT : THEME_DARK);
  }

  // ---------- Language (data-en / data-ar) ----------
  function getStoredLang() {
    try {
      return localStorage.getItem(LANG_KEY) || LANG_EN;
    } catch (_) {
      return LANG_EN;
    }
  }

  function setLang(lang) {
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === LANG_AR ? 'rtl' : 'ltr');
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}
    updateTextContent(lang);
  }

  function updateTextContent(lang) {
    var attr = lang === LANG_AR ? 'data-ar' : 'data-en';
    doc.querySelectorAll('[' + attr + ']').forEach(function (el) {
      var value = el.getAttribute(attr);
      if (value != null && value.trim() !== '') {
        el.textContent = value;
      }
    });
  }

  function initLang() {
    setLang(getStoredLang());
  }

  function toggleLang() {
    var current = html.getAttribute('lang') || LANG_EN;
    setLang(current === LANG_EN ? LANG_AR : LANG_EN);
  }

  // ---------- Mobile nav menu ----------
  function initMobileNav() {
    var menuBtn = doc.querySelector('.menu-toggle');
    var navLinks = doc.getElementById('nav-links');
    if (!menuBtn || !navLinks) return;

    function closeMenu() {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', function () {
      var isOpen = navLinks.classList.contains('is-open');
      if (isOpen) {
        closeMenu();
      } else {
        navLinks.classList.add('is-open');
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    navLinks.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // ---------- Smooth scroll ----------
  function initSmoothScroll() {
    doc.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = this.getAttribute('href');
        if (id === '#') return;
        var target = doc.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ---------- Image fallbacks ----------
  var PLACEHOLDER_PHOTO = 'https://placehold.co/400x400/1E1E1E/FF69B4?text=RG';
  var PLACEHOLDER_PROJECT = 'https://placehold.co/600x240/1E1E1E/FF69B4?text=Project';
  var PLACEHOLDER_CERT = 'https://placehold.co/400x200/1E1E1E/FF69B4?text=Certificate';

  function initPhotoFallback() {
    doc.querySelectorAll('.cover-photo, .about-photo').forEach(function (img) {
      img.addEventListener('error', function () {
        this.src = PLACEHOLDER_PHOTO;
      });
    });
  }

  function initProjectImageFallback() {
    doc.querySelectorAll('.project-image').forEach(function (img) {
      img.addEventListener('error', function () {
        this.src = PLACEHOLDER_PROJECT;
      });
    });
  }

  function initCertImageFallback() {
    doc.querySelectorAll('.cert-image').forEach(function (img) {
      img.addEventListener('error', function () {
        this.src = PLACEHOLDER_CERT;
      });
    });
  }

  // ---------- Init ----------
  function init() {
    initTheme();
    initLang();

    var themeBtn = doc.querySelector('.theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    var langBtn = doc.querySelector('.lang-toggle');
    if (langBtn) langBtn.addEventListener('click', toggleLang);

    initMobileNav();
    initSmoothScroll();
    initPhotoFallback();
    initProjectImageFallback();
    initCertImageFallback();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
