/* محطة 43 — المقطع العرضي والمسار الحر */
LAB.add({
  g: 'fiss', id: 'cross-section',
  t: ['المقطع العرضي', 'Cross section'],
  idea: ['المقطع العرضي مساحة افتراضية لكل نواة: احتمال أن يصطدم بها النيوترون. البارن 10⁻²⁸ متر مربع، واليورانيوم-235 نحو 585 بارن.',
         'A cross section is an imaginary target area per nucleus, the chance a neutron strikes it. One barn is 1e-28 m², and uranium-235 is about 585 barns.'],
  eq: 'Σ = N·σ   ·   λ = 1/Σ   ·   P(x) = 1 − e^(−Σx)',
  simp: ['نيوترون حراري واحد الطاقة ومادة نقية؛ المقطع العرضي يتغير آلاف المرات مع الطاقة ويشبع عند الطاقات العالية.',
         'A monoenergetic thermal neutron in a pure material; cross sections vary by orders of magnitude with energy.'],
  take: ['في اليورانيوم المعدني يقترب المسار الحر من 0.1 مليمتر، ولهذا الوقود مضغوط في قضبان صغيرة.',
         'In uranium metal the mean free path is near 0.1 mm, which is why fuel is packed into small pins.'],
  src: 'NNDC ENDF/B-VIII.0; Lamarsh ch.2 and 3; IAEA nuclear data',
  ctrl: [['sigma', 'المقطع العرضي', 'Cross section', 0.01, 2000, 0.01, 585, 'barn'],
         ['N', 'كثافة النوى', 'Number density', 1e22, 6e22, 1e22, 4.8e22, '1/cm³']],
  calc(v) {
    var S = v.sigma * 1e-24 * v.N;
    return {
      tiles: [['المقطع العرضي σ', 'Cross section σ', v.sigma, 'barn', 1],
              ['المقطع الكلي Σ', 'Macroscopic Σ', S, '1/cm', 4],
              ['المسار الحر المتوسط', 'Mean free path', 1 / S, 'cm', 4]],
      plot: {
        xr: [0.01, 2000], yr: [1e-3, 10], xlog: true, ylog: true,
        xl: ['المقطع العرضي', 'Cross section'], xu: 'barn',
        yl: ['المسار الحر', 'Mean free path'], yu: 'cm',
        curves: [{ pts: LAB.seriesLog(0.01, 2000, 120, function (s) { return 1 / (s * 1e-24 * v.N); }), color: '#8fd3f4' }],
        marks: [{ x: v.sigma, y: 1 / S, label: ['هنا', 'here'], val: LAB.sci(1 / S) + ' cm' }]
      }
    };
  }
});
