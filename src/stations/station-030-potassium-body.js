/* محطة 30 — البوتاسيوم-40 في الجسم */
LAB.add({
  g: 'decay', id: 'potassium-body',
  t: ['البوتاسيوم في الجسم', 'Potassium-40 in the body'],
  idea: ['كل جسم بشري مشع قليلاً بسبب البوتاسيوم-40 الطبيعي، وهو المصدر الأكبر للجرعة الداخلية عند معظم الناس.',
         'Every human body is slightly radioactive from natural potassium-40, the largest internal dose source for most people.'],
  eq: 'A = (m_K·0.000117/M₄₀)·N_A·ln2/T½   ·   T½ = 1.25e9 y',
  simp: ['البوتاسيوم موزّع بانتظام ونسبته الطبيعية ثابتة؛ التوازن في الجسم يعتمد على التغذية والكلى ولا يتراكم.',
         'Potassium spread evenly at the natural abundance; body balance depends on diet and kidneys and does not accumulate.'],
  take: ['شخص وزنه 70 كيلوغراماً فيه نحو 4400 بيكريل من البوتاسيوم-40، أي 140 غراماً من البوتاسيوم.',
         'A 70 kg adult carries about 4,400 becquerels of potassium-40, from roughly 140 grams of potassium.'],
  src: 'ICRP 89; UNSCEAR 2000 Report, Annex B; NNDC',
  ctrl: [['mK', 'بوتاسيوم الجسم', 'Body potassium', 50, 300, 5, 140, 'g']],
  calc(v) {
    var N = v.mK * 0.000117 / 39.963998 * LAB.C.NA;
    var lam = Math.LN2 / (1.25e9 * 3.15576e7);
    var A = lam * N;
    return {
      tiles: [['نشاط الجسم', 'Body activity', A, 'Bq', 0],
              ['اضمحلال في اليوم', 'Decays per day', A * 86400, '', 'sci'],
              ['ذرات بوتاسيوم-40', 'K-40 atoms', N, '', 'sci']],
      plot: {
        xr: [50, 300], yr: [0, 10000],
        xl: ['بوتاسيوم الجسم', 'Body potassium'], xu: 'g',
        yl: ['النشاط', 'Activity'], yu: 'Bq',
        curves: [{ pts: LAB.series(50, 300, 100, function (m) { return m * 0.000117 / 39.963998 * LAB.C.NA * Math.LN2 / (1.25e9 * 3.15576e7); }), color: '#7ef0c0' }],
        marks: [{ x: v.mK, y: A, label: ['هنا', 'here'], val: A.toFixed(0) + ' Bq' }]
      }
    };
  }
});
