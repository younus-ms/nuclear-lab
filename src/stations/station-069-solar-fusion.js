/* محطة 69 — اندماج الشمس */
LAB.add({
  g: 'fuse', id: 'solar-fusion',
  t: ['اندماج الشمس', 'Fusion in the Sun'],
  idea: ['الشمس تدمج الهيدروجين إلى هيليوم عبر سلسلة بروتون-بروتون، وتفقد كتلة تحوّل إلى طاقة كل ثانية.',
         'The Sun fuses hydrogen into helium through the proton-proton chain and loses mass converted to energy every second.'],
  eq: '4¹H → ⁴He + 2e⁺ + 2ν + 26.73 MeV   ·   L☉ = 3.828e26 W',
  simp: ['قدرة ثابتة ومعدل حسابي مباشر؛ في الواقع 99 بالمئة من الطاقة تخرج من القلب فقط، والفووتونات تحتاج 100 ألف سنة للخروج.',
         'A constant luminosity and a direct rate calculation; in reality 99 percent comes from the core and photons take 100,000 years to escape.'],
  take: ['الشمس تحوّل 4.3 مليون طن من كتلتها إلى طاقة كل ثانية، أي 600 مليون طن هيدروجين إلى هيليوم.',
         'The Sun converts 4.3 million tonnes of its mass into energy every second, burning 600 million tonnes of hydrogen.'],
  src: 'NASA Solar Physics; Bethe (1939); PDG review of solar neutrinos',
  ctrl: [['f', 'نسبة من قدرة الشمس', 'Fraction of solar luminosity', 0.001, 100, 0.001, 100, '%']],
  calc(v) {
    var Lsun = 3.828e26 * v.f / 100;
    var dm = Lsun / Math.pow(LAB.C.c, 2);
    var mH = dm * (4 * 1.007825) / (26.73 / 931.494);
    return {
      tiles: [['القدرة', 'Luminosity', Lsun / 1e26, '×10²⁶ W', 3],
              ['كتلة تتحول إلى طاقة', 'Mass to energy', dm / 1e9, '10⁹ kg/s', 2],
              ['هيدروجين محترق', 'Hydrogen burned', mH / 1e9, '10⁹ kg/s', 1]],
      draw: function (ctx, W, H, lang) {
        L.circle(ctx, W / 2, H / 2 - 10, Math.min(W, H) * 0.26, '#f5b93b');
        L.circle(ctx, W / 2, H / 2 - 10, Math.min(W, H) * 0.13, '#fff1c2');
        L.mix(ctx, W / 2, H - 26, [lang === 'ar' ? 'القلب' : 'core'], { align: 'center', size: 12, color: L.INK });
        L.text(ctx, W / 2, H - 8, '15 MK', lang, 'center', { size: 11, color: L.DIM });
        L.text(ctx, W / 2, H / 2 - 4, '4¹H', lang, 'center', { size: 16, color: '#7a4a00' });
        L.text(ctx, W / 2, H / 2 + 22, '→ ⁴He', lang, 'center', { size: 14, color: '#7a4a00' });
        L.caption(ctx, W, [['سلسلة بروتون-بروتون'], ['proton-proton chain']], lang);
      }
    };
  }
});
