/* محطة 67 — نصف قطر الدوران في المجال المغناطيسي */
LAB.add({
  g: 'fuse', id: 'gyroradius',
  t: ['نصف قطر الدوران', 'Gyroradius'],
  idea: ['الجسيم المشحون يلف حول خط المجال المغناطيسي، ونصف قطر اللفة يحدد كم يمكن أن يهرب من البلازما قبل أن يُعاد.',
         'A charged particle spirals around a magnetic field line, and the radius of that spiral sets how far it can drift before being turned back.'],
  eq: 'r_L = m·v⊥/(q·B)   ·   f_c = q·B/(2π·m)',
  simp: ['جسيم واحد بلا تصادمات ولا مجال كهربائي موازٍ؛ البلازما الحقيقية فيها تصادمات تجعل الجسيم يتنقل بين الخطوط.',
         'A single particle with no collisions or parallel electric field; a real plasma has collisions that move particles between lines.'],
  take: ['أيون الديوتيريوم عند 15 كيلو إلكترون فولت في مجال 5 تسلا يدور في 2.5 مليمتر، أي أصغر ألف مرة من حجم المفاعل.',
         'A deuterium ion at 15 keV in a 5 tesla field spirals within 2.5 mm, a thousand times smaller than the machine.'],
  src: 'Wesson, Tokamaks, 4th ed. ch.2; ITER Physics Basis (1999)',
  ctrl: [['T', 'الحرارة', 'Temperature', 1, 40, 0.5, 15, 'keV'],
         ['B', 'المجال المغناطيسي', 'Magnetic field', 1, 12, 0.1, 5, 'T'],
         ['mi', 'الكتلة الذرية للأيون', 'Ion mass number', 1, 4, 1, 2]],
  calc(v) {
    var m = v.mi * 1.66053906660e-27, q = 1.602176634e-19;
    var E = v.T * 1e3 * q;
    var vperp = Math.sqrt(2 * E / m);
    var r = m * vperp / (q * v.B);
    return {
      tiles: [['نصف قطر الدوران', 'Gyroradius', r * 1000, 'mm', 2],
              ['تردد الدوران', 'Cyclotron frequency', q * v.B / (2 * Math.PI * m) / 1e6, 'MHz', 1],
              ['سرعة الجسيم', 'Particle speed', vperp / 1e3, 'km/s', 0]],
      plot: {
        xr: [1, 12], yr: [0, 30],
        xl: ['المجال المغناطيسي', 'Magnetic field'], xu: 'T',
        yl: ['نصف قطر الدوران', 'Gyroradius'], yu: 'mm',
        curves: [{ pts: LAB.series(1, 12, 100, function (B) { return m * vperp / (q * B) * 1000; }), color: '#8fd3f4' }],
        marks: [{ x: v.B, y: r * 1000, label: ['هنا', 'here'], val: (r * 1000).toFixed(2) + ' mm' }]
      }
    };
  }
});
