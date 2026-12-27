/* محطة 92 — نشاط الوقود المستهلك مع الزمن */
LAB.add({
  g: 'cycle', id: 'spent-fuel-activity',
  t: ['نشاط الوقود مع الزمن', 'Spent fuel activity'],
  idea: ['نشاط الوقود المستهلك ينخفض بسرعة في القرون الأولى ثم يتباطأ حين تبقى النظائر طويلة العمر وحدها.',
         'Spent fuel activity falls quickly over the first centuries and then slows as only the long-lived nuclides remain.'],
  eq: 'A(t) ≈ A₁·t^(−0.2)   (t بالسنوات، بعد سنة تبريد)',
  simp: ['قانون قوة واحدة يلائم القرون الأولى؛ بعد آلاف السنين تحتاج مساهمة النظائر الطويلة بشكل منفصل.',
         'A single power law fits the first centuries; after thousands of years the long-lived nuclides need separate treatment.'],
  take: ['بعد 1000 سنة يبقى ربع النشاط الذي كان بعد سنة واحدة، وبعد 100 ألف سنة يقترب من نشاط خام اليورانيوم.',
         'After 1,000 years a quarter of the one-year activity remains, and after 100,000 years it approaches that of natural uranium ore.'],
  src: 'IAEA radioactive waste classification; NEA radiotoxicity studies; Way & Wigner',
  ctrl: [['y', 'الزمن بعد الخروج', 'Time since discharge', 1, 100000, 1, 100, 'y']],
  calc(v) {
    var rel = Math.pow(v.y, -0.2);
    return {
      tiles: [['النشاط النسبي', 'Relative activity', rel * 100, '%', 1],
              ['مقارنة بسنة', 'Compared to one year', rel, '×', 3],
              ['لوغاريتم النشاط', 'Activity index', -Math.log10(rel), '', 2]],
      plot: {
        xr: [1, 100000], yr: [1e-3, 2], xlog: true, ylog: true,
        xl: ['الزمن', 'Time'], xu: 'y',
        yl: ['النشاط النسبي', 'Relative activity'], yu: '',
        curves: [{ pts: LAB.seriesLog(1, 100000, 140, function (y) { return Math.pow(y, -0.2); }), color: '#c084fc' }],
        vlines: [{ x: 1000, label: ['ألف سنة', '1,000 y'], color: '#3b4a6b' }],
        marks: [{ x: v.y, y: rel, label: ['هنا', 'here'], val: (rel * 100).toFixed(1) + '%' }]
      }
    };
  }
});
