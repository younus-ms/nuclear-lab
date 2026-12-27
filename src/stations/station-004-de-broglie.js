/* محطة 4 — طول موجة دي بروي للإلكترون */
LAB.add({
  g: 'atom', id: 'de-broglie',
  t: ['طول موجة دي بروي', 'de Broglie wavelength'],
  idea: ['الجسيم المتحرك يسلك كموجة طولها يتناسب عكسياً مع زخمه، ولهذا يظهر الإلكترون حيوداً كالضوء.',
         'A moving particle behaves like a wave whose length falls as its momentum grows, which is why electrons diffract like light.'],
  eq: 'λ = h/p = h/√(2·mₑ·E_k)',
  simp: ['حساب غير نسبي؛ صحيح حتى بضع مئات من الإلكترون فولت، ويخطئ عند الطاقات العالية.',
         'Non-relativistic; good to a few hundred eV and wrong at high energy.'],
  take: ['عند 100 إلكترون فولت يقترب طول الموجة من 0.12 نانومتر، وهو قريب من المسافات بين الذرات في البلورة.',
         'At 100 eV the wavelength is about 0.12 nm, close to the spacing between atoms in a crystal.'],
  src: 'de Broglie (1924); CODATA 2018; Kittel, Introduction to Solid State Physics, ch.2',
  ctrl: [['Ek', 'طاقة الحركة', 'Kinetic energy', 1, 100, 1, 100]],
  calc(v) {
    var C = LAB.C, E = v.Ek * C.e;
    var p = Math.sqrt(2 * C.me * E);
    var lam = C.h / p;
    var vc = Math.sqrt(2 * E / C.me) / C.c;
    return {
      tiles: [['طول الموجة', 'Wavelength', lam * 1e12, 'pm', 2],
              ['الزخم', 'Momentum', p * C.c / (1e3 * C.e), 'keV/c', 2],
              ['السرعة', 'Speed', vc, 'c', 4]],
      plot: {
        xr: [1, 100], yr: [1, 100], xlog: true, ylog: true,
        xl: ['طاقة الحركة', 'Kinetic energy'], xu: 'eV',
        yl: ['طول الموجة', 'Wavelength'], yu: 'pm',
        curves: [{ pts: LAB.seriesLog(1, 100, 120, function (e) { return C.h / Math.sqrt(2 * C.me * e * C.e) * 1e12; }), color: '#8fd3f4' }],
        marks: [{ x: v.Ek, y: lam * 1e12, label: ['هنا', 'here'], val: (lam * 1e12).toFixed(1) + ' pm' }]
      }
    };
  }
});
