/* محطة 62 — حاجز كولوم */
LAB.add({
  g: 'fuse', id: 'coulomb-barrier',
  t: ['حاجز كولوم', 'Coulomb barrier'],
  idea: ['النوى موجبة، فالتصادم يحتاج طاقة تكفي لتجاوز تنافرها عند مسافة التفاعل. هذا الحاجز هو سبب حاجة الاندماج لحرارة عالية.',
         'Nuclei are positive, so a collision needs enough energy to overcome their repulsion at the reaction distance. That barrier is why fusion needs high temperature.'],
  eq: 'E_C = Z₁·Z₂·e²/(4πε₀·R)   ·   R ≈ 1.2·(A₁^(1/3)+A₂^(1/3)) fm',
  simp: ['حاجز كلاسيكي بين كرتين متصلبتين؛ في الواقع النفق الكمي يسمح بالتفاعل تحت الحاجز، وهو ما يحدث فعلاً في الشمس.',
         'A classical barrier between two hard spheres; quantum tunnelling actually lets reactions happen below it, as they do in the Sun.'],
  take: ['ديوتيريوم وتريتيوم يحتاجان 0.4 ميغا إلكترون فولت كلاسيكياً، وأقصى تفاعل يحدث فعلياً عند 64 كيلو إلكترون فولت بالنفق.',
         'Deuterium and tritium need 0.4 MeV classically, yet the reaction peaks near 64 keV through tunnelling.'],
  src: 'IAEA Fusion Physics ch.2; Bosch & Hale (1992); NNDC',
  ctrl: [['Z1', 'شحنة النواة الأولى', 'First nucleus Z', 1, 6, 1, 1],
         ['Z2', 'شحنة النواة الثانية', 'Second nucleus Z', 1, 6, 1, 1]],
  calc(v) {
    var R = 1.2 * (Math.cbrt(2) + Math.cbrt(3)) * 1e-15;
    var E = v.Z1 * v.Z2 * Math.pow(LAB.C.e, 2) / (4 * Math.PI * 8.8541878128e-12 * R) / (1e6 * LAB.C.e);
    return {
      tiles: [['حاجز كولوم', 'Coulomb barrier', E, 'MeV', 2],
              ['الحرارة المكافئة', 'Equivalent temperature', E * 1e6 / 8.617333e-5 / 1e9, 'GK', 1],
              ['مسافة التفاعل', 'Reaction distance', R * 1e15, 'fm', 2]],
      plot: {
        xr: [1, 6], yr: [0, 8],
        xl: ['شحنة النواة الثانية', 'Second nucleus Z'], xu: 'Z',
        yl: ['الحاجز', 'Barrier'], yu: 'MeV',
        curves: [{ pts: LAB.series(1, 6, 60, function (z) {
          return v.Z1 * z * Math.pow(LAB.C.e, 2) / (4 * Math.PI * 8.8541878128e-12 * R) / (1e6 * LAB.C.e);
        }), color: '#fb7185' }],
        marks: [{ x: v.Z2, y: E, label: ['هنا', 'here'], val: E.toFixed(2) + ' MeV' }]
      }
    };
  }
});
