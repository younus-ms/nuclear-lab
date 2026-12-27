/* محطة 81 — الزمن حتى الانصهار بلا تبريد */
LAB.add({
  g: 'safety', id: 'time-to-melt',
  t: ['الزمن حتى الانصهار', 'Time to melt'],
  idea: ['بعد الإطفاء تولد نواتج الانشطار حرارة تستمر، وإن انقطع التبريد ترتفع حرارة الوقود حتى تذوب. السؤال كله كم يبقى من وقت.',
         'After shutdown fission products keep making heat, and if cooling stops the fuel temperature climbs to melting. The whole question is how much time is left.'],
  eq: 'm·c_p·dT/dt = 0.066·P₀·t^(−0.2)',
  simp: ['قلب متجانس بلا تبريد ولا تبخر ولا تفاعل كيميائي؛ في الواقع الزركونيوم والبخار يضيفان حرارة ويقصّران الزمن.',
         'A homogeneous core with no cooling, boiling or chemical reaction; in reality zirconium and steam add heat and shorten the time.'],
  take: ['قلب 100 طن بقدرة 3000 ميغاواط يصل إلى الانصهار في نحو ساعة وربع بلا أي تبريد.',
         'A 100 tonne core at 3,000 MW reaches melting in about an hour and a quarter with no cooling at all.'],
  src: 'US NRC NUREG-1150; IAEA TECDOC-1570; Way & Wigner (1948)',
  ctrl: [['P0', 'قدرة التشغيل', 'Operating power', 500, 4000, 50, 3000, 'MW'],
         ['m', 'كتلة الوقود', 'Fuel mass', 20, 300, 5, 100, 't']],
  calc(v) {
    var cp = 300, T0 = 300, Tm = 2865;
    var T = T0, t = 0, dt = 1;
    while (T < Tm && t < 20 * 3600) {
      var P = 0.066 * v.P0 * 1e6 * Math.pow(Math.max(t, 1), -0.2);
      T += P * dt / (v.m * 1000 * cp);
      t += dt;
    }
    return {
      tiles: [['الزمن حتى الانصهار', 'Time to melting', t / 3600, 'h', 2],
              ['الحرارة المتراكمة', 'Heat accumulated', v.P0 * 0.066 * Math.pow(t, 0.8) / 0.8 / 3600 / 1000, 'GJ', 0],
              ['بعد ساعة', 'After one hour', (function () {
                var TT = T0;
                for (var s = 1; s <= 3600; s++) TT += 0.066 * v.P0 * 1e6 * Math.pow(s, -0.2) / (v.m * 1000 * cp);
                return TT;
              })(), 'K', 0]],
      plot: {
        xr: [0, 5], yr: [0, 3000],
        xl: ['الزمن', 'Time'], xu: 'h',
        yl: ['حرارة الوقود', 'Fuel temperature'], yu: 'K',
        curves: [{ pts: (function () {
          var out = [], TT = T0;
          for (var s = 0; s <= 5 * 3600; s += 30) {
            if (s > 0) TT += 0.066 * v.P0 * 1e6 * Math.pow(s, -0.2) * 30 / (v.m * 1000 * cp);
            out.push([s / 3600, Math.min(TT, 3200)]);
          }
          return out;
        })(), color: '#fb7185' }],
        hlines: [{ y: 2865, label: ['انصهار الوقود', 'fuel melting'], color: '#f5b93b' }],
        marks: [{ x: t / 3600, y: 2865, label: ['هنا', 'here'], val: (t / 3600).toFixed(1) + ' h' }]
      }
    };
  }
});
