/* محطة 83 — معامل دوبلر */
LAB.add({
  g: 'safety', id: 'doppler',
  t: ['معامل دوبلر', 'Doppler coefficient'],
  idea: ['عندما يسخن الوقود تتسع خطوط الرنين في اليورانيوم-238 فيزداد امتصاص النيوترونات وتنخفض التفاعلية. هذه أول مقاومة ذاتية في أي مفاعل.',
         'As fuel heats, uranium-238 resonance lines broaden and absorb more neutrons, lowering reactivity. It is the first self-limiting response in any reactor.'],
  eq: 'Δρ = α_D·(T_f − T_ref)   ·   α_D ≈ −2.5 pcm/K للوقود',
  simp: ['معامل ثابت مع الحرارة؛ في الحقيقة يتغير مع الاحتراق والطيف، وأثره الأكبر يظهر في أول ثانية بعد أي زيادة قدرة.',
         'A constant coefficient with temperature; it changes with burnup and spectrum, and its effect is strongest in the first second after a power rise.'],
  take: ['ارتفاع 300 درجة في الوقود يعطي 750 بي سي إم سالبة، أي 1.15 دولار، وهذا ما يوقف أي زيادة مفاجئة.',
         'A 300 K fuel rise gives 750 pcm negative, about 1.15 dollars, which stops a sudden power increase.'],
  src: 'Lamarsh & Baratta ch.10; US NRC Doppler reactivity data; IAEA',
  ctrl: [['dT', 'ارتفاع حرارة الوقود', 'Fuel temperature rise', 0, 800, 10, 300, 'K'],
         ['aD', 'المعامل', 'Coefficient', -4, -1, 0.1, -2.5, 'pcm/K']],
  calc(v) {
    var drho = v.aD * v.dT;
    return {
      tiles: [['التفاعلية', 'Reactivity', drho, 'pcm', 0],
              ['بالدولار', 'In dollars', drho / 650, '$', 2],
              ['الحرارة النهائية', 'Final temperature', 300 + v.dT, '°C', 0]],
      plot: {
        xr: [0, 800], yr: [-3200, 0],
        xl: ['ارتفاع الحرارة', 'Temperature rise'], xu: 'K',
        yl: ['التفاعلية', 'Reactivity'], yu: 'pcm',
        curves: [{ pts: LAB.series(0, 800, 100, function (d) { return v.aD * d; }), color: '#8fd3f4' }],
        marks: [{ x: v.dT, y: drho, label: ['هنا', 'here'], val: drho.toFixed(0) + ' pcm' }]
      }
    };
  }
});
