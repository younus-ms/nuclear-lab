/* محطة 99 — الدفع الحراري النووي */
LAB.add({
  g: 'cycle', id: 'ntp',
  t: ['الدفع الحراري النووي', 'Nuclear thermal propulsion'],
  idea: ['مفاعل يسخّن هيدروجيناً سائلاً ويدفعه من فوهة، فيصل إلى سرعة عادم تفوق الكيميائي بمرتين لأن الطاقة تأتي من النواة لا من الاحتراق.',
         'A reactor heats liquid hydrogen and pushes it out of a nozzle, reaching twice the chemical exhaust speed because the energy comes from the nucleus, not from burning.'],
  eq: 'v_e = √(2γRT/((γ−1)M))   ·   I_sp = v_e/g₀',
  simp: ['هيدروجين مثالي بلا فقد حراري في المفاعل ولا فقد في الفوهة؛ المحركات الحقيقية تخسر 10 إلى 20 بالمئة.',
         'Ideal hydrogen with no heat loss in the reactor or nozzle; real engines lose 10 to 20 percent.'],
  take: ['عند 2700 كلفن تبلغ سرعة العادم 9.6 كيلومتر في الثانية، أي 980 ثانية ضعف أفضل محرك كيميائي.',
         'At 2,700 K the exhaust reaches 9.6 km/s, about 980 seconds, twice the best chemical engine.'],
  src: 'NASA NTP technology reports; NERVA program data; Sutton, Rocket Propulsion Elements',
  ctrl: [['T', 'حرارة المفاعل', 'Reactor temperature', 1500, 3200, 50, 2700, 'K'],
         ['mdot', 'تدفق الهيدروجين', 'Hydrogen flow', 1, 50, 1, 10, 'kg/s']],
  calc(v) {
    var g = 1.4, M = 0.002016, R = 8.314;
    var ve = Math.sqrt(2 * g * R * v.T / ((g - 1) * M));
    return {
      tiles: [['سرعة العادم', 'Exhaust velocity', ve / 1000, 'km/s', 2],
              ['الدفع النوعي', 'Specific impulse', ve / 9.81, 's', 0],
              ['الدفع', 'Thrust', v.mdot * ve / 1000, 'kN', 0]],
      plot: {
        xr: [1500, 3200], yr: [0, 1200],
        xl: ['حرارة المفاعل', 'Reactor temperature'], xu: 'K',
        yl: ['الدفع النوعي', 'Specific impulse'], yu: 's',
        curves: [{ pts: LAB.series(1500, 3200, 100, function (T) { return Math.sqrt(2 * g * R * T / ((g - 1) * M)) / 9.81; }), color: '#7ef0c0' }],
        hlines: [{ y: 450, label: ['أفضل كيميائي', 'best chemical'], color: '#f5b93b' }],
        marks: [{ x: v.T, y: ve / 9.81, label: ['هنا', 'here'], val: (ve / 9.81).toFixed(0) + ' s' }]
      }
    };
  }
});
