/* محطة 65 — طاقة الاندماج لكل كيلوغرام */
LAB.add({
  g: 'fuse', id: 'fusion-energy-density',
  t: ['طاقة الاندماج لكل كيلوغرام', 'Fusion energy per kilogram'],
  idea: ['الاندماج يعطي طاقة أكبر لكل كيلوغرام من الانشطار، لأن كل كيلوغرام من الوقود يمر بتفاعلات أكثر بكثير.',
         'Fusion yields more energy per kilogram than fission, because each kilogram of fuel goes through far more reactions.'],
  eq: 'e = Q/(m_D+m_T)   ·   17.59 MeV / 5 u = 3.4e14 J/kg',
  simp: ['الوقود كله يحترق بالكامل؛ في الواقع يحترق جزء صغير فقط من الوقود في كل مرة، والباقي يخرج مع العادم.',
         'Complete burn of all fuel; in reality only a small fraction burns each pass and the rest leaves with the exhaust.'],
  take: ['الاندماج يعطي أربعة أضعاف الانشطار لكل كيلوغرام، و10 ملايين ضعف الفحم.',
         'Fusion gives four times fission per kilogram, and ten million times coal.'],
  src: 'NNDC Q-values; IAEA; Bosch & Hale (1992)',
  ctrl: [['m', 'كتلة الوقود', 'Fuel mass', 0.001, 100, 0.001, 1, 'kg']],
  calc(v) {
    var e = 17.59 * 1e6 * LAB.C.e / (5 * LAB.C.u);
    var E = e * v.m;
    return {
      tiles: [['الطاقة', 'Energy', E / 1e12, 'TJ', 1],
              ['مكافئ فحم', 'Coal equivalent', E / 24e6, 't', 0],
              ['الطاقة النوعية', 'Specific energy', e / 1e12, 'TJ/kg', 3]],
      draw: function (ctx, W, H, lang) {
        var items = [
          { v: e / 1e12, label: ['اندماج', 'fusion'], color: '#7ef0c0' },
          { v: 82.0, label: ['انشطار', 'fission'], color: '#f5b93b' },
          { v: 0.024, label: ['فحم', 'coal'], color: '#8fd3f4' },
          { v: 0.000044, label: ['بنزين', 'petrol'], color: '#c084fc' }
        ];
        items.forEach(function (it, i) {
          var y = 46 + i * 52;
          var w = Math.max(2, Math.log10(it.v / 0.00004 + 1) / Math.log10(340 / 0.00004) * (W - 240));
          L.rect(ctx, 160, y, w, 24, it.color);
          L.mix(ctx, 152, y + 17, [(lang === 'ar') ? it.label[0] : it.label[1]], { align: 'right', size: 11.5, color: L.DIM });
          L.text(ctx, 170 + w, y + 17, LAB.sci(it.v) + ' TJ/kg', lang, 'left', { size: 10.5, color: L.INK });
        });
        L.caption(ctx, W, [['طاقة لكل كيلوغرام'], ['energy per kilogram']], lang);
      }
    };
  }
});
