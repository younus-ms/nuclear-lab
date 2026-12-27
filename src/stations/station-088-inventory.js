/* محطة 88 — مخزون نواتج الانشطار */
LAB.add({
  g: 'safety', id: 'fission-inventory',
  t: ['مخزون نواتج الانشطار', 'Fission product inventory'],
  idea: ['كل ثانية انشطار تنتج نواتج، والمخزون يقترب من التشبع حين يتساوى معدل التوليد مع الاضمحلال. اليود يشبع في أسابيع والسيزيوم في قرون.',
         'Every fission second creates products, and the inventory saturates when production matches decay. Iodine saturates in weeks and caesium over centuries.'],
  eq: 'A = y·R·(1 − e^(−λt))   ·   R = P/Q_fission',
  simp: ['حاصل إنتاج واحد لكل نظير وخلط كامل في القلب؛ في الواقع توزيع النظائر يعتمد على تاريخ تشغيل معقد.',
         'One fission yield per nuclide and perfect mixing in the core; real inventories depend on a complex operating history.'],
  take: ['مفاعل 3000 ميغاواط حرارية يحتوي بعد أسبوعين على نحو 2.6×10¹⁸ بيكريل من اليود-131، أي آلاف البيتابيكريل.',
         'A 3,000 MW thermal reactor holds about 2.6e18 Bq of iodine-131 after two weeks, thousands of petabecquerels.'],
  src: 'WASH-1400 (NUREG-75/014) inventory tables; NNDC fission yields; IAEA',
  ctrl: [['P', 'القدرة الحرارية', 'Thermal power', 500, 4000, 50, 3000, 'MW'],
         ['d', 'مدة التشغيل', 'Operating days', 1, 1500, 1, 365, 'd']],
  calc(v) {
    var R = v.P * 1e6 / (202.5 * 1e6 * LAB.C.e);
    var t = v.d * 86400;
    var lI = Math.LN2 / (8.02 * 86400), lC = Math.LN2 / (30.17 * 3.15576e7);
    var AI = 0.029 * R * (1 - Math.exp(-lI * t));
    var AC = 0.062 * R * (1 - Math.exp(-lC * t));
    return {
      tiles: [['يود-131', 'Iodine-131', AI / 1e15, 'PBq', 0],
              ['سيزيوم-137', 'Caesium-137', AC / 1e15, 'PBq', 1],
              ['نسبة السيزيوم إلى اليود', 'Caesium to iodine', AC / AI, '×', 2]],
      plot: {
        xr: [1, 1500], yr: [0, 3000],
        xl: ['مدة التشغيل', 'Operating days'], xu: 'd',
        yl: ['نشاط اليود', 'Iodine activity'], yu: 'PBq',
        curves: [{ pts: LAB.series(1, 1500, 140, function (d) { return 0.029 * R * (1 - Math.exp(-lI * d * 86400)) / 1e15; }), color: '#f5b93b' }],
        marks: [{ x: v.d, y: AI / 1e15, label: ['هنا', 'here'], val: (AI / 1e15).toFixed(0) + ' PBq' }]
      }
    };
  }
});
