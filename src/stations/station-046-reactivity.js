/* محطة 46 — التفاعلية والدولار */
LAB.add({
  g: 'fiss', id: 'reactivity',
  t: ['التفاعلية', 'Reactivity'],
  idea: ['التفاعلية تقيس بُعد المفاعل عن الحرجية بنسبة مئوية، والدولار يقيسها بوحدات النيوترونات المتأخرة لأنها هي التي تتحكم في السرعة.',
         'Reactivity measures distance from criticality as a fraction, and the dollar measures it in delayed-neutron units because those set the pace.'],
  eq: 'ρ = (k−1)/k   ·   ρ($) = ρ/β   ·   β(U-235) = 0.0065',
  simp: ['بيتا واحدة لكل النيوترونات المتأخرة؛ في الحقيقة ست مجموعات بأعمار نصف مختلفة، ولهذا سلوك المفاعل بعد القفزة ليس أسّياً بسيطاً.',
         'A single beta for all delayed neutrons; there are six groups with different half-lives, which is why post-jump behaviour is not a simple exponential.'],
  take: ['تفاعلية 100 بي سي إم تعني 1.5 سنت فقط، وهي كافية لرفع القدرة بسرعة محسوبة لا مفاجئة.',
         'A reactivity of 100 pcm is only 1.5 cents, enough to raise power at a measured rather than sudden pace.'],
  src: 'Lamarsh & Baratta ch.7; Keepin, Physics of Nuclear Kinetics; IAEA',
  ctrl: [['k', 'معامل التكاثر k', 'Multiplication k', 0.9, 1.2, 0.0005, 1.002]],
  calc(v) {
    var rho = (v.k - 1) / v.k;
    var beta = 0.0065;
    return {
      tiles: [['التفاعلية', 'Reactivity', rho * 1e5, 'pcm', 0],
              ['بالدولار', 'In dollars', rho / beta, '$', 3],
              ['نسبة القدرة بعد دقيقة', 'Power ratio after 1 min', Math.exp(rho / beta * 0.3), '×', 3]],
      plot: {
        xr: [0.9, 1.2], yr: [-0.12, 0.18],
        xl: ['معامل التكاثر', 'Multiplication factor'], xu: 'k',
        yl: ['التفاعلية', 'Reactivity'], yu: 'Δk/k',
        curves: [{ pts: LAB.series(0.9, 1.2, 100, function (k) { return (k - 1) / k; }), color: '#f5b93b' }],
        hlines: [{ y: 0.0065, label: ['دولار واحد', 'one dollar'], color: '#fb7185' }, { y: 0, label: ['حرج', 'critical'], color: '#3b4a6b' }],
        marks: [{ x: v.k, y: rho, label: ['هنا', 'here'], val: (rho * 1e5).toFixed(0) + ' pcm' }]
      }
    };
  }
});
