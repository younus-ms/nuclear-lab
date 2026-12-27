/* محطة 20 — النيوترونات الزائدة ونطاق الاستقرار */
LAB.add({
  g: 'nucl', id: 'neutron-excess',
  t: ['النيوترونات الزائدة', 'Neutron excess'],
  idea: ['كلما زادت البروتونات زاد تنافرها، فتحتاج النواة نيوترونات أكثر تفصل بينها. لهذا تميل النوى الثقيلة إلى N أكبر من Z.',
         'More protons mean more repulsion, so the nucleus needs extra neutrons to separate them, which is why heavy nuclei carry N above Z.'],
  eq: 'N/Z = (A−Z)/Z   ·   Z_stable ≈ A / (2 + 0.0155·A^(2/3))',
  simp: ['قاعدة تقريبية من نموذج القطرة؛ النوى السحرية والزوجية تنحرف عنها، والنوى البعيدة عنها غير مستقرة.',
         'An approximate liquid-drop rule; magic and even nuclei deviate from it, and nuclei far from it are unstable.'],
  take: ['اليورانيوم-238 عنده 146 نيوترون مقابل 92 بروتون، أي 1.59 نيوترون لكل بروتون.',
         'Uranium-238 has 146 neutrons for 92 protons, 1.59 neutrons per proton.'],
  src: 'Krane §3.2; NUBASE2020 evaluation',
  ctrl: [['A', 'العدد الكتلي A', 'Mass number A', 4, 250, 1, 238],
         ['Z', 'عدد البروتونات Z', 'Protons Z', 1, 98, 1, 92]],
  calc(v) {
    var Z = Math.min(v.Z, v.A), N = v.A - Z;
    var Zs = Math.max(1, Math.round(v.A / (2 + 0.0155 * Math.pow(v.A, 2 / 3))));
    return {
      tiles: [['نسبة N/Z', 'N/Z ratio', N / Z, '', 2],
              ['نيوترونات زائدة', 'Excess neutrons', N - Z, '', 0],
              ['Z الأكثر استقراراً', 'Most stable Z', Zs, '', 0]],
      plot: {
        xr: [0, 100], yr: [0, 160],
        xl: ['البروتونات Z', 'Protons Z'], xu: 'Z',
        yl: ['النيوترونات N', 'Neutrons N'], yu: 'N',
        curves: [{ name: ['خط الاستقرار', 'stability line'], pts: LAB.series(1, 98, 100, function (z) { return z; }), color: '#3b4a6b', dash: [5, 4] },
                 { name: ['النوى المستقرة', 'stable nuclei'], pts: LAB.series(1, 98, 100, function (z) { return z * (1 + 0.0155 * Math.pow(2 * z, 2 / 3)); }), color: '#7ef0c0' }],
        legend: true,
        marks: [{ x: Z, y: N, label: ['هنا', 'here'], val: 'N/Z ' + (N / Z).toFixed(2) }]
      }
    };
  }
});
