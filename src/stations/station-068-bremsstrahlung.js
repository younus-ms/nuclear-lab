/* محطة 68 — فقد الإشعاع المكبح */
LAB.add({
  g: 'fuse', id: 'bremsstrahlung',
  t: ['الإشعاع المكبح', 'Bremsstrahlung loss'],
  idea: ['الإلكترون ينحرف في مجال أيون فيشع طاقة، وهذا الفقد لا يتوقف بالحصر المغناطيسي ويزداد بكثافة البلازما.',
         'An electron deflected by an ion radiates energy, and that loss is not stopped by magnetic confinement and grows with plasma density.'],
  eq: 'P_br = 5.35e-37·Z_eff·n²·√T  [W/m³، T بالكيلو إلكترون فولت]',
  simp: ['بلازما نظيفة بلا شوائب وبتوزيع ماكسويلي؛ أي شائبة ثقيلة ترفع Z_eff وترفع الفقد بمربع شحنتها تقريباً.',
         'A clean plasma with no impurities and a Maxwellian distribution; a heavy impurity raises Z_eff and the loss roughly with the square of charge.'],
  take: ['عند 15 كيلو إلكترون فولت وكثافة 10²⁰ يبلغ الفقد 4 ميغاواط للمتر المكعب، وهو جزء معتبر من ميزانية الطاقة.',
         'At 15 keV and 1e20 density the loss is about 4 MW per cubic metre, a real share of the power budget.'],
  src: 'Wesson, Tokamaks ch.14; ITER Physics Basis; NRL Plasma Formulary',
  ctrl: [['n', 'الكثافة', 'Density', 1e19, 1e21, 1e19, 1e20, '1/m³'],
         ['T', 'الحرارة', 'Temperature', 1, 40, 0.5, 15, 'keV'],
         ['Z', 'الشحنة الفعالة', 'Effective charge', 1, 10, 0.1, 1.6]],
  calc(v) {
    var P = 5.35e-37 * v.Z * v.n * v.n * Math.sqrt(v.T);
    return {
      tiles: [['فقد الإشعاع', 'Radiated power', P / 1e6, 'MW/m³', 2],
              ['لكل متر مكعب في مفاعل', 'Per cubic metre at 800 m³', P * 800 / 1e6, 'MW', 0]],
      plot: {
        xr: [1, 40], yr: [0.01, 1000], xlog: false, ylog: true,
        xl: ['الحرارة', 'Temperature'], xu: 'keV',
        yl: ['الفقد', 'Loss'], yu: 'MW/m³',
        curves: [{ pts: LAB.series(1, 40, 100, function (T) { return 5.35e-37 * v.Z * v.n * v.n * Math.sqrt(T) / 1e6; }), color: '#fb7185' }],
        marks: [{ x: v.T, y: P / 1e6, label: ['هنا', 'here'], val: (P / 1e6).toFixed(2) + ' MW/m³' }]
      }
    };
  }
});
