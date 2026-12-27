/* محطة 9 — إنتاج الزوج: حد 1.022 MeV */
LAB.add({
  g: 'atom', id: 'pair-production',
  t: ['إنتاج الزوج', 'Pair production'],
  idea: ['فوتون بطاقة تكفي كتلة إلكترون وبوزيترون يستطيع أن يتحول إلى زوج، والباقي يصبح حركة.',
         'A photon with enough energy for an electron and a positron can turn into that pair, and the rest becomes motion.'],
  eq: 'E_γ ≥ 2·mₑ·c² = 1.022 MeV     E_kin = E_γ − 1.022 MeV',
  simp: ['في مجال نواة ثقيلة مهملة الارتداد؛ في الواقع تأخذ النواة جزءاً صغيراً من الزخم والطاقة.',
         'In the field of a heavy nucleus assumed to take no recoil; in reality the nucleus absorbs a small share of momentum and energy.'],
  take: ['الحد 1.022 MeV بالضبط، وأي فوتون أقل منه لا ينتج زوجاً مهما كانت شدته.',
         'The threshold is exactly 1.022 MeV, and no photon below it makes a pair however intense the beam.'],
  src: 'PDG Review of Particle Physics, Passage of Particles Through Matter; Evans, ch.24',
  ctrl: [['E', 'طاقة الفوتون', 'Photon energy', 0.2, 10, 0.05, 2]],
  calc(v) {
    var thr = 2 * LAB.C.me * LAB.C.c * LAB.C.c / (1e6 * LAB.C.e);
    var kin = Math.max(0, v.E - thr);
    var frac = v.E > 0 ? thr / v.E : 1;
    return {
      tiles: [['حد الإنتاج', 'Threshold', thr, 'MeV', 3],
              ['طاقة الزوج الحركية', 'Pair kinetic energy', kin, 'MeV', 3],
              ['نصيب الكتلة من الطاقة', 'Mass share of energy', Math.min(1, frac) * 100, '%', 1]],
      draw: function (ctx, W, H, lang) {
        var x0 = 60, w = W - 120, y0 = 90, h = 46;
        var thr = 1.022005;
        var e = v.E;
        var massPart = Math.min(1, thr / e) * w;
        L.rect(ctx, x0, y0, massPart, h, '#7aa7d8');
        L.rect(ctx, x0 + massPart, y0, Math.max(0, w - massPart), h, '#f5b93b');
        L.text(ctx, x0, y0 - 10, lang === 'ar' ? 'توزيع طاقة الفوتون' : 'photon energy split', lang, 'left', { size: 12, color: L.INK });
        L.mix(ctx, x0 + massPart / 2, y0 + h + 18, ['2', lang === 'ar' ? 'كتلة' : 'mass', thr.toFixed(3), 'MeV'], { align: 'center', size: 11, color: '#cfe0ff' });
        if (w - massPart > 30) L.mix(ctx, x0 + massPart + (w - massPart) / 2, y0 + h + 18, [lang === 'ar' ? 'حركة' : 'kinetic', (e - thr).toFixed(2), 'MeV'], { align: 'center', size: 11, color: '#ffd479' });
        L.mix(ctx, x0, y0 + h + 62, [e.toFixed(2), 'MeV', e >= thr ? (lang === 'ar' ? 'فوق الحد' : 'above threshold') : (lang === 'ar' ? 'تحت الحد' : 'below threshold')], { size: 13, color: e >= thr ? '#7ef0c0' : '#fb7185' });
        L.caption(ctx, W, [['ميزانية طاقة الفوتون'], ['photon energy budget']], lang);
      }
    };
  }
});
