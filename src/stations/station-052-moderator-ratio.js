/* محطة 52 — قدرة التهدئة ونسبة التهدئة */
LAB.add({
  g: 'mod', id: 'moderator-ratio',
  t: ['قدرة التهدئة', 'Moderating power'],
  idea: ['المهدئ الجيد يفقد النيوترون طاقة كبيرة في كل تصادم ويحتوي نوى كثيرة، ولا يمتص النيوترون في الطريق.',
         'A good moderator takes a lot of energy per collision, packs many nuclei and does not absorb the neutron on the way.'],
  eq: 'MP = ξ·Σ_s   ·   SR = ξ·Σ_s/Σ_a',
  simp: ['قيم مقاطع عرضية عند 0.025 إلكترون فولت فقط؛ المقطع يتغير مع الطاقة، والحساب الحقيقي يدمج على الطيف كله.',
         'Cross sections at 0.025 eV only; they vary with energy and a real calculation integrates over the whole spectrum.'],
  take: ['الماء الثقيل أفضل من الماء العادي بنحو 70 مرة في نسبة التهدئة، ولهذا يعمل بماء طبيعي.',
         'Heavy water beats light water by about 70 times in moderating ratio, which is why it can run on natural uranium.'],
  src: 'Lamarsh & Baratta, Table 6.3; Duderstadt & Hamilton ch.2',
  ctrl: [['mat', 'المهدئ', 'Moderator', 0, 0, 0, 1, '', [
    [1, 'ماء عادي', 'light water'], [2, 'ماء ثقيل', 'heavy water'], [3, 'جرافيت', 'graphite'], [4, 'بيريليوم', 'beryllium']]]],
  calc(v) {
    var T = { 1: [0.92, 1.47, 0.022, 1.8], 2: [0.509, 0.44, 0.00093, 0.085],
              3: [0.158, 0.077, 0.0035, 0.17], 4: [0.207, 0.16, 0.0013, 0.35] };
    var m = T[v.mat], mp = m[0] * m[1], sr = mp / m[2];
    return {
      tiles: [['قدرة التهدئة', 'Moderating power', mp, '1/cm', 3],
              ['نسبة التهدئة', 'Moderating ratio', sr, '', 0],
              ['الامتصاص Σa', 'Absorption Σa', m[2], '1/cm', 5]],
      draw: function (ctx, W, H, lang) {
        var items = [
          { v: 72, label: ['ماء عادي', 'light water'], color: '#8fd3f4' },
          { v: 5050, label: ['ماء ثقيل', 'heavy water'], color: '#7ef0c0' },
          { v: 7.1, label: ['جرافيت', 'graphite'], color: '#f5b93b' },
          { v: 25.5, label: ['بيريليوم', 'beryllium'], color: '#c084fc' }
        ];
        var max = 5050;
        items.forEach(function (it, i) {
          var y = 46 + i * 50;
          var w = Math.max(2, it.v / max * (W - 240));
          L.rect(ctx, 170, y, w, 24, it.color);
          L.mix(ctx, 162, y + 17, [(lang === 'ar') ? it.label[0] : it.label[1]], { align: 'right', size: 11.5, color: L.DIM });
          L.text(ctx, 180 + w, y + 17, LAB.fmt(it.v, 0), lang, 'left', { size: 10.5, color: L.INK });
        });
        L.mix(ctx, 60, H - 30, [lang === 'ar' ? 'نسبة التهدئة' : 'moderating ratio', LAB.fmt(sr, 0)], { size: 13, color: L.INK });
        L.caption(ctx, W, [['مقارنة المهدئات'], ['moderator comparison']], lang);
      }
    };
  }
});
