/* محطة 28 — التأريخ بالكربون-14 */
LAB.add({
  g: 'decay', id: 'carbon-dating',
  t: ['التأريخ بالكربون', 'Carbon-14 dating'],
  idea: ['الكائن الحي يبادل الكربون مع الجو حتى موته، وبعدها ينقص كربون-14 بنسبة ثابتة، فتصبح النسبة المتبقية ساعة.',
         'A living thing exchanges carbon with the atmosphere until it dies, after which its carbon-14 falls at a fixed rate, so the remaining fraction becomes a clock.'],
  eq: 'N/N₀ = e^(−t·ln2/5730)   ·   t = 5730·ln(N₀/N)/ln2',
  simp: ['نسبة الكربون-14 في الجو ثابتة؛ في الواقع تغيّرت مع التجارب النووية والوقود الأحفوري وتُصحّح بمنحنيات معايرة.',
         'A constant atmospheric carbon-14 level; in reality it moved with nuclear testing and fossil fuel and is corrected with calibration curves.'],
  take: ['بعد 5730 سنة يبقى النصف، وبعد 50 ألف سنة يبقى 0.24 بالمئة وهو حد القياس العملي.',
         'Half remains after 5730 years, and 0.24 percent after 50,000 years, which is the practical limit.'],
  src: 'Libby (1949); Radiocarbon 62 (2020) calibration curves; Krane §6.5',
  ctrl: [['t', 'العمر', 'Age', 0, 50000, 100, 5000, 'y']],
  calc(v) {
    var T = 5730, f = Math.pow(0.5, v.t / T);
    return {
      tiles: [['المتبقي', 'Remaining', f * 100, '%', 3],
              ['النشاط', 'Activity', f * 13.56, 'dpm/g', 2],
              ['عمر نصف آخر', 'Half-lives elapsed', v.t / T, '', 2]],
      plot: {
        xr: [0, 50000], yr: [0, 1.05],
        xl: ['العمر', 'Age'], xu: 'y',
        yl: ['الكسر المتبقي', 'Fraction remaining'], yu: 'N/N₀',
        curves: [{ pts: LAB.series(0, 50000, 140, function (t) { return Math.pow(0.5, t / 5730); }), color: '#f5b93b' }],
        marks: [{ x: v.t, y: f, label: ['هنا', 'here'], val: (f * 100).toFixed(2) + '%' }]
      }
    };
  }
});
