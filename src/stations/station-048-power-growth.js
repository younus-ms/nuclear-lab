/* محطة 48 — نمو القدرة أسّياً */
LAB.add({
  g: 'fiss', id: 'power-growth',
  t: ['نمو القدرة', 'Power growth'],
  idea: ['مع زمن دورة ثابت تنمو القدرة أسّياً، ومضاعفتها تأخذ زمناً ثابتاً لا يتغير مع المستوى الذي بدأت منه.',
         'With a fixed period the power grows exponentially, and the time to double it is constant regardless of the starting level.'],
  eq: 'P(t) = P₀·e^(t/T)   ·   T_double = T·ln2',
  simp: ['زمن دورة ثابت لا يتغير بالتفاعل؛ في مفاعل حقيقي تتغير التفاعلية مع الحرارة والوقود فيتباطأ النمو من نفسه.',
         'A fixed period independent of feedback; in a real reactor reactivity changes with temperature and fuel, slowing the rise by itself.'],
  take: ['زمن دورة 20 ثانية يضاعف القدرة كل 14 ثانية، أي 16 ضعفاً في دقيقة واحدة.',
         'A 20 second period doubles power every 14 seconds, 16 times over in one minute.'],
  src: 'Lamarsh & Baratta ch.7; US NRC Reactor Operator fundamentals',
  ctrl: [['T', 'زمن الدورة', 'Reactor period', 1, 120, 1, 20, 's'],
         ['t', 'الزمن', 'Elapsed time', 0, 300, 1, 60, 's']],
  calc(v) {
    var R = Math.exp(v.t / v.T);
    return {
      tiles: [['نسبة القدرة', 'Power ratio', R, '×', 2],
              ['زمن المضاعفة', 'Doubling time', v.T * Math.LN2, 's', 1],
              ['عدد المضاعفات', 'Doublings', v.t / (v.T * Math.LN2), '', 2]],
      plot: {
        xr: [0, 300], yr: [0, 20],
        xl: ['الزمن', 'Time'], xu: 's',
        yl: ['القدرة النسبية', 'Relative power'], yu: 'P/P₀',
        curves: [{ pts: LAB.series(0, 300, 120, function (t) { return Math.exp(t / v.T); }), color: '#f5b93b' }],
        marks: [{ x: v.t, y: R, label: ['هنا', 'here'], val: R.toFixed(1) + '×' }]
      }
    };
  }
});
