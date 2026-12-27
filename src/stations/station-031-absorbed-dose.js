/* محطة 31 — الجرعة الممتصة */
LAB.add({
  g: 'dose', id: 'absorbed-dose',
  t: ['الجرعة الممتصة', 'Absorbed dose'],
  idea: ['الجرعة الممتصة هي الطاقة التي تبقى في المادة مقسومة على كتلتها، وحدها الجول لكل كيلوغرام أي الغراي.',
         'Absorbed dose is the energy deposited in matter divided by its mass: one joule per kilogram is one gray.'],
  eq: 'D = E_deposited / m   ·   1 Gy = 1 J/kg = 100 rad',
  simp: ['الطاقة موزعة بانتظام على الكتلة؛ في الواقع التوزيع غير متجانس على مستوى الخلية.',
         'Energy spread evenly through the mass; in reality the distribution is uneven at cell level.'],
  take: ['جرعة 4 غراي في الجسم كله قاتلة بلا علاج، وهي طاقة كافية لرفع حرارة الجسم أقل من جزء من الألف من الدرجة.',
         'A whole-body dose of 4 Gy is lethal untreated, yet it would warm the body by less than a thousandth of a degree.'],
  src: 'ICRU Report 85; ICRP 103; SI Brochure',
  ctrl: [['E', 'الطاقة الممتصة', 'Energy deposited', 0.001, 100, 0.001, 1, 'J'],
         ['m', 'كتلة الجسم', 'Body mass', 1, 100, 1, 70, 'kg']],
  calc(v) {
    var D = v.E / v.m;
    return {
      tiles: [['الجرعة', 'Dose', D, 'Gy', 4],
              ['بالراد', 'In rad', D * 100, 'rad', 2],
              ['ملي غراي', 'Milligray', D * 1000, 'mGy', 2]],
      plot: {
        xr: [0, 10], yr: [0, 10],
        xl: ['الطاقة الممتصة', 'Energy deposited'], xu: 'J',
        yl: ['الجرعة', 'Dose'], yu: 'Gy',
        curves: [{ pts: LAB.series(0, 10, 100, function (e) { return e / v.m; }), color: '#f5b93b' }],
        hlines: [{ y: 1, label: ['حد الطوارئ', 'emergency limit'], color: '#fb7185' }, { y: 4, label: ['قاتلة', 'lethal'], color: '#fb7185' }],
        marks: [{ x: v.E, y: D, label: ['هنا', 'here'], val: D.toFixed(3) + ' Gy' }]
      }
    };
  }
});
