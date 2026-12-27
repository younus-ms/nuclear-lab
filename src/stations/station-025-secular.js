/* محطة 25 — التوازن العلماني */
LAB.add({
  g: 'decay', id: 'secular-equilibrium',
  t: ['التوازن العلماني', 'Secular equilibrium'],
  idea: ['إذا كان عمر نصف الأب أطول بكثير من الابن، يصل الابن إلى نشاط يساوي نشاط الأب بعد نحو خمسة أعمار نصفية للابن ويبقى معه.',
         'When the parent lives far longer than the daughter, the daughter reaches the parent activity after about five daughter half-lives and stays with it.'],
  eq: 'A_d/A_p → λ_d/(λ_d−λ_p) ≈ 1   عندما T_p ≫ T_d',
  simp: ['أب ثابت تقريباً خلال زمن المشاهدة، بلا سحب ولا تسرب ولا نواتج أخرى في السلسلة.',
         'A parent that is nearly constant over the viewing time, with no elution, leakage or further chain members.'],
  take: ['في سلسلة اليورانيوم-238 يبلغ الراديوم التوازن مع اليورانيوم بعد نحو 80 سنة، وهي مدة أطول من عمر الإنسان.',
         'In the uranium-238 chain radium reaches equilibrium with uranium after about 80 years, longer than a working life.'],
  src: 'Krane §6.4; NNDC; IAEA environmental sampling guidance',
  ctrl: [['r', 'نسبة عمري النصف', 'Half-life ratio T_p/T_d', 10, 1000, 10, 100],
         ['t', 'الزمن بأعمار نصف الابن', 'Time in daughter half-lives', 0, 12, 0.1, 5]],
  calc(v) {
    var lp = 1 / v.r, ld = 1;
    var Ad = ld / (ld - lp) * (Math.exp(-lp * v.t) - Math.exp(-ld * v.t));
    var Ap = Math.exp(-lp * v.t);
    return {
      tiles: [['نسبة النشاط', 'Activity ratio', Ad / Ap, '×', 3],
              ['نشاط الابن', 'Daughter activity', Ad * 100, '%', 1],
              ['الفرق عن التوازن', 'Departure from equilibrium', (Ad / Ap - 1) * 100, '%', 1]],
      plot: {
        xr: [0, 12], yr: [0, 1.4],
        xl: ['الزمن بأعمار نصف الابن', 'Time in daughter half-lives'], xu: 'T½,d',
        yl: ['النشاط النسبي', 'Relative activity'], yu: 'A/A_p0',
        legend: true,
        curves: [{ name: ['الأب', 'parent'], pts: LAB.series(0, 12, 140, function (t) { return Math.exp(-lp * t); }), color: '#8fd3f4' },
                 { name: ['الابن', 'daughter'], pts: LAB.series(0, 12, 140, function (t) { return ld / (ld - lp) * (Math.exp(-lp * t) - Math.exp(-ld * t)); }), color: '#7ef0c0' }],
        marks: [{ x: v.t, y: Ad, label: ['هنا', 'here'], val: (Ad / Ap).toFixed(2) + '×' }]
      }
    };
  }
});
