/* محطة 42 — القدرة من الفيض والمقطع */
LAB.add({
  g: 'fiss', id: 'reactor-power',
  t: ['القدرة من الفيض', 'Power from flux'],
  idea: ['القدرة الناتجة تساوي عدد النوى في الوقود مضروباً في مقطعه العرضي وفي الفيض وفي طاقة كل انشطار.',
         'Reactor power is the number of fuel nuclei times their cross section, the flux, and the energy per fission.'],
  eq: 'P = Φ·σ_f·N·Q   ·   σ_f(U-235) = 585 barn عند 0.0253 eV',
  simp: ['فيض موحد وطيف نيوتروني حراري وحيد؛ المفاعل الحقيقي فيه طيف سريع وحولي ويحترق الوقود أثناء التشغيل.',
         'A uniform flux and a single thermal spectrum; a real core has fast and epithermal components and burns fuel as it runs.'],
  take: ['مفاعل بقدرة 3000 ميغاواط حرارية يستهلك نحو 3.2 غرام من اليورانيوم-235 في اليوم.',
         'A 3,000 MW thermal reactor consumes about 3.2 grams of uranium-235 per day.'],
  src: 'Lamarsh & Baratta, Introduction to Nuclear Engineering, ch.3 and 6; IAEA',
  ctrl: [['flux', 'الفيض النيوتروني', 'Neutron flux', 1e12, 1e16, 1e11, 3e13, 'n/cm²/s'],
         ['m', 'كتلة الوقود', 'Fuel mass', 1, 1000, 1, 100, 'kg']],
  calc(v) {
    var N = v.m * 1000 / 235.0439299 * LAB.C.NA;
    var sigma = 585e-24;
    var Q = 202.5 * 1e6 * LAB.C.e;
    var rate = v.flux * 1e4 * sigma * N;
    var P = rate * Q;
    return {
      tiles: [['القدرة', 'Power', P / 1e6, 'MW', 1],
              ['انشطارات في الثانية', 'Fissions per second', rate, '', 'sci'],
              ['استهلاك يومي', 'Daily consumption', rate * 86400 * 235.0439299 / LAB.C.NA * 1000, 'g/d', 2]],
      plot: {
        xr: [1e12, 1e16], yr: [1, 1e6], xlog: true, ylog: true,
        xl: ['الفيض', 'Flux'], xu: 'n/cm²/s',
        yl: ['القدرة', 'Power'], yu: 'MW',
        curves: [{ pts: LAB.seriesLog(1e12, 1e16, 120, function (f) { return f * 1e4 * sigma * N * Q / 1e6; }), color: '#7ef0c0' }],
        marks: [{ x: v.flux, y: P / 1e6, label: ['هنا', 'here'], val: LAB.sci(P / 1e6) + ' MW' }]
      }
    };
  }
});
