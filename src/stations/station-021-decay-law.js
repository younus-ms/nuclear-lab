/* محطة 21 — قانون الاضمحلال الأسي */
LAB.add({
  g: 'decay', id: 'decay-law',
  t: ['قانون الاضمحلال', 'Decay law'],
  idea: ['كل نواة غير مستقرة لها احتمال ثابت أن تضمحل في الثانية، ومن هذا الاحتمال وحده يخرج المنحنى الأسي.',
         'Every unstable nucleus has a fixed probability per second of decaying, and the exponential curve follows from that probability alone.'],
  eq: 'N(t) = N₀·e^(−λt)   ·   λ = ln2 / T½',
  simp: ['عينة كبيرة بما يكفي ليصبح الاحتمال إحصائياً سلساً؛ عينة من عشر ذرات تتذبذب ولا تتبع المنحنى.',
         'A sample large enough for the probability to average out; ten atoms would jitter and not follow the curve.'],
  take: ['بعد عشرة أعمار نصفية يبقى أقل من 0.1 بالمئة، ولا تصل العينة إلى الصفر أبداً.',
         'After ten half-lives less than 0.1 percent remains, and the sample never reaches zero.'],
  src: 'Rutherford & Soddy (1902); Krane §6.1; NNDC',
  ctrl: [['t', 'الزمن بأعمار نصفية', 'Time in half-lives', 0, 10, 0.1, 3]],
  calc(v) {
    var f = Math.pow(0.5, v.t);
    return {
      tiles: [['المتبقي', 'Remaining', f * 100, '%', 3],
              ['المضمحل', 'Decayed', (1 - f) * 100, '%', 2],
              ['النشاط النسبي', 'Relative activity', f, '×', 4]],
      plot: {
        xr: [0, 10], yr: [0, 1.05],
        xl: ['الزمن', 'Time'], xu: 'T½',
        yl: ['الكسر المتبقي', 'Fraction remaining'], yu: 'N/N₀',
        curves: [{ pts: LAB.series(0, 10, 100, function (x) { return Math.pow(0.5, x); }), color: '#7ef0c0' }],
        hlines: [{ y: 0.5, label: ['نصف', 'half'], color: '#3b4a6b' }],
        marks: [{ x: v.t, y: f, label: ['هنا', 'here'], val: (f * 100).toFixed(2) + '%' }]
      }
    };
  }
});
