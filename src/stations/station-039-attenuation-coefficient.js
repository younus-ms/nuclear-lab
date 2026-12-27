/* محطة 39 — معامل الامتصاص مع الطاقة */
LAB.add({
  g: 'dose', id: 'mu-vs-energy',
  t: ['الامتصاص مع الطاقة', 'Attenuation versus energy'],
  idea: ['في الرصاص تنخفض قدرة الحجب بشدة مع ارتفاع الطاقة حتى ميغا إلكترون فولت واحد، ثم يعود إنتاج الزوج فيرفعها.',
         'In lead the shielding power drops sharply as energy rises to about 1 MeV, then pair production lifts it again.'],
  eq: 'μ/ρ(E) من جداول مقاسة   ·   λ = 1/(μ·ρ)   ·   μ = μ_pe + μ_Compton + μ_pair',
  simp: ['قيم جدولية مبوبة للرصاص ومقحمة لوغاريتمياً؛ بين النقاط لا توجد قفزات الحواف الحقيقية عند 88 كيلو إلكترون فولت.',
         'Tabulated lead values interpolated logarithmically; between points the real absorption edges near 88 keV are missing.'],
  take: ['عند 0.1 ميغا إلكترون فولت يمتص سنتيمتر رصاص 99.8 بالمئة، وعند 5 ميغا إلكترون فولت يمتص 38 بالمئة فقط.',
         'At 0.1 MeV one centimetre of lead absorbs 99.8 percent, and at 5 MeV only 38 percent.'],
  src: 'NIST XCOM, lead mass attenuation coefficients (2023 tables)',
  ctrl: [['E', 'طاقة الفوتون', 'Photon energy', 0.05, 10, 0.01, 1, 'MeV']],
  calc(v) {
    var T = [[0.05, 8.04], [0.06, 5.02], [0.08, 2.42], [0.1, 5.55], [0.15, 1.91], [0.2, 0.999],
             [0.3, 0.403], [0.5, 0.161], [0.8, 0.0887], [1, 0.071], [1.5, 0.0522], [2, 0.0461],
             [3, 0.0421], [5, 0.0427], [8, 0.0466], [10, 0.0497]];
    function mu(E) {
      if (E <= T[0][0]) return T[0][1];
      for (var i = 1; i < T.length; i++) {
        if (E <= T[i][0]) {
          var a = T[i - 1], b = T[i];
          var f = (Math.log(E) - Math.log(a[0])) / (Math.log(b[0]) - Math.log(a[0]));
          return Math.exp(Math.log(a[1]) + f * (Math.log(b[1]) - Math.log(a[1])));
        }
      }
      return T[T.length - 1][1];
    }
    var m = mu(v.E), rho = 11.35;
    var proc = v.E < 0.5 ? (LAB.lang === 'ar' ? 'كهروضوئي غالب' : 'photoelectric dominant')
             : v.E < 1.5 ? (LAB.lang === 'ar' ? 'كومبتون غالب' : 'Compton dominant')
             : (LAB.lang === 'ar' ? 'إنتاج الزوج يبدأ' : 'pair production rising');
    return {
      tiles: [['μ/ρ', 'μ/ρ', m, 'cm²/g', 3],
              ['المسار الحر في الرصاص', 'Mean free path in lead', 1 / (m * rho), 'cm', 3],
              ['السنتيمتر الواحد يمرر', 'One centimetre passes', Math.exp(-m * rho) * 100, '%', 2]],
      plot: {
        xr: [0.05, 10], yr: [0.03, 10], xlog: true, ylog: true,
        xl: ['طاقة الفوتون', 'Photon energy'], xu: 'MeV',
        yl: ['μ/ρ', 'μ/ρ'], yu: 'cm²/g',
        curves: [{ pts: LAB.seriesLog(0.05, 10, 140, mu), color: '#c084fc' }],
        marks: [{ x: v.E, y: m, label: ['هنا', 'here'], val: m.toFixed(2) + ' cm²/g' }]
      }
    };
  }
});
