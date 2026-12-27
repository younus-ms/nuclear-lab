/* محطة 35 — ميزانية الجرعة السنوية */
LAB.add({
  g: 'dose', id: 'background-budget',
  t: ['ميزانية الجرعة السنوية', 'Annual dose budget'],
  idea: ['معظم جرعة الإنسان من مصادر طبيعية، وأكبرها غاز الرادون في البيوت لا المستشفيات ولا المفاعلات.',
         'Most of a person dose comes from natural sources, and the largest single item is radon in homes, not hospitals or reactors.'],
  eq: 'E_total = Σ E_i   ·   متوسط عالمي ≈ 3.0 mSv/y (منها 1.26 رادون)',
  simp: ['متوسطات عالمية من تقارير الأمم المتحدة العلمية؛ الجرعة الفعلية تختلف كثيراً بالمنطقة والارتفاع ونوع المسكن والعمل.',
         'World averages from UNSCEAR; real dose varies widely with region, altitude, dwelling and occupation.'],
  take: ['الرادون وحده نحو 42 بالمئة من الجرعة، والخلفية الطبيعية كلها نحو 80 بالمئة.',
         'Radon alone is about 42 percent of the dose, and all natural background about 80 percent.'],
  src: 'UNSCEAR 2008 Report, Annex B, Table 1; ICRP 103',
  ctrl: [['scans', 'أشعة تشخيصية في السنة', 'Diagnostic scans per year', 0, 10, 1, 0]],
  calc(v) {
    var items = [
      { k: 'radon', ar: 'رادون', en: 'radon', v: 1.26 },
      { k: 'medical', ar: 'طبي', en: 'medical', v: 0.6 + v.scans * 1.5 },
      { k: 'terrestrial', ar: 'أرضي', en: 'terrestrial', v: 0.48 },
      { k: 'cosmic', ar: 'كوني', en: 'cosmic', v: 0.39 },
      { k: 'food', ar: 'غذاء', en: 'food', v: 0.29 }
    ];
    var tot = items.reduce(function (a, b) { return a + b.v; }, 0);
    return {
      tiles: [['المجموع السنوي', 'Annual total', tot, 'mSv', 2],
              ['نصيب الرادون', 'Radon share', items[0].v / tot * 100, '%', 1],
              ['سنوات إلى 100 ملي سيفرت', 'Years to 100 mSv', 100 / tot, 'y', 1]],
      draw: function (ctx, W, H, lang) {
        var y = 40;
        items.forEach(function (it) {
          var w = it.v / tot * (W - 240);
          L.rect(ctx, 170, y, Math.max(2, w), 26, it.k === 'radon' ? '#fb7185' : it.k === 'medical' ? '#f5b93b' : '#7aa7d8');
          L.mix(ctx, 162, y + 18, [(lang === 'ar') ? it.ar : it.en], { align: 'right', size: 11.5, color: L.DIM });
          L.text(ctx, 178 + w, y + 18, it.v.toFixed(2) + ' mSv', lang, 'left', { size: 10.5, color: L.INK });
          y += 42;
        });
        L.mix(ctx, 60, H - 26, [lang === 'ar' ? 'المجموع' : 'total', tot.toFixed(2), 'mSv/y'], { size: 13, color: '#7ef0c0' });
        L.caption(ctx, W, [['متوسطات عالمية'], ['world averages']], lang);
      }
    };
  }
});
