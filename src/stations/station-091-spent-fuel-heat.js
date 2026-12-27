/* محطة 91 — حرارة الوقود المستهلك في حوض التبريد */
LAB.add({
  g: 'cycle', id: 'spent-fuel-heat',
  t: ['حرارة الوقود المستهلك', 'Spent fuel decay heat'],
  idea: ['الوقود الخارج من القلب يبقى ساخناً سنوات، ولهذا يوضع في حوض ماء يبرد ويحجب الإشعاع في الوقت نفسه.',
         'Fuel leaving the core stays hot for years, which is why it sits in a water pool that cools it and shields its radiation at once.'],
  eq: 'P/P₀ ≈ 0.066·t^(−0.2)   (t بالثواني، بعد تشغيل طويل)',
  simp: ['صيغة واي-فيغنر معتمدة على زمن طويل؛ بعد سنوات تصبح مساهمة الأكتينيدات أهم من نواتج الانشطار.',
         'The Way-Wigner form for long irradiation; after years the actinide contribution matters more than fission products.'],
  take: ['بعد سنة يبقى نحو 0.3 بالمئة من قدرة التشغيل، أي 9 ميغاواط لقلب 3000، وهي كافية لغليان حوض غير مبرد.',
         'After a year about 0.3 percent of operating power remains, 9 MW for a 3,000 MW core, enough to boil an uncooled pool.'],
  src: 'Way & Wigner (1948); IAEA spent fuel storage guidance; US NRC NUREG-1774',
  ctrl: [['P0', 'قدرة التشغيل', 'Operating power', 500, 4000, 50, 3000, 'MW'],
         ['y', 'الزمن في الحوض', 'Time in the pool', 0.1, 50, 0.1, 1, 'y']],
  calc(v) {
    var t = v.y * 3.15576e7;
    var f = 0.066 * Math.pow(t, -0.2);
    return {
      tiles: [['الكسر من القدرة', 'Fraction of power', f * 100, '%', 3],
              ['القدرة المتبقية', 'Remaining power', v.P0 * f, 'MW', 2],
              ['الحرارة في اليوم', 'Heat per day', v.P0 * f * 24, 'MWh', 0]],
      plot: {
        xr: [0.1, 50], yr: [0.0001, 0.01], xlog: true, ylog: true,
        xl: ['الزمن في الحوض', 'Time in the pool'], xu: 'y',
        yl: ['الكسر من القدرة', 'Fraction of full power'], yu: '',
        curves: [{ pts: LAB.seriesLog(0.1, 50, 120, function (y) { return 0.066 * Math.pow(y * 3.15576e7, -0.2); }), color: '#fb7185' }],
        marks: [{ x: v.y, y: f, label: ['هنا', 'here'], val: (f * 100).toFixed(3) + '%' }]
      }
    };
  }
});
