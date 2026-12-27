/* محطة 76 — كثافة الحرارة في قضيب الوقود */
LAB.add({
  g: 'heat', id: 'heat-flux',
  t: ['كثافة الحرارة في القضيب', 'Fuel pin heat flux'],
  idea: ['كل الحرارة الخارجة من قضيب الوقود تمر عبر سطحه المعدني، ولهذا تُقاس الأحمال بالقدرة الخطية لا بالقدرة الكلية.',
         'All heat from a fuel pin crosses its metal surface, which is why loads are rated per metre of pin rather than in total.'],
  eq: 'q″ = q′/(π·D)   ·   ΔT = q″/h',
  simp: ['تدفق شعاعي منتظم على طول القضيب وبلا نقط ساخنة؛ في الواقع أعلى تدفق عند منتصف القلب.',
         'A uniform radial flux along the pin with no hot spots; in reality the peak sits at the core centre.'],
  take: ['قضيب بقدرة 20 كيلوواط للمتر وقطر 9.5 مليمتر يعطي 0.67 ميغاواط لكل متر مربع، وهو سدس حد الغليان الحرج.',
         'A 20 kW/m pin of 9.5 mm gives 0.67 MW per square metre, a sixth of the critical heat flux.'],
  src: 'Todreas & Kazimi, Nuclear Systems I, ch.8 and 9; IAEA fuel design data',
  ctrl: [['qp', 'القدرة الخطية', 'Linear power', 5, 45, 1, 20, 'kW/m'],
         ['D', 'قطر القضيب', 'Pin diameter', 6, 12, 0.1, 9.5, 'mm']],
  calc(v) {
    var qpp = v.qp * 1000 / (Math.PI * v.D / 1000);
    return {
      tiles: [['كثافة الحرارة', 'Heat flux', qpp / 1e6, 'MW/m²', 3],
              ['ارتفاع حرارة السطح', 'Surface temperature rise', qpp / 30000, 'K', 1],
              ['نسبة إلى حد الغليان', 'Fraction of CHF limit', qpp / 4.5e6 * 100, '%', 1]],
      plot: {
        xr: [5, 45], yr: [0, 4.5],
        xl: ['القدرة الخطية', 'Linear power'], xu: 'kW/m',
        yl: ['كثافة الحرارة', 'Heat flux'], yu: 'MW/m²',
        curves: [{ pts: LAB.series(5, 45, 80, function (q) { return q * 1000 / (Math.PI * v.D / 1000) / 1e6; }), color: '#f5b93b' }],
        hlines: [{ y: 4.5, label: ['حد الغليان الحرج', 'CHF limit'], color: '#fb7185' }],
        marks: [{ x: v.qp, y: qpp / 1e6, label: ['هنا', 'here'], val: (qpp / 1e6).toFixed(2) }]
      }
    };
  }
});
