/* محطة 40 — معدل الجرعة من مصدر نقطي */
LAB.add({
  g: 'dose', id: 'point-source',
  t: ['مصدر نقطي', 'Point source dose rate'],
  idea: ['الإشعاع ينتشر على سطح كرة، فمعدل الجرعة يتناسب عكسياً مع مربع المسافة. مضاعفة المسافة تخفض الجرعة أربع مرات.',
         'Radiation spreads over a sphere, so dose rate falls with the square of distance: doubling the distance cuts it four times.'],
  eq: 'Ḋ = Γ·A / r²   ·   Γ(Cs-137) = 0.0771 mSv·m²/(GBq·h)',
  simp: ['مصدر نقطي بلا حجب ولا تراكم ولا امتصاص في الهواء؛ في الواقع الجدران والأرض تغيّر الرقم كثيراً.',
         'A bare point source with no shielding, buildup or air absorption; in reality walls and floor change the number a lot.'],
  take: ['مصدر 10 غيغابيكريل يعطي 7.7 ملي سيفرت في الساعة على متر واحد، أي الحد السنوي للعامل في أقل من ثلاث ساعات.',
         'A 10 GBq source gives 7.7 mSv per hour at one metre, a worker annual limit in under three hours.'],
  src: 'IAEA Safety Guide RS-G-1.2; NNDC; ICRP 103',
  ctrl: [['A', 'النشاط', 'Activity', 0.1, 100, 0.1, 10, 'GBq'],
         ['r', 'المسافة', 'Distance', 0.5, 20, 0.1, 1, 'm']],
  calc(v) {
    var G = 0.0771;
    var D = G * v.A / (v.r * v.r);
    return {
      tiles: [['معدل الجرعة', 'Dose rate', D, 'mSv/h', 3],
              ['الزمن حتى 20 ملي سيفرت', 'Time to 20 mSv', 20 / D, 'h', 2],
              ['مسافة 7.5 ميكرو', 'Distance for 7.5 µSv/h', Math.sqrt(G * v.A / 0.0075), 'm', 2]],
      plot: {
        xr: [0.5, 20], yr: [1e-4, 100], xlog: true, ylog: true,
        xl: ['المسافة', 'Distance'], xu: 'm',
        yl: ['معدل الجرعة', 'Dose rate'], yu: 'mSv/h',
        curves: [{ pts: LAB.seriesLog(0.5, 20, 120, function (r) { return G * v.A / (r * r); }), color: '#fb7185' }],
        hlines: [{ y: 0.0075, label: ['حد الجمهور', 'public limit'], color: '#3b4a6b' }],
        marks: [{ x: v.r, y: D, label: ['هنا', 'here'], val: LAB.sci(D) + ' mSv/h' }]
      }
    };
  }
});
