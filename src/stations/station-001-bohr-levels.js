/* محطة 1 — مستويات بور: طاقة الإلكترون في ذرة الهيدروجين
   E_n = -13.6/n² eV، ونصف القطر r_n = n²a₀ */
LAB.add({
  g: 'atom', id: 'bohr-levels',
  t: ['مستويات بور', 'Bohr energy levels'],
  idea: ['إلكترون الهيدروجين لا يستقر إلا على مدارات بطاقات محددة، وطاقته تصبح أعمق كلما اقترب من النواة، ولا شيء بينها.',
         'A hydrogen electron sits only on discrete orbits with fixed energies, and its energy gets deeper as it nears the nucleus. Nothing exists between them.'],
  eq: 'E_n = −13.6/n² eV    r_n = n²a₀    v_n = αc/n',
  simp: ['نموذج بور بنواة ثابتة بلا لف مغزلي ولا بنية دقيقة، وهو نموذج تعليمي لا وصف كامل للذرة.',
         'The Bohr model with a fixed nucleus, no spin and no fine structure; it is a teaching model, not a full description.'],
  take: ['الفرق بين أول مدارين 10.2 إلكترون فولت، وهو طيف فوق بنفسجي في ذرة الهيدروجين.',
         'The gap between the first two orbits is 10.2 eV, which falls in the ultraviolet for hydrogen.'],
  src: 'NIST Atomic Spectra Database; Bohr (1913); OpenStax College Physics §30.3',
  ctrl: [['n', 'رقم المدار', 'Orbit number', 1, 6, 1, 1]],
  calc(v) {
    var n = v.n, C = LAB.C;
    var E = -13.6 / (n * n);
    var r = 5.29177210903e-11 * n * n;
    var vc = C.alpha / n;
    return {
      tiles: [['طاقة المستوى', 'Level energy', E, 'eV', 3],
              ['نصف قطر المدار', 'Orbit radius', r * 1e12, 'pm', 1],
              ['سرعة الإلكترون', 'Electron speed', vc, 'c', 5]],
      draw: function (ctx, W, H, lang) {
        var x0 = 70, x1 = W - 40, top = 40, bot = H - 50;
        var Emax = 0, Emin = -13.6;
        function Y(e) { return top + (e - Emax) / (Emin - Emax) * (bot - top); }
        L.text(ctx, x0, top - 16, lang === 'ar' ? 'الطاقة (eV)' : 'energy (eV)', lang, 'left', { size: 11, color: L.DIM });
        for (var k = 1; k <= 6; k++) {
          var e = -13.6 / (k * k), y = Y(e), on = (k === n);
          L.line(ctx, x0, y, x1, y, on ? '#f5b93b' : '#3b4a6b', on ? 3 : 1.4);
          L.mix(ctx, x1 + 6 + (k >= 3 ? (k - 3) * 30 : 0), y + 4, ['n=' + k], { size: 10.5, color: on ? '#ffd479' : L.DIM });
          L.text(ctx, x0 - 8, y + 4, e.toFixed(2), lang, 'right', { size: 10.5, color: on ? '#ffd479' : L.DIM });
        }
        // سهم الانتقال إلى المدار الأول
        if (n > 1) {
          var ya = Y(-13.6 / (n * n)), yb = Y(-13.6);
          L.arrow(ctx, (x0 + x1) / 2, ya, (x0 + x1) / 2, yb, '#8fd3f4', 2);
          var dE = 13.6 * (1 - 1 / (n * n));
          L.mix(ctx, (x0 + x1) / 2 + 10, (ya + yb) / 2, [dE.toFixed(2), ' eV'], { size: 12, color: '#8fd3f4' });
        }
        L.caption(ctx, W, [['مخطط مستويات الطاقة'], ['energy level diagram']], lang);
      }
    };
  }
});
