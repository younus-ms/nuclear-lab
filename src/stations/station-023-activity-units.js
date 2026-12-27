/* محطة 23 — وحدات النشاط */
LAB.add({
  g: 'decay', id: 'activity-units',
  t: ['وحدات النشاط', 'Activity units'],
  idea: ['البيكريل هو اضمحلال واحد في الثانية، والكوري 37 مليار اضمحلال في الثانية. التحويل بينهما ثابت لا يعتمد على النظير.',
         'The becquerel is one decay per second and the curie is 37 billion per second. The conversion between them is fixed and isotope-independent.'],
  eq: '1 Ci = 3.7e10 Bq    1 Bq = 60 dpm    1 mCi = 37 MBq',
  simp: ['تحويل وحدات فقط، بلا كفاءة كاشف ولا هندسة قياس ولا تصحيح انحلال أثناء القياس.',
         'A unit conversion only, with no detector efficiency, geometry or decay-during-counting correction.'],
  take: ['الحد الإداري الشائع 10 آلاف بيكريل لكل غرام في الغذاء يساوي 0.27 ميكروكوري لكل غرام.',
         'The common 10 kBq per gram food limit is 0.27 microcuries per gram.'],
  src: 'SI Brochure 9th ed.; Curie (1910); IAEA Safety Standards GSG-9',
  ctrl: [['a', 'النشاط', 'Activity', 1, 10000, 1, 1000, 'MBq']],
  calc(v) {
    var Bq = v.a * 1e6;
    return {
      tiles: [['بالكوري', 'In curies', Bq / LAB.C.Ci * 1e6, 'µCi', 2],
              ['اضمحلال في الدقيقة', 'Decays per minute', Bq * 60, 'dpm', 'sci'],
              ['بالكيلوبيكريل', 'In kilobecquerels', v.a * 1e3, 'kBq', 0]],
      draw: function (ctx, W, H, lang) {
        var rows = [
          { v: 1, t: '1 Bq', c: '#8fd3f4' },
          { v: 1e3, t: '1 kBq', c: '#7aa7d8' },
          { v: 1e6, t: '1 MBq', c: '#7ef0c0' },
          { v: 1e9, t: '1 GBq', c: '#f5b93b' },
          { v: 3.7e10, t: '1 Ci', c: '#fb7185' }
        ];
        rows.forEach(function (r, i) {
          var y = 40 + i * 46;
          var w = Math.log10(r.v) / Math.log10(3.7e10) * (W - 210);
          L.rect(ctx, 140, y, Math.max(2, w), 22, r.c);
          L.text(ctx, 132, y + 16, r.t, lang, 'right', { size: 11.5, color: L.DIM });
        });
        L.mix(ctx, 140, H - 30, [lang === 'ar' ? 'النشاط الحالي' : 'current activity', LAB.sci(v.a * 1e6), 'Bq'], { size: 12, color: L.INK });
        L.caption(ctx, W, [['مقياس لوغاريتمي'], ['logarithmic scale']], lang);
      }
    };
  }
});
