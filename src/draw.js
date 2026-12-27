/* ============================================================
   مكتبة الرسم
   نصوص آمنة الاتجاه (كل قطعة نص لوحدها) + محاور + منحنيات + أشكال
   ============================================================ */
var L = (function () {
  'use strict';
  var INK = '#e2e8f7', DIM = '#93a4c6', GRID = '#1d2a44', ACC = '#f5b93b';

  function font(size, bold) { return (bold ? '600 ' : '') + size + 'px "Noto Kufi Arabic","Noto Sans",system-ui,sans-serif'; }

  /* نص عادي: اللغة تحدد اتجاهه. */
  function text(ctx, x, y, s, lang, align, o) {
    o = o || {};
    ctx.save();
    ctx.font = font(o.size || 13, o.bold);
    ctx.fillStyle = o.color || INK;
    ctx.textBaseline = o.base || 'alphabetic';
    ctx.direction = 'ltr';
    ctx.textAlign = align === 'center' ? 'center' : align === 'right' ? 'right' : 'left';
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  /* نص مختلط: قطع منفصلة، كل قطعة خالصة (عربي أو لاتيني/رقمي)، تُرتَّب يدوياً
     حتى لا يعيد محرك الاتجاه ترتيب الأرقام والمعادلات داخل الجملة العربية. */
  function mix(ctx, x, y, pieces, o) {
    o = o || {};
    ctx.save();
    ctx.font = font(o.size || 13, o.bold);
    ctx.fillStyle = o.color || INK;
    ctx.textBaseline = o.base || 'alphabetic';
    ctx.direction = 'ltr';
    var gap = (o.gap === undefined) ? 4 : o.gap;
    var ws = pieces.map(function (p) { return ctx.measureText(p).width; });
    var total = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (pieces.length - 1);
    var rtl = (o.rtl !== undefined) ? o.rtl : (LAB.lang === 'ar');
    var start = x;
    if (o.align === 'right') start = x - total;
    else if (o.align === 'center') start = x - total / 2;
    if (rtl) {
      ctx.textAlign = 'right';
      var cur = start + total;
      for (var i = 0; i < pieces.length; i++) { ctx.fillText(pieces[i], cur, y); cur -= ws[i] + gap; }
    } else {
      ctx.textAlign = 'left';
      var c2 = start;
      for (var j = 0; j < pieces.length; j++) { ctx.fillText(pieces[j], c2, y); c2 += ws[j] + gap; }
    }
    ctx.restore();
  }

  /* ---------- محاور وأرقام ---------- */
  function niceTicks(min, max, count) {
    if (!(isFinite(min) && isFinite(max)) || max === min) return [min];
    var span = max - min, step = Math.pow(10, Math.floor(Math.log10(span / count)));
    var err = (span / count) / step;
    if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
    var out = [], v = Math.ceil(min / step) * step;
    for (; v <= max + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    return out;
  }
  function tickFmt(v, step) {
    if (v === 0) return '0';
    var a = Math.abs(v);
    if (a >= 1e5 || (a < 1e-3 && a > 0)) return v.toExponential(0).replace('e+', 'e');
    var d = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3;
    return v.toFixed(d);
  }
  function decadeTicks(lo, hi) {
    var out = [];
    var a = Math.floor(Math.log10(lo)), b = Math.ceil(Math.log10(hi));
    for (var k = a; k <= b; k++) {
      var v = Math.pow(10, k);
      if (v >= lo * 0.999 && v <= hi * 1.001) out.push(v);
    }
    if (out.length < 2) out = [lo, hi];
    return out;
  }

  /* ---------- منحنى عام (يدعم محوراً لوغاريتمياً) ---------- */
  function plot(ctx, box, spec, lang) {
    var x0 = box.x, y0 = box.y, w = box.w, h = box.h;
    var xr = (spec.xr || [0, 1]).slice(), yr = (spec.yr || [0, 1]).slice();
    var ylog = !!spec.ylog, xlog = !!spec.xlog;
    if (ylog) { yr[0] = Math.max(yr[0], 1e-30); }
    if (xlog) { xr[0] = Math.max(xr[0], 1e-30); }
    var pad = 4;
    // توسيع تلقائي للمدى حتى لا يُقطع أي منحنى أو علامة
    if (spec.fit !== false) {
      var lo = Infinity, hi = -Infinity, xlo = Infinity, xhi = -Infinity;
      (spec.curves || []).forEach(function (c) {
        (c.pts || []).forEach(function (p) {
          if (!isFinite(p[0]) || !isFinite(p[1])) return;
          if (p[1] < lo) lo = p[1]; if (p[1] > hi) hi = p[1];
          if (p[0] < xlo) xlo = p[0]; if (p[0] > xhi) xhi = p[0];
        });
      });
      (spec.marks || []).forEach(function (m) {
        if (isFinite(m.y)) { if (m.y < lo) lo = m.y; if (m.y > hi) hi = m.y; }
        if (isFinite(m.x)) { if (m.x < xlo) xlo = m.x; if (m.x > xhi) xhi = m.x; }
      });
      if (isFinite(hi) && hi > yr[1]) yr[1] = ylog ? hi * 1.25 : hi + (hi - yr[0]) * 0.06;
      if (isFinite(lo) && lo < yr[0]) yr[0] = ylog ? lo * 0.8 : lo - (yr[1] - lo) * 0.04;
      if (isFinite(xhi) && xhi > xr[1]) xr[1] = xhi + (xhi - xr[0]) * 0.02;
      if (isFinite(xlo) && xlo < xr[0]) xr[0] = Math.max(xlog ? xlo * 0.9 : xlo, 0);
    }
    function X(v) {
      if (xlog) return x0 + (Math.log10(Math.max(v, 1e-30)) - Math.log10(xr[0])) / (Math.log10(xr[1]) - Math.log10(xr[0])) * w;
      return x0 + (v - xr[0]) / (xr[1] - xr[0]) * w;
    }
    function Y(v) {
      if (ylog) return y0 + h - (Math.log10(Math.max(v, 1e-30)) - Math.log10(yr[0])) / (Math.log10(yr[1]) - Math.log10(yr[0])) * h;
      return y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
    }

    ctx.save();
    ctx.fillStyle = 'rgba(12,18,34,0.65)';
    ctx.fillRect(x0 - pad, y0 - pad, w + pad * 2, h + pad * 2);

    // شبكة
    var xt = spec.xticks || (xlog ? decadeTicks(xr[0], xr[1]) : niceTicks(xr[0], xr[1], spec.xtickCount || 6));
    var yt = spec.yticks || (ylog ? decadeTicks(yr[0], yr[1]) : niceTicks(yr[0], yr[1], spec.ytickCount || 5));
    ctx.strokeStyle = GRID; ctx.lineWidth = 1;
    var xs = xt.length > 1 ? (xt[1] - xt[0]) : 1, ys = yt.length > 1 ? (yt[1] - yt[0]) : 1;
    yt.forEach(function (v) {
      ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + w, Y(v)); ctx.stroke();
    });
    xt.forEach(function (v) {
      ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y0 + h); ctx.stroke();
    });
    // إطار
    ctx.strokeStyle = '#2c3b5c';
    ctx.strokeRect(x0, y0, w, h);

    // أرقام المحاور
    yt.forEach(function (v) {
      text(ctx, x0 - 6, Y(v) + 4, ylog ? v.toExponential(0).replace('e+', 'e') : tickFmt(v, ys), lang, 'right', { size: 11, color: DIM });
    });
    xt.forEach(function (v) {
      text(ctx, X(v), y0 + h + 15, xlog ? v.toExponential(0).replace('e+', 'e') : tickFmt(v, xs), lang, 'center', { size: 11, color: DIM });
    });

    // أسماء المحاور
    if (spec.xl) {
      var pieces = (lang === 'ar') ? [spec.xl[0]] : [spec.xl[1]];
      if (spec.xu) pieces.push(' (' + spec.xu + ')');
      mix(ctx, x0 + w / 2, y0 + h + 32, pieces, { align: 'center', size: 12, color: DIM, gap: 3 });
    }
    if (spec.yl) {
      ctx.save();
      ctx.translate(x0 - 46, y0 + h / 2);
      ctx.rotate(-Math.PI / 2);
      var py = (lang === 'ar') ? [spec.yl[0]] : [spec.yl[1]];
      if (spec.yu) py.push(' (' + spec.yu + ')');
      mix(ctx, 0, 0, py, { align: 'center', size: 12, color: DIM, gap: 3 });
      ctx.restore();
    }

    // خطوط أفقية/رأسية مساعدة
    (spec.hlines || []).forEach(function (l) {
      ctx.save();
      ctx.strokeStyle = l.color || '#f59e0b'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(x0, Y(l.y)); ctx.lineTo(x0 + w, Y(l.y)); ctx.stroke();
      ctx.restore();
      if (l.label) {
        var lp = (lang === 'ar') ? [l.label[0]] : [l.label[1]];
        if (l.val !== undefined) lp.push(' ' + l.val);
        mix(ctx, x0 + w - 4, Y(l.y) - 5, lp, { align: 'right', size: 11, color: l.color || '#f59e0b', gap: 4 });
      }
    });
    (spec.vlines || []).forEach(function (l) {
      ctx.save();
      ctx.strokeStyle = l.color || '#f59e0b'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(X(l.x), y0); ctx.lineTo(X(l.x), y0 + h); ctx.stroke();
      ctx.restore();
      if (l.label) {
        var vp = (lang === 'ar') ? [l.label[0]] : [l.label[1]];
        if (l.val !== undefined) vp.push(' ' + l.val);
        mix(ctx, X(l.x) + 4, y0 + 14, vp, { align: 'left', size: 11, color: l.color || '#f59e0b', gap: 4 });
      }
    });

    // المنحنيات
    (spec.curves || []).forEach(function (c) {
      if (!c.pts || !c.pts.length) return;
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = c.color || ACC;
      ctx.lineWidth = c.w || 2.2;
      if (c.dash) ctx.setLineDash(c.dash);
      var started = false;
      c.pts.forEach(function (p) {
        if (!isFinite(p[0]) || !isFinite(p[1])) { started = false; return; }
        var px = X(p[0]), py = Y(p[1]);
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      });
      ctx.stroke();
      if (c.fill) {
        ctx.lineTo(X(c.pts[c.pts.length - 1][0]), y0 + h);
        ctx.lineTo(X(c.pts[0][0]), y0 + h);
        ctx.closePath();
        ctx.fillStyle = c.fill; ctx.fill();
      }
      ctx.restore();
    });

    // نقاط/علامات
    (spec.marks || []).forEach(function (m) {
      if (!isFinite(m.x) || !isFinite(m.y)) return;
      var px = X(m.x), py = Y(m.y);
      ctx.save();
      ctx.fillStyle = m.color || '#fb7185';
      ctx.beginPath(); ctx.arc(px, py, m.r || 4.5, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
      if (m.label) {
        var pieces = (lang === 'ar') ? [m.label[0]] : [m.label[1]];
        if (m.val !== undefined) pieces.push(String(m.val));
        var lx = px + (m.dx === undefined ? 10 : m.dx), ly = py + (m.dy === undefined ? -12 : m.dy);
        ctx.save();
        ctx.font = font(12);
        var tw = pieces.reduce(function (a, q) { return a + ctx.measureText(q).width; }, 0) + 3 * (pieces.length - 1);
        var lw = (m.align === 'right') ? lx - tw : (m.align === 'center' ? lx - tw / 2 : lx);
        ctx.fillStyle = 'rgba(8,14,26,0.82)';
        ctx.fillRect(lw - 4, ly - 12, tw + 8, 17);
        ctx.restore();
        mix(ctx, lx, ly, pieces, { align: m.align || 'left', size: 12, color: m.color || '#fbbf24', gap: 3 });
      }
    });

    // مفتاح المنحنيات
    if (spec.legend) {
      var ly = y0 + 14;
      (spec.curves || []).forEach(function (c) {
        if (!c.name) return;
        ctx.save();
        ctx.strokeStyle = c.color || ACC; ctx.lineWidth = 3;
        if (c.dash) ctx.setLineDash(c.dash);
        ctx.beginPath(); ctx.moveTo(x0 + 10, ly - 4); ctx.lineTo(x0 + 32, ly - 4); ctx.stroke();
        ctx.restore();
        mix(ctx, x0 + 38, ly, [(lang === 'ar') ? c.name[0] : c.name[1]], { size: 11, color: DIM });
        ly += 17;
      });
    }
    ctx.restore();
  }

  /* ---------- أشكال مساعدة ---------- */
  function rect(ctx, x, y, w, h, fill, stroke) {
    ctx.save();
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); }
    ctx.restore();
  }
  function circle(ctx, x, y, r, fill, stroke) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
  }
  function line(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color || INK; ctx.lineWidth = w || 1.5;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function arrow(ctx, x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), hl = 8;
    line(ctx, x1, y1, x2, y2, color, w || 2);
    ctx.save(); ctx.fillStyle = color || INK;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4));
    ctx.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4));
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  /* لوحة مفتاح صغيرة أعلى الرسم */
  function caption(ctx, w, s, lang, o) {
    o = o || {};
    var pieces = Array.isArray(s) ? ((lang === 'ar') ? s[0] : s[1]) : [s];
    var joined = pieces.join(' ');
    if (!/[\u0600-\u06FF]/.test(joined)) {
      // نص لاتيني خالص: يرسم كسطر واحد باتجاه LTR حتى لا تنقلب المعادلة
      text(ctx, w - 14, o.y || 16, joined, lang, 'right', { size: o.size || 12, color: o.color || DIM });
      return;
    }
    mix(ctx, w - 14, o.y || 16, pieces, { align: 'right', size: o.size || 12, color: o.color || DIM, gap: 4 });
  }

  /* ---------- أعمدة رأسية: spec.items = [{v, label:[ar,en], color}] ---------- */
  function bars(ctx, box, spec, lang) {
    var x0 = box.x, y0 = box.y, w = box.w, h = box.h;
    var items = spec.items || [];
    if (!items.length) return;
    var max = spec.max || Math.max.apply(null, items.map(function (i) { return Math.abs(i.v); }).concat([1e-9]));
    var bw = w / items.length;
    var base = spec.base !== undefined ? spec.base : 0;
    function Y(v) { return y0 + h - (v - base) / (max - base) * h; }
    line(ctx, x0, Y(base), x0 + w, Y(base), '#2c3b5c', 1.2);
    items.forEach(function (it, i) {
      var bx = x0 + i * bw + bw * 0.18;
      var bwd = bw * 0.64;
      var top = Y(Math.max(it.v, base));
      var bot = Y(Math.min(it.v, base));
      rect(ctx, bx, top, bwd, Math.max(1, bot - top), it.color || ACC);
      if (it.label) {
        mix(ctx, bx + bwd / 2, y0 + h + 16, [(lang === 'ar') ? it.label[0] : it.label[1]],
            { align: 'center', size: 10.5, color: DIM });
      }
      if (spec.showVal !== false) {
        text(ctx, bx + bwd / 2, top - 5, LAB.fmt(it.v, it.d === undefined ? 2 : it.d), lang, 'center', { size: 10.5, color: INK });
      }
    });
    if (spec.yl) {
      ctx.save(); ctx.translate(x0 - 44, y0 + h / 2); ctx.rotate(-Math.PI / 2);
      mix(ctx, 0, 0, [(lang === 'ar') ? spec.yl[0] : spec.yl[1]], { align: 'center', size: 11, color: DIM });
      ctx.restore();
    }
  }

  /* ---------- أعمدة أفقية: للمقارنات الطويلة ---------- */
  function hbars(ctx, box, spec, lang) {
    var x0 = box.x, y0 = box.y, w = box.w, h = box.h;
    var items = spec.items || [];
    if (!items.length) return;
    var max = spec.max || Math.max.apply(null, items.map(function (i) { return Math.abs(i.v); }).concat([1e-9]));
    var rh = h / items.length;
    items.forEach(function (it, i) {
      var y = y0 + i * rh + rh * 0.16;
      var bh = rh * 0.62;
      var bw = Math.max(2, Math.abs(it.v) / max * (w - (spec.labelW || 130)));
      var bx = x0 + (spec.labelW || 130);
      rect(ctx, bx, y, bw, bh, it.color || ACC);
      mix(ctx, bx - 8, y + bh / 2 + 4, [(lang === 'ar') ? it.label[0] : it.label[1]], { align: 'right', size: 11, color: DIM });
      text(ctx, bx + bw + 6, y + bh / 2 + 4, LAB.fmt(it.v, it.d === undefined ? 1 : it.d) + (spec.unit ? ' ' + spec.unit : ''),
           lang, 'left', { size: 11, color: INK });
    });
  }

  /* ---------- نواة: عنقود بروتونات ونيوترونات ---------- */
  function nucleus(ctx, cx, cy, R, Z, N, o) {
    o = o || {};
    var total = Math.max(1, Z + N);
    var show = Math.min(total, o.max || 60);
    var r = Math.max(2.2, R * Math.sqrt(1 / show) * 1.25);
    var pts = [];
    for (var i = 0; i < show; i++) {
      var ang = i * 2.39996;                       // زاوية ذهبية لتوزيع متساوٍ
      var rad = R * Math.sqrt((i + 0.5) / show);
      pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
    }
    var zs = Math.round(show * Z / total);
    pts.forEach(function (p, i) {
      var proton = i < zs;
      circle(ctx, p[0], p[1], r, proton ? (o.proton || '#f97362') : (o.neutron || '#7aa7d8'));
    });
    if (o.ring !== false) {
      ctx.save();
      ctx.strokeStyle = 'rgba(245,185,59,0.28)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.arc(cx, cy, R + r + 3, 0, 6.2832); ctx.stroke();
      ctx.restore();
    }
    return { r: r, show: show };
  }

  /* ---------- ذرة: نواة + مدارات + إلكترونات ---------- */
  function atom(ctx, cx, cy, R, shells, o) {
    o = o || {};
    nucleus(ctx, cx, cy, Math.max(6, R * 0.12), o.Z || 1, o.N || 0, { ring: false, max: 26 });
    var n = shells || [2];
    n.forEach(function (count, idx) {
      var rad = R * (0.3 + 0.7 * (idx + 1) / n.length);
      ctx.save();
      ctx.strokeStyle = 'rgba(147,164,198,0.42)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 6.2832); ctx.stroke();
      ctx.restore();
      for (var k = 0; k < count; k++) {
        var a = (k / count) * 6.2832 + idx * 0.4;
        circle(ctx, cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, o.er || 2.4, o.electron || '#8fd3f4');
      }
    });
  }

  /* ---------- طبقات حجب: layers = [{w, color, label:[ar,en]}] ---------- */
  function slabs(ctx, box, layers, lang, o) {
    o = o || {};
    var x = box.x, y = box.y, h = box.h;
    var total = layers.reduce(function (a, b) { return a + b.w; }, 0) || 1;
    var wsum = box.w;
    layers.forEach(function (ly) {
      var lw = Math.max(2, ly.w / total * wsum);
      rect(ctx, x, y, lw, h, ly.color || '#22304d', 'rgba(255,255,255,0.08)');
      if (ly.label && lw > 34) {
        ctx.save();
        ctx.translate(x + lw / 2, y + h / 2);
        ctx.rotate(-Math.PI / 2);
        mix(ctx, 0, 0, [(lang === 'ar') ? ly.label[0] : ly.label[1]], { align: 'center', size: 10.5, color: '#dbe6fa' });
        ctx.restore();
      }
      x += lw;
    });
  }

  /* ---------- شريط طيف: خطوط عند أطوال موجية ---------- */
  function spectrum(ctx, box, lines, lang, o) {
    o = o || {};
    var x0 = box.x, y0 = box.y, w = box.w, h = box.h;
    var lo = o.lo || 380, hi = o.hi || 700;
    var g = ctx.createLinearGradient(x0, 0, x0 + w, 0);
    ['#5b21b6', '#3b82f6', '#22d3ee', '#22c55e', '#eab308', '#f97316', '#dc2626'].forEach(function (c, i, arr) {
      g.addColorStop(i / (arr.length - 1), c);
    });
    ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h); ctx.restore();
    lines.forEach(function (ln) {
      var x = x0 + (ln.nm - lo) / (hi - lo) * w;
      line(ctx, x, y0, x, y0 + h, ln.color || '#ffffff', ln.w || 2);
      if (ln.label) {
        mix(ctx, x, y0 + h + 15, [(lang === 'ar') ? ln.label[0] : ln.label[1]], { align: 'center', size: 10.5, color: DIM });
      }
    });
  }

  return {
    plot: plot, text: text, mix: mix, rect: rect, circle: circle, line: line, arrow: arrow,
    caption: caption, bars: bars, hbars: hbars, nucleus: nucleus, atom: atom, slabs: slabs, spectrum: spectrum,
    ticks: niceTicks, tickFmt: tickFmt, INK: INK, DIM: DIM, ACC: ACC
  };
})();
