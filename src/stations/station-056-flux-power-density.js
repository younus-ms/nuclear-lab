/* محطة 56 — الفيض وكثافة القدرة */
LAB.add({
  g: 'mod', id: 'flux-power-density',
  t: ['الفيض وكثافة القدرة', 'Flux and power density'],
  idea: ['القدرة في وحدة الحجم تحدد الفيض المطلوب، والفيض هو عدد النيوترونات المارّة في السنتيمتر المربع في الثانية.',
         'Power per unit volume sets the required flux, and flux is the number of neutrons crossing a square centimetre per second.'],
  eq: 'P = Φ·Σ_f·V·Q   ·   q = P/V',
  simp: ['فيض موحد في القلب كله؛ في الواقع الفيض أعلى في المركز وأقل عند الأطراف بنسبة تصل إلى 1.5.',
         'A uniform flux through the core; in reality flux peaks at the centre and falls at the edges by up to a factor of 1.5.'],
  take: ['مفاعل بقدرة 3000 ميغاواط في 30 متراً مكعباً يعمل بفيض 3×10¹³، وكثافة قدرة 100 كيلوواط لكل لتر.',
         'A 3,000 MW core in 30 cubic metres runs at 3e13 flux and 100 kW per litre.'],
  src: 'Lamarsh & Baratta ch.3 and 6; IAEA PWR design data',
  ctrl: [['P', 'القدرة الحرارية', 'Thermal power', 100, 4000, 50, 3000, 'MW'],
         ['V', 'حجم القلب', 'Core volume', 5, 100, 1, 30, 'm³']],
  calc(v) {
    var Pf = v.P * 1e6, V = v.V, Q = 202.5 * 1e6 * LAB.C.e;
    var Sigf = 0.11;
    var flux = Pf / (Sigf * V * 100 * Q);
    return {
      tiles: [['كثافة القدرة', 'Power density', Pf / (V * 1000) / 1000, 'kW/L', 1],
              ['الفيض', 'Flux', flux, 'n/cm²/s', 'sci'],
              ['انشطارات في الثانية', 'Fissions per second', Pf / Q, '', 'sci']],
      plot: {
        xr: [5, 100], yr: [0, 250],
        xl: ['حجم القلب', 'Core volume'], xu: 'm³',
        yl: ['كثافة القدرة', 'Power density'], yu: 'kW/L',
        curves: [{ pts: LAB.series(5, 100, 100, function (x) { return v.P * 1000 / (x * 1000); }), color: '#f5b93b' }],
        marks: [{ x: v.V, y: Pf / (V * 1000) / 1000, label: ['هنا', 'here'], val: (Pf / (V * 1000) / 1000).toFixed(0) + ' kW/L' }]
      }
    };
  }
});
