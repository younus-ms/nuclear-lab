/* محطة 8 — كومبتون: استطالة طول موجة الفوتون المشتت */
LAB.add({
  g: 'atom', id: 'compton',
  t: ['تشتت كومبتون', 'Compton scattering'],
  idea: ['الفوتون يفقد جزءاً من طاقته لإلكترون عند التشتت، فيطول طوله الموجي بمقدار يعتمد على زاوية التشتت وحدها.',
         'A photon gives part of its energy to an electron when it scatters, so its wavelength grows by an amount that depends only on the scattering angle.'],
  eq: 'Δλ = (h/mₑc)·(1 − cosθ) = 2.426 pm·(1 − cosθ)',
  simp: ['إلكترون حر ساكن قبل التصادم، والتصادم مرن تماماً؛ الإلكترون المرتبط يعطي تشتتاً متماسكاً بلا استطالة.',
         'A free electron at rest before the collision and a perfectly elastic one; a bound electron gives coherent scattering with no shift.'],
  take: ['عند 180 درجة تكون الاستطالة القصوى 4.85 بيكومتر، أي ضعف الطول الموجي لكومبتون.',
         'At 180 degrees the shift peaks at 4.85 pm, twice the Compton wavelength.'],
  src: 'Compton (1923); NIST; Evans, The Atomic Nucleus, ch.24',
  ctrl: [['th', 'زاوية التشتت', 'Scattering angle', 0, 180, 1, 90]],
  calc(v) {
    var C = LAB.C, lamC = C.h / (C.me * C.c);
    var th = v.th * Math.PI / 180;
    var dlam = lamC * (1 - Math.cos(th));
    var lam0 = 0.0709e-9;
    var lam1 = lam0 + dlam;
    var E0 = C.h * C.c / lam0 / (1e3 * C.e);
    var E1 = C.h * C.c / lam1 / (1e3 * C.e);
    return {
      tiles: [['استطالة الطول الموجي', 'Wavelength shift', dlam * 1e12, 'pm', 3],
              ['طاقة الفوتون بعد التشتت', 'Scattered photon energy', E1, 'keV', 2],
              ['طاقة الإلكترون', 'Electron kinetic energy', E0 - E1, 'keV', 2]],
      plot: {
        xr: [0, 180], yr: [0, 5.2],
        xl: ['زاوية التشتت', 'Scattering angle'], xu: 'deg',
        yl: ['استطالة الطول الموجي', 'Wavelength shift'], yu: 'pm',
        curves: [{ pts: LAB.series(0, 180, 90, function (a) { return 2.42631023867 * (1 - Math.cos(a * Math.PI / 180)); }), color: '#8fd3f4' }],
        marks: [{ x: v.th, y: dlam * 1e12, label: ['هنا', 'here'], val: (dlam * 1e12).toFixed(2) + ' pm' }]
      }
    };
  }
});
