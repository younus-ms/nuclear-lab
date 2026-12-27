/* محطة 13 — منحنى طاقة الربط لكل نوية */
LAB.add({
  g: 'nucl', id: 'binding-curve',
  t: ['منحنى طاقة الربط', 'Binding energy curve'],
  idea: ['طاقة الربط لكل نوية ترتفع بسرعة ثم تستقر حول 8 ميغا إلكترون فولت، وقمتها عند الحديد والنيكل. هذا المنحنى يحكم الانشطار والاندماج معاً.',
         'Binding energy per nucleon climbs steeply and then flattens near 8 MeV, peaking around iron and nickel. That curve decides both fission and fusion.'],
  eq: 'B(A,Z) = a_V·A − a_S·A^(2/3) − a_C·Z²/A^(1/3) − a_A·(A−2Z)²/A + δ(A)',
  simp: ['صيغة نصف تجريبية من خمسة حدود، تعطي المنحنى العام لا كل نظير بدقة؛ الفروق الفردية تحتاج كتلاً مقاسة.',
         'A five-term semi-empirical formula giving the overall curve rather than each nuclide precisely; individual values need measured masses.'],
  take: ['كل انشطار لليورانيوم يقترب من القمة فيطلق نحو 200 ميغا إلكترون فولت، وكل اندماج للهيدروجين يصعد نحوها فيطلق أكثر لكل كيلوغرام.',
         'Fission of uranium climbs toward the peak and releases about 200 MeV; fusing hydrogen climbs toward it and releases more per kilogram.'],
  src: 'Bethe & Weizsäcker (1935); AME2020; Krane §3.3, Fig. 3.3',
  ctrl: [['A', 'العدد الكتلي A', 'Mass number A', 1, 250, 1, 56]],
  calc(v) {
    var A = v.A;
    var Z = Math.round(A / (2 + 0.0155 * Math.pow(A, 2 / 3)));
    Z = Math.max(0, Math.min(A, Z));
    var B = LAB.semf(A, Z);
    return {
      tiles: [['طاقة الربط لكل نوية', 'Binding energy per nucleon', B / A, 'MeV', 2],
              ['طاقة الربط الكلية', 'Total binding energy', B, 'MeV', 0],
              ['العدد الذري الأكثر استقراراً', 'Most stable Z for this A', Z, '', 0]],
      plot: {
        xr: [0, 250], yr: [0, 9.5],
        xl: ['العدد الكتلي', 'Mass number'], xu: 'A',
        yl: ['طاقة الربط لكل نوية', 'Binding energy per nucleon'], yu: 'MeV',
        curves: [{ pts: LAB.series(2, 250, 200, function (a) {
          var z = Math.max(0, Math.min(a, Math.round(a / (2 + 0.0155 * Math.pow(a, 2 / 3)))));
          return LAB.semf(a, z) / a;
        }), color: '#f5b93b' }],
        marks: [{ x: A, y: B / A, label: ['هنا', 'here'], val: (B / A).toFixed(2) + ' MeV' }],
        hlines: [{ y: 8.79, label: ['قمة الحديد', 'iron peak'], color: '#7ef0c0' }]
      }
    };
  }
});
