/* محطة 10 — الظاهرة الكهروضوئية ودالة الشغل */
LAB.add({
  g: 'atom', id: 'photoelectric',
  t: ['الظاهرة الكهروضوئية', 'Photoelectric effect'],
  idea: ['الإلكترون يخرج فقط إذا كان الفوتون يحمل طاقة أكبر من دالة شغل المعدن، والفائض يصبح حركة.',
         'An electron leaves only when the photon carries more than the metal work function, and the surplus becomes motion.'],
  eq: 'E_k,max = h·c/λ − φ     V_stop = E_k,max/e',
  simp: ['سطح نظيف تماماً وبلا فقد في الطريق للخارج؛ الشوائب والأكسدة ترفع الحد الفعلي.',
         'A perfectly clean surface with no losses on the way out; contamination and oxide raise the real threshold.'],
  take: ['الطول الموجي الحرج للسيزيوم 590 نانومتر، وللبلاتين 219 نانومتر، والفرق كله في دالة الشغل.',
         'The threshold wavelength is 590 nm for caesium and 219 nm for platinum, and the whole difference is the work function.'],
  src: 'Einstein (1905); CRC Handbook, work functions; NIST',
  ctrl: [['lam', 'الطول الموجي', 'Wavelength', 100, 800, 1, 400],
         ['phi', 'المعدن (دالة الشغل)', 'Metal (work function)', 0, 0, 0, 2.14, 'eV', [[2.14, 'سيزيوم', 'Caesium'], [4.33, 'زنك', 'Zinc'], [4.6, 'نحاس', 'Copper'], [5.65, 'بلاتين', 'Platinum']]]],
  calc(v) {
    var C = LAB.C, lam = v.lam * 1e-9, phi = v.phi;
    var Eph = C.h * C.c / lam / C.e;
    var Ek = Math.max(0, Eph - phi);
    return {
      tiles: [['طاقة الفوتون', 'Photon energy', Eph, 'eV', 2],
              ['أقصى طاقة حركة', 'Maximum kinetic energy', Ek, 'eV', 2],
              ['جهد الإيقاف', 'Stopping voltage', Ek, 'V', 2]],
      plot: {
        xr: [100, 800], yr: [0, Math.max(6, Eph * 1.2)],
        xl: ['الطول الموجي', 'Wavelength'], xu: 'nm',
        yl: ['أقصى طاقة حركة', 'Max kinetic energy'], yu: 'eV',
        curves: [{ pts: LAB.series(100, 800, 140, function (l) { return Math.max(0, C.h * C.c / (l * 1e-9) / C.e - phi); }), color: '#7ef0c0' }],
        vlines: [{ x: C.h * C.c / (phi * C.e) * 1e9, label: ['الحد', 'threshold'], color: '#fb7185' }],
        marks: [{ x: v.lam, y: Ek, label: ['هنا', 'here'], val: Ek.toFixed(2) + ' eV' }]
      }
    };
  }
});
