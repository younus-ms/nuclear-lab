/* محطة 63 — معيار لوسون */
LAB.add({
  g: 'fuse', id: 'lawson',
  t: ['معيار لوسون', 'Lawson criterion'],
  idea: ['لكي يعطي الاندماج أكثر مما يستهلك، يجب أن يبقى الوقود كثيفاً وساخناً لمدة كافية. حاصل الكثافة في الزمن هو المقياس.',
         'For fusion to give more than it consumes, the fuel must stay dense and hot long enough. Density times confinement time is the measure.'],
  eq: 'n·τ ≥ 1.5e20 s/m³   (D-T عند 10 إلى 20 كيلو إلكترون فولت)',
  simp: ['بلازما متجانسة بلا فقد حراري ولا شوائب؛ الرقم الحقيقي يعتمد على هندسة الجهاز وكفاءة التسخين.',
         'A uniform plasma with no heat loss or impurities; the real number depends on device geometry and heating efficiency.'],
  take: ['الحد nτ = 1.5×10²⁰ يعني كثافة 10²⁰ في المتر المكعب لمدة 1.5 ثانية، أو عشرة أضعافها لعُشر الثانية.',
         'The limit of 1.5e20 means a density of 1e20 per cubic metre held for 1.5 seconds, or ten times that for a tenth of a second.'],
  src: 'Lawson (1957); IAEA Fusion Physics ch.4; NIF ignition results (2022)',
  ctrl: [['n', 'كثافة البلازما', 'Plasma density', 1e18, 1e22, 1e18, 1e20, '1/m³'],
         ['tau', 'زمن الحصر', 'Confinement time', 0.001, 10, 0.001, 0.5, 's']],
  calc(v) {
    var nt = v.n * v.tau, need = 1.5e20;
    return {
      tiles: [['n·τ', 'n·τ', nt, 's/m³', 'sci'],
              ['النسبة إلى الحد', 'Fraction of the limit', nt / need * 100, '%', 1],
              ['كثافة القدرة', 'Fusion power density', 5e-24 * v.n * v.n * 17.59 * 1e6 * LAB.C.e / 1e6, 'MW/m³', 1]],
      plot: {
        xr: [1e18, 1e22], yr: [0.001, 10], xlog: true, ylog: true,
        xl: ['الكثافة', 'Density'], xu: '1/m³',
        yl: ['زمن الحصر', 'Confinement time'], yu: 's',
        curves: [{ pts: LAB.seriesLog(1e18, 1e22, 120, function (n) { return 1.5e20 / n; }), color: '#7ef0c0' }],
        marks: [{ x: v.n, y: v.tau, label: ['هنا', 'here'], val: LAB.sci(nt) }]
      }
    };
  }
});
