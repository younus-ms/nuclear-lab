/* محطة 66 — معامل الربح Q */
LAB.add({
  g: 'fuse', id: 'fusion-gain',
  t: ['معامل الربح', 'Fusion gain Q'],
  idea: ['Q هو طاقة الاندماج الخارجة مقسومة على طاقة التسخين الداخلة. عند Q واحد يتعادل الحساب، وعند 10 يقترب من مفاعل.',
         'Q is fusion energy out over heating energy in. At Q of one the energy books balance, and at 10 it approaches a power plant.'],
  eq: 'Q = P_fusion/P_input   ·   ITER هدفه Q = 10   ·   NIF حقق Q = 1.5 (2022)',
  simp: ['طاقة التسخين المسحوبة من الشبكة فقط؛ في مفاعل حقيقي تُحسب أيضاً مضخات التبريد والمغناطيسات وكفاءة التحويل.',
         'Only the heating power drawn from the grid; a real plant also counts cooling pumps, magnets and conversion efficiency.'],
  take: ['Q = 10 يعني 500 ميغاواط اندماج مقابل 50 ميغاواط تسخين، لكن محطة كهرباء تحتاج Q بين 30 و40 مع كفاءة جيدة.',
         'Q = 10 means 500 MW of fusion for 50 MW of heating, yet a power station needs Q of 30 to 40 with good conversion.'],
  src: 'ITER Organization technical basis; NIF (LLNL) 2022 ignition result; IAEA',
  ctrl: [['Pf', 'قدرة الاندماج', 'Fusion power', 10, 1000, 10, 500, 'MW'],
         ['Pin', 'قدرة التسخين', 'Heating power', 5, 200, 5, 50, 'MW']],
  calc(v) {
    var Q = v.Pf / v.Pin;
    return {
      tiles: [['Q', 'Q', Q, '', 2],
              ['صافي الطاقة', 'Net power', v.Pf - v.Pin, 'MW', 0],
              ['الحالة', 'Status', LAB.t(Q < 1 ? 'تحت التعادل' : Q < 5 ? 'تعادل' : 'قريب من مفاعل', Q < 1 ? 'below breakeven' : Q < 5 ? 'breakeven' : 'reactor-like'), '', 0]],
      draw: function (ctx, W, H, lang) {
        var w = W - 200;
        var fw = Math.min(1, v.Pf / 1000) * w;
        var iw = Math.min(1, v.Pin / 1000) * w;
        L.rect(ctx, 150, 70, fw, 30, '#7ef0c0');
        L.rect(ctx, 150, 130, iw, 30, '#fb7185');
        L.mix(ctx, 142, 90, [lang === 'ar' ? 'الاندماج' : 'fusion'], { align: 'right', size: 12, color: L.DIM });
        L.mix(ctx, 142, 150, [lang === 'ar' ? 'التسخين' : 'heating'], { align: 'right', size: 12, color: L.DIM });
        L.text(ctx, 158 + fw, 90, v.Pf.toFixed(0) + ' MW', lang, 'left', { size: 11, color: L.INK });
        L.text(ctx, 158 + iw, 150, v.Pin.toFixed(0) + ' MW', lang, 'left', { size: 11, color: L.INK });
        L.mix(ctx, 150, 220, ['Q =', Q.toFixed(1)], { size: 22, color: '#f5b93b' });
        L.caption(ctx, W, [['طاقة داخلة وخارجة'], ['power in and out']], lang);
      }
    };
  }
});
