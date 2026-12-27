/* محطة 45 — العوامل الستة والتسرب */
LAB.add({
  g: 'fiss', id: 'six-factor',
  t: ['العوامل الستة', 'Six-factor formula'],
  idea: ['المفاعل الحقيقي محدود الحجم، فيتسرب بعض النيوترونات من سطحه. عوامل التسرب السريع والحراري تنقص من k اللانهائي.',
         'A real reactor has finite size, so some neutrons leak from its surface. Fast and thermal non-leakage factors cut the infinite k.'],
  eq: 'k_eff = k∞·P_FNL·P_TNL',
  simp: ['احتمالات تسرب ثابتة ومستقلة عن الموضع؛ في الواقع التسرب يعتمد على الشكل ومكان الوقود وعلى المشتتات القريبة من الحدود.',
         'Fixed leakage probabilities independent of position; real leakage depends on shape, fuel placement and nearby reflectors.'],
  take: ['لتحويل k اللانهائي 1.11 إلى مفاعل متعادل نحتاج تسرباً إجمالياً 0.9، أي 10 بالمئة من النيوترونات تخرج.',
         'Turning an infinite k of 1.11 into a critical reactor needs total non-leakage of 0.9, so 10 percent of neutrons leave.'],
  src: 'Lamarsh & Baratta ch.6; Duderstadt & Hamilton, Nuclear Reactor Analysis',
  ctrl: [['kinf', 'k اللانهائي', 'Infinite k', 1, 1.6, 0.01, 1.11],
         ['pf', 'عدم تسرب سريع', 'Fast non-leakage', 0.8, 1, 0.005, 0.97],
         ['pt', 'عدم تسرب حراري', 'Thermal non-leakage', 0.8, 1, 0.005, 0.93]],
  calc(v) {
    var keff = v.kinf * v.pf * v.pt;
    return {
      tiles: [['k الفعلي', 'Effective k', keff, '', 3],
              ['التسرب الكلي', 'Total leakage', (1 - v.pf * v.pt) * 100, '%', 2],
              ['التفاعلية', 'Reactivity', (keff - 1) / keff * 100, '%', 2]],
      plot: {
        xr: [0.8, 1], yr: [0.7, 1.7],
        xl: ['عدم التسرب الكلي', 'Total non-leakage'], xu: '',
        yl: ['k الفعلي', 'Effective k'], yu: '',
        curves: [{ pts: LAB.series(0.8, 1, 100, function (p) { return v.kinf * p; }), color: '#7ef0c0' }],
        hlines: [{ y: 1, label: ['حرج', 'critical'], color: '#f5b93b' }],
        marks: [{ x: v.pf * v.pt, y: keff, label: ['هنا', 'here'], val: keff.toFixed(3) }]
      }
    };
  }
});
