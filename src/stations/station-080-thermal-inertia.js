/* محطة 80 — القصور الحراري للقلب */
LAB.add({
  g: 'heat', id: 'thermal-inertia',
  t: ['القصور الحراري', 'Thermal inertia'],
  idea: ['القلب كتلة حديد ووقود وماء ثقيلة جداً، فتحتاج وقتاً طويلاً لتسخن أو تبرد، وهذا الوقت نفسه هو هامش الأمان.',
         'A core is a very heavy mass of steel, fuel and water, so it takes a long time to heat or cool, and that time is itself a safety margin.'],
  eq: 't = m·c_p·ΔT/P',
  simp: ['سعة حرارية متوسطة ثابتة وبلا فقد للحرارة إلى الخارج؛ التبريد الطبيعي والتبخر يغيّران الحساب.',
         'A fixed average heat capacity with no heat lost outside; natural circulation and boiling change the sum.'],
  take: ['قلب بكتلة 100 طن يرفع حرارته 100 درجة في ساعة بقدرة 3.5 ميغاواط، ولهذا لا يبرد فوراً بعد الإطفاء.',
         'A 100 tonne core rises 100 K in an hour at 3.5 MW, which is why it does not cool instantly after shutdown.'],
  src: 'Todreas & Kazimi, Nuclear Systems II; IAEA thermal-hydraulic data',
  ctrl: [['m', 'كتلة القلب', 'Core mass', 50, 500, 10, 100, 't'],
         ['P', 'القدرة', 'Power', 0.5, 50, 0.5, 3.5, 'MW'],
         ['dT', 'فرق الحرارة', 'Temperature rise', 10, 300, 5, 100, 'K']],
  calc(v) {
    var t = v.m * 1000 * 500 * v.dT / (v.P * 1e6);
    return {
      tiles: [['الزمن', 'Time', t / 3600, 'h', 2],
              ['الطاقة اللازمة', 'Energy needed', v.m * 1000 * 500 * v.dT / 1e9, 'GJ', 1],
              ['الحرارة النوعية المستخدمة', 'Heat capacity used', 500, 'J/kg·K', 0]],
      plot: {
        xr: [0.5, 50], yr: [0, 40],
        xl: ['القدرة', 'Power'], xu: 'MW',
        yl: ['الزمن', 'Time'], yu: 'h',
        curves: [{ pts: LAB.series(0.5, 50, 100, function (p) { return v.m * 1000 * 500 * v.dT / (p * 1e6) / 3600; }), color: '#f5b93b' }],
        marks: [{ x: v.P, y: t / 3600, label: ['هنا', 'here'], val: (t / 3600).toFixed(1) + ' h' }]
      }
    };
  }
});
