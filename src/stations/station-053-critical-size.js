/* محطة 53 — الحجم الحرج والتسرب */
LAB.add({
  g: 'mod', id: 'critical-size',
  t: ['الحجم الحرج', 'Critical size'],
  idea: ['كلما صغر المفاعل زاد تسرب النيوترونات من سطحه، ولهذا لكل تركيب حجم حرج لا يعمل تحته.',
         'The smaller the core, the more neutrons leak from its surface, so every lattice has a critical size below which it cannot run.'],
  eq: 'k_eff = k∞/(1 + L²·B²)   ·   B = π/R للكرة',
  simp: ['نموذج انتشار بسيط بحدود عارية بلا عاكس؛ المفاعلات الحقيقية فيها عاكس يقلل الحجم الحرج بنسبة معتبرة.',
         'A simple diffusion model with a bare boundary and no reflector; real cores have reflectors that cut the critical size noticeably.'],
  take: ['كرة من اليورانيوم-235 النقي تحتاج نصف قطر 8.4 سنتيمتر لتكون حرجة، وهي كتلة نحو 50 كيلوغراماً.',
         'A bare sphere of pure uranium-235 needs a radius of 8.4 cm to go critical, about 50 kilograms.'],
  src: 'Lamarsh & Baratta ch.6; Oklo natural reactor data; IAEA criticality safety guides',
  ctrl: [['R', 'نصف القطر', 'Core radius', 5, 60, 0.5, 20, 'cm'],
         ['L', 'طول الانتشار L', 'Diffusion length L', 1, 10, 0.1, 2.8, 'cm'],
         ['kinf', 'k اللانهائي', 'Infinite k', 1.02, 1.5, 0.01, 1.3]],
  calc(v) {
    var B2 = Math.pow(Math.PI / v.R, 2);
    var keff = v.kinf / (1 + v.L * v.L * B2);
    var Rc = Math.PI * v.L / Math.sqrt(v.kinf - 1);
    return {
      tiles: [['نصف القطر الحرج', 'Critical radius', Rc, 'cm', 2],
              ['k الفعلي', 'Effective k', keff, '', 3],
              ['التسرب', 'Leakage', (1 - 1 / (1 + v.L * v.L * B2)) * 100, '%', 1]],
      plot: {
        xr: [5, 60], yr: [0.6, 1.6],
        xl: ['نصف القطر', 'Core radius'], xu: 'cm',
        yl: ['k الفعلي', 'Effective k'], yu: '',
        curves: [{ pts: LAB.series(5, 60, 120, function (r) { return v.kinf / (1 + v.L * v.L * Math.pow(Math.PI / r, 2)); }), color: '#f5b93b' }],
        hlines: [{ y: 1, label: ['حرج', 'critical'], color: '#fb7185' }],
        marks: [{ x: v.R, y: keff, label: ['هنا', 'here'], val: keff.toFixed(3) }]
      }
    };
  }
});
