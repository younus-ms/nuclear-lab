/* محطة 78 — قدرة التوربين */
LAB.add({
  g: 'heat', id: 'turbine-power',
  t: ['قدرة التوربين', 'Turbine power'],
  idea: ['البخار يبذل شغلاً حين ينخفض ضغطه وحرارته عبر التوربين، والقدرة هي التدفق مضروباً في فرق المحتوى الحراري.',
         'Steam does work as its pressure and temperature fall through the turbine, and power is flow times the enthalpy drop.'],
  eq: 'P = ṁ·Δh·η_turbine',
  simp: ['بخار جاف بلا رطوبة ولا استخلاص للتسخين؛ في المحطة الحقيقية يُستخرج جزء من البخار لتسخين الماء المغذي.',
         'Dry steam with no moisture and no feedwater extraction; a real plant bleeds steam to reheat the feedwater.'],
  take: ['تدفق 1600 كيلوغرام في الثانية بفرق 700 كيلوجول لكل كيلوغرام يعطي نحو 1000 ميغاواط بعد الكفاءة.',
         '1,600 kg per second with a 700 kJ per kilogram drop gives about 1,000 MW after efficiency.'],
  src: 'Moran & Shapiro ch.8; IAEA PRIS turbine data',
  ctrl: [['m', 'تدفق البخار', 'Steam flow', 200, 2500, 10, 1600, 'kg/s'],
         ['dh', 'فرق المحتوى الحراري', 'Enthalpy drop', 400, 1200, 10, 700, 'kJ/kg'],
         ['eta', 'كفاءة التوربين', 'Turbine efficiency', 0.7, 0.95, 0.01, 0.88]],
  calc(v) {
    var P = v.m * v.dh * 1000 * v.eta / 1e6;
    return {
      tiles: [['القدرة', 'Power', P, 'MW', 0],
              ['الطاقة الحرارية المستهلكة', 'Heat consumed', v.m * v.dh * 1000 / 1e6, 'MW', 0],
              ['الكفاءة الكلية', 'Overall efficiency', v.eta * 100, '%', 1]],
      plot: {
        xr: [200, 2500], yr: [0, 2500],
        xl: ['تدفق البخار', 'Steam flow'], xu: 'kg/s',
        yl: ['القدرة', 'Power'], yu: 'MW',
        curves: [{ pts: LAB.series(200, 2500, 100, function (m) { return m * v.dh * 1000 * v.eta / 1e6; }), color: '#7ef0c0' }],
        marks: [{ x: v.m, y: P, label: ['هنا', 'here'], val: P.toFixed(0) + ' MW' }]
      }
    };
  }
});
