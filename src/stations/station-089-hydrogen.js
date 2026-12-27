/* محطة 89 — الهيدروجين من الزركونيوم */
LAB.add({
  g: 'safety', id: 'hydrogen',
  t: ['الهيدروجين من الزركونيوم', 'Hydrogen from zirconium'],
  idea: ['عند الحرارة العالية يأخذ الزركونيوم الأكسجين من البخار ويطلق هيدروجيناً، وهو ما انفجر في فوكوشيما.',
         'At high temperature zirconium takes oxygen from steam and releases hydrogen, which exploded at Fukushima.'],
  eq: 'Zr + 2H₂O → ZrO₂ + 2H₂   ·   1 kg Zr → 0.49 kg H₂',
  simp: ['تفاعل كامل لكل الزركونيوم المتاح؛ في الواقع يبدأ عند 1200 درجة ويتوقف حين تتشكل طبقة أكسيد عازلة.',
         'Complete reaction of all available zirconium; in reality it starts near 1,200 C and slows as an oxide layer forms.'],
  take: ['طن من الزركونيوم يعطي 490 كيلوغراماً من الهيدروجين، أي 5500 متر مكعب، وهو أخطر من الإشعاع نفسه في المدى القصير.',
         'One tonne of zirconium gives 490 kg of hydrogen, about 5,500 cubic metres, more dangerous than the radiation itself short term.'],
  src: 'US NRC NUREG-1150; IAEA TECDOC-1661 on hydrogen; OECD/NEA',
  ctrl: [['m', 'كتلة الزركونيوم', 'Zirconium mass', 10, 2000, 10, 500, 'kg']],
  calc(v) {
    var molZr = v.m * 1000 / 91.224;
    var molH2 = 2 * molZr;
    var kgH2 = molH2 * 2.016 / 1000;
    var volSTP = molH2 * 0.022414;
    return {
      tiles: [['الهيدروجين', 'Hydrogen', kgH2, 'kg', 1],
              ['الحجم عند الظروف القياسية', 'Volume at STP', volSTP, 'm³', 0],
              ['الطاقة عند الاحتراق', 'Combustion energy', kgH2 * 120, 'MJ', 0]],
      plot: {
        xr: [10, 2000], yr: [0, 1200],
        xl: ['كتلة الزركونيوم', 'Zirconium mass'], xu: 'kg',
        yl: ['الهيدروجين', 'Hydrogen'], yu: 'kg',
        curves: [{ pts: LAB.series(10, 2000, 100, function (m) { return 2 * m * 1000 / 91.224 * 2.016 / 1000; }), color: '#8fd3f4' }],
        marks: [{ x: v.m, y: kgH2, label: ['هنا', 'here'], val: kgH2.toFixed(0) + ' kg' }]
      }
    };
  }
});
