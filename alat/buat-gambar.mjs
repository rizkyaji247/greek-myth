// Pembuat gambar gaya vas Yunani. Jalankan: node alat/buat-gambar.mjs
import { writeFileSync } from 'node:fs';
import { TEMA } from './tema.mjs';
const OUT = new URL('../assets/gambar/', import.meta.url);
let T, TL, TD, K, W, R;
const palet = n => { const t = TEMA[n]; [T, TL, TD, K, W, R] = [t.dasar, t.terang, t.redup, t.gelap, t.krem, t.aksenGambar]; };
palet('chaos');
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const f = n => +n.toFixed(1);
const save = (name, w, h, body) => writeFileSync(new URL(name, OUT),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`);
const line = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const fill = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`;
const smooth = p => p.reduce((s, [x, y], i) => {
  if (!i) return `M${f(x)} ${f(y)}`;
  const [a, b] = p[i - 1], [c, d] = p[i - 2] || p[i - 1], [e, g] = p[i + 1] || p[i];
  return s + `C${f(a + (x - c) / 6)} ${f(b + (y - d) / 6)} ${f(x - (e - a) / 6)} ${f(y - (g - b) / 6)} ${f(x)} ${f(y)}`;
}, '');

// Bingkai meander
function meander(x, y, w, s, c, bg) {
  const u = s / 6, n = Math.round(w / (6 * u)), k = w / (n * 6 * u);
  let d = '';
  for (let i = 0; i < n; i++) {
    const o = x + i * 6 * u * k, X = v => f(o + v * u * k), Y = v => f(y + v * u);
    d += `M${X(0)} ${Y(5)}V${Y(1)}H${X(5)}V${Y(4)}H${X(2)}V${Y(2.7)}H${X(3.5)}M${X(0)} ${Y(5)}H${X(6)}`;
  }
  return `<rect x="${x}" y="${y - u}" width="${w}" height="${s + 2 * u}" fill="${bg}"/>` +
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(u * .72)}" stroke-linecap="square"/>` +
    `<path d="M${x} ${y - u}H${x + w}M${x} ${y + s + u}H${x + w}" stroke="${c}" stroke-width="${f(u * .6)}"/>`;
}
const rays = (x, y, w, h, n, c) => Array.from({ length: n }, (_, i) => {
  const a = w / n, o = x + i * a; return `M${f(o + a * .12)} ${y + h}L${f(o + a / 2)} ${y}L${f(o + a * .88)} ${y + h}Z`;
}).join('').replace(/^/, `<path fill="${c}" d="`) + '"/>';
const tongues = (x, y, w, h, n) => Array.from({ length: n }, (_, i) => {
  const a = w / n, o = x + i * a + a * .1, b = a * .8;
  return `<path d="M${f(o)} ${y}v${f(h - b / 2)}a${f(b / 2)} ${f(b / 2)} 0 0 0 ${f(b)} 0v${f(-(h - b / 2))}z" fill="${i % 2 ? R : K}"/>`;
}).join('');

// Pusaran angin di dalam celah: busur makin rapat ke pusat hitam
function gusts(cx, cy, rx, ry, rings, c, inner = .2) {
  let s = '';
  for (let i = 0; i < rings; i++) {
    const t = inner + (1 - inner) * (i / (rings - 1)) ** 1.25;
    let a = rnd() * 6.28; const end = a + 6.28;
    while (a < end - .25) {
      const len = Math.min(.5 + rnd() * 1.5, end - a - .12), p = [];
      for (let q = 0; q <= 14; q++) {
        const g = a + len * q / 14, r = t * (1 + .05 * q / 14);
        p.push([cx + Math.cos(g) * rx * r, cy + Math.sin(g) * ry * r]);
      }
      s += line(smooth(p), c, f(1.2 + 4.2 * t), `opacity="${f(.35 + .65 * t)}"`);
      a += len + .1 + rnd() * .22;
    }
  }
  return s;
}

// Tepi celah: satu garis bergerigi halus dengan lapisan goresan sejajar
function lip(pts, dir, W0, edgeY) {
  const base = smooth(pts), back = `L${W0 + 20} ${edgeY}L-20 ${edgeY}Z`;
  let s = fill(base + back, T);
  for (let i = 1; i <= 7; i++) {
    const q = pts.map(([x, y], j) => [x, y + dir * (i * 13 + i * i * 2.1) + Math.sin(j * 1.7 + i) * 3 * i * .4]);
    s += line(smooth(q), K, f(7 - i * .75));
  }
  return s + line(base, TL, 5);
}

// ---------- 1. Gambar utama ----------
{
  const w = 1600, h = 900;
  const up = [[-20, 306], [110, 290], [240, 272], [360, 276], [500, 240], [640, 236], [780, 186], [930, 176], [1080, 142], [1230, 158], [1380, 132], [1500, 150], [1620, 128]];
  const lo = [[-20, 612], [100, 630], [230, 640], [370, 668], [500, 670], [650, 706], [800, 716], [950, 752], [1100, 744], [1260, 768], [1400, 752], [1520, 772], [1620, 764]];
  save('chaos-utama.svg', w, h, `<rect width="${w}" height="${h}" fill="${K}"/>` +
    gusts(1130, 455, 590, 400, 17, T, .16) +
    `<ellipse cx="1130" cy="455" rx="92" ry="50" fill="#050302"/>` +
    lip(up, -1, w, -10) + lip(lo, 1, w, h + 10) +
    meander(0, 14, w, 46, K, T) +
    `<rect y="826" width="${w}" height="74" fill="${T}"/><rect y="820" width="${w}" height="7" fill="${K}"/>` + rays(0, 832, w, 68, 40, K));
}

// ---------- Kepala profil gaya figur hitam ----------
function head({ x, y, s = 1, flip = 1, skin = K, inc = T, beard, veil, wreath = R }) {
  let b = '';
  if (veil) b += fill('M8-58C-34-66-68-30-66 18C-66 60-78 96-96 128L-20 128L-6 60Z', skin) +
    line('M4-50C-30-56-57-26-55 18C-55 58-66 94-82 126', inc, 2.4) + line('M-10-36C-32-34-44-10-43 20C-43 58-50 92-60 126', inc, 2);
  b += fill('M34-30L38-20L63 10C64 15 56 17 49 17C54 20 55 23 48 26C54 29 53 34 46 36C51 42 50 50 40 53C30 56 20 54 13 57C14 72 18 86 26 100L-34 100C-28 80-28 62-32 40C-46 22-50-8-38-28C-24-52 18-54 34-30Z', skin);
  if (beard) b += fill('M-6 8C2 26 20 30 46 27C54 34 52 44 58 62C62 78 66 84 72 92C44 92 14 80-4 52Z', skin) +
    [0, 1, 2, 3].map(i => line(`M${4 + i * 10} ${30 + i * 2}C${10 + i * 11} ${46 + i} ${22 + i * 10} ${64 + i} ${38 + i * 8} ${78 + i * 3}`, inc, 1.8)).join('') +
    line('M-6 8C2 26 20 30 46 27', inc, 2.4);
  // rambut, ikat kepala
  b += line('M34-30C22-12 6-14-2 6C-6 20-18 28-34 34', inc, 2.4);
  for (let i = 0; i < 5; i++) b += line(`M${20 - i * 11} ${-38 + i * 1.5}C${10 - i * 9} ${-24 + i * 4} ${-4 - i * 7} ${-10 + i * 6} ${-12 - i * 5} ${8 + i * 5}`, inc, 1.6);
  b += line('M35-27C14-32-16-24-44-4', wreath === W ? W : inc, 9) + line('M35-27C14-32-16-24-44-4', wreath, 5.5);
  // telinga, mata, alis, mulut
  b += line('M-1 6C-9 0-11 14-2 17', inc, 2.4);
  b += fill('M16-3C24-12 36-9 43-1C34 5 24 5 16-3Z', inc) + `<circle cx="31" cy="-3" r="4.6" fill="${skin}"/>`;
  b += line('M14-14C24-22 34-18 42-10', inc, 2.4) + line('M38 26L48 26', inc, 2) + line('M50 12C47 11 46 14 48 16', inc, 1.6);
  return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${b}</g>`;
}
function wing(x, y, s, flip) {
  let b = ''; const n = 11;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), a = -2.05 - t * 1.25, L = 330 - 175 * t, ex = Math.cos(a) * L, ey = Math.sin(a) * L;
    const d = `M${f(-10 - 20 * t)} ${f(20 * t)}Q${f(ex * .75 - 70)} ${f(ey * .42 + 10)} ${f(ex)} ${f(ey)}`;
    b += line(d, T, 34) + line(d, K, 28) + line(d, T, 2);
  }
  b += fill('M6-30C-40-128-120-120-150-46C-150 6-90 50-10 46Z', K) + line('M6-30C-40-128-120-120-150-46C-150 6-90 50-10 46', T, 3);
  b += line('M-22-68C-74-106-124-84-134-36C-128 2-84 28-26 34', W, 6, 'stroke-dasharray="0.1 14"');
  b += line('M-4-34C-36-84-88-82-106-34C-104-4-70 18-18 22', R, 9);
  for (let r = 0; r < 3; r++) for (let q = 0; q < 4 - r; q++) b += line(`M${-26 - q * 18 - r * 8} ${-32 + r * 15}q-9 12-18 0`, T, 2.2);
  return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${b}</g>`;
}
const star = (x, y, r, c) => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? r * .36 : r; d += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * q)} ${f(y + Math.sin(a) * q)}`; } return fill(d + 'Z', c); };
const torso = (x, y, s, flip, robe) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">` +
  fill('M-34-4C-62 4-92 14-104 40C-112 90-104 150-124 300L112 300C98 200 94 130 96 60C94 24 58 6 24-4C8 12-18 12-34-4Z', K) +
  line('M-34-2C-18 18 8 18 24-2', T, 3) + line('M-42 4C-22 32 14 32 34 4', robe, 8) +
  line('M-104 40C-60 70-40 160-70 300', T, 2.6) + line('M96 60C40 84-6 170-10 300', T, 2.6) + line('M96 92C60 120 34 190 40 300', T, 2.6) + line('M-80 26C-30 66-20 100-34 300', T, 2.2) + '</g>';
const arm = (p, hand, flip = 1) => { const d = 'M' + p.map(q => q.join(' ')).join('L'); const [x, y] = p[p.length - 1];
  return line(d, T, 40) + line(d, K, 34) + `<g transform="translate(${x} ${y}) rotate(${hand}) scale(1 ${flip})">` +
    fill('M-6-15C10-20 24-16 32-12L66-15C72-14 72-7 66-7L38-4L72-3C78-1 77 6 71 6L38 6L64 12C69 15 66 21 60 20L30 15C16 20 4 18-6 15Z', K) + fill('M4-12C10-26 22-34 30-32C35-28 26-22 22-12Z', K) + '</g>'; };

// ---------- 2. Erebus dan Nyx muncul dari Chaos ----------
{
  const w = 1400, h = 760; let s = `<rect width="${w}" height="${h}" fill="${T}"/>`;
  s += wing(470, 340, .84, 1) + torso(500, 330, 1.12, 1, R);
  for (const [a, b, r] of [[440, 420, 13], [500, 480, 11], [560, 420, 12], [430, 530, 11], [585, 520, 11], [510, 560, 10]]) s += star(a, b, r, W);
  s += head({ x: 508, y: 222, s: 1.12, veil: 1, wreath: W });
  s += arm([[590, 390], [650, 440], [716, 372]], -62);
  s += torso(950, 330, 1.18, -1, W);
  s += [0, 1, 2, 3].map(i => line(`M${872 + i * 3} ${440 + i * 28}q22 14 44 0t44 0t44 0t44 0`, R, 7)).join('');
  s += head({ x: 944, y: 220, s: 1.16, flip: -1, beard: 1 });
  s += arm([[852, 396], [790, 470], [748, 520]], 128, -1);
  // celah: figur keluar sebatas pinggang
  const top = [[-20, 640], [110, 622], [230, 606], [330, 566], [430, 584], [540, 604], [640, 590], [740, 610], [850, 594], [960, 606], [1070, 572], [1170, 604], [1290, 624], [1420, 640]];
  s += fill(smooth(top) + `L1420 ${h}L-20 ${h}Z`, K) + line(smooth(top), T, 4);
  for (let i = 1; i < 5; i++) s += line(smooth(top.map(([x, y], j) => [x, y + i * 17 + Math.sin(j + i) * 4])), T, 4 - i * .7, `stroke-dasharray="${120 + i * 40} ${22 + i * 9}"`);
  // nama, seperti prasasti pada vas
  const L = { N: 'M0 30V0L18 30V0', Y: 'M0 0L9 14L18 0M9 14V30', X: 'M0 0H18M3 15H15M0 30H18', E: 'M17 0H0V30H17M0 15H13', R: 'M0 30V0C22-2 22 17 0 16', B: 'M0 0V30C22 31 22 15 0 15C19 15 19-1 0 0Z', O: 'M9 0C-3 0-3 30 9 30C21 30 21 0 9 0Z', S: 'M17 0H0L11 15L0 30H17' };
  const word = (t, x, y) => [...t].map((c, i) => `<g transform="translate(${x + i * 29} ${y})">${line(L[c], K, 4.5)}</g>`).join('');
  s += word('NYX', 640, 176) + word('EREBOS', 1070, 236);
  s += tongues(0, 0, w, 44, 56) + `<rect y="44" width="${w}" height="5" fill="${K}"/>` + meander(0, 700, w, 42, K, T);
  save('erebus-nyx.svg', w, h, s);
}

// ---------- 3. Petir Zeus dan panas yang mencengkeram Chaos ----------
{
  const w = 1400, h = 760; let s = `<rect width="${w}" height="${h}" fill="${K}"/>`;
  s += gusts(700, 640, 760, 210, 9, TD, .3);
  const flame = (x, y, H, b, c) => fill(`M${x - b} ${y}C${x - b * 1.3} ${y - H * .4} ${x + b * .2} ${y - H * .55} ${x - b * .2} ${y - H}C${x + b * 1.1} ${y - H * .7} ${x + b * .5} ${y - H * .42} ${x + b * 1.05} ${y - H * .5}C${x + b * 1.3} ${y - H * .25} ${x + b} ${y - H * .1} ${x + b} ${y}Z`, c);
  for (let i = 0; i < 17; i++) { const x = 40 + i * 83, e = Math.min(1, Math.abs(x - 700) / 520); s += flame(x, 700, 90 + 170 * e + (i % 3) * 26, 34, i % 2 ? T : TL) + flame(x + 3, 700, 46 + 90 * e, 15, R); }
  // keraunos: petir bergaya teratai ganda
  const half = g => { let q = '';
    for (const [a, L, b] of [[0, 250, 24], [-24, 214, 18], [24, 214, 18], [-48, 172, 15], [48, 172, 15]])
      q += `<g transform="rotate(${a})">${fill(`M0 0C${b} -${L * .35} ${b * .9} -${L * .6} 0 -${L}C-${b * .9} -${L * .6} -${b} -${L * .35} 0 0Z`, T)}${line(`M0-24V-${L * .8}`, K, 3)}</g>`;
    for (const m of [-1, 1]) q += line(`M${m * 14}-14C${m * 90} -26 ${m * 150} -70 ${m * 138} -118C${m * 130} -146 ${m * 96} -138 ${m * 102} -114`, T, 11);
    return `<g transform="${g}">${q}</g>`; };
  s += `<g transform="translate(700 352) scale(1)">` + half('translate(0 -34)') + half('translate(0 34) rotate(180)') +
    `<rect x="-24" y="-46" width="48" height="92" rx="10" fill="${T}"/>` + [-26, -8, 10, 28].map(v => line(`M-22 ${v}H22`, K, 5)).join('') + '</g>';
  s += meander(0, 12, w, 40, T, K) + `<rect y="700" width="${w}" height="60" fill="${K}"/>` + meander(0, 708, w, 40, T, K);
  save('petir-zeus.svg', w, h, s);
}

// ---------- 4. Gerbang, Chaos yang gelap, dan para Titan di seberangnya ----------
{
  const w = 1400, h = 760; let s = `<rect width="${w}" height="${h}" fill="${T}"/>`;
  // akar bumi
  for (let i = 0; i < 30; i++) { const x = 14 + i * 47.5, L = 60 + rnd() * 85, q = (rnd() - .5) * 44; const d = `M${x} 48C${x + q} ${70 + L * .3} ${x - q} ${60 + L * .6} ${f(x + q * .8)} ${f(60 + L)}`; s += line(d, K, f(5 + rnd() * 7)) + line(`M${x} ${f(56 + L * .4)}q${f(-q * .6)} 18 ${f(-q)} 40`, K, 3.4); }
  // gerbang perunggu
  const gx = 70, gy = 250, gw = 330, gh = 410;
  s += `<rect x="${gx - 26}" y="${gy - 34}" width="${gw + 52}" height="34" fill="${K}"/>` + fill(`M${gx - 40} ${gy - 34}L${gx + gw / 2} ${gy - 92}L${gx + gw + 40} ${gy - 34}Z`, K) + line(`M${gx} ${gy - 44}L${gx + gw / 2} ${gy - 78}L${gx + gw} ${gy - 44}`, T, 4);
  s += `<rect x="${gx - 20}" y="${gy}" width="${gw + 40}" height="${gh}" fill="${K}"/>`;
  for (const k of [0, 1]) { const X = gx + k * (gw / 2 + 3), D = gw / 2 - 3; s += `<rect x="${X}" y="${gy + 14}" width="${D}" height="${gh - 14}" fill="none" stroke="${T}" stroke-width="4"/>`;
    for (let r = 0; r < 4; r++) { const Y = gy + 30 + r * 96; s += `<rect x="${X + 16}" y="${Y}" width="${D - 32}" height="76" fill="none" stroke="${T}" stroke-width="3"/>`; for (let q = 0; q < 4; q++) s += `<circle cx="${X + 32 + q * 32.5}" cy="${Y + 38}" r="8" fill="${r % 2 ? W : T}"/>`; } }
  // Chaos: jurang di tengah
  const L1 = [[520, 170], [496, 260], [520, 350], [488, 440], [508, 540], [480, 620], [470, 720]], R1 = [[930, 170], [962, 260], [934, 350], [968, 440], [944, 540], [978, 620], [990, 720]];
  s += `<defs><clipPath id="j"><path d="${smooth(L1)}L990 720${smooth([...R1].reverse()).replace('M', 'L')}Z"/></clipPath></defs>`;
  s += `<g clip-path="url(#j)"><rect x="440" y="150" width="600" height="600" fill="${K}"/>` + gusts(728, 450, 350, 350, 13, T, .2) + '</g>';
  for (const [P, d] of [[L1, -1], [R1, 1]]) for (let i = 1; i < 4; i++) s += line(smooth(P.map(([x, y], j) => [x + d * i * 13, y + Math.sin(j + i) * 4])), K, 6 - i * 1.4);
  // para Titan di seberang, terikat
  s += `<g>` + [[1290, 372, .86], [1180, 392, .9], [1070, 412, .94]].map(([x, y, k], i) =>
    torso(x, y + 96 * k, .82 * k, -1, i % 2 ? W : R) + head({ x, y, s: k, flip: -1, beard: 1, wreath: i % 2 ? W : R })).join('') + '</g>';
  for (let i = 0; i < 10; i++) s += `<ellipse cx="${1012 + i * 40}" cy="${600 + (i % 2) * 7}" rx="25" ry="11" fill="none" stroke="${i % 2 ? K : W}" stroke-width="7"/>`;
  s += `<rect y="660" width="470" height="44" fill="${K}"/><rect x="990" y="660" width="410" height="44" fill="${K}"/>`;
  s += tongues(0, 0, w, 44, 56) + `<rect y="44" width="${w}" height="5" fill="${K}"/>` + meander(0, 706, w, 40, K, T);
  save('gerbang-titan.svg', w, h, s);
}

// ---------- Bingkai dan variabel CSS untuk setiap tema ----------
{
  let css = '/* Dibuat otomatis oleh alat/buat-gambar.mjs dari alat/tema.mjs. Jangan diubah langsung. */\n';
  for (const [n, t] of Object.entries(TEMA)) {
    for (const [g, c, bg] of [['gelap', t.gelap, t.dasar], ['terang', t.dasar, t.gelap]])
      save(`meander-${g}-${n}.svg`, 48, 60, `<rect width="48" height="60" fill="${bg}"/><path d="M0 46V14H40V38H16V27H28M0 46H48" fill="none" stroke="${c}" stroke-width="5.6" stroke-linecap="square"/><path d="M0 4H48M0 56H48" stroke="${c}" stroke-width="4"/>`);
    css += `[data-tema="${n}"] { --dasar: ${t.dasar}; --terang: ${t.terang}; --redup: ${t.redup}; --gelap: ${t.gelap}; --putih: ${t.putih}; --krem: ${t.krem}; --aksen: ${t.aksen}; --bingkai-gelap: url(gambar/meander-gelap-${n}.svg); --bingkai-terang: url(gambar/meander-terang-${n}.svg); }\n[data-warna="${n}"] { --warna: ${t.dasar}; }\n`;
  }
  writeFileSync(new URL('../assets/tema.css', import.meta.url), css);
}

// ==================== GAIA ====================
palet('gaia');
const LANGIT = '#173a5e', LAUT = '#0e4a4c';
// Dalam figur hitam, kulit perempuan dilukis putih; rambut dan pakaian tetap hitam.
function kepalaPutih({ x, y, s = 1, flip = 1, garis = K, rambut = K, mahkota = R }) {
  let b = fill('M-20-44C-46-34-56-6-50 24C-48 60-62 92-74 132C-52 142-30 138-14 126C-22 90-14 60-6 40L20-40Z', rambut);
  b += fill('M30-34L38-20L63 10C64 15 56 17 49 17C54 20 55 23 48 26C54 29 53 34 46 36C51 42 50 50 40 53C30 56 20 54 13 57C14 72 18 86 26 104L-22 104C-18 80-20 60-22 40C-30 10-20-30 30-34Z', W);
  b += fill('M34-32C22-12 6-12-2 8C-6 26-14 36-24 46C-52 30-54-14-34-34C-12-54 20-54 34-32Z', rambut);
  for (let i = 0; i < 6; i++) b += line(`M${22 - i * 10} ${-37 + i * 1.2}C${12 - i * 9} ${-22 + i * 4} ${-2 - i * 7} ${-8 + i * 6} ${-10 - i * 4.6} ${10 + i * 5}`, rambut === K ? T : K, 1.6);
  for (let i = 0; i < 4; i++) b += line(`M${-28 - i * 6} ${44 + i}C${-26 - i * 6} 74 ${-30 - i * 9} 104 ${-34 - i * 10} ${126 + i}`, rambut === K ? T : K, 1.6);
  // mahkota tinggi (polos)
  b += fill('M35-31L28-78C6-92-28-88-48-72L-42-18C-18-38 12-42 35-31Z', mahkota) + line('M35-31C12-42-18-38-42-18', W, 5) + line('M28-78C6-92-28-88-48-72', W, 5) +
    [0, 1, 2, 3].map(i => `<circle cx="${20 - i * 18}" cy="${-60 + i * i * 1.6}" r="5" fill="${W}"/>`).join('');
  b += line('M-1 8C-9 2-11 16-2 19', garis, 2.4) + `<circle cx="-3" cy="31" r="5.5" fill="${mahkota}"/>`;
  b += line('M16-3C24-12 36-9 43-1C34 5 24 5 16-3Z', garis, 2.4) + `<circle cx="31" cy="-3" r="4.6" fill="${garis}"/>` + line('M14-14C24-22 34-18 42-10', garis, 2.6) + line('M37 26L48 26', garis, 2.2) + line('M50 12C47 11 46 14 48 16', garis, 1.6);
  b += line('M-18 76C-4 88 10 88 22 80', mahkota, 5) + line('M39 49C30 54 20 54 13 57', garis, 1.6);
  return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${b}</g>`;
}
const tangan = (p, hand, { flip = 1, w = 34, c = W, tepi = K, k = 1 } = {}) => { const d = smooth(p), [x, y] = p[p.length - 1];
  return line(d, tepi, w + 5) + line(d, c, w) + `<g transform="translate(${x} ${y}) rotate(${hand}) scale(${k} ${k * flip})" stroke="${tepi}" stroke-width="2.4">` +
    fill('M-6-15C10-20 24-16 32-12L66-15C72-14 72-7 66-7L38-4L72-3C78-1 77 6 71 6L38 6L64 12C69 15 66 21 60 20L30 15C16 20 4 18-6 15Z', c) + fill('M4-12C10-26 22-34 30-32C35-28 26-22 22-12Z', c) + '</g>'; };
// Badan Gaia: bahu lebar (eurysternos, "berdada lapang"), kain berhias
function badanGaia(x, y, s, flip, kain = K, inc = T, bawah = 420) {
  const id = 'g' + Math.round(x) + Math.round(y);
  const d = `M-30-6C-70 4-128 16-146 52C-150 110-136 170-150 ${bawah}L150 ${bawah}C136 170 150 110 146 52C128 16 70 4 30-6C12 12-12 12-30-6Z`;
  let b = `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>` + fill(d, kain) + `<g clip-path="url(#${id})">`;
  b += fill(`M-150 40C-90 70-30 160 10 ${bawah}L110 ${bawah}C60 190-20 60-90 6Z`, R) + line(`M-150 40C-90 70-30 160 10 ${bawah}`, W, 4) + line(`M-90 6C-20 60 60 190 110 ${bawah}`, W, 4);
  for (let r = 0; r < 7; r++) for (let q = 0; q < 8; q++) { const X = -140 + q * 42 + (r % 2) * 21, Y = 70 + r * 52; const m = -90 + (Y - 6) * .5, left = -150 + (Y - 40) * .42;
    if (X > m + 34 || X < left - 14) b += `<path d="M${X} ${Y - 8}V${Y + 8}M${X - 8} ${Y}H${X + 8}" stroke="${inc}" stroke-width="3"/>`; }
  b += '</g>' + line('M-34 0C-20 26 20 26 34 0', W, 7) + line('M-46 6C-26 42 26 42 46 6', inc, 3);
  for (const m of [-1, 1]) b += `<circle cx="${m * 96}" cy="28" r="11" fill="${W}"/><circle cx="${m * 96}" cy="28" r="5" fill="${R}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${b}</g>`;
}
const gandum = (x, y, h, r, c = K) => { let b = line(`M0 0C6 ${-h * .4} -4 ${-h * .7} 0 ${-h}`, c, 5);
  for (let i = 0; i < 6; i++) for (const m of [-1, 1]) b += fill(`M0 ${-h + i * 13}C${m * 16} ${-h + i * 13 - 4} ${m * 18} ${-h + i * 13 - 20} ${m * 9} ${-h + i * 13 - 27}C${m * 2} ${-h + i * 13 - 18} 0 ${-h + i * 13 - 8} 0 ${-h + i * 13}Z`, c);
  return `<g transform="translate(${x} ${y}) rotate(${r})">${b}</g>`; };
const tunas = (x, y, s, c = K) => `<g transform="translate(${x} ${y}) scale(${s})">${line('M0 4V-46', c, 5)}${[[-1, -8], [1, -18], [-1, -28], [1, -38]].map(([m, v]) => fill(`M0 ${v}C${m * 14} ${v - 20} ${m * 34} ${v - 18} ${m * 38} ${v - 10}C${m * 28} ${v + 4} ${m * 12} ${v + 4} 0 ${v}Z`, c)).join('')}${fill('M0-40C-9-52-6-64 0-72C6-64 9-52 0-40Z', c)}</g>`;
// Tanah hitam dengan lapisan goresan
function tanah(pts, w, h, n = 7, step = 20) {
  let s = fill(smooth(pts) + `L${w + 20} ${h}L-20 ${h}Z`, K) + line(smooth(pts), T, 4);
  for (let i = 1; i <= n; i++) s += line(smooth(pts.map(([x, y], j) => [x, y + i * step + Math.sin(j * 1.3 + i) * 5])), i % 3 ? T : R, f(5 - i * .4), `stroke-dasharray="${90 + i * 46} ${18 + i * 7}"`);
  return s;
}
const HURUF = { G: 'M0 30V0H16', A: 'M0 30L9 0L18 30M4 20H14', I: 'M4 0V30', O: 'M9 0C-3 0-3 30 9 30C21 30 21 0 9 0Z', Y: 'M0 0L9 14L18 0M9 14V30', R: 'M0 30V0C22-2 22 17 0 16', N: 'M0 30V0L18 30V0', S: 'M17 0H0L11 15L0 30H17', E: 'M17 0H0V30H17M0 15H13', P: 'M0 30V0H18V30', T: 'M0 0H20M10 0V30', K: 'M0 0V30M18 0L0 16L18 30', Z: 'M0 0H18L0 30H18', '-': '' };
const tulis = (t, x, y, c = K, k = 1) => { let o = x; return [...t].map(q => { const g = `<g transform="translate(${o} ${y}) scale(${k})">${line(HURUF[q], c, 4.5)}</g>`; o += (q === 'I' ? 19 : 29) * k; return g; }).join(''); };
const ombak = (x, y, n, u, c) => Array.from({ length: n }, (_, i) => fill(`M${x + i * u} ${y}C${x + i * u + u * .1} ${y - u * .75} ${x + i * u + u * .85} ${y - u * .85} ${x + i * u + u * .9} ${y - u * .32}C${x + i * u + u * .8} ${y - u * .58} ${x + i * u + u * .48} ${y - u * .42} ${x + i * u + u * .62} ${y - u * .14}C${x + i * u + u * .72} ${y - u * .02} ${x + i * u + u * .9} ${y} ${x + i * u + u} ${y}Z`, c)).join('');

// ---------- Gaia 1. Gambar utama ----------
{
  const w = 1600, h = 900, X = 1110; let s = `<rect width="${w}" height="${h}" fill="${T}"/>`;
  s += badanGaia(X, 392, 1.5, -1);
  s += tangan([[X - 206, 478], [X - 300, 560], [X - 330, 440], [X - 338, 356]], -84, { w: 50, k: 1.35 }) + tangan([[X + 206, 478], [X + 300, 560], [X + 330, 440], [X + 338, 356]], -96, { w: 50, k: 1.35, flip: -1 });
  s += gandum(X - 350, 350, 190, -14) + gandum(X - 346, 344, 210, 0) + gandum(X + 356, 344, 210, 4) + gandum(X + 360, 352, 190, 16);
  s += kepalaPutih({ x: X - 4, y: 252, s: 1.72, flip: -1 });
  const g = [[-20, 742], [130, 730], [280, 738], [430, 716], [580, 690], [720, 640], [860, 612], [1000, 640], [1110, 652], [1230, 636], [1370, 606], [1490, 640], [1620, 676]];
  s += tanah(g, w, h, 8, 22);
  for (const [x, y, k] of [[70, 738, .9], [190, 734, 1.2], [330, 734, .8], [470, 710, 1.15], [610, 682, .85], [1545, 656, 1.1]]) s += tunas(x, y, k);
  s += meander(0, 14, w, 46, K, T) + `<rect y="838" width="${w}" height="62" fill="${T}"/><rect y="832" width="${w}" height="7" fill="${K}"/>` + ombak(-10, 892, 34, 48, K);
  save('gaia-utama.svg', w, h, s);
}

// ---------- Gaia 2. Langit, gunung, dan laut lahir dari Gaia ----------
{
  const w = 1400, h = 800, cx = 700, cy = 690; let s = `<rect width="${w}" height="${h}" fill="${T}"/>`;
  const busur = (r, c, lw) => line(`M${cx - r} ${cy}A${r} ${r * .93} 0 0 1 ${cx + r} ${cy}`, c, lw, 'style="stroke-linecap:butt"');
  s += busur(590, LANGIT, 112) + busur(652, LANGIT, 5) + busur(526, LANGIT, 5);
  for (let i = 0; i < 15; i++) { if (i === 7) continue; const a = Math.PI + (i + .5) * Math.PI / 15, r = 590 + (i % 2 ? 22 : -20); s += star(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .93, i % 2 ? 11 : 17, i % 3 ? W : TEMA.uranus.terang); }
  // gunung
  for (const [x, y, b, t] of [[352, 690, 150, 290], [470, 690, 120, 210], [245, 690, 92, 170]]) {
    s += fill(`M${x - b} ${y}C${x - b * .55} ${y - t * .4} ${x - b * .3} ${y - t * .8} ${x} ${y - t}C${x + b * .24} ${y - t * .8} ${x + b * .5} ${y - t * .45} ${x + b} ${y}Z`, K) + line(`M${x - b} ${y}C${x - b * .55} ${y - t * .4} ${x - b * .3} ${y - t * .8} ${x} ${y - t}C${x + b * .24} ${y - t * .8} ${x + b * .5} ${y - t * .45} ${x + b} ${y}`, T, 3.5);
    s += fill(`M${x} ${y - t}C${x - b * .14} ${y - t * .9} ${x - b * .22} ${y - t * .8} ${x - b * .27} ${y - t * .72}L${x - b * .08} ${y - t * .78}L${x + b * .04} ${y - t * .69}L${x + b * .16} ${y - t * .78}L${x + b * .27} ${y - t * .72}C${x + b * .2} ${y - t * .85} ${x + b * .1} ${y - t * .92} ${x} ${y - t}Z`, W);
    for (let i = 0; i < 3; i++) s += line(`M${x - b * .1 + i * 16} ${y - t * .6 + i * 20}C${x - b * .1 + i * 26} ${y - t * .4} ${x + i * 22} ${y - t * .2} ${x + b * .1 + i * 24} ${y - 14}`, T, 2.2);
  }
  // laut
  s += `<rect x="905" y="600" width="256" height="92" fill="${LAUT}"/>` + ombak(905, 602, 4, 64, LAUT) + ombak(921, 648, 4, 56, TEMA.pontos.dasar) + ombak(905, 690, 5, 50, W);
  s += badanGaia(cx, 440, .98, 1, K, T, 300) + tangan([[cx - 134, 498], [cx - 196, 540], [cx - 214, 462]], -104, { w: 32, k: .85, flip: -1 }) + tangan([[cx + 134, 498], [cx + 196, 540], [cx + 214, 462]], -76, { w: 32, k: .85 });
  s += kepalaPutih({ x: cx, y: 346, s: 1.14 });
  s += tanah([[-20, 690], [160, 680], [340, 688], [520, 672], [700, 684], [880, 676], [1060, 690], [1240, 682], [1420, 690]], w, h, 3, 16);
  s += tulis('OYRANOS', 602, 126, W) + tulis('GAIA', 790, 372) + tulis('OYREA', 340, 362, K, .78) + tulis('PONTOS', 946, 508, K, .9);
  s += `<rect y="742" width="${w}" height="58" fill="${T}"/>` + meander(0, 750, w, 40, K, T);
  save('gaia-melahirkan.svg', w, h, s);
}

// ---------- Gaia 3. Sabit bergerigi untuk Kronos ----------
{
  const w = 1400, h = 760; let s = `<rect width="${w}" height="${h}" fill="${T}"/>`;
  s += badanGaia(400, 346, 1.16, 1) + tangan([[250, 420], [200, 500], [262, 548]], 20, { w: 38 });
  s += kepalaPutih({ x: 402, y: 234, s: 1.34 });
  // sabit
  const gigi = Array.from({ length: 11 }, (_, i) => { const a = -2.75 + i * .235, r = 104; return `L${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}L${f(Math.cos(a + .118) * (r - 15))} ${f(Math.sin(a + .118) * (r - 15))}`; }).join('');
  s += `<g transform="translate(730 262)">` + line('M-96 40L-112 168', K, 17) + line('M-100 74L-104 108', W, 5) + fill(`M-104 44${gigi}L96 34C150-70 74-146-14-140C-92-134-130-50-104 44Z`, K) + line('M84 12C116-66 60-124-12-120C-66-116-100-66-104-10', T, 3) + '</g>';
  s += tangan([[536, 410], [566, 448], [600, 412]], -14, { w: 38 });
  // Kronos bersembunyi di balik batu
  s += torso(1010, 330, 1.2, -1, R) + head({ x: 1004, y: 218, s: 1.2, flip: -1, beard: 1, wreath: W });
  s += arm([[910, 396], [826, 432], [742, 404]], 196, -1);
  const batu = [[830, 780], [842, 640], [900, 560], [980, 590], [1050, 548], [1130, 566], [1200, 520], [1270, 580], [1330, 660], [1360, 780]];
  s += fill(smooth(batu) + 'Z', K) + line(smooth(batu), T, 4) + line('M900 566C920 620 900 660 930 712M1050 552C1036 610 1080 640 1064 712M1200 526C1190 590 1236 620 1220 712M980 594C990 620 984 640 996 668M1130 570C1140 600 1132 630 1148 660', T, 3);
  s += tanah([[-20, 640], [120, 622], [250, 600], [360, 616], [470, 622], [590, 606], [720, 640], [860, 660], [1000, 668], [1150, 662], [1300, 668], [1420, 660]], w, h, 4, 18);
  s += tunas(80, 628, .9) + tunas(720, 638, .7);
  s += tulis('GAIA', 150, 160) + tulis('KRONOS', 1110, 176);
  s += tongues(0, 0, w, 44, 56) + `<rect y="44" width="${w}" height="5" fill="${K}"/>` + `<rect y="696" width="${w}" height="64" fill="${T}"/>` + meander(0, 706, w, 40, K, T);
  save('gaia-sabit.svg', w, h, s);
}

// ---------- Gaia 4. Menerima Zeus di Kreta, pada malam hari ----------
{
  const w = 1400, h = 760, cx = 700; let s = `<rect width="${w}" height="${h}" fill="${K}"/>`;
  for (let i = 0; i < 26; i++) s += star(40 + ((i * 211) % 1320), 90 + ((i * 97) % 210), 6 + (i % 4) * 3, i % 3 ? W : T);
  // gunung dan mulut gua
  const gn = [[-20, 640], [90, 560], [190, 470], [290, 400], [400, 270], [520, 170], [640, 116], [760, 112], [880, 160], [1000, 262], [1110, 380], [1210, 452], [1310, 560], [1420, 640]];
  s += fill(smooth(gn) + `L1420 ${h}L-20 ${h}Z`, T);
  for (let i = 1; i < 6; i++) s += line(smooth(gn.map(([x, y], j) => [cx + (x - cx) * (1 - i * .035), y + i * 17 + Math.sin(j + i) * 4])), K, 5.5 - i * .7, `stroke-dasharray="${140 + i * 30} ${16 + i * 8}"`);
  const gua = [[372, 700], [384, 560], [430, 420], [510, 300], [610, 232], [720, 222], [830, 246], [920, 320], [980, 430], [1014, 560], [1024, 700]];
  s += fill(smooth(gua) + 'Z', K) + line(smooth(gua), R, 9);
  for (const [x, y, k] of [[70, 600, 1], [150, 540, 1.15], [236, 476, .95], [300, 420, .8], [1096, 398, .8], [1176, 462, 1], [1262, 536, 1.15], [1340, 604, .95]]) s += tunas(x, y - 6, k, TL);
  s += badanGaia(cx, 420, 1.16, 1, TD, K, 320) + kepalaPutih({ x: cx + 2, y: 310, s: 1.3, garis: K, rambut: '#3a1d10', mahkota: R });
  // Zeus dibedong
  s += head({ x: 814, y: 490, s: .6, flip: -1, skin: W, inc: K, wreath: T });
  s += `<g transform="translate(728 574) rotate(-18)">` + fill('M-150 0C-140-38-40-52 60-44C96-40 96 40 60 44C-40 52-140 38-150 0Z', W) + [0, 1, 2, 3, 4].map(i => line(`M${-116 + i * 40} ${-30 - i * 3}L${-84 + i * 40} ${32 + i * 2.6}M${-84 + i * 40} ${-34 - i * 2.4}L${-116 + i * 40} ${29 + i * 3}`, R, 5)).join('') + '</g>';
  s += tangan([[546, 500], [540, 640], [640, 634]], -8, { w: 40 }) + tangan([[852, 494], [900, 610], [812, 616]], 176, { w: 40, flip: -1 });
  s += tulis('GAIA', 528, 336, T) + tulis('ZEYS', 1040, 640, K, .9);
  s += meander(0, 12, w, 40, T, K) + `<rect y="696" width="${w}" height="64" fill="${K}"/>` + meander(0, 706, w, 40, T, K);
  save('gaia-zeus.svg', w, h, s);
}
