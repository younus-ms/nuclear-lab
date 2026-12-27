/* محطة 3 — طاقة الفوتون من طوله الموجي */
LAB.add({
  g: 'atom', id: 'photon-energy',
  t: ['طاقة الفوتون', 'Photon energy'],
  idea: ['الفوتون يحمل طاقة تتناسب عكسياً مع طوله الموجي، فالضوء البنفسجي يحمل طاقة أكبر من الأحمر.',
         'A photon carries energy that falls as its wavelength grows, so violet light carries more energy per photon than red.'],
  eq: 'E = h·c/λ = h·f   ·   h = 6.62607015e-34 J·s',
  simp: ['فوتون واحد فقط، بلا شدة الحزمة ولا عدد الفوتونات، فالطاقة هنا لكل فوتون.',
         'A single photon, with no beam intensity and no photon count; the energy here is per photon.'],
  take: ['حد التأين للهيدروجين 13.6 eV يوافق 91 نانومتر، وهو في فوق البنفسجي البعيد.',
         'The 13.6 eV hydrogen ionisation energy matches 91 nm, deep in the ultraviolet.'],
  src: 'CODATA 2018; NIST; Einstein (1905); OpenStax College Physics §29.2',
  ctrl: [['lam', 'الطول الموجي', 'Wavelength', 10, 1000, 1, 550]],
  calc(v) {
    var C = LAB.C, lam = v.lam * 1e-9;
    var E = C.h * C.c / lam;
    return {
      tiles: [['طاقة الفوتون', 'Photon energy', E / C.e, 'eV', 3],
              ['الطاقة بالجول', 'Energy in joules', E, 'J', 'sci'],
              ['التردد', 'Frequency', C.c / lam / 1e12, 'THz', 1]],
      plot: {
        xr: [10, 1000], yr: [1, 130], xlog: true, ylog: true,
        xl: ['الطول الموجي', 'Wavelength'], xu: 'nm',
        yl: ['طاقة الفوتون', 'Photon energy'], yu: 'eV',
        curves: [{ pts: LAB.seriesLog(10, 1000, 160, function (l) { return C.h * C.c / (l * 1e-9) / C.e; }), color: '#f5b93b' }],
        marks: [{ x: v.lam, y: E / C.e, label: ['هنا', 'here'], val: (E / C.e).toFixed(2) + ' eV' }]
      }
    };
  }
});
