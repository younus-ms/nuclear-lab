/* محطة 93 — الحمل الحراري في المستودع */
LAB.add({
  g: 'cycle', id: 'repository-loading',
  t: ['الحمل الحراري للمستودع', 'Repository heat loading'],
  idea: ['المستودع الجيولوجي لا يمتلئ بالحجم فقط بل بالحرارة: المسافة بين العلب تحدد كم يمكن أن تحمل الصخور.',
         'A geological repository fills up on heat as much as volume: canister spacing sets how much the rock can take.'],
  eq: 'q_linear = P_canister / spacing   ·   حد الصخر ≈ 100 W/m',
  simp: ['توصيل حراري ثابت في الصخر وبلا مياه جوفية؛ في الواقع التوصيل يعتمد على الرطوبة والشقوق والزمن.',
         'Constant rock conductivity with no groundwater; real conduction depends on moisture, fractures and time.'],
  take: ['علبة فيها 2 كيلوواط تحتاج 20 متراً بينها وبين جارتها لتبقى الحرارة تحت حد الصخر.',
         'A canister holding 2 kW needs 20 metres to its neighbour to stay under the rock limit.'],
  src: 'SKB (Sweden) design studies; Posiva (Finland) safety case; IAEA SSG-14',
  ctrl: [['P', 'قدرة العلبة', 'Canister heat', 0.5, 5, 0.1, 2, 'kW'],
         ['s', 'المسافة بين العلب', 'Canister spacing', 5, 60, 1, 20, 'm']],
  calc(v) {
    var q = v.P * 1000 / v.s;
    return {
      tiles: [['الحمل الخطي', 'Linear load', q, 'W/m', 1],
              ['النسبة إلى الحد', 'Fraction of limit', q / 100 * 100, '%', 0],
              ['عدد العلب في كيلومتر', 'Canisters per kilometre', 1000 / v.s, '', 1]],
      plot: {
        xr: [5, 60], yr: [0, 400],
        xl: ['المسافة', 'Spacing'], xu: 'm',
        yl: ['الحمل الخطي', 'Linear load'], yu: 'W/m',
        curves: [{ pts: LAB.series(5, 60, 100, function (s) { return v.P * 1000 / s; }), color: '#f5b93b' }],
        hlines: [{ y: 100, label: ['حد الصخر', 'rock limit'], color: '#fb7185' }],
        marks: [{ x: v.s, y: q, label: ['هنا', 'here'], val: q.toFixed(0) + ' W/m' }]
      }
    };
  }
});
