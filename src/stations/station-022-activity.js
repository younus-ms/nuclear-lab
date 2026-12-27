/* محطة 22 — النشاط من الكتلة وعمر النصف */
LAB.add({
  g: 'decay', id: 'activity',
  t: ['النشاط وعمر النصف', 'Activity and half-life'],
  idea: ['النشاط هو عدد الاضمحلالات في الثانية، ويساوي ثابت الاضمحلال مضروباً في عدد الذرات الموجودة.',
         'Activity is the number of decays per second, equal to the decay constant times the number of atoms present.'],
  eq: 'A = λ·N = (ln2/T½)·(m·N_A/M)',
  simp: ['نشاط العينة وحدها بلا نواتج ولا تراكم؛ العينة النقية فقط، وبلا تصحيح لكفاءة القياس.',
         'The sample activity alone, with no daughters or ingrowth, and without a detector-efficiency correction.'],
  take: ['غرام واحد من السيزيوم-137 يعطي 3.2 تيرابيكريل، أي 87 كوري.',
         'One gram of caesium-137 gives 3.2 terabecquerels, about 87 curies.'],
  src: 'NNDC NuDat; ICRP 107; Krane §6.1',
  ctrl: [['iso', 'النظير', 'Isotope', 0, 0, 0, 137, '', [
    [137, 'سيزيوم-137', 'Caesium-137'], [131, 'يود-131', 'Iodine-131'],
    [60, 'كوبالت-60', 'Cobalt-60'], [99, 'تكنيشيوم-99م', 'Technetium-99m'],
    [226, 'راديوم-226', 'Radium-226'], [239, 'بلوتونيوم-239', 'Plutonium-239']]],
   ['m', 'كتلة العينة', 'Sample mass', 0.001, 10, 0.001, 1, 'g']],
  calc(v) {
    var T = { 137: [30.17 * 3.15576e7, 136.907, 55], 131: [8.0252 * 86400, 130.906, 53],
              60: [5.2711 * 3.15576e7, 59.934, 27], 99: [6.0067 * 3600, 98.906, 43],
              226: [1600 * 3.15576e7, 226.025, 88], 239: [24110 * 3.15576e7, 239.052, 94] };
    var k = v.iso, Th = T[k][0], M = T[k][1];
    var N = v.m * LAB.C.NA / M;
    var lam = Math.LN2 / Th;
    var A = lam * N;
    return {
      tiles: [['النشاط', 'Activity', A / 1e9, 'GBq', 2],
              ['بالكوري', 'In curies', A / LAB.C.Ci, 'Ci', 2],
              ['ثابت الاضمحلال', 'Decay constant', lam, '1/s', 'sci']],
      plot: {
        xr: [0, 5], yr: [1e-4, 1.2], ylog: true,
        xl: ['الزمن بأعمار نصفية', 'Time in half-lives'], xu: 'T½',
        yl: ['النشاط النسبي', 'Relative activity'], yu: 'A/A₀',
        curves: [{ pts: LAB.series(0, 5, 100, function (x) { return Math.pow(0.5, x); }), color: '#f5b93b' }]
      }
    };
  }
});
