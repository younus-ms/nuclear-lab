/* محطة 73 — الحرارة المهدرة والتبريد */
LAB.add({
  g: 'heat', id: 'waste-heat',
  t: ['الحرارة المهدرة', 'Waste heat'],
  idea: ['المفاعل لا يهدر وقوداً بل حرارة: ثلثا الطاقة يخرجان في ماء التبريد، وهذا سبب حاجة المحطات إلى نهر أو بحر أو برج.',
         'A reactor does not waste fuel but heat: two thirds of the energy leaves in cooling water, which is why plants need a river, sea or tower.'],
  eq: 'Q = ṁ·c_p·ΔT   ·   ṁ = Q/(c_p·ΔT)',
  simp: ['ماء بسعة حرارية 4.18 كيلوجول لكل كيلوغرام درجة، بلا تبخر ولا فقد في الأنابيب؛ التبريد بالتبخير يستهلك ماءً أكثر.',
         'Water at 4.18 kJ per kilogram per kelvin, with no evaporation or pipe losses; evaporative cooling consumes more water.'],
  take: ['محطة 1000 ميغاواط كهربائية تطرح 2000 ميغاواط حرارية، أي 48 متراً مكعباً من الماء في الثانية بفرق 10 درجات.',
         'A 1,000 MW electric plant rejects 2,000 MW thermal, about 48 cubic metres of water per second at a 10 K rise.'],
  src: 'IAEA; US NRC cooling water intake rules; Moran & Shapiro ch.8',
  ctrl: [['Pe', 'القدرة الكهربائية', 'Electric power', 100, 1600, 50, 1000, 'MW'],
         ['eta', 'الكفاءة', 'Efficiency', 28, 40, 0.5, 33, '%'],
         ['dT', 'فرق حرارة الماء', 'Water temperature rise', 5, 20, 0.5, 10, 'K']],
  calc(v) {
    var Pth = v.Pe / (v.eta / 100);
    var Q = (Pth - v.Pe) * 1e6;
    var mdot = Q / (4180 * v.dT);
    return {
      tiles: [['الحرارة المطرودة', 'Heat rejected', Pth - v.Pe, 'MW', 0],
              ['تدفق الماء', 'Water flow', mdot, 'kg/s', 0],
              ['حجم في الثانية', 'Volume per second', mdot / 1000, 'm³/s', 1]],
      plot: {
        xr: [5, 20], yr: [0, 120],
        xl: ['فرق الحرارة', 'Temperature rise'], xu: 'K',
        yl: ['تدفق الماء', 'Water flow'], yu: 'm³/s',
        curves: [{ pts: LAB.series(5, 20, 80, function (d) { return Q / (4180 * d) / 1000; }), color: '#8fd3f4' }],
        marks: [{ x: v.dT, y: mdot / 1000, label: ['هنا', 'here'], val: (mdot / 1000).toFixed(1) + ' m³/s' }]
      }
    };
  }
});
