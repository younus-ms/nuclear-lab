/* محطة 86 — انتشار الغيمة */
LAB.add({
  g: 'safety', id: 'gaussian-plume',
  t: ['انتشار الغيمة', 'Gaussian plume'],
  idea: ['الملوث ينتشر في الهواء على شكل قطع ناقص يتسع مع المسافة، والتركيز يقل كلما بعدت عن المصدر وكلما زادت سرعة الرياح.',
         'A release spreads as an ellipse that widens with distance, and concentration falls with distance and with wind speed.'],
  eq: 'C = Q/(2π·σ_y·σ_z·u)·exp(−y²/2σ_y²)   ·   σ من فئة الاستقرار D',
  simp: ['انبعاث مستمر من نقطة واحدة ورياح ثابتة وأرض مستوية؛ في الواقع التضاريس والمباني والحرارة تغيّر الشكل كله.',
         'A continuous point release with steady wind over flat ground; real terrain, buildings and buoyancy change the whole shape.'],
  take: ['إطلاق 10¹⁰ بيكريل في الثانية بسرعة رياح 3 م/ث يعطي عند كيلومتر واحد نحو 10 بيكريل للمتر المكعب.',
         'A release of 1e10 Bq per second in a 3 m/s wind gives about 10 Bq per cubic metre at one kilometre.'],
  src: 'Pasquill (1961); Briggs dispersion coefficients; US NRC RG 1.145',
  ctrl: [['x', 'المسافة', 'Distance', 100, 10000, 50, 1000, 'm'],
         ['u', 'سرعة الرياح', 'Wind speed', 1, 10, 0.5, 3, 'm/s'],
         ['Q', 'معدل الإطلاق', 'Release rate', 1e8, 1e12, 1e8, 1e10, 'Bq/s']],
  calc(v) {
    function sy(x) { return 0.08 * x / Math.sqrt(1 + 0.0001 * x); }
    function sz(x) { return 0.06 * x / Math.sqrt(1 + 0.0015 * x); }
    var C = v.Q / (2 * Math.PI * sy(v.x) * sz(v.x) * v.u);
    return {
      tiles: [['التركيز', 'Concentration', C, 'Bq/m³', 2],
              ['عرض الغيمة σ_y', 'Plume width σ_y', sy(v.x), 'm', 0],
              ['ارتفاع الغيمة σ_z', 'Plume height σ_z', sz(v.x), 'm', 0]],
      plot: {
        xr: [100, 10000], yr: [0.01, 1e5], xlog: true, ylog: true,
        xl: ['المسافة', 'Distance'], xu: 'm',
        yl: ['التركيز', 'Concentration'], yu: 'Bq/m³',
        curves: [{ pts: LAB.seriesLog(100, 10000, 140, function (x) { return v.Q / (2 * Math.PI * sy(x) * sz(x) * v.u); }), color: '#f5b93b' }],
        marks: [{ x: v.x, y: C, label: ['هنا', 'here'], val: LAB.sci(C) }]
      }
    };
  }
});
