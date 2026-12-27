/* محطة 12 — عيب الكتلة: من أين تأتي طاقة الربط */
LAB.add({
  g: 'nucl', id: 'mass-defect',
  t: ['عيب الكتلة', 'Mass defect'],
  idea: ['كتلة النواة أقل من مجموع كتل نوياتها منفردة، والفرق خرج طاقةً حين تجمّعت. هذا الفرق هو طاقة الربط.',
         'A nucleus weighs less than its separate nucleons, and the difference left as energy when they came together. That difference is the binding energy.'],
  eq: 'Δm = Z·m(¹H) + N·m(n) − M(atom)   ·   E_B = Δm·c² = Δm × 931.494 MeV/u',
  simp: ['كتل ذرية محايدة بدل كتل نووية، فتُحسب كتلة الإلكترونات معها وتُلغى تلقائياً في الفرق.',
         'Neutral atomic masses rather than bare nuclear masses, so electron masses are included and cancel in the difference.'],
  take: ['عيب كتلة الحديد-56 نحو 0.53 وحدة لكل نوية، وهي أعلى طاقة ربط لكل نوية في الجدول.',
         'Iron-56 has a mass defect of about 0.53 u per nucleon, the highest binding energy per nucleon in the table.'],
  src: 'AME2020 atomic mass evaluation (Chinese Physics C 45, 030002); Krane §3.3',
  ctrl: [['iso', 'النظير', 'Isotope', 0, 0, 0, 56, '', [
    [1, 'هيدروجين-1', 'Hydrogen-1'], [4, 'هيليوم-4', 'Helium-4'], [12, 'كربون-12', 'Carbon-12'],
    [16, 'أكسجين-16', 'Oxygen-16'], [56, 'حديد-56', 'Iron-56'], [235, 'يورانيوم-235', 'Uranium-235'],
    [238, 'يورانيوم-238', 'Uranium-238'], [239, 'بلوتونيوم-239', 'Plutonium-239']]]],
  calc(v) {
    var T = {
      1: [1, 1.00782503207], 4: [2, 4.00260325413], 12: [6, 12.0], 16: [8, 15.99491461956],
      56: [26, 55.93493633], 235: [92, 235.0439299], 238: [92, 238.0507882], 239: [94, 239.0521634]
    };
    var A = v.iso, Z = T[A][0], M = T[A][1], N = A - Z;
    var dm = Z * 1.00782503207 + N * 1.00866491588 - M;
    var E = dm * 931.49410242;
    return {
      tiles: [['عيب الكتلة', 'Mass defect', dm, 'u', 4],
              ['طاقة الربط', 'Binding energy', E, 'MeV', 1],
              ['طاقة الربط لكل نوية', 'Binding energy per nucleon', E / A, 'MeV', 2]],
      draw: function (ctx, W, H, lang) {
        var cx = W * 0.28, cy = H * 0.45, R = Math.min(W, H) * 0.19;
        L.nucleus(ctx, cx, cy, R, Z, N, { max: 46 });
        var x0 = W * 0.52;
        L.mix(ctx, x0, 40, [lang === 'ar' ? 'الكتل قبل التجمّع' : 'separate masses'], { size: 12, color: L.DIM });
        L.text(ctx, x0 + 200, 40, (Z * 1.00782503207 + N * 1.00866491588).toFixed(5) + ' u', lang, 'left', { size: 12, color: L.INK });
        L.mix(ctx, x0, 66, [lang === 'ar' ? 'كتلة النواة' : 'nucleus mass'], { size: 12, color: L.DIM });
        L.text(ctx, x0 + 200, 66, M.toFixed(5) + ' u', lang, 'left', { size: 12, color: L.INK });
        L.mix(ctx, x0, 92, [lang === 'ar' ? 'الفرق' : 'difference'], { size: 12, color: '#f5b93b' });
        L.text(ctx, x0 + 200, 92, dm.toFixed(5) + ' u', lang, 'left', { size: 12, color: '#f5b93b' });
        var barW = W - x0 - 40, h = 16;
        L.rect(ctx, x0, 112, barW, h, '#22304d');
        var frac = Math.min(1, dm / 1.0);
        L.rect(ctx, x0, 112, barW * frac, h, '#f5b93b');
        L.mix(ctx, x0, 152, [lang === 'ar' ? 'كل نوية تفقد' : 'each nucleon gives up'], { size: 12, color: L.INK });
        L.text(ctx, x0 + 200, 152, (dm / A).toFixed(4) + ' u', lang, 'left', { size: 12, color: L.INK });
        L.mix(ctx, x0, 176, [lang === 'ar' ? 'مجموع الربط' : 'total binding'], { size: 12, color: '#7ef0c0' });
        L.text(ctx, x0 + 200, 176, E.toFixed(1) + ' MeV', lang, 'left', { size: 12, color: '#7ef0c0' });
        L.text(ctx, cx, cy + R + 30, 'Z = ' + Z, lang, 'center', { size: 11.5, color: '#ffb3a7' });
        L.text(ctx, cx, cy + R + 48, 'N = ' + N, lang, 'center', { size: 11.5, color: '#a8c8f0' });
        L.caption(ctx, W, [['كتلة أقل بطاقة أكبر'], ['less mass, more binding']], lang);
      }
    };
  }
});
