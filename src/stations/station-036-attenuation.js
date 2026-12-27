/* محطة 36 — تناقص الشعاع الأسي */
LAB.add({
  g: 'dose', id: 'attenuation',
  t: ['تناقص الشعاع', 'Exponential attenuation'],
  idea: ['كل سنتيمتر من المادة يحجب نسبة ثابتة من الفوتونات، فتنقص الشدة أسّياً ولا تصل إلى الصفر أبداً.',
         'Every centimetre of material removes a fixed fraction of the photons, so intensity falls exponentially and never reaches zero.'],
  eq: 'I = I₀·e^(−μ·x)   ·   HVL = ln2/μ',
  simp: ['شعاع ضيق أحادي الطاقة في هندسة صحيحة؛ في الواقع يتشتت بعض الفوتونات ويصل، وهذا ما يعالجه عامل التراكم.',
         'A narrow monoenergetic beam in good geometry; in reality some photons scatter back in, which the buildup factor handles.'],
  take: ['سمك طبقة نصف القيمة يحجب النصف دائماً، والعشر طبقات تحجب 99.9 بالمئة.',
         'One half-value layer always removes half, and ten of them remove 99.9 percent.'],
  src: 'NIST XCOM; Knoll, Radiation Detection and Measurement, ch.3',
  ctrl: [['mu', 'معامل الامتصاص μ', 'Attenuation coefficient μ', 0.05, 2, 0.01, 0.8, '1/cm'],
         ['x', 'السمك', 'Thickness', 0, 20, 0.1, 5, 'cm']],
  calc(v) {
    var T = Math.exp(-v.mu * v.x);
    return {
      tiles: [['النفاذية', 'Transmission', T * 100, '%', 3],
              ['طبقة نصف القيمة', 'Half-value layer', Math.LN2 / v.mu, 'cm', 2],
              ['المسار الحر المتوسط', 'Mean free path', 1 / v.mu, 'cm', 2]],
      plot: {
        xr: [0, 20], yr: [0, 1.05],
        xl: ['السمك', 'Thickness'], xu: 'cm',
        yl: ['النفاذية', 'Transmission'], yu: 'I/I₀',
        curves: [{ pts: LAB.series(0, 20, 120, function (x) { return Math.exp(-v.mu * x); }), color: '#f5b93b' }],
        hlines: [{ y: 0.5, label: ['النصف', 'half'], color: '#3b4a6b' }],
        vlines: [{ x: Math.LN2 / v.mu, label: ['HVL', 'HVL'], color: '#7ef0c0' }],
        marks: [{ x: v.x, y: T, label: ['هنا', 'here'], val: (T * 100).toFixed(2) + '%' }]
      }
    };
  }
});
