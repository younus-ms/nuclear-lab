/* محطة 49 — قيم قضبان التحكم */
LAB.add({
  g: 'fiss', id: 'control-rods',
  t: ['قضبان التحكم', 'Control rod worth'],
  idea: ['قضيب التحكم يمتص النيوترونات، وقيمته ليست خطية مع الإدخال: قيمته أعلى في الوسط لأن النيوترونات هناك أكثر.',
         'A control rod absorbs neutrons, and its worth is not linear with insertion: it is highest in the middle where the flux peaks.'],
  eq: 'W(x) = W_total·(x − sin(2πx)/(2π))   ·   x = كسر الإدخال',
  simp: ['شبكة أسطوانية متجانسة وفيض جيبي؛ في مفاعل حقيقي تتفاعل القضبان مع بعضها ويقل أثر كل قضيب عند إدخال الباقي.',
         'A homogeneous cylinder with a sine flux; in a real core rods shadow each other and each is worth less as others insert.'],
  take: ['إدخال النصف يعطي نصف القيمة الكلية بالضبط، أما إدخال الربع فيعطي 18 بالمئة فقط.',
         'Half insertion gives exactly half the total worth, while a quarter gives only 18 percent.'],
  src: 'Lamarsh & Baratta ch.7; Duderstadt & Hamilton ch.10',
  ctrl: [['x', 'نسبة الإدخال', 'Insertion fraction', 0, 1, 0.01, 0.5],
         ['W', 'القيمة الكلية', 'Total worth', 1000, 8000, 100, 3000, 'pcm']],
  calc(v) {
    var f = v.x - Math.sin(2 * Math.PI * v.x) / (2 * Math.PI);
    return {
      tiles: [['القيمة المدخلة', 'Inserted worth', v.W * f, 'pcm', 0],
              ['المتبقي من القيمة', 'Remaining worth', v.W * (1 - f), 'pcm', 0],
              ['تغيّر k', 'Change in k', -v.W * f * 1e-5, '', 4]],
      plot: {
        xr: [0, 1], yr: [0, 1.05],
        xl: ['نسبة الإدخال', 'Insertion fraction'], xu: 'x',
        yl: ['القيمة النسبية', 'Fraction of total worth'], yu: '',
        curves: [{ pts: LAB.series(0, 1, 100, function (x) { return x - Math.sin(2 * Math.PI * x) / (2 * Math.PI); }), color: '#8fd3f4' }],
        marks: [{ x: v.x, y: f, label: ['هنا', 'here'], val: (f * 100).toFixed(1) + '%' }]
      }
    };
  }
});
