/* محطة 95 — المخلفات والميزان الكتلي */
LAB.add({
  g: 'cycle', id: 'tails',
  t: ['المخلفات والميزان الكتلي', 'Tails and mass balance'],
  idea: ['في التخصيب لا يذهب كل اليورانيوم إلى المنتج: جزء يخرج مخلفات بنسبة أقل. كلما خفضت نسبة المخلفات زادت كلفة الوقود الطبيعي.',
         'Enrichment does not send all uranium to product: part leaves as tails at a lower assay. The lower the tails, the more natural feed it costs.'],
  eq: 'F = P·(x_p−x_w)/(x_f−x_w)   ·   W = F − P',
  simp: ['ميزان كتلي مثالي بلا فقد في المحطات؛ المحطات الحقيقية تفقد نسبة صغيرة وتحتاج كتلة أكبر قليلاً.',
         'An ideal mass balance with no plant losses; real plants lose a small fraction and need slightly more feed.'],
  take: ['خفض المخلفات من 0.3 إلى 0.1 بالمئة يوفر 11 بالمئة من الوقود الطبيعي مقابل عمل فصل أكبر.',
         'Dropping tails from 0.3 to 0.1 percent saves 11 percent of natural feed at the cost of more separative work.'],
  src: 'IAEA Nuclear Energy Series NF-T-4.1; World Nuclear Association enrichment',
  ctrl: [['xp', 'تخصيب المنتج', 'Product assay', 2, 20, 0.1, 4.5, '%'],
         ['xw', 'تخصيب المخلفات', 'Tails assay', 0.05, 0.5, 0.01, 0.25, '%']],
  calc(v) {
    var xf = 0.00711, xp = v.xp / 100, xw = v.xw / 100;
    var F = (xp - xw) / (xf - xw);
    return {
      tiles: [['الوقود الطبيعي', 'Natural feed', F, 'kg/kg', 2],
              ['المخلفات', 'Tails', F - 1, 'kg/kg', 2],
              ['نسبة الاسترداد', 'Recovery', 1 / F * 100, '%', 1]],
      plot: {
        xr: [0.05, 0.5], yr: [0, 15],
        xl: ['تخصيب المخلفات', 'Tails assay'], xu: '%',
        yl: ['الوقود الطبيعي لكل كغ', 'Feed per kg product'], yu: 'kg',
        curves: [{ pts: LAB.series(0.05, 0.5, 100, function (w) { return (xp - w / 100) / (xf - w / 100); }), color: '#8fd3f4' }],
        marks: [{ x: v.xw, y: F, label: ['هنا', 'here'], val: F.toFixed(2) + ' kg' }]
      }
    };
  }
});
