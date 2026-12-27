/* محطة 26 — مدى جسيم ألفا */
LAB.add({
  g: 'decay', id: 'alpha-range',
  t: ['مدى جسيم ألفا', 'Alpha particle range'],
  idea: ['جسيم ألفا ثقيل ومضاعف الشحنة، فيفقد طاقته بسرعة ويقطع سنتيمترات قليلة في الهواء ولا يخترق الجلد.',
         'An alpha particle is heavy and doubly charged, so it loses energy fast and stops within centimetres of air without penetrating skin.'],
  eq: 'R_air(cm) ≈ 0.318·E^1.5   ·   R_water ≈ R_air·ρ_air/ρ_water',
  simp: ['صيغة تجريبية للهواء عند 15 درجة؛ المدى الحقيقي يعتمد على الرطوبة والضغط، والتشتت يجعل المسار متعرجاً.',
         'An empirical air formula at 15 degrees; the real range depends on humidity and pressure, and scattering makes the path wander.'],
  take: ['ألفا بطاقة 5.5 ميغا إلكترون فولت تقطع 4.1 سنتيمتر هواء أو 33 ميكرومتر ماء فقط.',
         'A 5.5 MeV alpha travels 4.1 cm of air or only 33 micrometres of water.'],
  src: 'Bragg & Kleeman (1905); NIST PSTAR; ICRU Report 49',
  ctrl: [['E', 'طاقة ألفا', 'Alpha energy', 3, 9, 0.1, 5.5, 'MeV']],
  calc(v) {
    var Rair = 0.318 * Math.pow(v.E, 1.5);
    var Rwater = Rair * 1.205e-3 / 1.0 * 1e4;
    return {
      tiles: [['المدى في الهواء', 'Range in air', Rair, 'cm', 2],
              ['المدى في الماء', 'Range in water', Rwater, 'µm', 1],
              ['الطاقة لكل ميكرومتر', 'Energy per micrometre', v.E / Rwater, 'MeV/µm', 4]],
      plot: {
        xr: [3, 9], yr: [0, 9],
        xl: ['طاقة ألفا', 'Alpha energy'], xu: 'MeV',
        yl: ['المدى في الهواء', 'Range in air'], yu: 'cm',
        curves: [{ pts: LAB.series(3, 9, 80, function (e) { return 0.318 * Math.pow(e, 1.5); }), color: '#fb7185' }],
        marks: [{ x: v.E, y: Rair, label: ['هنا', 'here'], val: Rair.toFixed(2) + ' cm' }]
      }
    };
  }
});
