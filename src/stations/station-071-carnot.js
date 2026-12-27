/* محطة 71 — حد كارنو للكفاءة */
LAB.add({
  g: 'heat', id: 'carnot',
  t: ['حد كارنو', 'Carnot limit'],
  idea: ['الكفاءة القصوى لأي محرك حراري تعتمد على درجتي الحرارة فقط: كلما اتسعت الفجوة بين المصدر والمصرف ارتفعت الكفاءة.',
         'The maximum efficiency of any heat engine depends only on the two temperatures: the wider the gap between source and sink, the higher it goes.'],
  eq: 'η_Carnot = 1 − T_cold/T_hot   (كلفن)',
  simp: ['دورة عكوسة مثالية بلا احتكاك ولا فقد؛ المحطات الحقيقية تصل إلى نحو 60 بالمئة من هذا الحد.',
         'An ideal reversible cycle with no friction or losses; real plants reach about 60 percent of this limit.'],
  take: ['مفاعل ماء مضغوط عند 300 درجة مئوية ومكثف عند 35 يعطي حداً 46 بالمئة، ويحقق فعلياً 33.',
         'A PWR at 300 C with a 35 C condenser has a 46 percent limit and achieves 33 in practice.'],
  src: 'Carnot (1824); Moran & Shapiro, Fundamentals of Engineering Thermodynamics, ch.5',
  ctrl: [['Th', 'حرارة المصدر', 'Source temperature', 100, 900, 5, 300, '°C'],
         ['Tc', 'حرارة المصرف', 'Sink temperature', 5, 60, 1, 35, '°C']],
  calc(v) {
    var Th = v.Th + 273.15, Tc = v.Tc + 273.15;
    var eta = 1 - Tc / Th;
    return {
      tiles: [['حد كارنو', 'Carnot limit', eta * 100, '%', 1],
              ['كفاءة واقعية تقديرية', 'Estimated real efficiency', eta * 60, '%', 1],
              ['الحرارة المطرودة', 'Heat rejected', 100 - eta * 60, '%', 1]],
      plot: {
        xr: [100, 900], yr: [0, 1],
        xl: ['حرارة المصدر', 'Source temperature'], xu: '°C',
        yl: ['حد كارنو', 'Carnot limit'], yu: '',
        curves: [{ pts: LAB.series(100, 900, 120, function (t) { return 1 - Tc / (t + 273.15); }), color: '#f5b93b' }],
        marks: [{ x: v.Th, y: eta, label: ['هنا', 'here'], val: (eta * 100).toFixed(1) + '%' }]
      }
    };
  }
});
