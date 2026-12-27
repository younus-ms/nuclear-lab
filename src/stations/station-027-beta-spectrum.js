/* محطة 27 — طيف بيتا */
LAB.add({
  g: 'decay', id: 'beta-spectrum',
  t: ['طيف بيتا', 'Beta spectrum'],
  idea: ['الإلكترون الخارج في اضمحلال بيتا لا يأخذ الطاقة كلها، لأن النيوترينو يأخذ الباقي. لهذا الطيف مستمر لا خط واحد.',
         'The electron from beta decay never takes all the energy, because the neutrino takes the rest. That is why the spectrum is continuous, not a single line.'],
  eq: 'N(E)·dE ∝ p·E·(Q−E)²·dE   (تقريب مسموح)',
  simp: ['تقريب الطيف المسموح بلا تصحيح فيرمي ولا حجب كولومي؛ الشكل صحيح لكن الارتفاع الفعلي يحتاج دالة فيرمي.',
         'The allowed spectrum without the Fermi function or Coulomb screening; the shape is right, the exact height needs the Fermi function.'],
  take: ['متوسط طاقة الإلكترون نحو ثلث قيمة Q، والباقي يحمله النيوترينو الذي لا يُرى.',
         'The mean electron energy is about a third of Q, and the neutrino carries the rest unseen.'],
  src: 'Fermi (1934); Krane §9.3; NNDC decay data',
  ctrl: [['Q', 'نهاية الطيف Q', 'Endpoint Q', 0.0186, 3.5, 0.0001, 1.176, 'MeV']],
  calc(v) {
    var Q = v.Q, me = 0.511;
    function N(E) {
      if (E <= me || E >= Q) return 0;
      var p = Math.sqrt(E * E - me * me);
      return p * E * Math.pow(Q - E, 2);
    }
    var peak = me, best = 0, sum = 0, cnt = 0;
    for (var e = me; e < Q; e += (Q - me) / 400) {
      var y = N(e);
      if (y > best) { best = y; peak = e; }
      sum += e * y; cnt += y;
    }
    return {
      tiles: [['نهاية الطيف', 'Endpoint', Q, 'MeV', 3],
              ['أكثر طاقة شيوعاً', 'Most probable energy', peak, 'MeV', 3],
              ['متوسط الطاقة', 'Mean energy', sum / cnt, 'MeV', 3]],
      plot: {
        xr: [0, Math.max(Q, 0.6)], yr: [0, best * 1.1],
        xl: ['طاقة الإلكترون', 'Electron energy'], xu: 'MeV',
        yl: ['عدد الإلكترونات', 'Electrons per energy bin'], yu: '',
        curves: [{ pts: LAB.series(0, Math.max(Q, 0.6), 160, function (e) { return N(e); }), color: '#8fd3f4', fill: 'rgba(143,211,244,0.12)' }],
        vlines: [{ x: Q, label: ['نهاية الطيف', 'endpoint'], color: '#f5b93b' }],
        marks: [{ x: peak, y: best, label: ['القمة', 'peak'], val: peak.toFixed(3) + ' MeV' }]
      }
    };
  }
});
