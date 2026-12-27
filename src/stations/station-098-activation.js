/* محطة 98 — التنشيط النيوتروني */
LAB.add({
  g: 'cycle', id: 'activation',
  t: ['التنشيط النيوتروني', 'Neutron activation'],
  idea: ['النيوترون يحوّل نواة مستقرة إلى نظير مشع. النشاط المتولد يشبع حين يتساوى معدل التوليد مع الاضمحلال.',
         'A neutron turns a stable nucleus into a radioactive one, and the activity saturates when production matches decay.'],
  eq: 'A = N·σ·Φ·(1 − e^(−λt))   ·   A_sat = N·σ·Φ',
  simp: ['فيض ثابت ومقطع عرضي واحد ومادة نقية؛ في الواقع الطيف يغيّر المقطع، والتنشيط يتراكم على عدة نظائر.',
         'A constant flux, one cross section and a pure material; a real spectrum changes the cross section and several nuclides activate at once.'],
  take: ['طن من الفولاذ فيه 0.02 بالمئة كوبالت يتنشط إلى 2.5×10¹¹ بيكريل في فيض 10¹³، ويبقى مشعاً سنوات.',
         'A tonne of steel with 0.02 percent cobalt activates to 2.5e11 Bq at 1e13 flux and stays radioactive for years.'],
  src: 'IAEA activation handbooks; NNDC cross sections; Knoll ch.11',
  ctrl: [['m', 'كتلة الكوبالت', 'Cobalt mass', 0.01, 5, 0.01, 0.2, 'kg'],
         ['flux', 'الفيض', 'Flux', 1e10, 1e15, 1e10, 1e13, 'n/cm²/s'],
         ['t', 'زمن التعرض', 'Irradiation time', 0.01, 10, 0.01, 2, 'y']],
  calc(v) {
    var N = v.m * 1000 / 58.933 * LAB.C.NA;
    var sigma = 37e-24;
    var lam = Math.LN2 / (5.2711 * 3.15576e7);
    var sat = N * sigma * v.flux * 1e4;
    var A = sat * (1 - Math.exp(-lam * v.t * 3.15576e7));
    return {
      tiles: [['النشاط', 'Activity', A / 1e9, 'GBq', 1],
              ['نشاط التشبع', 'Saturation activity', sat / 1e9, 'GBq', 0],
              ['نسبة التشبع', 'Saturation reached', A / sat * 100, '%', 1]],
      plot: {
        xr: [0, 10], yr: [0, 1.05],
        xl: ['زمن التعرض', 'Irradiation time'], xu: 'y',
        yl: ['نسبة التشبع', 'Fraction of saturation'], yu: '',
        curves: [{ pts: LAB.series(0, 10, 100, function (t) { return 1 - Math.exp(-lam * t * 3.15576e7); }), color: '#c084fc' }],
        marks: [{ x: v.t, y: A / sat, label: ['هنا', 'here'], val: (A / sat * 100).toFixed(1) + '%' }]
      }
    };
  }
});
