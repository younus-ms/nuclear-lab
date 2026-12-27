/* محطة 19 — النظائر والمتوسط الموزون */
LAB.add({
  g: 'nucl', id: 'abundance',
  t: ['وفرة النظائر', 'Isotope abundance'],
  idea: ['الكتلة الذرية في الجدول ليست كتلة نظير واحد، بل متوسط موزون بوفرة كل نظير في الطبيعة.',
         'The atomic weight in the periodic table is not one isotope but a weighted average over natural abundances.'],
  eq: 'M̄ = Σ f_i·M_i   ·   n(²³⁵U) = f·N_A/M̄',
  simp: ['اليورانيوم الطبيعي بنظيرين فقط؛ في الواقع خمسة نظائر، والثلاثة الباقية أثرية ولا تغيّر النتيجة.',
         'Natural uranium with two isotopes only; there are five in reality, and the other three are traces that do not change the result.'],
  take: ['اليورانيوم الطبيعي 0.72 بالمئة فقط يورانيوم-235، أي ذرة واحدة بين 139 ذرة.',
         'Natural uranium is only 0.72 percent uranium-235, one atom in about 139.'],
  src: 'IUPAC 2021 isotopic abundances; NIST; AME2020',
  ctrl: [['f', 'وفرة يورانيوم-235', 'Uranium-235 abundance', 0.2, 20, 0.1, 0.72, '%']],
  calc(v) {
    var f = v.f / 100;
    var M = f * 235.0439299 + (1 - f) * 238.0507882;
    var N = LAB.C.NA / M;
    return {
      tiles: [['الكتلة الذرية المتوسطة', 'Mean atomic weight', M, 'u', 3],
              ['ذرات في الغرام', 'Atoms per gram', N, '1/g', 'sci'],
              ['نسبة الذرات', 'U-235 atom fraction', f * 100, '%', 2]],
      plot: {
        xr: [0, 100], yr: [234.5, 238.5],
        xl: ['وفرة يورانيوم-235', 'U-235 abundance'], xu: '%',
        yl: ['الكتلة الذرية', 'Atomic weight'], yu: 'u',
        curves: [{ pts: LAB.series(0, 100, 100, function (p) { var q = p / 100; return q * 235.0439299 + (1 - q) * 238.0507882; }), color: '#8fd3f4' }],
        marks: [{ x: v.f, y: M, label: ['هنا', 'here'], val: M.toFixed(3) + ' u' }]
      }
    };
  }
});
