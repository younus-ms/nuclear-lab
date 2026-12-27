/* محطة 75 — تدفق التبريد */
LAB.add({
  g: 'heat', id: 'cooling-flow',
  t: ['تدفق التبريد', 'Cooling flow'],
  idea: ['كمية الحرارة التي يحملها الماء تساوي تدفقه مضروباً في سعته الحرارية وفي ارتفاع حرارته، ولهذا يُقاس التبريد بالتدفق لا بالحجم.',
         'Heat carried by water is its flow times its heat capacity times its temperature rise, which is why cooling is rated by flow, not volume.'],
  eq: 'ṁ = Q/(c_p·ΔT)   ·   V̇ = ṁ/ρ',
  simp: ['ماء سائل بلا تغير طور ولا ضغط؛ عند التبخر تُضاف حرارة كامنة 2.26 ميغاجول لكل كيلوغرام.',
         'Liquid water with no phase change or pressure effect; evaporation adds a latent heat of 2.26 MJ per kilogram.'],
  take: ['لفصل 2000 ميغاواط بفرق 10 درجات تحتاج 48 متراً مكعباً في الثانية، أي نحو 20% من تدفق نهر متوسط.',
         'Removing 2,000 MW at a 10 K rise needs 48 m³/s, about 20 percent of a medium river flow.'],
  src: 'Moran & Shapiro ch.8; IAEA cooling system guidance; US NRC',
  ctrl: [['Q', 'الحرارة المطلوب طرحها', 'Heat to reject', 100, 3000, 50, 2000, 'MW'],
         ['dT', 'فرق حرارة الماء', 'Water temperature rise', 3, 25, 0.5, 10, 'K']],
  calc(v) {
    var mdot = v.Q * 1e6 / (4180 * v.dT);
    return {
      tiles: [['تدفق الكتلة', 'Mass flow', mdot, 'kg/s', 0],
              ['التدفق الحجمي', 'Volume flow', mdot / 1000, 'm³/s', 1],
              ['طاقة المضخات تقديرياً', 'Pumping power estimate', mdot * 9.81 * 30 / 0.8 / 1e6, 'MW', 1]],
      plot: {
        xr: [3, 25], yr: [0, 250],
        xl: ['فرق الحرارة', 'Temperature rise'], xu: 'K',
        yl: ['التدفق', 'Flow'], yu: 'm³/s',
        curves: [{ pts: LAB.series(3, 25, 90, function (d) { return v.Q * 1e6 / (4180 * d) / 1000; }), color: '#8fd3f4' }],
        marks: [{ x: v.dT, y: mdot / 1000, label: ['هنا', 'here'], val: (mdot / 1000).toFixed(1) + ' m³/s' }]
      }
    };
  }
});
