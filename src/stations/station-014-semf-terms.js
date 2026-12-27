/* محطة 14 — حدود صيغة الكتلة الخمسة */
LAB.add({
  g: 'nucl', id: 'semf-terms',
  t: ['حدود صيغة الكتلة', 'Terms of the mass formula'],
  idea: ['طاقة ربط النواة ميزانية بين ربح الحجم وخسائر السطح والكهرباء وعدم التماثل، ولكل حد سلوكه مع الحجم.',
         'Nuclear binding is a budget between the volume gain and losses from surface, electric repulsion and asymmetry, and each term behaves differently with size.'],
  eq: 'B = a_V·A − a_S·A^(2/3) − a_C·Z²/A^(1/3) − a_A·(A−2Z)²/A + δ',
  simp: ['قيم المعاملات مضبوطة على الكتل المقاسة إجمالاً، وحد الازدواج δ يعتمد على زوجية العددين فقط.',
         'The coefficients are fitted to measured masses overall, and the pairing term δ depends only on the parity of both numbers.'],
  take: ['في النوى الثقيلة يقتطع حد كولوم وحده نحو 25 بالمئة من الربح، وهو ما يجعل الانشطار ممكناً.',
         'In heavy nuclei the Coulomb term alone takes about 25 percent of the gain, which is what makes fission possible.'],
  src: 'Weizsäcker (1935); Krane §3.3; AME2020 fit values',
  ctrl: [['A', 'العدد الكتلي A', 'Mass number A', 20, 250, 1, 238],
         ['Z', 'العدد الذري Z', 'Atomic number Z', 10, 100, 1, 92]],
  calc(v) {
    var Z = Math.min(v.Z, v.A), t = LAB.semfTerms(v.A, Z);
    var tot = t.volume + t.surface + t.coulomb + t.asymmetry + t.pairing;
    return {
      tiles: [['طاقة الربط الكلية', 'Total binding', tot, 'MeV', 0],
              ['لكل نوية', 'Per nucleon', tot / v.A, 'MeV', 2],
              ['حد كولوم', 'Coulomb term', t.coulomb, 'MeV', 0]],
      draw: function (ctx, W, H, lang) {
        var items = [
          { v: t.volume, label: ['حجم', 'volume'], color: '#7ef0c0' },
          { v: t.surface, label: ['سطح', 'surface'], color: '#8fd3f4' },
          { v: t.coulomb, label: ['كولوم', 'coulomb'], color: '#fb7185' },
          { v: t.asymmetry, label: ['تماثل', 'asymmetry'], color: '#c084fc' },
          { v: t.pairing, label: ['ازدواج', 'pairing'], color: '#f5b93b' }
        ];
        L.bars(ctx, { x: 64, y: 46, w: W - 100, h: H - 120 }, { items: items, base: Math.min(0, Math.min.apply(null, items.map(function (i) { return i.v; }))), yl: ['الطاقة', 'energy'] }, lang);
        L.mix(ctx, 64, H - 24, [lang === 'ar' ? 'المجموع' : 'sum', tot.toFixed(0), 'MeV'], { size: 12, color: L.INK });
        L.caption(ctx, W, [['ميزانية طاقة الربط'], ['binding energy budget']], lang);
      }
    };
  }
});
