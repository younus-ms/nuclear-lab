/* محطة 38 — عامل التراكم */
LAB.add({
  g: 'dose', id: 'buildup',
  t: ['عامل التراكم', 'Buildup factor'],
  idea: ['الفوتونات المشتتة داخل الحاجز تعود فتصل إلى النقطة، فيكون العدّ أعلى من حساب التناقص الأسي البسيط.',
         'Photons scattered inside the shield still reach the point, so the count is higher than the simple exponential estimate.'],
  eq: 'I = I₀·B(μx)·e^(−μx)   ·   B ≈ 1 + a·μx   (تقريب خطي)',
  simp: ['تقريب خطي لعامل التراكم في الرصاص؛ القيم الحقيقية تعتمد على الطاقة والهندسة والسمك بعلاقة تجريبية معقدة.',
         'A linear approximation for lead; real buildup factors depend on energy, geometry and thickness in a fitted, more complex way.'],
  take: ['عند عشرة مسارات حرة يضاعف التراكم الجرعة تقريباً، فتخطيط الحجب بالتناقص الأسي وحده يخطئ في الجهة غير الآمنة.',
         'At ten mean free paths buildup roughly doubles the dose, so planning shielding with the exponential alone errs on the unsafe side.'],
  src: 'ANSI/ANS-6.4.3; Knoll ch.3; Chilton, Shultis & Faw, Principles of Radiation Shielding',
  ctrl: [['mu', 'معامل الامتصاص μ', 'Attenuation coefficient μ', 0.05, 1.2, 0.01, 0.8, '1/cm'],
         ['x', 'السمك', 'Thickness', 0, 20, 0.1, 5, 'cm'],
         ['a', 'معامل التراكم', 'Buildup slope a', 0, 0.5, 0.01, 0.12]],
  calc(v) {
    var tau = v.mu * v.x;
    var B = 1 + v.a * tau;
    var prim = Math.exp(-tau);
    return {
      tiles: [['عامل التراكم', 'Buildup factor', B, '×', 2],
              ['النفاذية مع التراكم', 'With buildup', prim * B * 100, '%', 3],
              ['النفاذية بلا تراكم', 'Primary transmission', prim * 100, '%', 3]],
      plot: {
        xr: [0, 20], yr: [0, 1.05],
        xl: ['السمك', 'Thickness'], xu: 'cm',
        yl: ['النفاذية', 'Transmission'], yu: 'I/I₀',
        legend: true,
        curves: [{ name: ['بلا تراكم', 'primary only'], pts: LAB.series(0, 20, 100, function (x) { return Math.exp(-v.mu * x); }), color: '#8fd3f4' },
                 { name: ['مع التراكم', 'with buildup'], pts: LAB.series(0, 20, 100, function (x) { return Math.exp(-v.mu * x) * (1 + v.a * v.mu * x); }), color: '#f5b93b' }],
        marks: [{ x: v.x, y: prim * B, label: ['هنا', 'here'], val: (prim * B * 100).toFixed(2) + '%' }]
      }
    };
  }
});
