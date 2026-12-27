/* محطة 18 — طاقة العتبة لتفاعل ماص */
LAB.add({
  g: 'nucl', id: 'threshold-energy',
  t: ['طاقة العتبة', 'Threshold energy'],
  idea: ['التفاعل الماص للطاقة لا يبدأ إلا إذا حمل القذيف طاقة تكفي سد النقص وتحريك النواتج معاً بزخمها.',
         'An endothermic reaction starts only when the projectile carries enough energy to cover the deficit and carry the products away with their momentum.'],
  eq: 'E_th = −Q·(1 + m_a/M_target)',
  simp: ['هدف ساكن وقذيفة واحدة، والتفاعل ثنائي النواتج؛ تصادمات متتالية أو أهداف متحركة تغيّر العتبة.',
         'A stationary target and a single projectile with two products; successive collisions or moving targets change the threshold.'],
  take: ['تفاعل النيتروجين مع جسيم ألفا يحتاج 1.53 ميغا إلكترون فولت، أعلى من قيمة Q البالغة 1.19 بسبب الزخم.',
         'Nitrogen with an alpha particle needs 1.53 MeV, above the 1.19 MeV Q-value, because of momentum.'],
  src: 'Krane §11.2; NNDC Q-value calculator',
  ctrl: [['rx', 'التفاعل', 'Reaction', 0, 0, 0, -1.19, 'MeV', [
    [-1.19, 'نيتروجين-14 + ألفا', 'nitrogen-14 + alpha'],
    [-1.64, 'ليثيوم-7 + بروتون', 'lithium-7 + proton'],
    [-2.79, 'كربون-12 + بروتون', 'carbon-12 + proton'],
    [-8.07, 'كربون-12 + ألفا', 'carbon-12 + alpha']]]],
  calc(v) {
    var T = { '-1.19': [4, 14], '-1.64': [1, 7], '-2.79': [1, 12], '-8.07': [4, 12] };
    var k = String(v.rx), ma = T[k][0], Mt = T[k][1];
    var Eth = -v.rx * (1 + ma / Mt);
    return {
      tiles: [['طاقة العتبة', 'Threshold energy', Eth, 'MeV', 2],
              ['قيمة Q', 'Q-value', v.rx, 'MeV', 2],
              ['الزخم المطلوب', 'Momentum share', Eth - Math.abs(v.rx), 'MeV', 2]],
      plot: {
        xr: [0, 20], yr: [0, 3],
        xl: ['كتلة الهدف', 'Target mass'], xu: 'u',
        yl: ['طاقة العتبة', 'Threshold energy'], yu: 'MeV',
        curves: [{ pts: LAB.series(1, 20, 80, function (m) { return -v.rx * (1 + ma / m); }), color: '#c084fc' }],
        marks: [{ x: Mt, y: Eth, label: ['هنا', 'here'], val: Eth.toFixed(2) + ' MeV' }]
      }
    };
  }
});
