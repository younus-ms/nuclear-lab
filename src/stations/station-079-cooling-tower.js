/* محطة 79 — برج التبريد والتبخر */
LAB.add({
  g: 'heat', id: 'cooling-tower',
  t: ['برج التبريد', 'Cooling tower'],
  idea: ['برج التبريد يطرح الحرارة بتبخير جزء من الماء، والتبخير يستهلك ماءً أكثر مما تعيده المطر، ولذلك تحتاج المحطات إمداداً دائماً.',
         'A cooling tower dumps heat by evaporating part of the water, and evaporation consumes more water than rain returns, so plants need a constant supply.'],
  eq: 'ṁ_evap = f·Q/L   ·   L = 2.26 MJ/kg',
  simp: ['75 بالمئة من الحرارة تخرج بالتبخير والباقي بالحمل؛ الأرقام تتغير مع الرطوبة ودرجة حرارة الهواء.',
         '75 percent of the heat leaves by evaporation and the rest by convection; the numbers move with humidity and air temperature.'],
  take: ['محطة 1000 ميغاواط تتبخر نحو 2500 متر مكعب في الساعة، أي 22 مليون متر مكعب في السنة.',
         'A 1,000 MW plant evaporates about 2,500 cubic metres per hour, some 22 million per year.'],
  src: 'US NRC cooling tower data; EPRI water consumption studies; IAEA',
  ctrl: [['Q', 'الحرارة المطرودة', 'Heat rejected', 200, 3000, 50, 2000, 'MW'],
         ['f', 'نصيب التبخير', 'Evaporative share', 0.5, 0.9, 0.01, 0.75]],
  calc(v) {
    var kgs = v.f * v.Q * 1e6 / 2.26e6;
    return {
      tiles: [['التبخير', 'Evaporation', kgs * 3.6, 'm³/h', 0],
              ['في السنة', 'Per year', kgs * 3.6 * 8760 / 1e6, 'hm³/y', 2],
              ['نسبة من تدفق التبريد', 'Share of cooling flow', v.f * v.Q / 2.26 / (v.Q * 1e6 / (4180 * 10)) * 100, '%', 2]],
      plot: {
        xr: [200, 3000], yr: [0, 4000],
        xl: ['الحرارة المطرودة', 'Heat rejected'], xu: 'MW',
        yl: ['التبخير', 'Evaporation'], yu: 'm³/h',
        curves: [{ pts: LAB.series(200, 3000, 100, function (q) { return v.f * q * 1e6 / 2.26e6 * 3.6; }), color: '#8fd3f4' }],
        marks: [{ x: v.Q, y: kgs * 3.6, label: ['هنا', 'here'], val: (kgs * 3.6).toFixed(0) + ' m³/h' }]
      }
    };
  }
});
