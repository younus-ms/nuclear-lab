/* محطة 32 — الجرعة المكافئة ومعامل نوع الإشعاع */
LAB.add({
  g: 'dose', id: 'equivalent-dose',
  t: ['الجرعة المكافئة', 'Equivalent dose'],
  idea: ['الأثر البيولوجي لا يعتمد على الطاقة وحدها، فألفا يترك طاقته في مسافة قصيرة ويضر أكثر. معامل نوع الإشعاع يحوّل الغراي إلى سيفرت.',
         'Biological harm is not set by energy alone: an alpha dumps its energy over a short path and does more damage. The radiation weighting factor turns gray into sievert.'],
  eq: 'H = w_R · D   ·   w_R: فوتون 1، إلكترون 1، نيوترون 5 إلى 20، ألفا 20',
  simp: ['معاملات ثابتة من توصيات اللجنة الدولية للوقاية الإشعاعية؛ الأثر الحقيقي يعتمد على الطاقة والجرعة والمعدل، وهذه المعاملات متوسطات للوقاية.',
         'Fixed factors from ICRP 103; real harm depends on energy, dose and dose rate, and these factors are protective averages.'],
  take: ['جرعة ألفا 1 غراي تساوي 20 سيفرت، أي 1000 ضعف جرعة فوتون من نفس الطاقة الممتصة.',
         'One gray of alpha equals 20 sievert, a thousand times the equivalent of a photon dose with the same absorbed energy.'],
  src: 'ICRP Publication 103 (2007), Table 3; ICRU 85',
  ctrl: [['D', 'الجرعة الممتصة', 'Absorbed dose', 0.0001, 5, 0.0001, 0.01, 'Gy'],
         ['wr', 'نوع الإشعاع', 'Radiation type', 0, 0, 0, 20, '', [
    [1, 'فوتون أو بيتا', 'photon or beta'], [5, 'نيوترون حراري', 'thermal neutron'],
    [10, 'نيوترون سريع', 'fast neutron'], [20, 'ألفا', 'alpha']]]],
  calc(v) {
    var H = v.D * v.wr;
    return {
      tiles: [['الجرعة المكافئة', 'Equivalent dose', H * 1000, 'mSv', 3],
              ['بالريم', 'In rem', H * 100, 'rem', 2],
              ['ضعف الجرعة الممتصة', 'Weighting factor', v.wr, '×', 0]],
      draw: function (ctx, W, H, lang) {
        var x0 = 60, w = W - 120, y0 = 80, h = 34;
        L.rect(ctx, x0, y0, w, h, '#22304d');
        var frac = Math.min(1, v.D / 5);
        L.rect(ctx, x0, y0, w * frac, h, '#8fd3f4');
        L.mix(ctx, x0, y0 - 12, [lang === 'ar' ? 'الجرعة الممتصة' : 'absorbed', v.D.toFixed(4), 'Gy'], { size: 12, color: L.INK });
        var hf = Math.min(1, H / 5);
        L.rect(ctx, x0, y0 + 80, w, h, '#22304d');
        L.rect(ctx, x0, y0 + 80, w * hf, h, '#fb7185');
        L.mix(ctx, x0, y0 + 68, [lang === 'ar' ? 'الجرعة المكافئة' : 'equivalent', H.toFixed(3), 'Sv'], { size: 12, color: '#ffd479' });
        L.mix(ctx, x0, y0 + 150, [lang === 'ar' ? 'الحد السنوي للعامل' : 'worker annual limit', '20 mSv', lang === 'ar' ? 'يعني' : 'equals', (0.02 / v.wr / v.D * 100).toFixed(1), '%'], { size: 11.5, color: L.DIM });
        L.caption(ctx, W, [['نفس الطاقة، أثر مختلف'], ['same energy, different harm']], lang);
      }
    };
  }
});
