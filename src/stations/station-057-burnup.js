/* محطة 57 — الاحتراق النوعي */
LAB.add({
  g: 'mod', id: 'burnup',
  t: ['الاحتراق النوعي', 'Burnup'],
  idea: ['الاحتراق يقيس الطاقة المستخرجة من كل طن من الوقود، وهو المقياس الاقتصادي الحقيقي لدورة الوقود.',
         'Burnup measures energy extracted per tonne of fuel, the real economic measure of a fuel cycle.'],
  eq: 'B = P·t / m_U   ·   1 MWd/tU = 86.4 GJ/t',
  simp: ['كل الطاقة من انشطار اليورانيوم-235 فقط؛ في الواقع يساهم البلوتونيوم المتكوّن بنحو ثلث الطاقة في نهاية الدورة.',
         'All energy from uranium-235 fission only; plutonium bred in the fuel supplies about a third by end of cycle.'],
  take: ['وقود مفاعل ماء مضغوط يصل إلى 50 غيغاواط يوم لكل طن، أي 4.3 تيراجول لكل كيلوغرام.',
         'PWR fuel reaches about 50 GWd per tonne, which is 4.3 terajoules per kilogram.'],
  src: 'IAEA Nuclear Fuel Cycle Information System; World Nuclear Association fuel data',
  ctrl: [['P', 'القدرة', 'Power', 100, 4000, 50, 3000, 'MW'],
         ['d', 'مدة التشغيل', 'Operating days', 1, 1500, 1, 365, 'd'],
         ['m', 'كتلة اليورانيوم', 'Uranium mass', 1, 200, 1, 72, 'tU']],
  calc(v) {
    var B = v.P * v.d / v.m;
    var E = B * 86400;
    return {
      tiles: [['الاحتراق', 'Burnup', B, 'MWd/tU', 0],
              ['الطاقة النوعية', 'Specific energy', E / 1e9, 'GJ/kg', 2],
              ['اليورانيوم-235 المستهلك', 'U-235 consumed', B * 1.05 / 1000, 'kg/tU', 1]],
      plot: {
        xr: [1, 1500], yr: [0, 80000],
        xl: ['مدة التشغيل', 'Operating days'], xu: 'd',
        yl: ['الاحتراق', 'Burnup'], yu: 'MWd/tU',
        curves: [{ pts: LAB.series(1, 1500, 120, function (d) { return v.P * d / v.m; }), color: '#7ef0c0' }],
        marks: [{ x: v.d, y: B, label: ['هنا', 'here'], val: B.toFixed(0) + ' MWd/tU' }]
      }
    };
  }
});
