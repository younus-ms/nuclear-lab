/* محطة 2 — متسلسلة رايدبرغ: طول موجة الخط الطيفي بين مدارين */
LAB.add({
  g: 'atom', id: 'rydberg',
  t: ['متسلسلة رايدبرغ', 'Rydberg series'],
  idea: ['كل خط طيفي هو فرق طاقة بين مدارين، وطوله الموجي يتبع صيغة واحدة لكل ذرة الهيدروجين.',
         'Every spectral line is an energy gap between two orbits, and its wavelength follows one formula for hydrogen.'],
  eq: '1/λ = R_H·(1/n₁² − 1/n₂²)   ·   R_H = 1.0967758e7 m⁻¹',
  simp: ['الهيدروجين وحده، بلا حركة نووية ولا اتساع طبيعي للخطوط، فالخطوط هنا رقيقة تماماً.',
         'Hydrogen only, with no nuclear recoil and no natural line width, so the lines here are perfectly thin.'],
  take: ['لما n₂ يقترب من المالانهاية يقترب الخط من حد المتسلسلة، وهو أقصر طول موجي في تلك المجموعة.',
         'As n₂ goes to infinity the line approaches the series limit, the shortest wavelength in that set.'],
  src: 'NIST Atomic Spectra Database, hydrogen; Rydberg (1888); OpenStax College Physics §30.3',
  ctrl: [['n1', 'المدار السفلي n₁', 'Lower orbit n₁', 1, 5, 1, 2],
         ['n2', 'المدار الأعلى n₂', 'Upper orbit n₂', 2, 9, 1, 3]],
  calc(v) {
    var R = 1.0967758e7, n1 = v.n1, n2 = Math.max(v.n2, n1 + 1);
    var inv = R * (1 / (n1 * n1) - 1 / (n2 * n2));
    var lam = 1 / inv;
    var E = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2));
    return {
      tiles: [['الطول الموجي', 'Wavelength', lam * 1e9, 'nm', 1],
              ['فرق الطاقة', 'Photon energy', E, 'eV', 3],
              ['التردد', 'Frequency', 2.99792458e8 / lam / 1e12, 'THz', 2]],
      draw: function (ctx, W, H, lang) {
        var lo = 90, hi = 2000, x0 = 60, x1 = W - 30, y0 = 70, h = 120;
        function X(nm) { return x0 + (nm - lo) / (hi - lo) * (x1 - x0); }
        L.line(ctx, x0, y0 + h, x1, y0 + h, '#3b4a6b', 1.2);
        [100, 200, 400, 800, 1600].forEach(function (t) {
          L.text(ctx, X(t), y0 + h + 16, String(t), lang, 'center', { size: 10.5, color: L.DIM });
        });
        L.mix(ctx, (x0 + x1) / 2, y0 + h + 34, [lang === 'ar' ? 'الطول الموجي' : 'wavelength', ' (nm)'], { align: 'center', size: 11, color: L.DIM });
        for (var k = n1 + 1; k <= n1 + 8; k++) {
          var l = 1 / (R * (1 / (n1 * n1) - 1 / (k * k))) * 1e9;
          if (l < lo || l > hi) continue;
          var on = (k === n2);
          L.line(ctx, X(l), y0, X(l), y0 + h, on ? '#f5b93b' : '#4b6fa8', on ? 3.5 : 1.6);
          L.text(ctx, X(l), y0 - 8, l.toFixed(0), lang, 'center', { size: 10, color: on ? '#ffd479' : L.DIM });
        }
        L.text(ctx, x0, y0 + h + 70, lang === 'ar' ? 'خطوط المتسلسلة من n₁=' + n1 : 'series lines from n₁=' + n1, lang, 'left', { size: 12, color: L.INK });
        L.mix(ctx, x0, y0 + h + 94, [lam * 1e9 > 380 && lam * 1e9 < 700 ? (lang === 'ar' ? 'داخل الضوء المرئي' : 'inside the visible range') : (lang === 'ar' ? 'خارج الضوء المرئي' : 'outside the visible range')], { size: 11, color: L.DIM });
        L.caption(ctx, W, [['طيف خطوط الهيدروجين'], ['hydrogen line spectrum']], lang);
      }
    };
  }
});
