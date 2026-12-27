/* محطة 90 — تردد تلف القلب */
LAB.add({
  g: 'safety', id: 'pra',
  t: ['تردد تلف القلب', 'Core damage frequency'],
  idea: ['تحليل الاحتمالات يجمع تردد الحدث المبدئي مع احتمال فشل أنظمة التخفيف، والناتج هو تردد متوقع لتلف القلب في السنة.',
         'Probabilistic analysis multiplies an initiating event frequency by the chance the mitigation systems fail, giving an expected core damage frequency per year.'],
  eq: 'CDF = f_initiator · P_failure   ·   هدف تصميم شائع 1e-4/y',
  simp: ['حدث مبدئي واحد ومسار فشل واحد؛ التحليل الحقيقي فيه شجرة أحداث بعشرات المسارات واعتماديات بين الأنظمة.',
         'One initiator and one failure path; a real study has an event tree with dozens of paths and dependencies between systems.'],
  take: ['حدث بمعدل 0.1 في السنة واحتمال فشل 0.001 يعطي 10⁻⁴ في السنة، أي حادث واحد كل عشرة آلاف مفاعل سنة.',
         'An initiator at 0.1 per year and a failure chance of 0.001 give 1e-4 per year, one accident per ten thousand reactor-years.'],
  src: 'US NRC NUREG-1150; IAEA SSG-3 on probabilistic safety assessment',
  ctrl: [['f', 'تردد الحدث المبدئي', 'Initiator frequency', 0.001, 1, 0.001, 0.1, '1/y'],
         ['p', 'احتمال فشل التخفيف', 'Mitigation failure', 1e-4, 0.1, 1e-4, 0.001]],
  calc(v) {
    var cdf = v.f * v.p;
    return {
      tiles: [['تردد تلف القلب', 'Core damage frequency', cdf, '1/y', 'sci'],
              ['حادث كل', 'One event every', 1 / cdf, 'y', 0],
              ['النسبة إلى 10⁻⁴', 'Relative to 1e-4', cdf / 1e-4, '×', 2]],
      plot: {
        xr: [1e-4, 0.1], yr: [1e-9, 1e-1], xlog: true, ylog: true,
        xl: ['احتمال فشل التخفيف', 'Mitigation failure'], xu: '',
        yl: ['تردد تلف القلب', 'Core damage frequency'], yu: '1/y',
        curves: [{ pts: LAB.seriesLog(1e-4, 0.1, 120, function (p) { return v.f * p; }), color: '#fb7185' }],
        hlines: [{ y: 1e-4, label: ['هدف شائع', 'common target'], color: '#f5b93b' }],
        marks: [{ x: v.p, y: cdf, label: ['هنا', 'here'], val: LAB.sci(cdf) }]
      }
    };
  }
});
