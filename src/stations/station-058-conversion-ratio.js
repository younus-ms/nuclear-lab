/* محطة 58 — نسبة التحويل والتوليد */
LAB.add({
  g: 'mod', id: 'conversion-ratio',
  t: ['نسبة التحويل', 'Conversion ratio'],
  idea: ['إذا ولّد الوقودُ الجديد وقوداً انشطاريّاً بقدر ما يستهلك صار مولّداً، وإن زاد صار مخصّباً يستطيع النمو على وقوده.',
         'If fresh fuel breeds as much fissile material as it burns it is a converter; if it breeds more it can grow on its own fuel.'],
  eq: 'CR = (η − 1) − L   ·   η ≈ ν/(1+α)   ·   ν(U-235) = 2.42',
  simp: ['حساب واحد بلا تفاصيل الطيف ولا معالجة الوقود؛ إعادة المعالجة نفسها تفقد نسبة من المواد في كل دورة.',
         'A single-number balance with no spectral detail or reprocessing losses; reprocessing itself loses material every cycle.'],
  take: ['اليورانيوم-235 لا يستطيع التوليد لأن η−1 أقل من الفاقد، والبلوتونيوم-239 يستطيع في مفاعل سريع.',
         'Uranium-235 cannot breed because η−1 is below the losses, while plutonium-239 can in a fast reactor.'],
  src: 'Lamarsh & Baratta ch.6 and 8; IAEA Fast Reactor database',
  ctrl: [['nu', 'ν لكل انشطار', 'ν per fission', 2.0, 3.0, 0.01, 2.42],
         ['L', 'الفاقد غير الانشطاري', 'Non-fissile losses', 0.05, 0.4, 0.01, 0.2]],
  calc(v) {
    var CR = (v.nu - 1) - v.L;
    return {
      tiles: [['نسبة التحويل', 'Conversion ratio', CR, '', 3],
              ['النوع', 'Type', LAB.t(CR > 1 ? 'مولّد' : 'محوّل', CR > 1 ? 'breeder' : 'converter'), '', 0],
              ['زمن المضاعفة', 'Doubling time', CR > 1 ? (10 / (CR - 1)) : NaN, 'y', 1]],
      plot: {
        xr: [0.05, 0.4], yr: [-0.2, 1.2],
        xl: ['الفاقد', 'Losses'], xu: '',
        yl: ['نسبة التحويل', 'Conversion ratio'], yu: '',
        curves: [{ pts: LAB.series(0.05, 0.4, 100, function (l) { return (v.nu - 1) - l; }), color: '#c084fc' }],
        hlines: [{ y: 1, label: ['حد التوليد', 'breeding threshold'], color: '#7ef0c0' }],
        marks: [{ x: v.L, y: CR, label: ['هنا', 'here'], val: CR.toFixed(2) }]
      }
    };
  }
});
