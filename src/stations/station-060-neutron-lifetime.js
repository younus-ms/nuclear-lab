/* محطة 60 — عمر الجيل النيوتروني */
LAB.add({
  g: 'mod', id: 'neutron-lifetime',
  t: ['عمر الجيل النيوتروني', 'Neutron generation time'],
  idea: ['النيوترون الحراري يعيش أجزاء من الألف من الثانية قبل أن يُمسك، وهذا الزمن هو الذي يحدد سرعة استجابة المفاعل الحقيقية.',
         'A thermal neutron lives a few tenths of a millisecond before capture, and that time sets how fast a real reactor can respond.'],
  eq: 'l = 1/(v·Σ_a)   ·   v = 2200 m/s   ·   dk = l·(dP/dt)/P',
  simp: ['وسط متجانس بمقطع امتصاص واحد؛ المفاعل الحقيقي فيه منطقتان، وقود ومهدئ، ولهذا عمر الجيل أكبر من هذا الرقم.',
         'A homogeneous medium with one absorption cross section; a real core has fuel and moderator regions, so the true generation time is larger.'],
  take: ['عمر جيل 0.1 مللي ثانية يحتاج تغيّر k بمقدار 0.001 فقط لرفع القدرة واحداً بالمئة كل ثانية، ولهذا كل بي سي إم مهم.',
         'A 0.1 ms generation time needs only 0.001 change in k for a one percent per second rise, which is why every pcm matters.'],
  src: 'Lamarsh & Baratta ch.7; Duderstadt & Hamilton ch.5',
  ctrl: [['Sa', 'مقطع الامتصاص الكلي', 'Total absorption', 0.001, 0.2, 0.001, 0.01, '1/cm']],
  calc(v) {
    var vel = 220000, l = 1 / (v.Sa * vel);
    return {
      tiles: [['عمر الجيل', 'Generation time', l * 1000, 'ms', 4],
              ['أجيال في الثانية', 'Generations per second', 1 / l, '', 0],
              ['Δk لقدرة تنمو 1% في الثانية', 'Δk for 1% growth per second', 0.01 * l, '', 5]],
      plot: {
        xr: [0.001, 0.2], yr: [1e-5, 1e-2], xlog: true, ylog: true,
        xl: ['مقطع الامتصاص', 'Absorption'], xu: '1/cm',
        yl: ['عمر الجيل', 'Generation time'], yu: 's',
        curves: [{ pts: LAB.seriesLog(0.001, 0.2, 120, function (s) { return 1 / (s * vel); }), color: '#8fd3f4' }],
        marks: [{ x: v.Sa, y: l, label: ['هنا', 'here'], val: (l * 1e3).toFixed(3) + ' ms' }]
      }
    };
  }
});
