/* محطة 5 — نصف قطر المدار في الأيون الشبيه بالهيدروجين */
LAB.add({
  g: 'atom', id: 'orbit-radius',
  t: ['نصف قطر المدار والشحنة', 'Orbit radius and charge'],
  idea: ['شحنة النواة الأكبر تشد الإلكترون أقرب، فيصغر المدار وتزداد طاقة الربط بمربع الشحنة.',
         'A larger nuclear charge pulls the electron closer, so the orbit shrinks and the binding energy grows with the square of the charge.'],
  eq: 'r_n = n²·a₀/Z     E_n = −13.6·Z²/n² eV     v_n = Z·α·c/n',
  simp: ['إلكترون واحد فقط حول النواة، أي أيون شبيه بالهيدروجين وليس ذرة متعددة الإلكترونات.',
         'One electron around the nucleus, a hydrogen-like ion rather than a multi-electron atom.'],
  take: ['في الحديد المتأين 25 مرة يصغر المدار 25 مرة، وطاقة الربط تكبر 625 مرة.',
         'In iron ionised 25 times the orbit is 25 times smaller and the binding energy 625 times larger.'],
  src: 'NIST ASD; Eisberg & Resnick, Quantum Physics of Atoms, ch.6',
  ctrl: [['n', 'رقم المدار', 'Orbit number', 1, 5, 1, 1],
         ['Z', 'شحنة النواة Z', 'Nuclear charge Z', 1, 26, 1, 1]],
  calc(v) {
    var C = LAB.C, n = v.n, Z = v.Z;
    var r = C.a0 * n * n / Z;
    var E = -13.6 * Z * Z / (n * n);
    return {
      tiles: [['نصف القطر', 'Radius', r * 1e12, 'pm', 2],
              ['طاقة الربط', 'Binding energy', -E, 'eV', 1],
              ['سرعة الإلكترون', 'Electron speed', Z * C.alpha / n, 'c', 4]],
      draw: function (ctx, W, H, lang) {
        var cx = W / 2, cy = H / 2 + 10;
        var R = Math.min(W, H) * 0.38;
        L.atom(ctx, cx, cy, R, [2, 8, 18, 32, 50].slice(0, Math.min(5, n + 1)), { Z: Z, N: Math.round(Z * 1.2), electron: '#8fd3f4' });
        L.mix(ctx, cx, H - 16, [lang === 'ar' ? 'المدار n=' + n : 'orbit n=' + n, 'Z=' + Z], { align: 'center', size: 12, color: L.INK });
        L.caption(ctx, W, [['مقياس نسبي'], ['relative scale']], lang);
      }
    };
  }
});
