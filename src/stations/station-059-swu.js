/* محطة 59 — التخصيب ووحدات العمل الفاصل */
LAB.add({
  g: 'mod', id: 'swu',
  t: ['التخصيب والعمل الفاصل', 'Enrichment and SWU'],
  idea: ['رفع نسبة اليورانيوم-235 من 0.711 إلى 4.5 بالمئة يحتاج فصلاً كبيراً، وتكلفته تُقاس بوحدات العمل الفاصل لكل كيلوغرام من المنتج.',
         'Raising uranium-235 from 0.711 to 4.5 percent needs a lot of separation, priced in separative work units per kilogram of product.'],
  eq: 'V(x) = (2x−1)·ln(x/(1−x))   ·   SWU = P·V(x_p) + W·V(x_w) − F·V(x_f)',
  simp: ['قيم إنتاجية مثالية بلا فقد ولا خلط؛ المحطات الحقيقية تحتاج 10 إلى 20 بالمئة أكثر، والطاقة تختلف بالتقنية.',
         'Ideal separation with no losses or mixing; real plants need 10 to 20 percent more, and energy depends on the technology.'],
  take: ['كيلوغرام واحد من يورانيوم مخصب إلى 4.5 بالمئة يحتاج نحو 7 كيلوغرامات وقود طبيعي و6.5 وحدة عمل فاصل.',
         'One kilogram of uranium enriched to 4.5 percent needs about 7 kg of natural feed and 6.5 SWU.'],
  src: 'IAEA Nuclear Energy Series NF-T-4.1; World Nuclear Association enrichment data; NRC',
  ctrl: [['xp', 'التخصيب المطلوب', 'Product enrichment', 1, 20, 0.1, 4.5, '%'],
         ['xw', 'تخصيب المخلفات', 'Tails assay', 0.1, 0.5, 0.01, 0.25, '%']],
  calc(v) {
    var xf = 0.00711, xp = v.xp / 100, xw = v.xw / 100;
    if (xp <= xw) xp = xw + 1e-6;
    var F = (xp - xw) / (xf - xw);
    var W = F - 1;
    function V(x) { return (2 * x - 1) * Math.log(x / (1 - x)); }
    var swu = V(xp) + W * V(xw) - F * V(xf);
    return {
      tiles: [['وقود طبيعي لكل كغ منتج', 'Natural feed per kg product', F, 'kg', 2],
              ['وحدات العمل الفاصل', 'Separative work', swu, 'SWU/kg', 2],
              ['المخلفات', 'Tails', W, 'kg', 2]],
      plot: {
        xr: [1, 20], yr: [0, 20],
        xl: ['التخصيب المطلوب', 'Product enrichment'], xu: '%',
        yl: ['العمل الفاصل', 'Separative work'], yu: 'SWU/kg',
        curves: [{ pts: LAB.series(1, 20, 120, function (p) {
          var q = p / 100, F2 = (q - xw) / (xf - xw);
          return V(q) + (F2 - 1) * V(xw) - F2 * V(xf);
        }), color: '#f5b93b' }],
        marks: [{ x: v.xp, y: swu, label: ['هنا', 'here'], val: swu.toFixed(1) + ' SWU' }]
      }
    };
  }
});
