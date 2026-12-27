/* محطة 33 — الجرعة الفعالة */
LAB.add({
  g: 'dose', id: 'effective-dose',
  t: ['الجرعة الفعالة', 'Effective dose'],
  idea: ['الأعضاء لا تتأثر بالتساوي، فالجرعة الفعالة تجمع جرعة كل عضو موزونة بحساسيته، لتصبح رقماً واحداً للمقارنة.',
         'Organs do not respond equally, so effective dose sums each organ dose weighted by its sensitivity into a single comparable number.'],
  eq: 'E = Σ w_T·H_T   ·   w_T: رئة 0.12، غدة درقية 0.04، مناسل 0.08، جلد 0.01',
  simp: ['جرعة واحدة لعضو واحد فقط في هذا العرض؛ الجرعة الفعالة الحقيقية تجمع كل الأعضاء المكشوفة.',
         'A single organ dose in this view; a real effective dose sums every exposed organ.'],
  take: ['جرعة 100 ملي سيفرت على الرئة وحدها تعطي 12 ملي سيفرت فعالة، أي أقل من جرعة الجسم كله بنفس القيمة.',
         'A 100 mSv dose to the lungs alone gives 12 mSv effective, below the same dose to the whole body.'],
  src: 'ICRP Publication 103 (2007), Table B.3; UNSCEAR 2000',
  ctrl: [['H', 'جرعة العضو', 'Organ dose', 1, 200, 1, 50, 'mSv'],
         ['org', 'العضو', 'Organ', 0, 0, 0, 0.12, '', [
    [0.12, 'الرئة', 'lungs'], [0.04, 'الغدة الدرقية', 'thyroid'],
    [0.08, 'المناسل', 'gonads'], [0.01, 'الجلد', 'skin'], [1.0, 'الجسم كله', 'whole body']]]],
  calc(v) {
    var E = v.H * v.org;
    return {
      tiles: [['الجرعة الفعالة', 'Effective dose', E, 'mSv', 2],
              ['معامل الوزن', 'Tissue weight', v.org, '', 2],
              ['أشعة خلفية مكافئة', 'Background equivalent', E / 3.1, 'y', 2]],
      draw: function (ctx, W, H, lang) {
        var items = [
          { v: 0.12, label: ['رئة', 'lungs'], color: '#fb7185' },
          { v: 0.08, label: ['مناسل', 'gonads'], color: '#f5b93b' },
          { v: 0.04, label: ['درقية', 'thyroid'], color: '#7ef0c0' },
          { v: 0.01, label: ['جلد', 'skin'], color: '#8fd3f4' },
          { v: 1.0, label: ['الجسم', 'whole'], color: '#c084fc' }
        ];
        L.bars(ctx, { x: 60, y: 40, w: W - 100, h: H - 110 }, { items: items, max: 1.05, yl: ['معامل الوزن', 'weight'] }, lang);
        L.mix(ctx, 60, H - 26, [lang === 'ar' ? 'الجرعة الفعالة' : 'effective dose', E.toFixed(1), 'mSv'], { size: 13, color: L.INK });
        L.caption(ctx, W, [['أوزان الأنسجة'], ['tissue weights']], lang);
      }
    };
  }
});
