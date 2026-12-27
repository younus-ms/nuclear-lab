/* محطة 77 — حرارة مركز الوقود */
LAB.add({
  g: 'heat', id: 'centerline-temperature',
  t: ['حرارة مركز الوقود', 'Fuel centreline temperature'],
  idea: ['الحرارة تتدرج داخل قرص الوقود من المركز إلى السطح، والفرق يعتمد على كثافة التوليد والتوصيل الحراري ونصف القطر.',
         'Temperature falls from the centre of a fuel pellet to its surface, and the difference depends on generation rate, conductivity and radius.'],
  eq: 'T_c − T_s = q‴·r²/(4·k)   ·   q‴ = q′/(π·r²)',
  simp: ['توصيل حراري ثابت مع الحرارة؛ في الحقيقة k ينخفض مع الحرارة ويبدأ الوقود في التشقق، والغاز في الفراغ يقاوم.',
         'Constant conductivity with temperature; in reality k falls as temperature rises, the pellet cracks and the gas gap resists.'],
  take: ['قضيب بقدرة 20 كيلوواط للمتر يعمل بمركز أعلى من السطح بنحو 700 درجة، أي ثلث المسافة إلى الانصهار.',
         'A 20 kW/m pin runs about 700 K hotter at the centre than the surface, a third of the way to melting.'],
  src: 'Todreas & Kazimi, Nuclear Systems I, ch.9; IAEA fuel performance data',
  ctrl: [['qp', 'القدرة الخطية', 'Linear power', 5, 45, 1, 20, 'kW/m'],
         ['k', 'التوصيل الحراري', 'Thermal conductivity', 1.5, 5, 0.1, 3, 'W/m·K']],
  calc(v) {
    var r = 4.1e-3;
    var qppp = v.qp * 1000 / (Math.PI * r * r);
    var dT = qppp * r * r / (4 * v.k);
    var Ts = 320;
    return {
      tiles: [['حرارة المركز', 'Centreline temperature', Ts + dT, '°C', 0],
              ['فرق الحرارة', 'Centre-to-surface', dT, 'K', 0],
              ['هامش إلى الانصهار', 'Margin to melting', 2865 - (Ts + dT), 'K', 0]],
      plot: {
        xr: [5, 45], yr: [0, 2500],
        xl: ['القدرة الخطية', 'Linear power'], xu: 'kW/m',
        yl: ['فرق الحرارة', 'Centre-to-surface'], yu: 'K',
        curves: [{ pts: LAB.series(5, 45, 80, function (q) {
          var qp3 = q * 1000 / (Math.PI * r * r);
          return qp3 * r * r / (4 * v.k);
        }), color: '#fb7185' }],
        marks: [{ x: v.qp, y: dT, label: ['هنا', 'here'], val: dT.toFixed(0) + ' K' }]
      }
    };
  }
});
