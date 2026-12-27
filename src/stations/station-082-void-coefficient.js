/* محطة 82 — معامل الفراغ */
LAB.add({
  g: 'safety', id: 'void-coefficient',
  t: ['معامل الفراغ', 'Void coefficient'],
  idea: ['إذا تبخر الماء في القلب قلّت كثافته وقلّت تهدئته، فتتغير التفاعلية. الإشارة هي الفرق بين مفاعل آمن ومفاعل يزيد قدرته عندما يغلي.',
         'When water boils in the core its density falls and moderation drops, so reactivity changes. The sign is the difference between a safe reactor and one that raises power as it boils.'],
  eq: 'Δρ = α_v·void%   ·   α_v بالميلي بي سي إم لكل نسبة فراغ',
  simp: ['علاقة خطية بمعامل ثابت؛ في الواقع المعامل يتغير مع نسبة الفراغ والطيف، وهو غير خطي في مفاعلات الماء المغلي.',
         'A linear relation with a fixed coefficient; in reality the coefficient changes with void fraction and spectrum and is non-linear in BWRs.'],
  take: ['الماء المضغوط يعطي معاملاً سالباً فيأمن من نفسه، والرابمك كان موجباً فزادت قدرته عند الغليان في 1986.',
         'A PWR has a negative coefficient and self-limits, while RBMK had a positive one and raised power as it boiled in 1986.'],
  src: 'IAEA INSAG-7 (Chernobyl accident); Lamarsh & Baratta ch.10; US NRC BWR data',
  ctrl: [['mat', 'نوع المفاعل', 'Reactor type', 0, 0, 0, -0.5, 'pcm/%', [
    [-0.5, 'ماء مضغوط', 'pressurised water'], [-0.15, 'ماء مغلي', 'boiling water'],
    [4.5, 'رابمك', 'RBMK'], [1.2, 'مفاعل سريع', 'fast reactor']]],
   ['vf', 'نسبة الفراغ', 'Void fraction', 0, 100, 1, 20, '%']],
  calc(v) {
    var drho = v.mat * v.vf;
    return {
      tiles: [['التفاعلية', 'Reactivity', drho, 'pcm', 0],
              ['بالدولار', 'In dollars', drho / 650, '$', 3],
              ['الاتجاه', 'Direction', LAB.t(v.mat < 0 ? 'آمن: يقل' : 'خطير: يزيد', v.mat < 0 ? 'safe: falls' : 'unsafe: rises'), '', 0]],
      plot: {
        xr: [0, 100], yr: [-100, 500],
        xl: ['نسبة الفراغ', 'Void fraction'], xu: '%',
        yl: ['التفاعلية', 'Reactivity'], yu: 'pcm',
        curves: [{ pts: LAB.series(0, 100, 100, function (f) { return v.mat * f; }), color: v.mat < 0 ? '#7ef0c0' : '#fb7185' }],
        hlines: [{ y: 0, label: ['صفر', 'zero'], color: '#3b4a6b' }],
        marks: [{ x: v.vf, y: drho, label: ['هنا', 'here'], val: drho.toFixed(0) + ' pcm' }]
      }
    };
  }
});
