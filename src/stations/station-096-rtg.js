/* محطة 96 — المولد الحراري النظيري */
LAB.add({
  g: 'cycle', id: 'rtg',
  t: ['المولد النظيري', 'Radioisotope generator'],
  idea: ['بلوتونيوم-238 يولّد حرارة باضمحلاله، ومزدوجات حرارية تحول جزءاً منها إلى كهرباء تعمل عقوداً بلا صيانة.',
         'Plutonium-238 makes heat as it decays, and thermocouples turn part of it into electricity that runs for decades without service.'],
  eq: 'P_th = m·0.567 W/g   ·   P_e = η·P_th·2^(−t/87.7)',
  simp: ['كفاءة ثابتة 6.5 بالمئة كما في مولدات المهمات القديمة؛ المولدات الحديثة تصل إلى 25 بالمئة بمحرك ستيرلينغ.',
         'A fixed 6.5 percent efficiency as in older missions; modern units reach 25 percent with a Stirling engine.'],
  take: ['5 كيلوغرامات من أكسيد البلوتونيوم تعطي 2.8 كيلوواط حراري و180 واط كهربائية بعد عشر سنوات.',
         'Five kilograms of plutonium oxide give 2.8 kW thermal and 180 W electric after ten years.'],
  src: 'NASA RPS program data; INL Pu-238 production; NNDC half-life 87.7 y',
  ctrl: [['m', 'كتلة الوقود', 'Fuel mass', 0.5, 12, 0.1, 5, 'kg'],
         ['t', 'سنوات التشغيل', 'Years in service', 0, 40, 1, 10, 'y']],
  calc(v) {
    var Pth = v.m * 567;
    var decay = Math.pow(0.5, v.t / 87.7);
    return {
      tiles: [['الحرارة', 'Thermal power', Pth * decay, 'W', 0],
              ['الكهرباء', 'Electric power', Pth * decay * 0.065, 'W', 1],
              ['بعد 20 سنة', 'After 20 years', Pth * Math.pow(0.5, 20 / 87.7) * 0.065, 'W', 1]],
      plot: {
        xr: [0, 40], yr: [0, 3500],
        xl: ['سنوات التشغيل', 'Years in service'], xu: 'y',
        yl: ['الحرارة', 'Thermal power'], yu: 'W',
        curves: [{ pts: LAB.series(0, 40, 100, function (t) { return Pth * Math.pow(0.5, t / 87.7); }), color: '#f5b93b' }],
        marks: [{ x: v.t, y: Pth * decay, label: ['هنا', 'here'], val: (Pth * decay).toFixed(0) + ' W' }]
      }
    };
  }
});
