/* build.mjs — يبني ملف HTML واحد من الشجرة، ويكتب فهرس المحطات
   الاستخدام: node build.mjs
   المخرجات: dist/Atomic-Nuclear-Lab.html و dist/stations.md */
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');
fs.mkdirSync(dist, { recursive: true });

const template = fs.readFileSync(path.join(src, 'template.html'), 'utf8');
const styles = fs.readFileSync(path.join(src, 'styles.css'), 'utf8');
const engine = fs.readFileSync(path.join(src, 'engine.js'), 'utf8');
const draw = fs.readFileSync(path.join(src, 'draw.js'), 'utf8');

const files = fs.readdirSync(path.join(src, 'stations'))
  .filter(f => /^station-\d{3}-.*\.js$/.test(f))
  .sort();

if (files.length !== 100) {
  console.error(`تحذير: عدد ملفات المحطات ${files.length} وليس 100`);
}

const stationJs = files.map(f => {
  const body = fs.readFileSync(path.join(src, 'stations', f), 'utf8');
  return `<script>/* ==== ${f} ==== */\n${body}</script>`;
}).join('\n');

const scripts = [
  `<script>${engine}</script>`,
  `<script>${draw}</script>`,
  stationJs,
  `<script>LAB.boot();</script>`
].join('\n');

const html = template
  .replace('/*__STYLES__*/', () => styles)
  .replace('<!--__SCRIPTS__-->', () => scripts);

const outFile = path.join(dist, 'Atomic-Nuclear-Lab.html');
fs.writeFileSync(outFile, html, 'utf8');

// فهرس المحطات: نستخرج العنوانين من كل ملف
const rows = files.map(f => {
  const body = fs.readFileSync(path.join(src, 'stations', f), 'utf8');
  const n = parseInt(f.slice(8, 11), 10);
  const g = (body.match(/g:\s*'([a-z]+)'/) || [])[1] || '?';
  const tm = body.match(/t:\s*\['([^']*)',\s*'([^']*)'\]/);
  return { n, g, ar: tm ? tm[1] : '', en: tm ? tm[2] : '' };
});
const groups = {
  atom: 'الذرة والطيف | Atom & Spectrum',
  nucl: 'النواة والربط | Nucleus & Binding',
  decay: 'النشاط الإشعاعي والاضمحلال | Radioactivity & Decay',
  dose: 'الإشعاع والجرعات والحجب | Radiation, Dose & Shielding',
  fiss: 'الانشطار والتفاعل المتسلسل | Fission & Chain Reaction',
  mod: 'المهدئات واقتصاد النيوترونات | Moderation & Neutron Economy',
  fuse: 'الاندماج | Fusion',
  heat: 'الحرارة والتبريد والكفاءة | Heat, Cooling & Efficiency',
  safety: 'السلامة والحوادث | Safety & Accidents',
  cycle: 'دورة الوقود والنفايات والتطبيقات | Fuel Cycle, Waste & Applications'
};
let md = '# فهرس المحطات — Stations index\n\n| # | المجموعة / Group | المحطة / Station (AR) | Station (EN) |\n|---|---|---|---|\n';
rows.forEach(r => {
  md += `| ${r.n} | ${groups[r.g] || r.g} | ${r.ar} | ${r.en} |\n`;
});
fs.writeFileSync(path.join(dist, 'stations.md'), md, 'utf8');

const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(0);
console.log(`تم البناء: ${files.length} محطة، ${kb} ك.ب → ${outFile}`);
