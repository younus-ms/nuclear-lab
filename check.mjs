/* check.mjs — يقرأ نتيجة الاختبار الذاتي من مخرجات المتصفح ويفشل عند أي مشكلة
   الاستخدام: node check.mjs dist/selftest-ar.txt */
import fs from 'node:fs';
const f = process.argv[2];
const txt = fs.readFileSync(f, 'utf8');
const m = txt.match(/id="selftest"[^>]*>([\s\S]*?)<\/pre>/);
if (!m) { console.error('لم أجد نتيجة الاختبار في الصفحة'); process.exit(2); }
const out = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
console.log(JSON.stringify(out, null, 1).slice(0, 4000));
const bad = out.problems || [];
console.log(`\nمحطات: ${out.stations}  عربي: ${JSON.stringify(out.langs.ar)}  إنجليزي: ${JSON.stringify(out.langs.en)}`);
if (out.stations !== 100 || bad.length) { console.error(`\nفشل: ${bad.length} مشكلة`); process.exit(1); }
console.log('كل الفحوص نجحت');
