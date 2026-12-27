/* محطة 6 — مبدأ عدم اليقين */
LAB.add({
  g: 'atom', id: 'uncertainty',
  t: ['مبدأ عدم اليقين', 'Uncertainty principle'],
  idea: ['كلما حصرت جسيماً في مساحة أضيق، زاد عدم اليقين في زخمه، ولا يمكن أن يصبح الاثنان صفراً معاً.',
         'The tighter you confine a particle, the more uncertain its momentum becomes; the two cannot both be zero.'],
  eq: 'Δx·Δp ≥ ħ/2   ·   ħ = 1.054571817e-34 J·s',
  simp: ['الحد الأدنى فقط (تساوٍ)، وأفضل حالة هي الحالة الأساسية، بلا حرارة ولا اضطراب خارجي.',
         'The lower bound only (equality), the best case being the ground state, with no heat and no external disturbance.'],
  take: ['حصر إلكترون في 1 بيكومتر يفرض سرعة انتشار لا تقل عن 0.055 من سرعة الضوء.',
         'Confining an electron to 1 pm forces a momentum spread of at least 0.055 c.'],
  src: 'Heisenberg (1927); CODATA 2018; Griffiths, Introduction to Quantum Mechanics §3.4',
  ctrl: [['dx', 'عرض الحصر Δx', 'Confinement Δx', 0.01, 100, 0.01, 1]],
  calc(v) {
    var C = LAB.C, dx = v.dx * 1e-12;
    var dp = C.hbar / (2 * dx);
    var dv = dp / C.me / C.c;
    return {
      tiles: [['عدم يقين الزخم', 'Momentum spread', dp * C.c / (1e3 * C.e), 'keV/c', 3],
              ['عدم يقين السرعة', 'Speed spread', dv, 'c', 5],
              ['حد الطاقة الحركية', 'Minimum kinetic energy', dp * dp / (2 * C.me) / C.e, 'eV', 2]],
      plot: {
        xr: [0.01, 100], yr: [1e-3, 1e3], xlog: true, ylog: true,
        xl: ['عرض الحصر', 'Confinement width'], xu: 'pm',
        yl: ['عدم يقين الزخم', 'Momentum spread'], yu: 'keV/c',
        curves: [{ pts: LAB.seriesLog(0.01, 100, 140, function (x) { return C.hbar / (2 * x * 1e-12) * C.c / (1e3 * C.e); }), color: '#c084fc' }],
        marks: [{ x: v.dx, y: dp * C.c / (1e3 * C.e), label: ['هنا', 'here'], val: LAB.sci(dp * C.c / (1e3 * C.e)) + ' keV/c' }]
      }
    };
  }
});
