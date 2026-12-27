/* محطة 15 — قابلية الانشطار Z²/A */
LAB.add({
  g: 'nucl', id: 'fissionability',
  t: ['قابلية الانشطار', 'Fissionability Z²/A'],
  idea: ['كلما زادت شحنة النواة بالنسبة لحجمها، اقتربت من أن يمزقها تنافر بروتوناتها. النسبة Z²/A مقياس لهذا الاقتراب.',
         'The larger the charge relative to the size, the closer the protons come to tearing the nucleus apart. The ratio Z²/A measures that approach.'],
  eq: 'x = Z²/A   ·   E_C = 0.697·Z²/A^(1/3) MeV   ·   E_S = 17.23·A^(2/3) MeV',
  simp: ['معيار تقريبي من نموذج القطرة؛ الحاجز الحقيقي يعتمد على شكل النواة وتوزيع الشحنة، والانشطار التلقائي يحدث تحت العتبة أيضاً باحتمال صغير.',
         'An approximate liquid-drop criterion; the real barrier depends on shape and charge distribution, and spontaneous fission also happens below the threshold with small probability.'],
  take: ['اليورانيوم-235 عند 36.9 قريب من العتبة، والرصاص-208 عند 32 بعيد عنها، ولهذا لا ينشطر الرصاص.',
         'Uranium-235 sits at 36.9 near the threshold while lead-208 sits at 32 far from it, which is why lead does not fission.'],
  src: 'Bohr & Wheeler (1939); Krane §11.2; Myers & Swiatecki fission barrier systematics',
  ctrl: [['Z', 'العدد الذري Z', 'Atomic number Z', 88, 98, 1, 92]],
  calc(v) {
    var Z = v.Z, A = Math.round(Z * 2.56);
    var x = Z * Z / A;
    var EC = 0.697 * Z * Z / Math.pow(A, 1 / 3);
    var ES = 17.23 * Math.pow(A, 2 / 3);
    return {
      tiles: [['Z²/A', 'Z²/A', x, '', 2],
              ['طاقة كولوم', 'Coulomb energy', EC, 'MeV', 0],
              ['نسبة كولوم إلى سطح', 'Coulomb to surface', EC / ES, '', 2]],
      plot: {
        xr: [80, 110], yr: [25, 45],
        xl: ['العدد الذري', 'Atomic number'], xu: 'Z',
        yl: ['Z²/A', 'Z²/A'], yu: '',
        curves: [{ pts: LAB.series(80, 110, 100, function (z) { var a = Math.round(z * 2.56); return z * z / a; }), color: '#fb7185' }],
        hlines: [{ y: 36, label: ['عتبة تقريبية', 'approximate threshold'], color: '#f5b93b' }],
        marks: [{ x: Z, y: x, label: ['هنا', 'here'], val: x.toFixed(1) }]
      }
    };
  }
});
