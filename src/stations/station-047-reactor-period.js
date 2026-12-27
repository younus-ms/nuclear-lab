/* محطة 47 — زمن دورة المفاعل */
LAB.add({
  g: 'fiss', id: 'reactor-period',
  t: ['زمن الدورة', 'Reactor period'],
  idea: ['قبل الحرجية الفورية تقود النيوترونات المتأخرة القدرة، فيكون زمن الدورة ثوانٍ إلى دقائق. بعدها يقودها الفورية وحدها فينهار الزمن إلى أجزاء من الثانية.',
         'Below prompt criticality the delayed neutrons set the pace, giving periods of seconds to minutes. Above it the prompt neutrons alone take over and the period collapses to milliseconds.'],
  eq: 'ρ = β/(1+λT)   (T = (β/ρ − 1)/λ)   ·   ρ > β: T = Λ/(ρ−β)',
  simp: ['مجموعة متأخرة واحدة بمعدل اضمحلال 0.0784 لكل ثانية؛ النموذج سداسي المجموعات أدق لكنه يعطي نفس الصورة.',
         'A single delayed group with decay constant 0.0784 per second; the six-group model is more accurate but gives the same picture.'],
  take: ['تفاعلية نصف دولار تعطي زمن دورة نحو 12 ثانية، أما دولار ونصف فيعطي أجزاء من الثانية.',
         'Half a dollar gives a period near 12 seconds, while one and a half dollars gives a few milliseconds.'],
  src: 'Lamarsh & Baratta ch.7; Keepin (1965); IAEA reactor physics',
  ctrl: [['rho', 'التفاعلية', 'Reactivity', 10, 1500, 10, 100, 'pcm']],
  calc(v) {
    var beta = 0.0065, lam = 0.0784, L = 1e-4;
    var r = v.rho * 1e-5;
    var T = r < beta ? (beta / r - 1) / lam : L / (r - beta);
    return {
      tiles: [['زمن الدورة', 'Period', T, 's', T < 1 ? 4 : 1],
              ['بالدولار', 'In dollars', r / beta, '$', 3],
              ['مضاعفة القدرة كل', 'Power doubles every', T * Math.LN2, 's', 2]],
      plot: {
        xr: [10, 1500], yr: [1e-3, 200], xlog: true, ylog: true,
        xl: ['التفاعلية', 'Reactivity'], xu: 'pcm',
        yl: ['زمن الدورة', 'Period'], yu: 's',
        curves: [{ pts: LAB.seriesLog(10, 1500, 140, function (p) { var q = p * 1e-5; return q < beta ? (beta / q - 1) / lam : L / (q - beta); }), color: '#fb7185' }],
        vlines: [{ x: 650, label: ['الحرجية الفورية', 'prompt critical'], color: '#f5b93b' }],
        marks: [{ x: v.rho, y: T, label: ['هنا', 'here'], val: T.toFixed(2) + ' s' }]
      }
    };
  }
});
