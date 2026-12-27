/* محطة 11 — نصف قطر النواة */
LAB.add({
  g: 'nucl', id: 'nuclear-radius',
  t: ['نصف قطر النواة', 'Nuclear radius'],
  idea: ['النواة كرة يتناسب حجمها مع عدد النويات، فينمو نصف قطرها مع الجذر التكعيبي للعدد الكتلي لا معه مباشرة.',
         'A nucleus is a sphere whose volume grows with the nucleon count, so its radius follows the cube root of the mass number rather than the number itself.'],
  eq: 'R = r₀·A^(1/3)   ·   r₀ = 1.2 fm',
  simp: ['نواة كروية بحدّ حاد وكثافة موحّدة؛ النوى الثقيلة مفلطحة قليلاً وكثافتها ليست حدّاً تماماً.',
         'A spherical nucleus with a sharp edge and uniform density; heavy nuclei are slightly flattened and the edge is not perfectly sharp.'],
  take: ['مضاعفة عدد النويات تكبّر نصف القطر 1.26 مرة فقط، لأن الحجم هو الذي يتضاعف.',
         'Doubling the nucleon count grows the radius by only 1.26, because it is the volume that doubles.'],
  src: 'Hofstadter electron scattering (1956); Krane, Introductory Nuclear Physics §3.1',
  ctrl: [['A', 'العدد الكتلي A', 'Mass number A', 1, 250, 1, 238]],
  calc(v) {
    var R = 1.2 * Math.pow(v.A, 1 / 3);
    var vol = 4 / 3 * Math.PI * Math.pow(R * 1e-15, 3);
    var mass = v.A * LAB.C.u;
    return {
      tiles: [['نصف القطر', 'Radius', R, 'fm', 2],
              ['الحجم', 'Volume', vol * 1e45, 'fm³', 1],
              ['الكثافة', 'Density', mass / vol, 'kg/m³', 'sci']],
      plot: {
        xr: [0, 250], yr: [0, 8],
        xl: ['العدد الكتلي', 'Mass number'], xu: 'A',
        yl: ['نصف القطر', 'Radius'], yu: 'fm',
        curves: [{ pts: LAB.series(1, 250, 120, function (a) { return 1.2 * Math.pow(a, 1 / 3); }), color: '#7aa7d8' }],
        marks: [{ x: v.A, y: R, label: ['هنا', 'here'], val: R.toFixed(2) + ' fm' }]
      }
    };
  }
});
