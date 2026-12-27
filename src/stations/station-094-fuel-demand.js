/* محطة 94 — الوقود اللازم لمحطة */
LAB.add({
  g: 'cycle', id: 'fuel-demand',
  t: ['الوقود اللازم لمحطة', 'Fuel demand of a plant'],
  idea: ['محطة بقدرة غيغاواط واحد تستهلك نحو 200 طن من اليورانيوم الطبيعي سنوياً، أي شاحنة صغيرة من الوقود المخصب مقابل قطارات فحم.',
         'A one gigawatt plant burns about 200 tonnes of natural uranium a year, a small truck of enriched fuel against trainloads of coal.'],
  eq: 'm_nat = P·t/(B·η_th)·F   ·   F ≈ 7 kg طبيعي لكل كغ مخصب',
  simp: ['احتراق كامل بلا فقد في التصنيع ولا وقود معاد تدويره؛ إعادة المعالجة تخفض الطلب نحو 20 بالمئة.',
         'Complete burn with no fabrication losses or recycled fuel; reprocessing cuts demand by about 20 percent.'],
  take: ['غيغاواط كهربائي واحد يحتاج 200 طن يورانيوم طبيعي أو 25 طناً مخصباً، مقابل 2.6 مليون طن فحم.',
         'One gigawatt electric needs 200 tonnes of natural uranium or 25 tonnes enriched, against 2.6 million tonnes of coal.'],
  src: 'World Nuclear Association fuel cycle data; IAEA PRIS; OECD/NEA',
  ctrl: [['P', 'القدرة الكهربائية', 'Electric power', 300, 1600, 50, 1000, 'MW'],
         ['B', 'الاحتراق النوعي', 'Burnup', 30, 60, 1, 50, 'GWd/tU']],
  calc(v) {
    var Pth = v.P / 0.33;
    var mU = Pth * 365 / v.B / 1000;
    var mNat = mU * 7;
    var coal = v.P * 8760 * 0.36 / 24e6 * 1000;
    return {
      tiles: [['يورانيوم مخصب', 'Enriched uranium', mU, 't/y', 1],
              ['يورانيوم طبيعي', 'Natural uranium', mNat, 't/y', 0],
              ['مكافئ فحم', 'Coal equivalent', coal / 1000, 'kt/y', 0]],
      plot: {
        xr: [30, 60], yr: [0, 400],
        xl: ['الاحتراق النوعي', 'Burnup'], xu: 'GWd/tU',
        yl: ['اليورانيوم الطبيعي', 'Natural uranium'], yu: 't/y',
        curves: [{ pts: LAB.series(30, 60, 80, function (b) { return (v.P / 0.33) * 365 / b / 1000 * 7; }), color: '#7ef0c0' }],
        marks: [{ x: v.B, y: mNat, label: ['هنا', 'here'], val: mNat.toFixed(0) + ' t/y' }]
      }
    };
  }
});
