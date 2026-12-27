/* محطة 100 — كم يورانيوم يكفي العالم */
LAB.add({
  g: 'cycle', id: 'world-energy',
  t: ['كم يورانيوم يكفي العالم', 'Uranium for the world'],
  idea: ['إذا أُنتجت كهرباء العالم كله من الانشطار لكانت الكمية السنوية بالآلاف من الأطنان لا بالمليارات، وهذا هو الفرق الحقيقي في كثافة الطاقة.',
         'If the whole world electricity supply came from fission, the annual fuel would be thousands of tonnes, not billions, and that is the real difference in energy density.'],
  eq: 'm = P·t/(e·η)   ·   e = 82 TJ/kg   ·   η = 0.33',
  simp: ['كل الكهرباء من الانشطار فقط، بكفاءة 33 بالمئة وبلا نمو في الطلب؛ الواقع فيه مزيج ومفاقيد دورة الوقود.',
         'All electricity from fission only, at 33 percent efficiency and with no demand growth; reality is a mix with fuel cycle losses.'],
  take: ['عشر تيراواط كهربائية تحتاج 11.7 ألف طن يورانيوم في السنة، أي حمولة سفينة واحدة مقابل 4.5 مليار طن فحم.',
         'Ten terawatts electric needs 11,700 tonnes of uranium a year, one ship load against 4.5 billion tonnes of coal.'],
  src: 'IEA World Energy Outlook; World Nuclear Association; IAEA PRIS',
  ctrl: [['P', 'الطلب العالمي', 'World demand', 1, 30, 0.5, 3, 'TWe']],
  calc(v) {
    var e = 82e12 * 0.33;
    var m = v.P * 1e12 * 3.15576e7 / e / 1000;
    var coal = v.P * 1e12 * 3.15576e7 / (24e6 * 0.36) / 1e9;
    return {
      tiles: [['يورانيوم في السنة', 'Uranium per year', m, 't', 0],
              ['في اليوم', 'Per day', m / 365, 't', 0],
              ['مكافئ فحم', 'Coal equivalent', coal, 'Gt/y', 2]],
      plot: {
        xr: [1, 30], yr: [0, 40000],
        xl: ['الطلب العالمي', 'World demand'], xu: 'TWe',
        yl: ['اليورانيوم سنوياً', 'Uranium per year'], yu: 't',
        curves: [{ pts: LAB.series(1, 30, 100, function (p) { return p * 1e12 * 3.15576e7 / e / 1000; }), color: '#f5b93b' }],
        marks: [{ x: v.P, y: m, label: ['هنا', 'here'], val: m.toFixed(0) + ' t' }]
      }
    };
  }
});
