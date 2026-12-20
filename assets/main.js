/* Ssemwanga H. Moses — portfolio interactions. No dependencies. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gh = 'https://github.com/moses-p/';

  var projects = [
    {
      id: 'pos', title: 'POS System', kind: 'Business system', cat: ['systems', 'data'],
      short: 'Point of sale and inventory for shops, with sales and profit dashboards.',
      desc: 'A web point-of-sale and inventory system for retail shops: product catalogue and cart, staff accounts with roles, stock tracking with low-stock alerts, receipts, and sales and profit reports. It also works offline and synchronises when the connection returns.',
      stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Socket.IO', 'Chart.js'],
      images: [
        ['pos-admin.jpg', 'Admin dashboard with daily sales for the last seven days.'],
        ['pos-reports.jpg', 'Sales and profit reports by date range.'],
        ['pos-home-signedin.jpg', 'Shop front: search, sort and add to cart.']
      ],
      links: [['Code', gh + 'POS-system1']]
    },
    {
      id: 'edutrack', title: 'EduTrack360', kind: 'Web application', cat: ['systems', 'data'],
      short: 'School performance tracking with analytics, OCR marks entry and reports.',
      desc: 'A school system for tracking academic performance: users and roles (admin, teacher, parent, head of school), classes and subjects, activity analytics, scanned mark-sheet (OCR) processing, and report generation to PDF or Excel.',
      stack: ['PHP', 'MySQL', 'JavaScript', 'Chart.js', 'Bootstrap'],
      images: [
        ['edutrack-dashboard.jpg', 'Admin dashboard: summary cards, analytics and quick actions.'],
        ['edutrack-reports.jpg', 'Report generator — daily to yearly, per class or student.'],
        ['edutrack-phone.jpg', 'Phone layout.', true]
      ],
      links: [['Code', gh + 'EduTrack360']]
    },
    {
      id: 'pos360', title: 'POS 360', kind: 'Desktop application', cat: ['systems'],
      short: 'A Windows till for retail: barcodes, discounts, receipts and backups.',
      desc: 'A Windows desktop till with admin and staff roles, product search by name, barcode or price, barcode scanning, a cart with discounts, printed receipts, sales history, inventory, and backup and restore — packaged with an installer.',
      stack: ['Python', 'CustomTkinter', 'ReportLab', 'PyInstaller'],
      images: [
        ['pos360-sale.jpg', 'Main till screen: products, cart and total due.'],
        ['pos360-login.jpg', 'Sign-in window.']
      ],
      links: [['Code', gh + 'pos-360']]
    },
    {
      id: 'fixlink', title: 'FixLink UG', kind: 'Marketplace', cat: ['web'],
      short: 'Find trusted service providers in Uganda — plumbers, electricians and more.',
      desc: 'A service marketplace connecting clients with providers, with search and service categories, client and provider dashboards, and a containerised Flask API backed by PostgreSQL and Redis.',
      stack: ['Next.js', 'TypeScript', 'Flask', 'PostgreSQL', 'Redis', 'Docker'],
      images: [
        ['fixlink.jpg', 'Home page and service search.'],
        ['fixlink-phone.jpg', 'Phone layout.', true]
      ],
      links: [['Live site', 'https://v0-frontend-development-flax.vercel.app'], ['Code', gh + 'FIXLINK-UG-main']]
    },
    {
      id: 'aqr', title: 'AQR-Web', kind: 'Platform', cat: ['web'],
      short: 'Recruitment and travel platform with job listings and applications.',
      desc: 'A job listings and applications platform with employer dashboards, JWT authentication, containerised deployment and a GitHub Actions CI/CD pipeline.',
      stack: ['Next.js', 'FastAPI', 'Docker', 'JWT', 'GitHub Actions'],
      images: [
        ['aqr.jpg', 'Home page.'],
        ['aqr-phone.jpg', 'Phone layout.', true]
      ],
      links: [['Live site', 'https://atlantisquestandreality.com']]
    },
    {
      id: 'hannah', title: "Hannah's Home", kind: 'Website & API', cat: ['web'],
      short: 'A centre for children with autism and special education needs.',
      desc: 'A website for a centre supporting children with autism and special education needs: programmes, donations and community content, with a Python API behind it.',
      stack: ['Next.js', 'React', 'Tailwind CSS', 'FastAPI'],
      images: [
        ['hannah.jpg', 'Home page.'],
        ['hannah-phone.jpg', 'Phone layout.', true]
      ],
      links: [['Code', gh + 'hannah-autistic-centre1']]
    },
    {
      id: 'jjvalor', title: 'J.J Valor Enterprises', kind: 'Company website', cat: ['web'],
      short: 'Company site with services, partnership and quotation requests.',
      desc: 'A company website with services, partnership, quotation and donation calls to action, backed by a Python API and containerised with Docker.',
      stack: ['Next.js', 'React', 'Framer Motion', 'FastAPI', 'Docker'],
      images: [
        ['jjvalor.jpg', 'Home page.'],
        ['jjvalor-phone.jpg', 'Phone layout.', true]
      ],
      links: [['Code', gh + 'JJvalorwebsite']]
    },
    {
      id: 'arisegenius', title: 'Arisegenius', kind: 'Website & API', cat: ['web'],
      short: 'Tyre manufacturer site with catalogue, payments and an admin area.',
      desc: 'A website for an African tyre manufacturer with a product catalogue, payments and an admin area, backed by a Node.js API.',
      stack: ['JavaScript', 'Node.js', 'Express', 'Prisma', 'Stripe'],
      images: [
        ['arisegenius.jpg', 'Home page.'],
        ['arisegenius-phone.jpg', 'Phone layout.', true]
      ],
      links: [['Code', gh + 'Arisegenius']]
    },
    {
      id: 'sync', title: 'Offline-first sync simulator', kind: 'Engineering exercise', cat: ['data'],
      short: 'How a field data tool should behave on a poor connection.',
      desc: 'A Python simulation of a field data-collection tool on a poor connection: it saves submissions locally, drops duplicates, validates records and commits only clean data when the connection returns. Covered by ten automated tests.',
      stack: ['Python', 'unittest'],
      images: [['sync-simulator.jpg', 'Demo run and the test suite passing.']],
      links: [['Code', gh + 'offline-first-sync-simulator-py']]
    },
    {
      id: 'geuza', title: 'Geuza Ministries', kind: 'Website', cat: ['web'],
      short: 'Responsive multi-page website for an organisation.',
      desc: 'A responsive multi-page web platform for an organisation, built with Next.js, React and Tailwind CSS.',
      stack: ['Next.js', 'React', 'Tailwind CSS'],
      images: [],
      links: [['Live site', 'https://geuza.org']]
    }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- Project grid ---------- */
  var grid = $('#projectGrid');
  grid.innerHTML = projects.map(function (p, i) {
    var img = p.images[0];
    var media = img
      ? '<img src="assets/img/' + img[0] + '" alt="" loading="lazy" decoding="async" width="1440" height="900">'
      : '';
    return '<li class="card-p reveal" data-cat="' + p.cat.join(' ') + '" style="--d:' + (i % 3) * 0.07 + 's">' +
      '<button type="button" data-open="' + p.id + '" aria-label="Open ' + esc(p.title) + ' details">' +
      '<div class="shot' + (img ? '' : ' shot--text') + '">' + (img ? '<div class="shot__bar"><i></i><i></i><i></i></div>' + media : '<span>' + esc(p.title) + '</span>') +
      '<span class="shot__open">View project <span aria-hidden="true">→</span></span></div>' +
      '<div class="card-p__body"><p class="card-p__kind">' + esc(p.kind) + '</p>' +
      '<h3 class="card-p__title">' + esc(p.title) + '</h3>' +
      '<p class="card-p__desc">' + esc(p.short) + '</p></div></button></li>';
  }).join('');

  /* ---------- Filters ---------- */
  $$('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.dataset.filter;
      $$('.filter').forEach(function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
      var swap = function () {
        $$('.card-p').forEach(function (c) {
          var show = f === 'all' || c.dataset.cat.split(' ').indexOf(f) > -1;
          c.classList.toggle('is-out', !show);
          if (show) c.classList.add('is-in');
        });
      };
      if (document.startViewTransition && !reduce) document.startViewTransition(swap); else swap();
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var io = 'IntersectionObserver' in window && !reduce
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null;
  $$('.reveal').forEach(function (el, i) {
    if (!el.style.getPropertyValue('--d') && el.parentElement && el.parentElement.classList.contains('hero__text')) el.style.setProperty('--d', (i * 0.08) + 's');
    if (io) io.observe(el); else el.classList.add('is-in');
  });

  /* ---------- Scroll: progress, nav hide/show, current section ---------- */
  var bar = $('.progress span'), nav = $('.nav'), lastY = 0, ticking = false;
  var links = $$('.nav__links a');
  var sections = links.map(function (a) { return $(a.getAttribute('href')); });
  function onScroll() {
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    nav.classList.toggle('is-hidden', y > lastY && y > 400 && !$('#mobileMenu').offsetParent);
    lastY = y;
    var cur = -1;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-current', i === cur); if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('#menuToggle'), menu = $('#mobileMenu');
  function setMenu(open) { menu.hidden = !open; menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- Theme ---------- */
  $('#themeToggle').addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    var apply = function () {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      $('meta[name="theme-color"]').setAttribute('content', next === 'dark' ? '#0c0e11' : '#f4f3ef');
    };
    if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
  });
  if (document.documentElement.dataset.theme === 'dark') $('meta[name="theme-color"]').setAttribute('content', '#0c0e11');

  /* ---------- Cursor spotlight + photo tilt (fine pointers only) ---------- */
  if (matchMedia('(pointer: fine)').matches && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.spot');
      if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
    var frame = $('.tilt');
    if (frame) {
      frame.addEventListener('pointermove', function (e) {
        var r = frame.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transform = 'perspective(900px) rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 6) + 'deg)';
      });
      frame.addEventListener('pointerleave', function () { frame.style.transform = ''; });
    }
  }

  /* ---------- Project dialog ---------- */
  var dlg = $('#projectDialog'), cur = null, idx = 0, opener = null;
  function showImage(i) {
    if (!cur || !cur.images.length) return;
    idx = (i + cur.images.length) % cur.images.length;
    var im = cur.images[idx], el = $('#dlgImg');
    el.classList.add('is-loading');
    el.onload = function () { el.classList.remove('is-loading'); };
    el.src = 'assets/img/' + im[0];
    el.alt = cur.title + ' — ' + im[1];
    el.classList.toggle('is-phone', !!im[2]);
    $('#dlgCaption').textContent = im[1];
    $('#dlgCount').textContent = (idx + 1) + ' / ' + cur.images.length;
  }
  function openProject(id) {
    cur = projects.filter(function (p) { return p.id === id; })[0];
    if (!cur) return;
    $('#dlgKind').textContent = cur.kind;
    $('#dlgTitle').textContent = cur.title;
    $('#dlgDesc').textContent = cur.desc;
    $('#dlgStack').innerHTML = cur.stack.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    $('#dlgLinks').innerHTML = cur.links.map(function (l, i) {
      return '<a class="btn ' + (i ? 'btn--ghost ' : '') + 'btn--small" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + ' ↗</a>';
    }).join('');
    var hasImg = cur.images.length > 0;
    $('.modal__media').hidden = !hasImg;
    $('.modal__inner').style.gridTemplateColumns = hasImg ? '' : '1fr';
    $('.viewer__nav').style.visibility = cur.images.length > 1 ? 'visible' : 'hidden';
    if (hasImg) showImage(0);
    dlg.showModal();
    document.body.style.overflow = 'hidden';
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]');
    if (b) { opener = b; openProject(b.dataset.open); }
  });
  $('#dlgPrev').addEventListener('click', function () { showImage(idx - 1); });
  $('#dlgNext').addEventListener('click', function () { showImage(idx + 1); });
  $('[data-close]', dlg).addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () { document.body.style.overflow = ''; if (opener) opener.focus(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') showImage(idx + 1);
    if (e.key === 'ArrowLeft') showImage(idx - 1);
  });
  var tx = 0;
  $('.viewer').addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  $('.viewer').addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) showImage(idx + (dx < 0 ? 1 : -1));
  });

  /* ---------- Command palette ---------- */
  var pal = $('#palette'), input = $('#paletteInput'), list = $('#paletteList'), sel = 0, items = [];
  var entries = [
    ['Work', 'Section', '#work'], ['About', 'Section', '#about'], ['Updates', 'Section', '#updates'],
    ['Experience & education', 'Section', '#experience'], ['Contact', 'Section', '#contact'],
    ['MojaSoko', 'Current role', '#work'], ['Download CV', 'File', 'cv'], ['Copy email address', 'Action', 'copy'],
    ['Switch theme', 'Action', 'theme']
  ].concat(projects.map(function (p) { return [p.title, 'Project', 'p:' + p.id]; }));
  function render() {
    var q = input.value.trim().toLowerCase();
    items = entries.filter(function (e) { return !q || e[0].toLowerCase().indexOf(q) > -1 || e[1].toLowerCase().indexOf(q) > -1; });
    sel = Math.min(sel, Math.max(items.length - 1, 0));
    list.innerHTML = items.length ? items.map(function (e, i) {
      return '<li role="option" id="opt' + i + '" aria-selected="' + (i === sel) + '" data-i="' + i + '"><span>' + esc(e[0]) + '</span><small>' + esc(e[1]) + '</small></li>';
    }).join('') : '<li aria-disabled="true"><span class="muted">No results</span></li>';
    input.setAttribute('aria-activedescendant', items.length ? 'opt' + sel : '');
    var s = $('#opt' + sel); if (s) s.scrollIntoView({ block: 'nearest' });
  }
  function run(e) {
    if (!e) return;
    pal.close();
    var t = e[2];
    if (t === 'cv') { var a = document.createElement('a'); a.href = 'assets/cv/Ssemwanga_H_Moses_CV.pdf'; a.download = ''; a.click(); }
    else if (t === 'copy') copyEmail();
    else if (t === 'theme') $('#themeToggle').click();
    else if (t.indexOf('p:') === 0) { location.hash = '#work'; setTimeout(function () { openProject(t.slice(2)); }, reduce ? 0 : 350); }
    else { var el = $(t); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); history.replaceState(null, '', t); }
  }
  function openPalette() { input.value = ''; sel = 0; render(); pal.showModal(); input.focus(); }
  $('#openPalette').addEventListener('click', openPalette);
  input.addEventListener('input', function () { sel = 0; render(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, items.length - 1); render(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); }
    if (e.key === 'Enter') { e.preventDefault(); run(items[sel]); }
  });
  list.addEventListener('click', function (e) { var li = e.target.closest('[data-i]'); if (li) run(items[+li.dataset.i]); });
  pal.addEventListener('click', function (e) { if (e.target === pal) pal.close(); });
  document.addEventListener('keydown', function (e) {
    var typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing && !pal.open)) { e.preventDefault(); if (!dlg.open) openPalette(); }
  });

  /* ---------- Copy email + toast ---------- */
  var toast = $('#toast'), tt;
  function say(msg) { toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('is-on'); }, 2200); }
  function copyEmail() {
    var v = 'mosesharuna407@gmail.com';
    if (navigator.clipboard) navigator.clipboard.writeText(v).then(function () { say('Email address copied'); }, function () { say(v); });
    else say(v);
  }
  $('[data-copy]').addEventListener('click', copyEmail);

  /* ---------- Footer: year + Kampala time ---------- */
  $('#year').textContent = new Date().getFullYear();
  var clock = $('#clock');
  function tick() {
    try { clock.textContent = 'Kampala · ' + new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Kampala' }).format(new Date()) + ' EAT'; } catch (e) {}
  }
  tick(); setInterval(tick, 30000);
})();
