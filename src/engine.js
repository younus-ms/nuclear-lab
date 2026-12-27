/* ============================================================
   محرك مختبر الطاقة الذرية والنووية
   اللغة والتوجيه وبناء الواجهة وحساب كل رقم لحظة العرض
   ============================================================ */
var LAB = (function () {
  'use strict';

  var stations = [];                 // كل المحطات المسجّلة بالترتيب
  var ERRORS = [];                   // أخطاء التشغيل التي يلتقطها المتصفح
  var lang = 'ar';                   // اللغة الحالية
  var LSKEY = 'nuclab.lang.v1';      // مفتاح اللغة المحفوظة على الجهاز

  /* ---------- مجموعات المحطات ---------- */
  var GROUPS = {
    atom:   { ar: 'الذرة والطيف',                    en: 'Atom & Spectrum' },
    nucl:   { ar: 'النواة والربط',                    en: 'Nucleus & Binding' },
    decay:  { ar: 'النشاط الإشعاعي والاضمحلال',       en: 'Radioactivity & Decay' },
    dose:   { ar: 'الإشعاع والجرعات والحجب',          en: 'Radiation, Dose & Shielding' },
    fiss:   { ar: 'الانشطار والتفاعل المتسلسل',       en: 'Fission & Chain Reaction' },
    mod:    { ar: 'المهدئات واقتصاد النيوترونات',     en: 'Moderation & Neutron Economy' },
    fuse:   { ar: 'الاندماج',                        en: 'Fusion' },
    heat:   { ar: 'الحرارة والتبريد والكفاءة',        en: 'Heat, Cooling & Efficiency' },
    safety: { ar: 'السلامة والحوادث',                 en: 'Safety & Accidents' },
    cycle:  { ar: 'دورة الوقود والنفايات والتطبيقات',  en: 'Fuel Cycle, Waste & Applications' }
  };

  /* ---------- ثوابت فيزيائية (CODATA 2018 والقيم النووية المتعارف عليها) ---------- */
  var C = {
    c: 2.99792458e8,        // سرعة الضوء m/s
    h: 6.62607015e-34,      // ثابت بلانك J·s
    hbar: 1.054571817e-34,  // ثابت بلانك المخفّض J·s
    e: 1.602176634e-19,     // الشحنة الأولية C = J/eV
    u: 1.66053906660e-27,   // وحدة الكتلة الذرية kg
    me: 9.1093837015e-31,   // كتلة الإلكترون kg
    mp: 1.67262192369e-27,  // كتلة البروتون kg
    mn: 1.67492749804e-27,  // كتلة النيوترون kg
    NA: 6.02214076e23,      // عدد أفوغادرو 1/mol
    amu: 931.49410242,      // MeV لكل وحدة كتلة ذرية
    alpha: 1 / 137.035999084,
    r0: 1.2,                // نصف قطر النواة fm = r0·A^(1/3)
    barn: 1e-28,            // m²
    kB: 1.380649e-23,       // J/K
    R: 8.314462618,         // J/(mol·K)
    sigmaSB: 5.670374419e-8,
    yr: 3.15576e7,          // ثانية في السنة اليوليانية
    day: 86400,
    Ci: 3.7e10,             // Bq لكل كوري
    roentgen: 2.58e-4,      // C/kg لكل رونتغن
    MeVfission: 200,        // MeV طاقة لكل انشطار U-235 (تقريب هندسي متعارف عليه)
    kevPerFission: 202.5,
    a0: 5.29177210903e-11   // نصف قطر بور m
  };

  /* ---------- أدوات عامة ---------- */
  function t(ar, en) { return lang === 'ar' ? ar : en; }

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function fmt(v, d) {
    if (v === null || v === undefined || (typeof v === 'number' && !isFinite(v))) return '—';
    if (typeof v === 'string') return v;
    if (d === 'sci') return sci(v);
    if (d === undefined) {
      var a = Math.abs(v);
      d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 1 : a >= 1 ? 2 : a >= 0.01 ? 3 : 4;
    }
    var s = v.toFixed(d);
    if (Math.abs(v) >= 1000) {
      var p = s.split('.');
      p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      s = p.join('.');
    }
    return s;
  }

  // صيغة علمية قصيرة: 1.60e-19
  function sci(v) {
    if (!isFinite(v)) return '—';
    if (v === 0) return '0';
    var a = Math.abs(v);
    if (a >= 1e-3 && a < 1e5) return fmt(v, a >= 100 ? 1 : a >= 10 ? 2 : 3);
    var ex = Math.floor(Math.log10(a));
    var m = v / Math.pow(10, ex);
    return m.toFixed(2) + 'e' + ex;
  }

  // رقم مختصر مع وحدة، لبطاقات الفهرس
  function brief(v, unit) {
    var a = Math.abs(v);
    var d = a >= 1000 ? 0 : a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 1 : a >= 0.01 ? 2 : 3;
    return fmt(v, d) + (unit ? ' ' + unit : '');
  }

  /* ---------- تسجيل محطة ---------- */
  function add(st) {
    st.n = stations.length + 1;
    stations.push(st);
    return st;
  }

  /* ---------- اللغة ---------- */
  function urlLang() {
    var m = /[?&]lang=(ar|en)\b/.exec(location.search);
    return m ? m[1] : null;
  }
  function storedLang() {
    try { var v = localStorage.getItem(LSKEY); return (v === 'ar' || v === 'en') ? v : null; }
    catch (e) { return null; }
  }
  function setLang(l, persist) {
    lang = (l === 'en') ? 'en' : 'ar';
    if (persist !== false) { try { localStorage.setItem(LSKEY, lang); } catch (e) {} }
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  }
  function toggleLang() {
    setLang(lang === 'ar' ? 'en' : 'ar', true);
    render();
  }

  /* ---------- التوجيه: #s17 ---------- */
  function currentStation() {
    var m = /^#s(\d{1,3})$/.exec(location.hash || '');
    if (m) { var n = parseInt(m[1], 10); if (n >= 1 && n <= stations.length) return n; }
    var q = /[?&]s=(\d{1,3})\b/.exec(location.search);
    if (q) { var k = parseInt(q[1], 10); if (k >= 1 && k <= stations.length) return k; }
    return 0;
  }

  /* ---------- عناصر مساعدة ---------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  // عزل نص لاتيني/رقمي داخل جملة عربية حتى لا يعيد المتصفح ترتيبه
  function bdi(s) { return '<bdi dir="ltr">' + esc(s) + '</bdi>'; }

  /* ---------- حساب محطة بقيم افتراضية ---------- */
  function defaults(st) {
    var v = {};
    (st.ctrl || []).forEach(function (c) { v[c[0]] = c[6]; });
    return v;
  }
  function safeCalc(st, v) {
    try { return st.calc(v) || { tiles: [] }; }
    catch (e) {
      return { tiles: [[t('خطأ في الحساب', 'Calculation error'), '', '—', '']], err: String(e) };
    }
  }

  /* ---------- الفهرس ---------- */
  function renderIndex(root) {
    var head = el('header', 'topbar');
    head.appendChild(el('div', 'brand', '<span class="dot"></span>' + t('مختبر الطاقة الذرية والنووية', 'Atomic & Nuclear Energy Lab')));
    var tools = el('div', 'top-actions');
    var lg = el('button', 'btn lang', lang === 'ar' ? 'English' : 'عربي');
    lg.onclick = toggleLang;
    tools.appendChild(lg);
    head.appendChild(tools);
    root.appendChild(head);

    var intro = el('section', 'intro');
    intro.appendChild(el('h1', null, t('مختبر الطاقة الذرية والنووية', 'Atomic & Nuclear Energy Lab')));
    intro.appendChild(el('p', 'sub', t(
      '١٠٠ محطة تفاعلية: افتح أي محطة، حرّك المقابض، وشوف الرسم يتغيّر مع الأرقام. كل رقم على الشاشة محسوب من معادلته لحظة العرض.',
      '100 interactive stations. Open any station, move a slider, and watch the drawing follow the numbers. Every number on screen is computed from its equation at render time.')));
    intro.appendChild(el('p', 'hint', t(
      'اللغة الافتراضية عربي، واختيارك محفوظ على هذا الجهاز. كل محطة لها رابط مباشر مثل #s17.',
      'Arabic is the default language and your choice is saved on this device. Every station has a direct link such as #s17.')));
    root.appendChild(intro);

    var search = el('input', 'search');
    search.type = 'search';
    search.placeholder = t('ابحث في ١٠٠ محطة…', 'Search 100 stations…');
    root.appendChild(search);

    var chips = el('div', 'chips');
    var activeGroup = '';
    var grid = el('div', 'grid-cards');
    var count = el('p', 'count');

    var keys = Object.keys(GROUPS);
    var allChip = el('button', 'chip on', t('الكل', 'All'));
    allChip.onclick = function () { activeGroup = ''; paintChips(); paint(); };
    chips.appendChild(allChip);
    keys.forEach(function (k) {
      var c = el('button', 'chip', GROUPS[k][lang]);
      c.dataset.g = k;
      c.onclick = function () { activeGroup = (activeGroup === k) ? '' : k; paintChips(); paint(); };
      chips.appendChild(c);
    });
    function paintChips() {
      Array.prototype.forEach.call(chips.children, function (c) {
        c.classList.toggle('on', (c.dataset.g || '') === activeGroup);
      });
    }
    root.appendChild(chips);

    function paint() {
      grid.innerHTML = '';
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      stations.forEach(function (st) {
        if (activeGroup && st.g !== activeGroup) return;
        var hay = (st.t[0] + ' ' + st.t[1] + ' ' + st.n).toLowerCase();
        if (q && hay.indexOf(q) < 0) return;
        shown++;
        var card = el('a', 'card');
        card.href = '#s' + st.n;
        var cv = safeCalc(st, defaults(st));
        var tl = (cv.tiles && cv.tiles[0]) ? cv.tiles[0] : null;
        var num = tl ? (typeof tl[2] === 'number' ? brief(tl[2], tl[3]) : tl[2]) : '';
        card.innerHTML =
          '<div class="cn">' + st.n + '</div>' +
          '<div class="ct">' + esc(st.t[lang === 'ar' ? 0 : 1]) + '</div>' +
          '<div class="cv"><bdi dir="ltr">' + esc(num) + '</bdi><span>' + esc(tl ? tl[lang === 'ar' ? 0 : 1] : '') + '</span></div>';
        grid.appendChild(card);
      });
      count.textContent = t('معروض: ' + shown + ' من ' + stations.length,
                            'Showing ' + shown + ' of ' + stations.length);
    }
    search.oninput = paint;
    root.appendChild(grid);
    root.appendChild(count);
    paint();
  }

  /* ---------- صفحة محطة ---------- */
  function renderStation(root, n) {
    var st = stations[n - 1];

    var head = el('header', 'topbar');
    var back = el('a', 'btn back', t('→ كل المحطات', '← All stations'));
    back.href = '#';
    head.appendChild(back);
    head.appendChild(el('div', 'brand mid', '<span class="dot"></span>' + t('مختبر الطاقة الذرية والنووية', 'Atomic & Nuclear Energy Lab')));
    var tools = el('div', 'top-actions');
    var lg = el('button', 'btn lang', lang === 'ar' ? 'English' : 'عربي');
    lg.onclick = toggleLang;
    tools.appendChild(lg);
    head.appendChild(tools);
    root.appendChild(head);

    var wrap = el('section', 'station');
    var h = el('div', 'st-head');
    h.innerHTML =
      '<div class="st-num">' + st.n + '</div>' +
      '<div class="st-titles"><h2>' + esc(st.t[lang === 'ar' ? 0 : 1]) + '</h2>' +
      '<div class="st-group">' + esc(GROUPS[st.g][lang]) + '</div></div>';
    var nav = el('div', 'st-nav');
    var prev = el('a', 'btn sm', '‹');
    prev.href = '#s' + Math.max(1, n - 1);
    var next = el('a', 'btn sm', '›');
    next.href = '#s' + Math.min(stations.length, n + 1);
    nav.appendChild(prev); nav.appendChild(next);
    h.appendChild(nav);
    wrap.appendChild(h);

    var body = el('div', 'st-body');
    var left = el('div', 'st-left');
    var cw = el('div', 'canvas-wrap');
    var canvas = el('canvas', 'cv');
    cw.appendChild(canvas);
    left.appendChild(cw);

    // شرائح الأرقام
    var tiles = el('div', 'tiles');
    left.appendChild(tiles);

    var right = el('div', 'st-right');
    var ctrls = el('div', 'ctrls');
    right.appendChild(ctrls);

    var blocks = el('div', 'blocks');
    right.appendChild(blocks);

    body.appendChild(left); body.appendChild(right);
    wrap.appendChild(body);
    root.appendChild(wrap);

    // نصوص ثابتة: الفكرة، المعادلة، ما تم تبسيطه، الخلاصة، المصدر
    function block(titleAr, titleEn, text) {
      var b = el('div', 'block');
      b.innerHTML = '<h3>' + esc(t(titleAr, titleEn)) + '</h3><p>' + text + '</p>';
      return b;
    }
    blocks.appendChild(block('الفكرة', 'The idea', esc(st.idea[lang === 'ar' ? 0 : 1])));
    var eqb = el('div', 'block eq');
    eqb.innerHTML = '<h3>' + esc(t('المعادلة', 'The equation')) + '</h3><code dir="ltr">' + esc(st.eq) + '</code>';
    blocks.appendChild(eqb);
    blocks.appendChild(block('ما تم تبسيطه هنا', 'What is simplified here', esc(st.simp[lang === 'ar' ? 0 : 1])));
    blocks.appendChild(block('الخلاصة', 'Takeaway', esc(st.take[lang === 'ar' ? 0 : 1])));
    var srcb = el('div', 'block src');
    srcb.innerHTML = '<h3>' + esc(t('المصدر', 'Source')) + '</h3><p dir="ltr" class="src-txt">' + esc(st.src) + '</p>';
    blocks.appendChild(srcb);

    // المقابض
    var vals = defaults(st);
    var inputs = [];
    (st.ctrl || []).forEach(function (c) {
      var row = el('div', 'ctrl');
      var lab = el('label', 'ctrl-lab');
      lab.innerHTML = '<span>' + esc(c[1 + (lang === 'ar' ? 0 : 1)]) + '</span>';
      var out = el('b', 'ctrl-val');
      lab.appendChild(out);
      row.appendChild(lab);
      var inp;
      if (c[8]) {  // قائمة اختيار
        inp = el('select', 'ctrl-in');
        c[8].forEach(function (o) {
          var op = el('option', null, esc(o[1 + (lang === 'ar' ? 0 : 1)]));
          op.value = o[0];
          inp.appendChild(op);
        });
        inp.value = String(c[6]);
        inp.onchange = function () { vals[c[0]] = parseFloat(inp.value); update(); };
      } else {
        inp = el('input', 'ctrl-in');
        inp.type = 'range';
        inp.min = c[3]; inp.max = c[4]; inp.step = c[5]; inp.value = c[6];
        inp.oninput = function () { vals[c[0]] = parseFloat(inp.value); update(); };
      }
      row.appendChild(inp);
      ctrls.appendChild(row);
      inputs.push({ c: c, inp: inp, out: out });
    });

    function drawAll() {
      var cv = safeCalc(st, vals);
      // الشرائح
      tiles.innerHTML = '';
      (cv.tiles || []).forEach(function (tl) {
        var v = tl[2];
        var s = (typeof v === 'number') ? fmt(v, tl[4]) : v;
        var d = el('div', 'tile');
        d.innerHTML = '<div class="tv"><bdi dir="ltr">' + esc(s) + (tl[3] ? ' <i>' + esc(tl[3]) + '</i>' : '') + '</bdi></div>' +
                      '<div class="tl">' + esc(tl[lang === 'ar' ? 0 : 1]) + '</div>';
        tiles.appendChild(d);
      });
      // الرسم
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var W = Math.max(320, Math.round(rect.width));
      var H = Math.max(240, Math.round(rect.height || 360));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0a1020';
      ctx.fillRect(0, 0, W, H);
      try {
        if (cv.plot) {
          L.plot(ctx, { x: 62, y: 20, w: W - 84, h: H - 66 }, cv.plot, lang);
        }
        if (cv.draw) cv.draw(ctx, W, H, lang);
        if (!cv.plot && !cv.draw) L.text(ctx, W / 2, H / 2, t('لا رسم', 'no drawing'), lang, 'center');
      } catch (e) {
        ctx.fillStyle = '#ff8080'; ctx.font = '14px sans-serif';
        ctx.fillText('draw error: ' + e.message, 12, 24);
      }
      // القيم تحت المقابض
      inputs.forEach(function (o) {
        var v = vals[o.c[0]];
        var u = o.c[7] ? ' ' + o.c[7] : '';
        var opt = o.c[8] ? o.c[8].filter(function (x) { return x[0] === v; })[0] : null;
        o.out.innerHTML = opt ? '' : '<bdi dir="ltr">' + esc((Number.isInteger(v) ? v : fmt(v, 2)) + u) + '</bdi>';
      });
      return cv;
    }
    function update() { drawAll(); }
    drawAll();
    window.addEventListener('resize', function () { drawAll(); });
    document.title = st.n + ' · ' + st.t[lang === 'ar' ? 0 : 1] + ' · ' + t('مختبر الطاقة الذرية والنووية', 'Atomic & Nuclear Energy Lab');
    return drawAll;
  }

  /* ---------- الرسم والتشغيل ---------- */
  function render() {
    var root = document.getElementById('app');
    root.innerHTML = '';
    window.scrollTo(0, 0);
    var n = currentStation();
    if (n) renderStation(root, n); else renderIndex(root);
  }

  function boot() {
    window.addEventListener('error', function (e) { ERRORS.push(String(e.message || e.type)); });
    window.addEventListener('unhandledrejection', function (e) { ERRORS.push('rejection: ' + String(e.reason)); });
    setLang(urlLang() || storedLang() || 'ar', false);
    window.addEventListener('hashchange', render);
    render();
    // وضع الاختبار الذاتي: يرسم كل المحطات باللغتين ويفحصها
    if (/[?&]selftest=1\b/.test(location.search)) selfTest();
  }

  /* ---------- الاختبار الذاتي ---------- */
  function selfTest() {
    var out = { stations: stations.length, langs: {}, problems: [], console_errors: ERRORS.slice() };
    ['ar', 'en'].forEach(function (lg) {
      var keep = lang;
      lang = lg;
      var stats = { checked: 0, blank: 0, emptyTiles: 0, nan: 0, errors: 0, langLeak: 0, texts: 0, latInAr: 0 };
      var cv = document.createElement('canvas');
      cv.width = 900; cv.height = 420;
      cv.style.position = 'fixed'; cv.style.left = '-9999px';
      document.body.appendChild(cv);
      var ctx = cv.getContext('2d');
      stations.forEach(function (st) {
        stats.checked++;
        // فحص النصوص: إنجليزي بلا حروف عربية، عربي فيه حروف عربية
        [st.t, st.idea, st.simp, st.take].forEach(function (pair, idx) {
          stats.texts++;
          var s = pair[lg === 'ar' ? 0 : 1] || '';
          if (lg === 'en' && /[\u0600-\u06FF]/.test(s)) {
            stats.langLeak++; out.problems.push(st.n + ' EN text contains Arabic: ' + (idx === 0 ? 'title' : 'block' + idx));
          }
          if (lg === 'ar' && !/[\u0600-\u06FF]/.test(s)) {
            stats.langLeak++; out.problems.push(st.n + ' AR text has no Arabic: ' + (idx === 0 ? 'title' : 'block' + idx));
          }
          // أرقام لاتينية عارية داخل جملة عربية قد تنقلب: نطلب bdi أو عدم وجودها
          if (lg === 'ar' && /[\u0600-\u06FF]/.test(s) && /[A-Za-z]{4,}/.test(s) && idx > 0) {
            stats.latInAr++; out.problems.push(st.n + ' AR block' + idx + ' has Latin words mixed in prose');
          }
        });
        var v = defaults(st);
        var res;
        try { res = st.calc(v); } catch (e) { stats.errors++; out.problems.push(st.n + ' calc threw: ' + e.message); return; }
        if (res.err) { stats.errors++; out.problems.push(st.n + ' calc error: ' + res.err); }
        var tl = res.tiles || [];
        if (!tl.length) { stats.emptyTiles++; out.problems.push(st.n + ' no tiles'); }
        tl.forEach(function (x) {
          if (x[2] === '' || x[2] === null || x[2] === undefined || (typeof x[2] === 'number' && !isFinite(x[2]))) {
            stats.nan++; out.problems.push(st.n + ' bad tile value: ' + x[0]);
          }
          if (!x[lg === 'ar' ? 0 : 1]) { stats.langLeak++; out.problems.push(st.n + ' tile label missing ' + lg); }
        });
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#0a1020'; ctx.fillRect(0, 0, cv.width, cv.height);
        try {
          if (res.plot) L.plot(ctx, { x: 62, y: 20, w: cv.width - 84, h: cv.height - 66 }, res.plot, lg);
          if (res.draw) res.draw(ctx, cv.width, cv.height, lg);
        } catch (e) {
          stats.errors++; out.problems.push(st.n + ' draw threw: ' + e.message); return;
        }
        // فحص أن الكانفس غير فارغ: نعدّ البكسلات المختلفة عن الخلفية
        var d = ctx.getImageData(0, 0, cv.width, cv.height).data;
        var diff = 0;
        for (var i = 0; i < d.length; i += 4) {
          if (Math.abs(d[i] - 10) > 8 || Math.abs(d[i + 1] - 16) > 8 || Math.abs(d[i + 2] - 32) > 8) diff++;
        }
        if (diff < 500) { stats.blank++; out.problems.push(st.n + ' canvas nearly blank (' + diff + ' px) in ' + lg); }
      });
      document.body.removeChild(cv);
      out.langs[lg] = stats;
      lang = keep;
    });
    if (ERRORS.length) ERRORS.forEach(function (e) { out.problems.push('console error: ' + e); });
    var pre = document.createElement('pre');
    pre.id = 'selftest';
    pre.textContent = JSON.stringify(out);
    pre.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(pre);
    window.__SELFTEST__ = out;
  }


  /* ---------- صيغة الكتلة نصف التجريبية (بيت-فايتساكر) ---------- */
  var SEMF = { aV: 15.56, aS: 17.23, aC: 0.697, aA: 23.285, aP: 12.0 };
  function semfTerms(A, Z) {
    var N = A - Z;
    var pair = (A % 2 === 1) ? 0 : ((Z % 2 === 0) ? SEMF.aP / Math.sqrt(A) : -SEMF.aP / Math.sqrt(A));
    return {
      volume: SEMF.aV * A,
      surface: -SEMF.aS * Math.pow(A, 2 / 3),
      coulomb: -SEMF.aC * Z * Z / Math.pow(A, 1 / 3),
      asymmetry: -SEMF.aA * (A - 2 * Z) * (A - 2 * Z) / A,
      pairing: pair
    };
  }
  function semf(A, Z) {
    var s = semfTerms(A, Z);
    return s.volume + s.surface + s.coulomb + s.asymmetry + s.pairing;
  }

  /* سلسلة نقاط لمنحنى: من a إلى b بعدد n خطوة */
  function series(a, b, n, f) {
    var out = [];
    for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; out.push([x, f(x)]); }
    return out;
  }
  /* سلسلة لوغاريتمية: مفيدة لمنحنيات الاضمحلال والامتصاص */
  function seriesLog(a, b, n, f) {
    var out = [];
    for (var i = 0; i <= n; i++) {
      var x = a * Math.pow(b / a, i / n);
      out.push([x, f(x)]);
    }
    return out;
  }

  return {
    add: add, stations: stations, t: t, fmt: fmt, sci: sci, brief: brief, C: C,
    series: series, seriesLog: seriesLog, clamp: clamp, semf: semf, semfTerms: semfTerms,
    get lang() { return lang; }, setLang: setLang, toggleLang: toggleLang,
    render: render, boot: boot, GROUPS: GROUPS, bdi: bdi, selfTest: selfTest
  };
})();
