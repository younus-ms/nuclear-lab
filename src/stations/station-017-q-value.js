/* محطة 17 — قيمة Q لتفاعل نووي */
LAB.add({
  g: 'nucl', id: 'q-value',
  t: ['قيمة Q', 'Q-value'],
  idea: ['Q هو الفرق بين كتل الداخل والخارج مضروباً في مربع سرعة الضوء. إشارته تقول هل التفاعل يعطي طاقة أم يحتاجها.',
         'Q is the mass difference between reactants and products times the speed of light squared. Its sign says whether the reaction gives energy or needs it.'],
  eq: 'Q = (Σm_in − Σm_out)·c²   ·   Q > 0 يطلق طاقة',
  simp: ['Q الكلي للتفاعل فقط، موزعاً بين النواتج حسب الزخم؛ لا يقول شيئاً عن سرعة التفاعل أو مقطعه العرضي.',
         'The total reaction Q only, shared among products by momentum; it says nothing about reaction rate or cross section.'],
  take: ['انشطار اليورانيوم يعطي نحو 202 ميغا إلكترون فولت لكل حدث، أي 82 تيراجول لكل كيلوغرام.',
         'Uranium fission gives about 202 MeV per event, which is 82 terajoules per kilogram.'],
  src: 'AME2020; Krane §11.1; IAEA Nuclear Data Services',
  ctrl: [['rx', 'التفاعل', 'Reaction', 0, 0, 0, 202.5, 'MeV', [
    [17.59, 'ديوتيريوم + تريتيوم', 'deuterium + tritium'],
    [3.27, 'ديوتيريوم + ديوتيريوم', 'deuterium + deuterium'],
    [8.68, 'بروتون + بورون-11', 'proton + boron-11'],
    [202.5, 'انشطار يورانيوم-235', 'uranium-235 fission'],
    [4.78, 'اندماج ثلاثي ألفا', 'triple alpha']]]],
  calc(v) {
    var Q = v.rx;
    var perNuc = Q / (Q > 100 ? 236 : 5);
    return {
      tiles: [['قيمة Q', 'Q-value', Q, 'MeV', 2],
              ['لكل نوية مشاركة', 'Per participating nucleon', perNuc, 'MeV', 2],
              ['الطاقة لكل حدث', 'Energy per event', Q * 1e6 * LAB.C.e, 'J', 'sci']],
      draw: function (ctx, W, H, lang) {
        var items = [
          { v: Q * 1e6 * LAB.C.e, label: ['نووي', 'nuclear'], color: '#f5b93b' },
          { v: 4.2 * 1.602e-19, label: ['كيميائي', 'chemical'], color: '#8fd3f4' }
        ];
        var y0 = 90;
        L.rect(ctx, 80, y0, W - 160, 26, '#f5b93b');
        L.rect(ctx, 80, y0 + 60, Math.max(2, (4.2 * 1.602e-19) / (Q * 1.6e-13) * (W - 160)), 26, '#8fd3f4');
        L.mix(ctx, 80, y0 - 12, [lang === 'ar' ? 'تفاعل نووي' : 'nuclear event', LAB.sci(Q * 1e6 * LAB.C.e), 'J'], { size: 12, color: L.INK });
        L.mix(ctx, 80, y0 + 48, [lang === 'ar' ? 'احتراق ذرة وقود' : 'burning one fuel molecule', '4.2 eV'], { size: 12, color: L.INK });
        L.mix(ctx, 80, y0 + 130, [lang === 'ar' ? 'النسبة' : 'ratio', LAB.sci(Q * 1e6 / 4.2), '×'], { size: 14, color: '#7ef0c0' });
        L.caption(ctx, W, [['طاقة لكل حدث'], ['energy per event']], lang);
      }
    };
  }
});
