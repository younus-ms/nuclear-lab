/* محطة 84 — ضغط الاحتواء */
LAB.add({
  g: 'safety', id: 'containment-pressure',
  t: ['ضغط الاحتواء', 'Containment pressure'],
  idea: ['البخار والحرارة المنطلقة داخل الاحتواء يرفعان الضغط، والاحتواء مصمم لتحمله فيبقى النشاط الإشعاعي داخله.',
         'Steam and heat released inside containment raise the pressure, and containment is built to take it so radioactivity stays inside.'],
  eq: 'P₂ = P₁·T₂/T₁   ·   ΔT = Q/(m·c_p)',
  simp: ['غاز مثالي في حجم ثابت بلا تكاثف ولا رشاشات؛ أنظمة الرش والثلج تخفض الضغط الفعلي بسرعة.',
         'An ideal gas at fixed volume with no condensation or sprays; real spray and ice systems lower the pressure quickly.'],
  take: ['100 غيغاجول في 50 ألف متر مكعب ترفع الحرارة 1660 درجة والضغط إلى 6.6 بار، فوق تصميم كثير من المباني.',
         '100 GJ in 50,000 cubic metres raises temperature 1,660 K and pressure to 6.6 bar, above many containment designs.'],
  src: 'US NRC NUREG-0800 containment design; IAEA SSR-2/1',
  ctrl: [['Q', 'الطاقة المنطلقة', 'Energy released', 1, 500, 1, 100, 'GJ'],
         ['V', 'حجم الاحتواء', 'Containment volume', 10000, 100000, 1000, 50000, 'm³']],
  calc(v) {
    var m = v.V * 1.2, dT = v.Q * 1e9 / (m * 1005);
    var T1 = 300, T2 = T1 + dT, P2 = 1.013 * T2 / T1;
    return {
      tiles: [['الضغط النهائي', 'Final pressure', P2, 'bar', 2],
              ['ارتفاع الحرارة', 'Temperature rise', dT, 'K', 0],
              ['الهامش إلى 4 بار', 'Margin to 4 bar', P2 < 4 ? (4 - P2) / 4 * 100 : 0, '%', 0]],
      plot: {
        xr: [1, 500], yr: [0, 12],
        xl: ['الطاقة المنطلقة', 'Energy released'], xu: 'GJ',
        yl: ['الضغط', 'Pressure'], yu: 'bar',
        curves: [{ pts: LAB.series(1, 500, 100, function (q) { return 1.013 * (300 + q * 1e9 / (v.V * 1.2 * 1005)) / 300; }), color: '#fb7185' }],
        hlines: [{ y: 4, label: ['تصميم شائع', 'typical design'], color: '#f5b93b' }],
        marks: [{ x: v.Q, y: P2, label: ['هنا', 'here'], val: P2.toFixed(2) + ' bar' }]
      }
    };
  }
});
