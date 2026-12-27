/* محطة 87 — الاحتماء والجرعة المتجنبة */
LAB.add({
  g: 'safety', id: 'sheltering',
  t: ['الاحتماء', 'Sheltering'],
  idea: ['الجرعة تساوي معدل الجرعة مضروباً في زمن التعرض. البقاء داخل مبنى يخفض المعدل إلى نحو الثلث، والخروج يزيد الزمن في الخارج.',
         'Dose is dose rate times exposure time. Staying inside cuts the rate to about a third, while leaving adds time outdoors.'],
  eq: 'D = Ḋ·t   ·   معامل الاحتماء ≈ 0.3',
  simp: ['معدل جرعة ثابت خلال الفترة؛ في الواقع ينخفض مع اضمحلال المصدر ويقل مع المسافة، ولهذا الجرعة الحقيقية أقل.',
         'A constant dose rate over the period; in reality it falls with source decay and distance, so the real dose is lower.'],
  take: ['ساعة في الخارج بمعدل 10 ملي سيفرت في الساعة تعطي 10، وداخل مبنى 3، والفرق هو ما يشتريه الاحتماء.',
         'An hour outdoors at 10 mSv per hour gives 10, inside a building 3, and that difference is what sheltering buys.'],
  src: 'IAEA GSG-2; ICRP 103; US EPA protective action guides',
  ctrl: [['rate', 'معدل الجرعة', 'Dose rate', 0.1, 50, 0.1, 10, 'mSv/h'],
         ['t', 'مدة التعرض', 'Exposure time', 0.5, 48, 0.5, 6, 'h']],
  calc(v) {
    var d = v.rate * v.t;
    return {
      tiles: [['الجرعة في الخارج', 'Outdoor dose', d, 'mSv', 1],
              ['داخل مبنى', 'Sheltered dose', d * 0.3, 'mSv', 1],
              ['الجرعة المتجنبة', 'Dose avoided', d * 0.7, 'mSv', 1]],
      plot: {
        xr: [0.5, 48], yr: [0, 200],
        xl: ['مدة التعرض', 'Exposure time'], xu: 'h',
        yl: ['الجرعة', 'Dose'], yu: 'mSv',
        legend: true,
        curves: [{ name: ['في الخارج', 'outdoors'], pts: LAB.series(0.5, 48, 100, function (t) { return v.rate * t; }), color: '#fb7185' },
                 { name: ['داخل مبنى', 'sheltered'], pts: LAB.series(0.5, 48, 100, function (t) { return v.rate * t * 0.3; }), color: '#7ef0c0' }],
        hlines: [{ y: 50, label: ['حد الطوارئ', 'emergency limit'], color: '#f5b93b' }],
        marks: [{ x: v.t, y: d, label: ['هنا', 'here'], val: d.toFixed(1) + ' mSv' }]
      }
    };
  }
});
