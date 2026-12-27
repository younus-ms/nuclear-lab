/* محطة 74 — الحرارة المتبقية بعد الإطفاء */
LAB.add({
  g: 'heat', id: 'decay-heat',
  t: ['الحرارة المتبقية', 'Decay heat'],
  idea: ['بعد الإطفاء يبقى الوقود يولّد حرارة من اضمحلال نواتج الانشطار، وهي تبدأ عند 6.6 بالمئة وتنقص ببطء شديد.',
         'After shutdown the fuel keeps making heat from fission product decay, starting near 6.6 percent and falling very slowly.'],
  eq: 'P/P₀ ≈ 0.066·t^(−0.2)   (t بالثواني بعد تشغيل طويل)',
  simp: ['صيغة واي-فيغنر التقريبية لتشغيل طويل؛ أول دقائق بعد الإطفاء تحتاج حلاً بمجموعات الاضمحلال الفعلية.',
         'The Way-Wigner approximation for long operation; the first minutes after shutdown need a real group solution.'],
  take: ['بعد ساعة يبقى 1.3 بالمئة، أي 39 ميغاواط في مفاعل 3000، وهي كافية لإذابة القلب بلا تبريد.',
         'An hour later 1.3 percent remains, about 39 MW in a 3,000 MW core, enough to melt it without cooling.'],
  src: 'Way & Wigner (1948); IAEA TECDOC on decay heat; US NRC regulatory guide',
  ctrl: [['P0', 'قدرة التشغيل', 'Operating power', 100, 4000, 50, 3000, 'MW'],
         ['t', 'الزمن بعد الإطفاء', 'Time after shutdown', 1, 86400, 1, 3600, 's']],
  calc(v) {
    var f = 0.066 * Math.pow(v.t, -0.2);
    return {
      tiles: [['الكسر المتبقي', 'Remaining fraction', f * 100, '%', 2],
              ['القدرة المتبقية', 'Remaining power', v.P0 * f, 'MW', 1],
              ['الطاقة في الساعة الأولى', 'Energy in the first hour', v.P0 * f * 3600 / 3600, 'MWh/h', 0]],
      plot: {
        xr: [1, 86400], yr: [1e-3, 0.1], xlog: true, ylog: true,
        xl: ['الزمن بعد الإطفاء', 'Time after shutdown'], xu: 's',
        yl: ['الكسر من القدرة', 'Fraction of full power'], yu: '',
        curves: [{ pts: LAB.seriesLog(1, 86400, 140, function (t) { return 0.066 * Math.pow(t, -0.2); }), color: '#fb7185' }],
        marks: [{ x: v.t, y: f, label: ['هنا', 'here'], val: (f * 100).toFixed(2) + '%' }]
      }
    };
  }
});
