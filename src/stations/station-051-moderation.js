/* محطة 51 — عدد تصادمات التهدئة */
LAB.add({
  g: 'mod', id: 'moderation',
  t: ['عدد تصادمات التهدئة', 'Collisions to thermal'],
  idea: ['النيوترون السريع يجب أن يفقد طاقته من 2 ميغا إلكترون فولت إلى 0.025 إلكترون فولت، وكل تصادم مع نواة خفيفة يقتطع جزءاً أكبر.',
         'A fast neutron must shed energy from 2 MeV down to 0.025 eV, and each collision with a light nucleus takes a bigger bite.'],
  eq: 'n = ln(E₀/E₁)/ξ   ·   ξ = 1 + α·ln(α)/(1−α)   ·   α = ((A−1)/(A+1))²',
  simp: ['تبريد مستمر بلا تسرب ولا امتصاص أثناء التبريد، والتصادمات مرنة وكروية في مركز الكتلة.',
         'Continuous slowing with no leakage or absorption during moderation, and elastic collisions treated in the centre-of-mass frame.'],
  take: ['الماء يحتاج 19 تصادماً فقط، والجرافيت 114، والرصاص أكثر من 700، ولهذا لا يُستخدم الرصاص مهدئاً.',
         'Water needs only 19 collisions, graphite 114 and lead over 700, which is why lead is not a moderator.'],
  src: 'Lamarsh & Baratta ch.6; Duderstadt & Hamilton ch.2; ENDF/B-VIII.0',
  ctrl: [['A', 'نواة المهدئ', 'Moderator nucleus', 0, 0, 0, 1, '', [
    [1, 'هيدروجين (ماء)', 'hydrogen (water)'], [2, 'ديوتيريوم (ماء ثقيل)', 'deuterium (heavy water)'],
    [9, 'بيريليوم', 'beryllium'], [12, 'كربون (جرافيت)', 'carbon (graphite)'], [207, 'رصاص', 'lead']]]],
  calc(v) {
    var A = v.A, al = Math.pow((A - 1) / (A + 1), 2);
    var xi = A === 1 ? 1 : 1 + al * Math.log(al) / (1 - al);
    var n = Math.log(2e6 / 0.0253) / xi;
    return {
      tiles: [['عدد التصادمات', 'Collisions', n, '', 0],
              ['فقد الطاقة لكل تصادم ξ', 'Lethargy gain ξ', xi, '', 3],
              ['نسبة الطاقة', 'Energy ratio', 2e6 / 0.0253, '×', 'sci']],
      plot: {
        xr: [1, 210], yr: [1, 2000], xlog: true, ylog: true,
        xl: ['العدد الكتلي للنواة', 'Nucleus mass number'], xu: 'A',
        yl: ['عدد التصادمات', 'Collisions'], yu: '',
        curves: [{ pts: LAB.seriesLog(1.01, 207, 140, function (a) {
          var q = Math.pow((a - 1) / (a + 1), 2);
          var x = a <= 1.001 ? 1 : 1 + q * Math.log(q) / (1 - q);
          return Math.log(2e6 / 0.0253) / x;
        }), color: '#7ef0c0' }],
        marks: [{ x: A, y: n, label: ['هنا', 'here'], val: n.toFixed(0) }]
      }
    };
  }
});
