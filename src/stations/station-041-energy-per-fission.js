/* محطة 41 — طاقة الانشطار لكل كيلوغرام */
LAB.add({
  g: 'fiss', id: 'energy-per-fission',
  t: ['طاقة الانشطار', 'Energy per fission'],
  idea: ['انشطار واحد لليورانيوم-235 يطلق نحو 202 ميغا إلكترون فولت، وهو رقم صغير لكل حدث وكبير جداً لكل كيلوغرام.',
         'One uranium-235 fission releases about 202 MeV: a tiny number per event and an enormous one per kilogram.'],
  eq: 'E = N·Q   ·   N = m·N_A/M   ·   Q = 202.5 MeV',
  simp: ['كل الطاقة تُحسب حرارة قابلة للاستخدام فوراً؛ في الواقع جزء يخرج مع النيوترينوات ولا يُستعاد أبداً.',
         'All energy counted as usable heat at once; in reality part leaves with neutrinos and is never recovered.'],
  take: ['كيلوغرام واحد من اليورانيوم-235 يعطي 82 تيراجول، أي ما يعادل 2000 طن من النفط.',
         'One kilogram of uranium-235 gives 82 terajoules, the equivalent of about 2,000 tonnes of oil.'],
  src: 'IAEA; Krane §11.1; NNDC; IEA energy unit conversions',
  ctrl: [['m', 'كتلة يورانيوم-235', 'Uranium-235 mass', 0.001, 100, 0.001, 1, 'kg']],
  calc(v) {
    var N = v.m * 1000 / 235.0439299 * LAB.C.NA;
    var E = N * 202.5 * 1e6 * LAB.C.e;
    return {
      tiles: [['الطاقة', 'Energy', E / 1e12, 'TJ', 1],
              ['مكافئ نفطي', 'Oil equivalent', E / 41.87e9, 't', 0],
              ['عدد الانشطارات', 'Fission events', N, '', 'sci']],
      plot: {
        xr: [0, 100], yr: [0, 9000],
        xl: ['كتلة الوقود', 'Fuel mass'], xu: 'kg',
        yl: ['الطاقة', 'Energy'], yu: 'TJ',
        curves: [{ pts: LAB.series(0, 100, 100, function (m) { return m * 1000 / 235.0439299 * LAB.C.NA * 202.5 * 1e6 * LAB.C.e / 1e12; }), color: '#f5b93b' }],
        marks: [{ x: v.m, y: E / 1e12, label: ['هنا', 'here'], val: (E / 1e12).toFixed(1) + ' TJ' }]
      }
    };
  }
});
