/* محطة 24 — سلسلة الموليبدنم-99 والتكنيشيوم-99م */
LAB.add({
  g: 'decay', id: 'mo99-tc99m',
  t: ['سلسلة الموليبدنم والتكنيشيوم', 'Mo-99 to Tc-99m chain'],
  idea: ['النظير الابن يتغذى من الأب ويضمحل بنفسه، فيصل نشاطه إلى قمة ثم يتبع الأب. هذه السلسلة هي مصدر التصوير النووي في المستشفيات.',
         'The daughter is fed by the parent and decays on its own, so its activity peaks and then follows the parent. This chain supplies nuclear medicine imaging.'],
  eq: 'A_d(t) = A_p0·λ_d/(λ_d−λ_p)·(e^(−λ_p·t) − e^(−λ_d·t))',
  simp: ['نموذج باتيمان لخطوتين بلا سحب أو حقن متكرر؛ المولّد في الواقع يُغسل في أوقات محددة.',
         'A two-step Bateman model without elution or repeated milking; a real generator is eluted at set times.'],
  take: ['نشاط التكنيشيوم يبلغ قمته بعد نحو 22 ساعة، ثم يصبح نشاطه أعلى من الموليبدنم المتبقي لصغر عمر نصفه.',
         'Technetium activity peaks near 22 hours, then exceeds the remaining molybdenum because its half-life is shorter.'],
  src: 'NNDC NuDat; IAEA Radiopharmaceuticals manual; Bateman (1910)',
  ctrl: [['t', 'الزمن بالساعات', 'Time in hours', 0, 96, 0.5, 24]],
  calc(v) {
    var Tp = 65.94, Td = 6.0067;
    var lp = Math.LN2 / Tp, ld = Math.LN2 / Td;
    var Ap0 = 1;
    var Ad = Ap0 * ld / (ld - lp) * (Math.exp(-lp * v.t) - Math.exp(-ld * v.t));
    var Ap = Ap0 * Math.exp(-lp * v.t);
    return {
      tiles: [['نشاط التكنيشيوم', 'Technetium activity', Ad * 100, '%', 1],
              ['نشاط الموليبدنم', 'Molybdenum activity', Ap * 100, '%', 1],
              ['نسبة الابن إلى الأب', 'Daughter to parent', Ad / Ap, '×', 2]],
      plot: {
        xr: [0, 96], yr: [0, 1.15],
        xl: ['الزمن', 'Time'], xu: 'h',
        yl: ['النشاط النسبي', 'Relative activity'], yu: 'A/A₀',
        legend: true,
        curves: [{ name: ['الموليبدنم-99', 'Mo-99'], pts: LAB.series(0, 96, 140, function (t) { return Math.exp(-lp * t); }), color: '#8fd3f4' },
                 { name: ['التكنيشيوم-99م', 'Tc-99m'], pts: LAB.series(0, 96, 140, function (t) { return ld / (ld - lp) * (Math.exp(-lp * t) - Math.exp(-ld * t)); }), color: '#f5b93b' }],
        marks: [{ x: v.t, y: Ad, label: ['هنا', 'here'], val: (Ad * 100).toFixed(1) + '%' }]
      }
    };
  }
});
