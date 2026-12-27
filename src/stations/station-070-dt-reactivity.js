/* محطة 70 — معدل تفاعل الديوتيريوم والتريتيوم */
LAB.add({
  g: 'fuse', id: 'dt-reactivity',
  t: ['معدل التفاعل مع الحرارة', 'D-T reactivity'],
  idea: ['معدل التفاعل ليس ثابتاً: يرتفع بشدة حتى نحو 64 كيلو إلكترون فولت ثم يهبط. لهذا تعمل المفاعلات عند 10 إلى 20 فقط.',
         'The reaction rate is not constant: it climbs steeply to about 64 keV and then falls, which is why reactors run at only 10 to 20 keV.'],
  eq: '⟨σv⟩ ≈ 3.68e-18·T^(−2/3)·exp(−19.94·T^(−1/3)) m³/s   (T بالكيلو إلكترون فولت)',
  simp: ['صيغة بوش-هيل المختصرة لتفاعل D-T وحده؛ تفاعلات أخرى لها منحنيات مختلفة وقمم مختلفة.',
         'The simplified Bosch-Hale fit for the D-T reaction alone; other reactions have different curves and peaks.'],
  take: ['عند 15 كيلو إلكترون فولت يقترب المعدل من 1.3×10⁻²² م³/ثانية، أي ما يكفي لبلازما بكثافة 10²⁰ أن تنتج مئات الميغاواط.',
         'At 15 keV the rate is near 1.3e-22 m³/s, enough for a 1e20 plasma to produce hundreds of megawatts.'],
  src: 'Bosch & Hale, Nuclear Fusion 32 (1992) 611; IAEA Fusion Physics',
  ctrl: [['T', 'الحرارة', 'Temperature', 1, 100, 0.5, 15, 'keV'],
         ['n', 'كثافة البلازما', 'Plasma density', 1e19, 1e21, 1e19, 1e20, '1/m³']],
  calc(v) {
    var T = v.T;
    var sv = 3.68e-18 * Math.pow(T, -2 / 3) * Math.exp(-19.94 / Math.cbrt(T));
    var rate = v.n * v.n / 2 * sv;
    return {
      tiles: [['⟨σv⟩', '⟨σv⟩', sv, 'm³/s', 'sci'],
              ['تفاعلات في الثانية', 'Reactions per second', rate, '1/m³/s', 'sci'],
              ['قدرة اندماجية', 'Fusion power density', rate * 17.59 * 1e6 * LAB.C.e / 1e6, 'MW/m³', 1]],
      plot: {
        xr: [1, 100], yr: [1e-26, 1e-21], xlog: true, ylog: true,
        xl: ['الحرارة', 'Temperature'], xu: 'keV',
        yl: ['⟨σv⟩', '⟨σv⟩'], yu: 'm³/s',
        curves: [{ pts: LAB.seriesLog(1, 100, 140, function (t) { return 3.68e-18 * Math.pow(t, -2 / 3) * Math.exp(-19.94 / Math.cbrt(t)); }), color: '#7ef0c0' }],
        marks: [{ x: T, y: sv, label: ['هنا', 'here'], val: LAB.sci(sv) }]
      }
    };
  }
});
