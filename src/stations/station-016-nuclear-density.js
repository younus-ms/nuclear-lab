/* محطة 16 — كثافة النواة */
LAB.add({
  g: 'nucl', id: 'nuclear-density',
  t: ['كثافة النواة', 'Nuclear density'],
  idea: ['كل نوية تشغل الحجم نفسه تقريباً في أي نواة، فكثافة المادة النووية واحدة من الهيدروجين إلى اليورانيوم.',
         'Every nucleon takes about the same volume in any nucleus, so nuclear matter has one density from hydrogen to uranium.'],
  eq: 'ρ = A·m_u / (4/3·π·R³)   ·   R = 1.2·A^(1/3) fm',
  simp: ['نواة كرة متجانسة؛ الكثافة في الحقيقة تنخفض تدريجياً عند السطح على مدى نحو 2.5 فيمتومتر.',
         'A uniform sphere; the real density falls gradually at the surface over about 2.5 fm.'],
  take: ['ملعقة صغيرة من المادة النووية تزن نحو مليار طن، أي 2.3×10¹⁷ كيلوغرام للمتر المكعب.',
         'A teaspoon of nuclear matter weighs about a billion tonnes, some 2.3×10¹⁷ kg per cubic metre.'],
  src: 'Krane §3.1; Hofstadter (1956); AME2020',
  ctrl: [['A', 'العدد الكتلي A', 'Mass number A', 1, 250, 1, 238]],
  calc(v) {
    var R = 1.2 * Math.pow(v.A, 1 / 3) * 1e-15;
    var vol = 4 / 3 * Math.PI * R * R * R;
    var rho = v.A * LAB.C.u / vol;
    return {
      tiles: [['الكثافة', 'Density', rho, 'kg/m³', 'sci'],
              ['نصف القطر', 'Radius', R * 1e15, 'fm', 2],
              ['كتلة النواة', 'Nucleus mass', v.A * LAB.C.u, 'kg', 'sci']],
      draw: function (ctx, W, H, lang) {
        var items = [
          { v: rho, label: ['النواة', 'nucleus'], color: '#f5b93b' },
          { v: 22590, label: ['الأوزميوم', 'osmium'], color: '#7aa7d8' },
          { v: 11340, label: ['الرصاص', 'lead'], color: '#7aa7d8' },
          { v: 1000, label: ['الماء', 'water'], color: '#8fd3f4' }
        ];
        var max = Math.max.apply(null, items.map(function (i) { return i.v; }));
        items.forEach(function (it, i) {
          var y = 50 + i * 52;
          var w = Math.max(2, it.v / max * (W - 220));
          L.rect(ctx, 150, y, w, 22, it.color);
          L.mix(ctx, 142, y + 16, [lang === 'ar' ? it.label[0] : it.label[1]], { align: 'right', size: 11.5, color: L.DIM });
          L.text(ctx, 156 + w, y + 16, LAB.sci(it.v) + ' kg/m³', lang, 'left', { size: 10.5, color: L.INK });
        });
        L.caption(ctx, W, [['مقياس لوغاريتمي بصرياً'], ['visual scale, not to scale']], lang);
      }
    };
  }
});
