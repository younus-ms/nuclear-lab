/* محطة 64 — الجداء الثلاثي */
LAB.add({
  g: 'fuse', id: 'triple-product',
  t: ['الجداء الثلاثي', 'Triple product'],
  idea: ['الكثافة وحدها لا تكفي، ولا الزمن وحده: الحرارة تدخل في المعادلة لأن معدل التفاعل يتزايد بشدة معها.',
         'Density alone is not enough, nor time alone: temperature enters because the reaction rate climbs steeply with it.'],
  eq: 'n·T·τ ≥ 3e21 keV·s/m³   (D-T)',
  simp: ['معدل تفاعل تقريبي عند 10 إلى 20 كيلو إلكترون فولت؛ التفاعل الحقيقي يعتمد على توزيع الطاقات لا على متوسط واحد.',
         'An approximate reactivity at 10 to 20 keV; the real rate depends on the energy distribution, not one average.'],
  take: ['بلازما بكثافة 10²⁰ وحرارة 15 كيلو إلكترون فولت تحتاج حصراً 0.02 ثانية لتلامس حد الإشعال.',
         'A plasma at 1e20 density and 15 keV needs 0.02 seconds of confinement to reach the ignition threshold.'],
  src: 'IAEA Fusion Physics ch.4; Wurzel & Hsu, Fusion Science and Technology; ITER Physics Basis',
  ctrl: [['n', 'الكثافة', 'Density', 1e19, 1e21, 1e19, 1e20, '1/m³'],
         ['T', 'الحرارة', 'Temperature', 5, 40, 0.5, 15, 'keV'],
         ['tau', 'زمن الحصر', 'Confinement time', 0.001, 2, 0.001, 0.02, 's']],
  calc(v) {
    var tp = v.n * v.T * v.tau, need = 3e21;
    return {
      tiles: [['n·T·τ', 'n·T·τ', tp, 'keV·s/m³', 'sci'],
              ['نسبة الإشعال', 'Ignition fraction', tp / need * 100, '%', 1],
              ['درجة الحرارة بالمليون', 'Temperature in MK', v.T * 11.6, 'MK', 0]],
      plot: {
        xr: [5, 40], yr: [0.001, 2], xlog: false, ylog: true,
        xl: ['الحرارة', 'Temperature'], xu: 'keV',
        yl: ['زمن الحصر المطلوب', 'Required confinement'], yu: 's',
        curves: [{ pts: LAB.series(5, 40, 100, function (T) { return need / (v.n * T); }), color: '#f5b93b' }],
        marks: [{ x: v.T, y: v.tau, label: ['هنا', 'here'], val: v.tau.toFixed(3) + ' s' }]
      }
    };
  }
});
