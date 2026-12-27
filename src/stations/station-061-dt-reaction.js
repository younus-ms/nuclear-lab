/* محطة 61 — تفاعل الديوتيريوم والتريتيوم */
LAB.add({
  g: 'fuse', id: 'dt-reaction',
  t: ['تفاعل ديوتيريوم وتريتيوم', 'Deuterium-tritium reaction'],
  idea: ['أسهل تفاعل اندماجي متاح: ديوتيريوم وتريتيوم يندمجان إلى هيليوم-4 ونيوترون، والطاقة تخرج مع النيوترون السريع.',
         'The easiest fusion reaction available: deuterium and tritium fuse into helium-4 and a neutron, and the energy leaves with the fast neutron.'],
  eq: 'D + T → ⁴He (3.52 MeV) + n (14.07 MeV)   ·   Q = 17.59 MeV',
  simp: ['تفاعل واحد معزول؛ في البلازما يحدث ملايين التفاعلات في الثانية وتتوزع الطاقات في تصادمات متتابعة.',
         'One isolated reaction; in a plasma millions occur per second and the energies spread through further collisions.'],
  take: ['النيوترون يحمل 80 بالمئة من الطاقة، ولهذا تُستخرج حرارة الاندماج من مهدئ النيوترونات لا من البلازما.',
         'The neutron carries 80 percent of the energy, which is why fusion heat is captured in a neutron blanket, not the plasma.'],
  src: 'NNDC Q-value; IAEA Fusion Physics (2012), ch.2; Bosch & Hale (1992)',
  ctrl: [['n', 'عدد التفاعلات في الثانية', 'Reactions per second', 1e17, 1e21, 1e17, 1e20]],
  calc(v) {
    var Q = 17.59 * 1e6 * LAB.C.e;
    var P = v.n * Q;
    return {
      tiles: [['القدرة', 'Power', P / 1e6, 'MW', 0],
              ['طاقة النيوترون', 'Neutron energy', 14.07, 'MeV', 2],
              ['طاقة الهيليوم', 'Helium energy', 3.52, 'MeV', 2]],
      draw: function (ctx, W, H, lang) {
        var cy = H / 2 - 20;
        L.circle(ctx, W * 0.24, cy, 26, '#7aa7d8');
        L.mix(ctx, W * 0.24, cy + 46, ['D'], { align: 'center', size: 14, color: L.INK });
        L.circle(ctx, W * 0.24 + 62, cy, 30, '#c084fc');
        L.mix(ctx, W * 0.24 + 62, cy + 50, ['T'], { align: 'center', size: 14, color: L.INK });
        L.arrow(ctx, W * 0.24 + 96, cy, W * 0.24 + 150, cy, '#f5b93b', 2);
        L.circle(ctx, W * 0.62, cy, 34, '#f5b93b');
        L.mix(ctx, W * 0.62, cy + 54, ['⁴He', '3.52 MeV'], { align: 'center', size: 12, color: L.INK });
        L.arrow(ctx, W * 0.62 + 38, cy - 40, W * 0.62 + 120, cy - 90, '#8fd3f4', 2);
        L.mix(ctx, W * 0.62 + 124, cy - 92, ['n', '14.07 MeV'], { size: 12, color: '#8fd3f4' });
        L.mix(ctx, 40, H - 24, [lang === 'ar' ? 'القدرة' : 'power', LAB.sci(P / 1e6), 'MW'], { size: 13, color: '#7ef0c0' });
        L.caption(ctx, W, [['مخطط التفاعل'], ['reaction diagram']], lang);
      }
    };
  }
});
