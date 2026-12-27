/* محطة 7 — قانون موزلي: الأشعة السينية المميزة */
LAB.add({
  g: 'atom', id: 'moseley',
  t: ['قانون موزلي', "Moseley's law"],
  idea: ['تردد خط الأشعة السينية المميز يتحدد بشحنة النواة لا بترتيب العنصر في الجدول، ولهذا رتّب موزلي العناصر ترتيباً صحيحاً.',
         'The frequency of a characteristic X-ray line is set by the nuclear charge rather than by chemical order, which is how Moseley fixed the periodic table.'],
  eq: 'E(Kα) ≈ 13.6·(Z−1)²·(1 − 1/4) eV     √f = k·(Z−1)',
  simp: ['تقريب موزلي بإلكترون حاجب واحد؛ الأصداف الممتلئة تحتاج حجباً أكثر وقيماً أدق من الجداول المرجعية.',
         "Moseley's one-screening-electron approximation; filled shells need more screening and more accurate values than NIST tables give."],
  take: ['طاقة الخط تتناسب مع مربع الشحنة: مضاعفة Z تربّع الطاقة، ولهذا تُستخدم الأشعة السينية للتعرف على العناصر.',
         'Line energy scales with the square of the charge: doubling Z quadruples it, which is why X-rays identify elements.'],
  src: 'Moseley (1913); NIST X-ray Transition Energies Database',
  ctrl: [['Z', 'العدد الذري Z', 'Atomic number Z', 11, 50, 1, 26]],
  calc(v) {
    var C = LAB.C, Z = v.Z;
    var E = 13.6 * Math.pow(Z - 1, 2) * 0.75;
    var lam = C.h * C.c / (E * C.e);
    return {
      tiles: [['طاقة خط Kα', 'Kα energy', E / 1000, 'keV', 2],
              ['الطول الموجي', 'Wavelength', lam * 1e12, 'pm', 1],
              ['التردد', 'Frequency', C.c / lam / 1e18, 'EHz', 2]],
      plot: {
        xr: [10, 50], yr: [0, 70],
        xl: ['العدد الذري', 'Atomic number'], xu: 'Z',
        yl: ['طاقة Kα', 'Kα energy'], yu: 'keV',
        curves: [{ pts: LAB.series(11, 50, 80, function (z) { return 13.6 * Math.pow(z - 1, 2) * 0.75 / 1000; }), color: '#f5b93b' }],
        marks: [{ x: Z, y: E / 1000, label: ['هنا', 'here'], val: (E / 1000).toFixed(2) + ' keV' }]
      }
    };
  }
});
