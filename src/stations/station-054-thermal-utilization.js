/* محطة 54 — الاستغلال الحراري */
LAB.add({
  g: 'mod', id: 'thermal-utilization',
  t: ['الاستغلال الحراري', 'Thermal utilisation'],
  idea: ['النيوترون الحراري إما يُمسك في الوقود فينفع، أو يُمسك في المهدئ والمواد الإنشائية فيضيع. النسبة بينهما هي f.',
         'A thermal neutron is either captured in fuel, where it helps, or in moderator and structure, where it is lost. The ratio is f.'],
  eq: 'f = Σ_a^fuel / (Σ_a^fuel + Σ_a^mod + Σ_a^other)',
  simp: ['مجموعتان فقط: وقود ومهدئ؛ في الواقع هناك أغلفة وماء تبريد ومواد إنشائية تمتص أيضاً.',
         'Two regions only, fuel and moderator; a real core also has cladding, coolant and structure that absorb.'],
  take: ['في مفاعل الماء المضغوط يقترب f من 0.9، وكل نقطة تُفقد منه تُدفع بالوقود أو بالتخصيب.',
         'In a pressurised water reactor f is near 0.9, and every point lost is paid for in fuel or enrichment.'],
  src: 'Lamarsh & Baratta ch.6; PWR design data, IAEA',
  ctrl: [['r', 'نسبة الامتصاص في الوقود', 'Fuel-to-total absorption', 0.5, 0.99, 0.01, 0.9]],
  calc(v) {
    return {
      tiles: [['f', 'f', v.r, '', 3],
              ['الضياع في غير الوقود', 'Lost outside fuel', (1 - v.r) * 100, '%', 1],
              ['أثر على k', 'Effect on k', v.r, '×', 3]],
      plot: {
        xr: [0.5, 0.99], yr: [0.5, 1.0],
        xl: ['نسبة الامتصاص في الوقود', 'Fuel absorption share'], xu: '',
        yl: ['f', 'f'], yu: '',
        curves: [{ pts: LAB.series(0.5, 0.99, 100, function (x) { return x; }), color: '#7ef0c0' }],
        marks: [{ x: v.r, y: v.r, label: ['هنا', 'here'], val: v.r.toFixed(3) }]
      }
    };
  }
});
