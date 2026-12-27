/* محطة 55 — الفرار من الرنين */
LAB.add({
  g: 'mod', id: 'resonance-escape',
  t: ['الفرار من الرنين', 'Resonance escape'],
  idea: ['أثناء التبريد يمر النيوترون بطاقات تمتصها نوى اليورانيوم-238 بقوة، وبعضها يُمسك قبل أن يصل إلى الحرارية. p هو احتمال النجاة.',
         'While slowing down, a neutron crosses energies where uranium-238 absorbs strongly, and some are captured before reaching thermal. p is the chance of survival.'],
  eq: 'p = exp(−(N_U/ξ·Σ_s)·I_eff)',
  simp: ['مقطع امتصاص فعّال واحد ومتجانس؛ الحساب الحقيقي يدمج على ملايين خطوط الرنين ويكتفي بمتوسط محسوب.',
         'A single homogenised effective absorption; a real calculation integrates over millions of resonance lines.'],
  take: ['زيادة كثافة الوقود في الشبكة تخفض p بشدة، ولهذا تُباعد قضبان الوقود في الماء لتقليل الإمساك بالرنين.',
         'Packing fuel closer in the lattice cuts p sharply, which is why fuel pins are spaced apart in water.'],
  src: 'Lamarsh & Baratta ch.6; ENDF/B-VIII.0 resonance integrals',
  ctrl: [['r', 'كثافة الوقود النسبية', 'Relative fuel density', 0.2, 3, 0.05, 1]],
  calc(v) {
    var p = Math.exp(-0.36 * v.r);
    return {
      tiles: [['p', 'p', p, '', 3],
              ['نسبة النجاة', 'Survival', p * 100, '%', 1],
              ['المفقود في الرنين', 'Captured in resonances', (1 - p) * 100, '%', 1]],
      plot: {
        xr: [0.2, 3], yr: [0.2, 1],
        xl: ['كثافة الوقود النسبية', 'Relative fuel density'], xu: '',
        yl: ['p', 'p'], yu: '',
        curves: [{ pts: LAB.series(0.2, 3, 100, function (r) { return Math.exp(-0.36 * r); }), color: '#8fd3f4' }],
        marks: [{ x: v.r, y: p, label: ['هنا', 'here'], val: p.toFixed(3) }]
      }
    };
  }
});
