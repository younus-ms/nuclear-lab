/* محطة 85 — اضمحلال اليود-131 */
LAB.add({
  g: 'safety', id: 'iodine-decay',
  t: ['اضمحلال اليود-131', 'Iodine-131 decay'],
  idea: ['اليود-131 أخطر نواتج الحادث على المدى القصير: عمر نصفه ثمانية أيام، يتراكم في الغدة الدرقية، ويختفي من البيئة في أسابيع.',
         'Iodine-131 is the worst short-term accident product: its half-life is eight days, it concentrates in the thyroid and it clears from the environment in weeks.'],
  eq: 'A(t) = A₀·e^(−ln2·t/8.02 d)',
  simp: ['مصدر واحد بلا سلسلة ولا انتشار؛ في الواقع يصل عبر الهواء والغذاء ويتراكم بيولوجياً في الغدة.',
         'A single source with no chain or dispersion; in reality it arrives through air and food and accumulates biologically in the thyroid.'],
  take: ['بعد 80 يوماً يبقى أقل من 0.1 بالمئة، ولهذا يُعطى اليود المستقر للسكان في أول ساعات الحادث فقط.',
         'After 80 days less than 0.1 percent remains, which is why stable iodine is given in the first hours of an accident.'],
  src: 'NNDC; ICRP 72; WHO guidelines for iodine thyroid blocking (2017)',
  ctrl: [['t', 'الزمن بعد الحادث', 'Time after release', 0, 120, 1, 10, 'd'],
         ['A0', 'النشاط الابتدائي', 'Initial activity', 1, 1000, 1, 100, 'PBq']],
  calc(v) {
    var f = Math.pow(0.5, v.t / 8.02);
    return {
      tiles: [['المتبقي', 'Remaining', f * 100, '%', 3],
              ['النشاط', 'Activity', v.A0 * f, 'PBq', 2],
              ['أعمار نصف', 'Half-lives', v.t / 8.02, '', 2]],
      plot: {
        xr: [0, 120], yr: [0, 100],
        xl: ['الزمن', 'Time'], xu: 'd',
        yl: ['النشاط', 'Activity'], yu: 'PBq',
        curves: [{ pts: LAB.series(0, 120, 120, function (t) { return v.A0 * Math.pow(0.5, t / 8.02); }), color: '#f5b93b' }],
        marks: [{ x: v.t, y: v.A0 * f, label: ['هنا', 'here'], val: (v.A0 * f).toFixed(2) + ' PBq' }]
      }
    };
  }
});
