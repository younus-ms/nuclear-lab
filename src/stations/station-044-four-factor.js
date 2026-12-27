/* محطة 44 — معادلة العوامل الأربعة */
LAB.add({
  g: 'fiss', id: 'four-factor',
  t: ['العوامل الأربعة', 'Four-factor formula'],
  idea: ['التكاثر في شبكة لا نهائية هو حصيلة أربعة أرقام: نيوترونات لكل امتصاص، واستغلال حراري، وفرار من الرنين، وسرعة انشطار.',
         'Infinite-lattice multiplication is the product of four numbers: neutrons per absorption, thermal utilisation, resonance escape and fast fission factor.'],
  eq: 'k∞ = η·f·p·ε',
  simp: ['شبكة لا نهائية بلا تسرب؛ المقطع العرضي يمثل بمتوسط واحد لكل منطقة، ويُهمل استنفاد الوقود وتغيّر الطيف.',
         'An infinite lattice with no leakage; each region is one averaged cross section, ignoring fuel depletion and spectral shifts.'],
  take: ['شبكة بـ 1.65 و0.85 و0.75 و1.05 تعطي 1.11، وهو فائض صغير يكفي مفاعلاً حقيقياً بعد خصم التسرب.',
         'A lattice at 1.65, 0.85, 0.75 and 1.05 gives 1.11, a small surplus that covers a real reactor after leakage.'],
  src: 'Lamarsh & Baratta ch.6; infinite lattice theory; IAEA reactor physics handbook',
  ctrl: [['eta', 'η نيوترونات لكل امتصاص', 'η neutrons per absorption', 1, 2.5, 0.01, 1.65],
         ['f', 'f الاستغلال الحراري', 'f thermal utilisation', 0.5, 1, 0.01, 0.85],
         ['p', 'p الفرار من الرنين', 'p resonance escape', 0.4, 1, 0.01, 0.75],
         ['eps', 'ε انشطار سريع', 'ε fast fission', 1, 1.3, 0.01, 1.05]],
  calc(v) {
    var k = v.eta * v.f * v.p * v.eps;
    return {
      tiles: [['k اللانهائي', 'Infinite k', k, '', 3],
              ['التفاعلية', 'Reactivity', (k - 1) / k * 100, '%', 2],
              ['الفائض', 'Surplus', (k - 1) * 100, '%', 1]],
      draw: function (ctx, W, H, lang) {
        var items = [
          { v: v.eta, label: ['η', 'η'], color: '#f5b93b' },
          { v: v.f, label: ['f', 'f'], color: '#7ef0c0' },
          { v: v.p, label: ['p', 'p'], color: '#8fd3f4' },
          { v: v.eps, label: ['ε', 'ε'], color: '#c084fc' }
        ];
        L.bars(ctx, { x: 60, y: 46, w: W - 100, h: H - 130 }, { items: items, base: 0, yl: ['القيمة', 'value'] }, lang);
        L.mix(ctx, 60, H - 26, [lang === 'ar' ? 'حاصل الضرب' : 'product', k.toFixed(3), k > 1 ? (lang === 'ar' ? 'فوق الحرجية' : 'supercritical') : (lang === 'ar' ? 'تحت الحرجية' : 'subcritical')], { size: 13, color: k > 1 ? '#7ef0c0' : '#fb7185' });
        L.caption(ctx, W, [['k∞ = η·f·p·ε'], ['k∞ = η·f·p·ε']], lang);
      }
    };
  }
});
