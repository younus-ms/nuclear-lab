/* محطة 37 — طبقة نصف القيمة بالمواد */
LAB.add({
  g: 'dose', id: 'hvl',
  t: ['طبقة نصف القيمة', 'Half-value layer'],
  idea: ['الرصاص يوقف الفوتونات في سنتيمترات، والماء يحتاج عشرات السنتيمترات لنفس النتيجة، والفرق في الكثافة والعدد الذري.',
         'Lead stops photons within centimetres while water needs tens of centimetres for the same result, a difference of density and atomic number.'],
  eq: 'HVL = ln2/μ   ·   TVL = ln10/μ   ·   I/I₀ = 2^(−x/HVL)',
  simp: ['قيم معامل الامتصاص عند 1 ميغا إلكترون فولت وبشعاع ضيق؛ الطيف العريض يحتاج سماكة أكبر.',
         'Coefficients at 1 MeV in narrow-beam geometry; a broad spectrum needs more thickness.'],
  take: ['طبقة نصف القيمة للرصاص عند 1 ميغا إلكترون فولت 0.87 سنتيمتر، وللخرسانة 4.3 سنتيمتر.',
         'The half-value layer at 1 MeV is 0.87 cm for lead and 4.3 cm for concrete.'],
  src: 'NIST XCOM mass attenuation coefficients; IAEA Safety Reports Series 47',
  ctrl: [['mat', 'المادة', 'Material', 0, 0, 0, 0.8, '1/cm', [
    [0.8, 'رصاص', 'lead'], [0.47, 'حديد', 'iron'], [0.16, 'خرسانة', 'concrete'], [0.071, 'ماء', 'water']]],
   ['x', 'السمك', 'Thickness', 0, 50, 0.5, 5, 'cm']],
  calc(v) {
    var T = Math.exp(-v.mat * v.x);
    return {
      tiles: [['طبقة نصف القيمة', 'Half-value layer', Math.LN2 / v.mat, 'cm', 2],
              ['طبقة عُشر القيمة', 'Tenth-value layer', Math.LN10 / v.mat, 'cm', 2],
              ['معامل الحجب', 'Attenuation factor', 1 / T, '×', 1]],
      plot: {
        xr: [0, 50], yr: [1e-3, 1.05], ylog: true,
        xl: ['السمك', 'Thickness'], xu: 'cm',
        yl: ['النفاذية', 'Transmission'], yu: 'I/I₀',
        curves: [{ pts: LAB.series(0, 50, 120, function (x) { return Math.exp(-v.mat * x); }), color: '#8fd3f4' }],
        marks: [{ x: v.x, y: Math.max(T, 1e-3), label: ['هنا', 'here'], val: LAB.sci(T) }]
      }
    };
  }
});
