// Build: dashboard/index.base.html + dashboard/dashboard.{js,css} -> index.html
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
let html = read('./dashboard/index.base.html');
const js = read('./dashboard/dashboard.js');
const css = read('./dashboard/dashboard.css');
// Setiap jangkar wajib muncul tepat satu kali; jika tidak, build gagal.
function replace(from, to) {
  if (html.split(from).length !== 2) throw new Error('Jangkar tidak unik/tidak ada: ' + from);
  html = html.replace(from, () => to);
}
// 1. Ganti isi rute "/" saja
const start = 'j.jsx(k,{path:`/`,element:', end = 'j.jsx(k,{path:`/materi`';
const a = html.indexOf(start), b = html.indexOf(end);
if (a < 0 || b < a) throw new Error('Rute beranda tidak ditemukan');
replace(html.slice(a, b), start + 'j.jsx(DbHome,{state:e,best:c})}),');
// 2. Sisipkan komponen, 3. kelas nav, 4. CSS, 5. viewport untuk safe area
replace('ga.createRoot(document.getElementById(`root`))', js + ';ga.createRoot(document.getElementById(`root`))');
replace('className:`fixed inset-x-0 bottom-0 flex', 'className:`db-nav fixed inset-x-0 bottom-0 flex');
replace('/*$vite$:1*/</style>', '/*$vite$:1*/\n' + css + '</style>');
replace('width=device-width,initial-scale=1', 'width=device-width,initial-scale=1,viewport-fit=cover');
const s = html.indexOf('<script type="module" crossorigin>') + 34;
new vm.Script(html.slice(s, html.indexOf('</script>', s))); // cek sintaks
writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('Build OK:', Buffer.byteLength(html), 'byte');
