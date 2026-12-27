/* محطة 72 — كفاءة المحطة */
LAB.add({
  g: 'heat', id: 'plant-efficiency',
  t: ['كفاءة المحطة', 'Plant efficiency'],
  idea: ['الكفاءة هي الكهرباء الخارجة مقسومة على الحرارة الداخلة، والباقي كله حرارة يجب أن تُطرح في نهر أو برج تبريد.',
         'Efficiency is electricity out over heat in, and everything else is heat that must be dumped to a river or cooling tower.'],
  eq: 'η = P_electric/P_thermal   ·   Q_rejected = P_thermal − P_electric',
  simp: ['قدرة صافية عند أطراف المحطة بلا استهلاك المضخات الداخلية؛ في الواقع تخصم المضخات نحو 5 بالمئة.',
         'Net power at the plant terminals without internal pump loads; in practice pumps take about 5 percent.'],
  take: ['مفاعل 3000 ميغاواط حرارية بكفاءة 33 يعطي 1000 ميغاواط كهربائية ويطرح 2000 ميغاواط حرارة.',
         'A 3,000 MW thermal reactor at 33 percent gives 1,000 MW electric and rejects 2,000 MW of heat.'],
  src: 'IAEA PRIS performance data; Moran & Shapiro ch.8',
  ctrl: [['Pth', 'القدرة الحرارية', 'Thermal power', 500, 4500, 50, 3000, 'MW'],
         ['Pe', 'القدرة الكهربائية', 'Electric power', 100, 1800, 10, 1000, 'MW']],
  calc(v) {
    var eta = v.Pe / v.Pth;
    return {
      tiles: [['الكفاءة', 'Efficiency', eta * 100, '%', 1],
              ['الحرارة المطرودة', 'Heat rejected', v.Pth - v.Pe, 'MW', 0],
              ['وقود إضافي', 'Extra fuel for 1 point', 1 / eta, '×', 3]],
      draw: function (ctx, W, H, lang) {
        var w = W - 220, y = 90;
        var f = Math.min(1, eta);
        L.rect(ctx, 180, y, w, 40, '#22304d');
        L.rect(ctx, 180, y, w * f, 40, '#7ef0c0');
        L.rect(ctx, 180 + w * f, y, w * (1 - f), 40, '#fb7185');
        L.mix(ctx, 172, y + 26, [lang === 'ar' ? 'كهرباء' : 'electric', v.Pe.toFixed(0), 'MW'], { align: 'right', size: 12, color: L.INK });
        L.mix(ctx, 180, y - 14, [lang === 'ar' ? 'حرارة داخلة' : 'heat in', v.Pth.toFixed(0), 'MW'], { size: 12, color: L.DIM });
        L.mix(ctx, 180, y + 70, [lang === 'ar' ? 'مطرودة' : 'rejected', (v.Pth - v.Pe).toFixed(0), 'MW'], { size: 12, color: '#ffb3b3' });
        L.mix(ctx, 180, y + 120, [lang === 'ar' ? 'الكفاءة' : 'efficiency', (eta * 100).toFixed(1), '%'], { size: 16, color: '#f5b93b' });
        L.caption(ctx, W, [['ميزانية الطاقة'], ['power budget']], lang);
      }
    };
  }
});
