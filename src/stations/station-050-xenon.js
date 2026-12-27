/* محطة 50 — تسمّم الزينون-135 */
LAB.add({
  g: 'fiss', id: 'xenon',
  t: ['تسمّم الزينون', 'Xenon poisoning'],
  idea: ['الزينون-135 أقوى سم نيوتروني في المفاعل، ويتكوّن من اضمحلال اليود. بعد الإطفاء يزداد الزينون لأن اليود يستمر في التحول بينما لا يُحرق.',
         'Xenon-135 is the strongest neutron poison in a reactor and grows from iodine decay. After shutdown it rises, because iodine keeps decaying while nothing burns the xenon.'],
  eq: 'X(t) = X₀e^(−λ_X t) + λ_I·I₀/(λ_X−λ_I)·(e^(−λ_I t) − e^(−λ_X t))',
  simp: ['بعد الإطفاء فقط بلا إعادة تشغيل ولا سحب مستمر؛ معدل الحرق يتوقف لحظة الإطفاء، وهو ما يجعل المنحنى يصعد.',
         'Post-shutdown only, with no restart and no continuous letdown; burnup stops at shutdown, which is what makes the curve rise.'],
  take: ['يبلغ الزينون ذروته بعد 8 إلى 11 ساعة من الإطفاء، ويمنع إعادة التشغيل ساعات طويلة في المفاعلات الكبيرة.',
         'Xenon peaks 8 to 11 hours after shutdown and blocks restart for many hours in large reactors.'],
  src: 'Lamarsh & Baratta ch.7; Xenon transient data from US NRC fundamentals; ICRP',
  ctrl: [['t', 'الزمن بعد الإطفاء', 'Time after shutdown', 0, 96, 0.5, 10, 'h']],
  calc(v) {
    var lI = Math.LN2 / (8.02 * 24), lX = Math.LN2 / 9.14;
    var I0 = 1, X0 = 0.97;
    var X = X0 * Math.exp(-lX * v.t) + lI * I0 / (lX - lI) * (Math.exp(-lI * v.t) - Math.exp(-lX * v.t));
    var peak = 0, best = 0;
    for (var h = 0; h <= 96; h += 0.1) {
      var y = X0 * Math.exp(-lX * h) + lI * I0 / (lX - lI) * (Math.exp(-lI * h) - Math.exp(-lX * h));
      if (y > best) { best = y; peak = h; }
    }
    return {
      tiles: [['تفاعلية الزينون', 'Xenon reactivity', -2800 * X, 'pcm', 0],
              ['نسبة الزينون', 'Xenon inventory', X * 100, '%', 1],
              ['وقت الذروة', 'Time to peak', peak, 'h', 1]],
      plot: {
        xr: [0, 96], yr: [0, 1.6],
        xl: ['الزمن بعد الإطفاء', 'Time after shutdown'], xu: 'h',
        yl: ['الزينون النسبي', 'Relative xenon'], yu: 'X/X₀',
        curves: [{ pts: LAB.series(0, 96, 160, function (h) { return X0 * Math.exp(-lX * h) + lI * I0 / (lX - lI) * (Math.exp(-lI * h) - Math.exp(-lX * h)); }), color: '#c084fc' }],
        marks: [{ x: v.t, y: X, label: ['هنا', 'here'], val: (X * 100).toFixed(0) + '%' }]
      }
    };
  }
});
