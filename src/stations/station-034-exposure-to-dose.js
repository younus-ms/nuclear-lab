/* محطة 34 — من التعرض إلى الجرعة */
LAB.add({
  g: 'dose', id: 'exposure-to-dose',
  t: ['من التعرض إلى الجرعة', 'Exposure to dose'],
  idea: ['الرونتغن يقيس تأين الهواء، والغراي يقيس الطاقة في المادة، والسيفرت يقيس الأثر. التحويل بينها يعتمد على المادة والإشعاع.',
         'The roentgen measures ionisation in air, the gray measures energy in matter and the sievert measures harm. Converting between them depends on material and radiation.'],
  eq: '1 R = 2.58e-4 C/kg   ·   K_air ≈ 8.77 mGy per R   ·   H ≈ K_air·(µ_en/ρ)_tissue/(µ_en/ρ)_air',
  simp: ['نسبة امتصاص الأنسجة إلى الهواء 1.06 عند الفوتونات المتوسطة؛ تتغير مع الطاقة بشكل واضح.',
         'A tissue-to-air absorption ratio of 1.06 for medium photons; it changes noticeably with energy.'],
  take: ['تعرض 1 رونتغن يعطي نحو 9.3 ملي سيفرت في الأنسجة الرخوة، أي ما يقارب ثلاث سنوات من الخلفية الطبيعية.',
         'One roentgen of exposure gives about 9.3 mSv in soft tissue, near three years of natural background.'],
  src: 'ICRU 47; NIST XCOM; ICRP 103',
  ctrl: [['R', 'التعرض', 'Exposure', 0.001, 100, 0.001, 1, 'R']],
  calc(v) {
    var Ckg = v.R * 2.58e-4;
    var Kair = v.R * 8.77;
    return {
      tiles: [['الجرعة المكافئة في الأنسجة', 'Tissue equivalent dose', Kair * 1.06, 'mSv', 2],
              ['جرعة الهواء', 'Air kerma', Kair, 'mGy', 2],
              ['الشحنة في الكيلوغرام', 'Charge per kilogram', Ckg, 'C/kg', 'sci']],
      plot: {
        xr: [0, 100], yr: [0, 1100],
        xl: ['التعرض', 'Exposure'], xu: 'R',
        yl: ['الجرعة في الأنسجة', 'Tissue dose'], yu: 'mSv',
        curves: [{ pts: LAB.series(0, 100, 100, function (r) { return r * 8.77 * 1.06; }), color: '#f5b93b' }],
        hlines: [{ y: 1000, label: ['1 سيفرت', '1 Sv'], color: '#fb7185' }],
        marks: [{ x: v.R, y: Kair * 1.06, label: ['هنا', 'here'], val: (Kair * 1.06).toFixed(1) + ' mSv' }]
      }
    };
  }
});
