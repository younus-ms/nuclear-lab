/* محطة 29 — مجموع الاضمحلالات والعمر المتوسط */
LAB.add({
  g: 'decay', id: 'total-decays',
  t: ['مجموع الاضمحلالات', 'Total decays'],
  idea: ['عدد الاضمحلالات حتى زمن ما هو الفرق بين ما بدأت به وما بقي، والعمر المتوسط أطول من عمر النصف بـ 1.44 مرة.',
         'The decays up to a time are the difference between what you started with and what remains, and the mean life is 1.44 times the half-life.'],
  eq: 'N_decayed = N₀·(1 − e^(−λt))   ·   τ = 1/λ = T½/ln2',
  simp: ['عينة نقية بلا نواتج ولا تغذية، وكل اضمحلال يُحسب مرة واحدة.',
         'A pure sample with no daughters or feeding, and every decay counted once.'],
  take: ['في أول عمر نصف يضمحل نصف الذرات فقط، لكن نصف ما سيضمحل أبداً يحدث في أول عمر نصف واحد.',
         'Only half the atoms decay in the first half-life, yet half of all decays that will ever happen occur in that first half-life.'],
  src: 'Krane §6.1; NNDC',
  ctrl: [['t', 'الزمن بأعمار نصفية', 'Time in half-lives', 0, 10, 0.1, 2],
         ['N0', 'عدد الذرات الابتدائي', 'Initial atoms', 1e6, 1e12, 1e6, 1e9]],
  calc(v) {
    var f = 1 - Math.pow(0.5, v.t);
    return {
      tiles: [['الكسر المضمحل', 'Decayed fraction', f * 100, '%', 2],
              ['عدد الاضمحلالات', 'Number of decays', v.N0 * f, '', 'sci'],
              ['العمر المتوسط', 'Mean life', 1 / Math.LN2, 'T½', 3]],
      plot: {
        xr: [0, 10], yr: [0, 1.05],
        xl: ['الزمن', 'Time'], xu: 'T½',
        yl: ['الكسر المضمحل', 'Decayed fraction'], yu: '',
        curves: [{ pts: LAB.series(0, 10, 100, function (t) { return 1 - Math.pow(0.5, t); }), color: '#7ef0c0' }],
        marks: [{ x: v.t, y: f, label: ['هنا', 'here'], val: (f * 100).toFixed(1) + '%' }]
      }
    };
  }
});
