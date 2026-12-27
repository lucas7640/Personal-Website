/* Lux is the Way — cinematic site engine
   atmosphere (grain + spice dust) · smart nav · staggered reveals
   hero word-rise · parallax · reading progress · lightbox
   Plain vanilla JS, no dependencies. Load with: <script src="main.js" defer></script> */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= Atmosphere: film grain ================= */
  if (!reduceMotion) {
    var grain = document.createElement('div');
    grain.className = 'fx-grain';
    grain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(grain);
  }

  /* ================= Atmosphere: spice dust ================= */
  if (!reduceMotion) {
    var canvas = document.createElement('canvas');
    canvas.id = 'fx-dust';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var W, H, dpr, motes = [];

    function sizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeMote() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.4 + Math.random() * 1.4,
        vx: 0.06 + Math.random() * 0.22,     /* drift right, like windblown sand */
        vy: -(0.04 + Math.random() * 0.14),  /* and slowly upward */
        a: 0.08 + Math.random() * 0.3,
        tw: Math.random() * Math.PI * 2,     /* twinkle phase */
        ts: 0.004 + Math.random() * 0.01
      };
    }

    function seedMotes() {
      var count = Math.min(110, Math.round((W * H) / 16000));
      motes = [];
      for (var i = 0; i < count; i++) motes.push(makeMote());
    }

    var running = true;
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.x += m.vx; m.y += m.vy; m.tw += m.ts;
        if (m.x > W + 4) m.x = -4;
        if (m.y < -4) { m.y = H + 4; m.x = Math.random() * W; }
        var alpha = m.a * (0.55 + 0.45 * Math.sin(m.tw));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(221,184,119,' + alpha.toFixed(3) + ')';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    sizeCanvas(); seedMotes(); requestAnimationFrame(draw);
    window.addEventListener('resize', function () { sizeCanvas(); seedMotes(); });
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) requestAnimationFrame(draw);
    });
  }

  /* ================= Smart nav (hide down, show up) ================= */
  var nav = document.querySelector('.nav');
  var lastY = window.scrollY;
  if (nav) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (document.documentElement.classList.contains('menu-open')) { lastY = y; return; }
      if (y > 140 && y > lastY + 4) nav.classList.add('nav--hidden');
      else if (y < lastY - 4 || y < 140) nav.classList.remove('nav--hidden');
      lastY = y;
    }, { passive: true });
  }

  /* ================= Mobile nav toggle ================= */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    var setMenu = function (open) {
      links.classList.toggle('is-open', open);
      document.documentElement.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.setAttribute('aria-controls', 'navLinks');
    setMenu(false);
    toggle.addEventListener('click', function () { setMenu(!links.classList.contains('is-open')); });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
    });
    /* Rotating or widening past the phone layout closes the menu. */
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ================= Hero title: word-by-word rise ================= */
  var heroTitle = document.querySelector('.hero h1');
  if (heroTitle && !reduceMotion && !heroTitle.querySelector('.w')) {
    var words = heroTitle.textContent.trim().split(/\s+/);
    heroTitle.textContent = '';
    words.forEach(function (word, i) {
      var mask = document.createElement('span');
      mask.className = 'w';
      var inner = document.createElement('span');
      inner.textContent = word;
      inner.style.animationDelay = (0.15 + i * 0.12) + 's';
      mask.appendChild(inner);
      heroTitle.appendChild(mask);
      if (i < words.length - 1) heroTitle.appendChild(document.createTextNode(' '));
    });
  }

  /* ================= Staggered reveal on scroll ================= */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    /* stagger siblings that share a parent */
    var groups = new Map();
    revealEls.forEach(function (el) {
      var p = el.parentElement;
      if (!groups.has(p)) groups.set(p, 0);
      var n = groups.get(p);
      el.style.setProperty('--d', (Math.min(n, 3) * 0.12) + 's');  /* long lists do not lag */
      groups.set(p, n + 1);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ================= Parallax (data-parallax="speed") ================= */
  var parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length && !reduceMotion) {
    var ticking = false;
    function applyParallax() {
      var y = window.scrollY;
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.2;
        var base = el.getAttribute('data-parallax-base') || '';
        el.style.transform = base + ' translateY(' + (y * speed).toFixed(1) + 'px)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(applyParallax); ticking = true; }
    }, { passive: true });
    applyParallax();
  }

  /* ================= Reading progress (article pages) ================= */
  var article = document.querySelector('.article');
  if (article) {
    var bar = document.createElement('div');
    bar.className = 'fx-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    function updateProgress() {
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var done = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      bar.style.transform = 'scaleX(' + (total > 0 ? done / total : 0).toFixed(4) + ')';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  /* ================= Gallery lightbox ================= */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt) {
    if (!src || !lightbox) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }
  if (lightbox) {
    document.addEventListener('click', function (e) {
      var item = e.target.closest('.gallery__item');
      if (!item) return;
      var img = item.querySelector('img');
      var full = item.getAttribute('data-full');
      var src = full || (img ? img.src : '');
      openLightbox(src, item.getAttribute('data-title'));
    });
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });
  }

  /* ================= Subject jump: mark the section in view ================= */
  var topicJumps = document.querySelectorAll('.topic-jump a[href^="#"]');
  var topicSections = document.querySelectorAll('.anchor[id]');
  if (topicJumps.length && topicSections.length && 'IntersectionObserver' in window) {
    var setCurrent = function (id) {
      topicJumps.forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });
    topicSections.forEach(function (el) { spy.observe(el); });
    if (location.hash) setCurrent(location.hash.slice(1));
  }

  /* ================= Theme toggle ================= */
  var themeBtn = document.getElementById('themeToggle');
  var themeOrder = ['dune', 'red-rising', 'forest'];
  var themeNames = { dune: 'Desert', 'red-rising': 'Space', forest: 'Forest' };
  function currentThemeId() {
    var t = document.documentElement.getAttribute('data-theme');
    return (t === 'red-rising' || t === 'forest') ? t : 'dune';
  }
  function applyTheme(id) {
    if (id === 'dune') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', id);
    try { localStorage.setItem('lux-theme', id); } catch (err) {}
  }
  function syncThemeButton() {
    if (!themeBtn) return;
    var id = currentThemeId();
    themeBtn.setAttribute('aria-pressed', id === 'dune' ? 'false' : 'true');
    themeBtn.setAttribute('aria-label', themeNames[id]);
  }
  if (themeBtn) {
    syncThemeButton();
    themeBtn.addEventListener('click', function () {
      var id = currentThemeId();
      var next = themeOrder[(themeOrder.indexOf(id) + 1) % themeOrder.length];
      applyTheme(next);
      syncThemeButton();
    });
  }

  /* ================= Essay reader (font + brightness) ================= */
  var reader = document.getElementById('reader');
  var readFonts = ['cormorant', 'eb', 'spectral'];
  var readFontNames = { cormorant: 'Cormorant Garamond', eb: 'EB Garamond', spectral: 'Spectral' };
  var readBrights = ['1', '2', '3'];
  var readBrightNames = { '1': 'Soft', '2': 'Clear', '3': 'Bright' };
  function syncReader() {
    if (!reader) return;
    var font = document.documentElement.getAttribute('data-read-font') || 'cormorant';
    var bright = document.documentElement.getAttribute('data-read-bright') || '2';
    if (!readFontNames[font]) font = 'cormorant';
    if (!readBrightNames[bright]) bright = '2';
    var fontBtn = document.getElementById('readerFont');
    var lightBtn = document.getElementById('readerLight');
    if (fontBtn) {
      var fontLabel = 'Font, ' + readFontNames[font];
      fontBtn.setAttribute('aria-label', fontLabel);
      fontBtn.setAttribute('title', fontLabel);
    }
    if (lightBtn) {
      var lightLabel = 'Light, ' + readBrightNames[bright];
      lightBtn.setAttribute('aria-label', lightLabel);
      lightBtn.setAttribute('title', lightLabel);
    }
  }
  if (reader) {
    syncReader();
    reader.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn || !reader.contains(btn)) return;
      if (btn.id === 'readerFont') {
        var font = document.documentElement.getAttribute('data-read-font') || 'cormorant';
        var i = readFonts.indexOf(font);
        var nextFont = readFonts[(i + 1) % readFonts.length];
        document.documentElement.setAttribute('data-read-font', nextFont);
        try { localStorage.setItem('lux-read-font', nextFont); } catch (err) {}
      }
      if (btn.id === 'readerLight') {
        var bright = document.documentElement.getAttribute('data-read-bright') || '2';
        var j = readBrights.indexOf(bright);
        var nextBright = readBrights[(j + 1) % readBrights.length];
        document.documentElement.setAttribute('data-read-bright', nextBright);
        try { localStorage.setItem('lux-read-bright', nextBright); } catch (err) {}
      }
      syncReader();
    });
  }

  /* ================= Essay subject filter ================= */
  var filterBar = document.querySelector('.essay-filter');
  if (filterBar) {
    /* Empty Photos grid: hide the section and its tab until a figure is added. */
    var photosGrid = document.getElementById('gallery-photos');
    var photosHaveItems = !!(photosGrid && photosGrid.querySelector('.gallery__item'));
    if (photosGrid && !photosHaveItems) {
      var photosTab = filterBar.querySelector('[data-filter="photos"]');
      if (photosTab) photosTab.hidden = true;
    }
    var filterBtns = Array.prototype.slice.call(filterBar.querySelectorAll('[data-filter]:not([hidden])'));
    var subjectSections = Array.prototype.slice.call(document.querySelectorAll('[data-subject]'));
    function applyEssayFilter(name) {
      document.documentElement.setAttribute('data-subject-filter', name);
      filterBtns.forEach(function (btn, i) {
        var on = btn.getAttribute('data-filter') === name;
        btn.setAttribute('aria-checked', on ? 'true' : 'false');
        btn.tabIndex = on ? 0 : -1;
      });
      subjectSections.forEach(function (sec) {
        var show = name === 'all' || sec.getAttribute('data-subject') === name;
        if (sec.getAttribute('data-subject') === 'photos' && !photosHaveItems) show = false;
        sec.hidden = !show;
        var empty = sec.querySelector('.essay-empty');
        /* Essays count .essay-row. Images count [data-kind] (drawing or photo). */
        var rows = sec.querySelectorAll('.essay-row, [data-kind]');
        if (empty) empty.hidden = !(show && rows.length === 0);
      });
    }
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      var name = btn.getAttribute('data-filter');
      applyEssayFilter(name);
      if (name === 'all') history.replaceState(null, '', location.pathname + location.search);
      else history.replaceState(null, '', '#' + name);
    });
    filterBar.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
      var i = filterBtns.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      var next = i;
      if (e.key === 'ArrowRight') next = (i + 1) % filterBtns.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + filterBtns.length) % filterBtns.length;
      else if (e.key === 'Home') next = 0;
      else next = filterBtns.length - 1;
      filterBtns[next].focus();
      filterBtns[next].click();
    });
    var startFilter = 'all';
    var hashName = location.hash.slice(1);
    var hashMatches = filterBtns.some(function (btn) {
      return btn.getAttribute('data-filter') === hashName;
    });
    if (hashMatches && hashName !== 'all') startFilter = hashName;
    applyEssayFilter(startFilter);
  }

  /* ================= Video facades: click to play ================= */
  document.addEventListener('click', function (e) {
    var embed = e.target.closest('.video-embed[data-yt]');
    if (!embed || embed.classList.contains('is-playing')) return;
    /* Opened from disk? YouTube refuses embeds without a referer, so
       let the link open the video on YouTube instead. */
    if (location.protocol === 'file:') return;
    e.preventDefault();
    var id = embed.getAttribute('data-yt');
    var img = embed.querySelector('img');
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    iframe.title = img ? img.alt : 'YouTube video';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    embed.classList.add('is-playing');
    embed.innerHTML = '';
    embed.appendChild(iframe);
  });
})();
