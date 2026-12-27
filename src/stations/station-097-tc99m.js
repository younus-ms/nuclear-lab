/* محطة 97 — التكنيشيوم-99م في الطب */
LAB.add({
  g: 'cycle', id: 'tc99m',
  t: ['التكنيشيوم في الطب', 'Technetium in medicine'],
  idea: ['عمر نصف التكنيشيوم-99م ست ساعات فقط، وهذا قصير جداً للتصوير في اليوم نفسه وقصير بما يكفي ليخرج من الجسم بسرعة.',
         'Technetium-99m has a six hour half-life, short enough to leave the body quickly and long enough to image the same day.'],
  eq: 'A(t) = A₀·e^(−ln2·t/6.0067 h)   ·   E_γ = 140.5 keV',
  simp: ['نشاط النظير وحده بلا توزيع حيوي ولا تصحيح امتصاص في الأنسجة؛ الجرعة الفعلية تُحسب بمنحنى زمني حقيقي.',
         'The nuclide activity alone with no biodistribution or tissue absorption correction; the real dose uses a measured time curve.'],
  take: ['جرعة 800 ميغابيكريل تصبح 100 بعد 18 ساعة، أي ثلاثة أعمار نصف، وهي عادة كافية للتصوير ثم الخروج.',
         'An 800 MBq dose is 100 MBq after 18 hours, three half-lives, usually enough to image and then clear.'],
  src: 'NNDC; IAEA radiopharmaceuticals manual; SNMMI dosimetry data',
  ctrl: [['A0', 'النشاط عند التحضير', 'Activity prepared', 100, 1500, 10, 800, 'MBq'],
         ['t', 'الزمن', 'Time', 0, 48, 0.5, 6, 'h']],
  calc(v) {
    var f = Math.pow(0.5, v.t / 6.0067);
    return {
      tiles: [['النشاط المتبقي', 'Remaining activity', v.A0 * f, 'MBq', 1],
              ['المتبقي', 'Fraction', f * 100, '%', 2],
              ['اضمحلالات في الثانية', 'Decays per second', v.A0 * f * 1e6, '', 'sci']],
      plot: {
        xr: [0, 48], yr: [0, 1600],
        xl: ['الزمن', 'Time'], xu: 'h',
        yl: ['النشاط', 'Activity'], yu: 'MBq',
        curves: [{ pts: LAB.series(0, 48, 120, function (t) { return v.A0 * Math.pow(0.5, t / 6.0067); }), color: '#8fd3f4' }],
        marks: [{ x: v.t, y: v.A0 * f, label: ['هنا', 'here'], val: (v.A0 * f).toFixed(1) + ' MBq' }]
      }
    };
  }
});
