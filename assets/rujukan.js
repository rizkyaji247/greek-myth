// Mengubah nomor baris Theogony menjadi tautan. Diklik: muncul kotak berisi teks Indonesia, Yunani, dan Inggris dari theogony.js.
// Alamat tautannya sendiri menuju terjemahan Evelyn-White di Theoi (untuk tab baru, atau bila kotak gagal dibuka).
// Peramban melompat ke kalimatnya dan menyorotnya (text fragment). Bila tidak didukung, halaman terbuka di awal babnya.
// Cara pakai: <a class="rujuk">116–117</a>. Nomor baru: tambahkan kata awal barisnya di AWAL dan kata akhirnya di AKHIR.
const TEKS_THEOGONY = 'https://www.theoi.com/Text/HesiodTheogony.html';
// Baris pertama tiap bab di Theoi; bab ke-n punya jangkar #n
const BAB = [1, 116, 134, 211, 233, 270, 334, 410, 453, 507, 617, 736, 820, 886, 963];
const AWAL = {
  104: 'Hail, children of Zeus', 116: 'Verily at the first Chaos', 117: 'wide-bosomed Earth, the ever-sure', 118: 'the deathless ones who hold', 119: 'dim Tartarus in the depth',
  120: 'Eros (Love), fairest', 123: 'From Chaos came forth', 124: 'but of Night were born', 126: 'And Earth first bare', 129: 'And she brought forth long Hills', 131: 'She bare also the fruitless deep',
  132: 'But afterwards she lay with Heaven', 133: 'But afterwards she lay with Heaven', 135: 'Theia and Rhea', 137: 'After them was born Cronos', 139: 'And again, she bare the Cyclopes', 147: 'And again, three other sons',
  154: 'For of all the children that were born', 159: 'But vast Earth groaned within', 173: 'vast Earth rejoiced greatly', 174: 'set and hid him in an ambush', 183: 'for all the bloody drops',
  211: 'And Night bare hateful Doom', 226: 'But abhorred Strife', 233: 'And Sea begat Nereus', 237: 'And yet again he got great Thaumas', 238: 'being mated with Earth',
  463: 'For he learned from Earth', 468: 'But when she was about to bear Zeus', 479: 'Him did vast Earth receive', 494: 'beguiled by the deep suggestions',
  617: 'But when first their father was vexed', 624: 'But the son of Cronos and the other', 626: 'brought them up again to the light', 687: 'Then Zeus no longer held back', 700: 'Astounding heat seized',
  718: 'and bound them', 728: 'grow the roots of the earth', 736: 'And there, all in their order, are the sources and ends of gloomy earth', 742: 'but cruel blast upon blast', 748: 'where Night and Day draw near',
  807: 'And there, all in their order, are the sources and ends of the dark earth', 813: 'And beyond, away from all the gods', 814: 'live the Titans, beyond', 820: 'But when Zeus had driven the Titans', 821: 'huge Earth bare her youngest', 822: 'of the love of Tartarus',
  681: 'a heavy quaking reached dim', 682: 'reached dim Tartarus', 713: 'And amongst the foremost Cottus', 717: 'and buried them beneath', 720: 'as far beneath the earth', 726: 'Round it runs a fence of bronze', 730: 'by the counsel of Zeus', 732: 'for Poseidon fixed gates', 734: 'There Gyes and Cottus',
  744: 'There stands the awful home', 746: 'In front of it the son of Iapetus', 758: 'And there the children of dark Night', 767: 'There, in front, stand the echoing', 775: 'And there dwells the goddess loathed', 839: 'But he thundered hard and mightily', 850: 'Hades trembled where he rules', 868: 'Zeus cast him into',
  371: 'And Theia was subject', 378: 'And Eos bare to Astraeus', 984: 'And Eos bare to Tithonus', 697: 'flame unspeakable rose', 176: 'And Heaven came, bringing', 217: 'Also she bare the Destinies', 223: 'Also deadly Night bare Nemesis', 274: 'Gorgons who dwell beyond glorious', 481: 'Thither came Earth carrying', 756: 'but the other holds in her arms', 904: 'and the Moerae (Fates)',
  121: 'who unnerves the limbs', 188: 'And so soon as he had cut', 201: 'And with her went Eros', 213: 'And again the goddess murky', 514: 'But Menoetius was outrageous', 669: 'whom Zeus brought up',
  907: 'And Eurynome, the daughter', 910: 'from whose eyes as they',
  161: 'and she made the element of grey flint', 207: 'But these sons', 501: 'And he set free from their deadly bonds', 886: 'Now Zeus, king of the gods',
  1: 'From the Heliconian Muses', 22: 'And one day they taught Hesiod', 498: 'And Zeus set it fast', 632: 'the lordly Titans from high', 834: 'and again, at another, he would hiss', 859: 'And flame shot forth', 1008: 'And Cytherea with the beautiful crown',
  105: 'celebrate the holy race', 240: 'And of Nereus and rich-haired Doris', 265: 'And Thaumas wedded Electra', 270: 'And again, Ceto bare to Phorcys', 280: 'And when Perseus cut off her head', 295: 'And in a hollow cave she bare', 306: 'Men say that Typhaon', 375: 'And Eurybia, bright goddess', 383: 'And Styx the daughter of Ocean',
  409: 'Also she bare Asteria', 678: 'The boundless sea rang', 695: 'All the land seethed', 930: 'And of Amphitrite and the loud', 1006: 'And the silver-shod goddess Thetis',
  881: 'But when the blessed gods had finished', 883: 'they pressed far-seeing Olympian Zeus',
};
const AKHIR = {
  107: 'briny Sea did rear', 192: 'came to sea-girt Cyprus', 236: 'just and kindly thoughts', 264: 'skilled in excellent crafts', 269: 'as time they dart along', 286: 'the thunder and lightning', 305: 'nor grows old all her days', 332: 'stout Heracles overcame him', 336: 'offspring of Ceto and Phorcys',
  377: 'all men in wisdom', 385: 'wonderful children', 411: 'honoured above all', 678: 'the earth crashed loudly', 696: 'the unfruitful sea', 933: 'an awful god', 1007: 'the destroyer of men',
  4: 'almighty son of Cronos', 34: 'both first and last', 118: 'peaks of snowy Olympus', 23: 'under holy Helicon', 500: 'marvel to mortal men', 634: 'in union with Cronos', 835: 'mountains re-echoed', 861: 'when he was smitten', 1010: 'many wooded glens',
  160: 'being straitened', 172: 'our father of evil name', 210: 'would come afterwards', 506: 'over mortals and immortals', 623: 'great grief at heart',
  115: 'which of them first came to be', 116: 'came to be', 117: 'foundations of all', 119: 'the wide-pathed Earth', 122: 'all men within them', 123: 'black Night', 125: 'in love with Erebus', 128: 'for the blessed gods', 130: 'glens of the hills',
  132: 'sweet union of love', 133: 'deep-swirling Oceanus', 135: 'Mnemosyne', 138: 'his lusty sire', 146: 'craft were in their works', 153: 'in their great forms', 159: 'being straitened', 173: 'in spirit', 175: 'the whole plot',
  182: 'fall from his hand', 187: 'all over the boundless earth', 211: 'black Fate', 225: 'hard-hearted Strife', 232: 'swears a false oath', 238: 'fair-cheeked Ceto', 239: 'heart of flint within her',
  465: 'contriving of great Zeus', 479: 'from Rhea', 480: 'to bring up', 484: 'Mount Aegeum', 494: 'of Earth', 497: 'he had swallowed last', 628: 'cause to vaunt themselves', 700: 'Chaos', 705: 'meeting together in strife',
  718: 'bitter chains', 728: 'unfruitful sea', 742: 'this way and that', 745: 'wrapped in dark clouds', 757: 'in a vaporous cloud', 814: 'gloomy Chaos', 821: 'Typhoeus', 822: 'golden Aphrodite', 868: 'wide Tartarus', 893: 'in place of Zeus',
  374: 'live in the wide heaven', 382: 'heaven is crowned', 987: 'a man like the gods', 697: 'to the bright upper air', 177: 'full upon her', 212: 'the tribe of Dreams', 216: 'beyond glorious Ocean', 222: 'a sore penalty', 275: 'clear-voiced Hesperides', 481: 'through the black night', 906: 'evil and good to have',
  121: 'overcomes the mind', 202: 'assembly of the gods', 206: 'love and graciousness', 213: 'lay with none', 516: 'exceeding pride', 669: 'from Erebus beneath the earth', 911: 'beneath their brows',
  120: 'among the deathless gods', 682: 'their hard missiles', 721: 'to Tartarus', 725: 'reach Tartarus upon the tenth', 730: 'drives the clouds', 733: 'round it on every side', 735: 'holds the aegis', 739: 'even the gods abhor', 748: 'unwearying hands', 766: 'the deathless gods', 774: 'and awful Persephone', 806: 'through a rugged place', 810: 'even the gods abhor', 819: 'his daughter to wed', 851: 'who live with Cronos',
};
function tautanTheogony(nomor) {
  const [a, b = a] = nomor.split('–'), bab = TEKS_THEOGONY + '#' + BAB.filter(n => n <= +a).length, sandi = t => encodeURIComponent(t).replace(/-/g, '%2D');
  if (!AWAL[a]) { console.warn('Rujukan belum ada:', nomor); return bab; }
  if (!AKHIR[b]) console.warn('Rujukan belum ada:', nomor);
  return bab + ':~:text=' + sandi(AWAL[a]) + (AKHIR[b] ? ',' + sandi(AKHIR[b]) : '');
}
function isiRujukan(a) {
  a.href = tautanTheogony(a.textContent); a.target = '_blank'; a.rel = 'noopener';
  a.title = 'Baca Theogony baris ' + a.textContent; a.setAttribute('aria-haspopup', 'dialog');
  a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    muatTeks().then(() => bukaKotak(a), () => window.open(a.href, '_blank', 'noopener'));
  });
}

// --- Kotak teks ---
const FOLDER_ASET = document.currentScript?.src.replace(/[^/]*$/, '');
let teksDimuat, kotak;
function muatTeks() {
  return teksDimuat ??= new Promise((jadi, gagal) => {
    const s = document.createElement('script');
    s.src = FOLDER_ASET + 'theogony.js'; s.onload = jadi;
    s.onerror = () => { teksDimuat = null; gagal(); };
    document.head.append(s);
  });
}
// Potongan Evelyn-White untuk baris a–b. Bila kata awal atau akhirnya belum tercatat, seluruh paragrafnya yang dipakai.
function teksInggris(a, b) {
  const t = THEOGONY.inggris, tanda = [[1, 0], ...[...t.matchAll(/\[(\d+)\]/g)].map(m => [+m[1], m.index])];
  let i = AWAL[a] ? t.indexOf(AWAL[a]) : -1, j = AKHIR[b] ? t.indexOf(AKHIR[b], Math.max(i, 0)) : -1;
  const lengkap = i >= 0 && j >= 0;
  if (lengkap) { j += AKHIR[b].length; while (/[.,;:!?”"]/.test(t[j] || '')) j++; }
  else { i = tanda.filter(m => m[0] <= a).at(-1)[1]; j = tanda.find(m => m[0] > b)?.[1] ?? t.length; }
  const sebelum = t.slice(0, i).replace(/\s*\[\d+\]\s*$/, '').trimEnd(), isi = t.slice(i, j).trim();
  return {
    paragraf: ((!sebelum || /[.!?”"]$/.test(sebelum) ? '' : '… ') + isi + (/[.!?”"]$/.test(isi) ? '' : ' …')).split(/\s*\[\d+\]\s*/).filter(Boolean),
    lengkap,
  };
}
function buat(nama, isi = {}, ...anak) { const e = Object.assign(document.createElement(nama), isi); e.append(...anak); return e; }
function bukaKotak(a) {
  const nomor = a.textContent, [awal, akhir = awal] = nomor.split('–').map(Number);
  if (!kotak) {
    kotak = buat('dialog', { className: 'kotak-teks' });
    kotak.setAttribute('aria-labelledby', 'judul-teks');
    kotak.addEventListener('click', e => { if (e.target === kotak) kotak.close(); });
    document.body.append(kotak);
  }
  const larik = (daftar, bahasa) => {
    const ol = buat('div', { className: 'larik', lang: bahasa });
    daftar.slice(awal - 1, akhir).forEach((t, k) => {
      const n = awal + k, no = buat('span', { className: 'no-larik', textContent: k === 0 || n % 5 === 0 ? n : '' });
      no.setAttribute('aria-hidden', 'true');
      ol.append(buat('p', {}, no, buat('span', { textContent: t })));
    });
    return ol;
  };
  const en = teksInggris(awal, akhir), inggris = buat('div', { lang: 'en' }, ...en.paragraf.map(p => buat('p', { textContent: p })));
  const bagian = [['Indonesia', larik(THEOGONY.indonesia, 'id')], ['Yunani', larik(THEOGONY.yunani, 'grc')], ['Inggris', inggris]]
    .map(([nama, isi]) => buat('section', {}, buat('h3', { textContent: nama }), isi));
  const badan = buat('div', { className: 'badan-teks', tabIndex: 0 }, ...bagian);
  if (/[[\]]/.test(THEOGONY.yunani.slice(awal - 1, akhir).join(''))) bagian[1].append(buat('p', { className: 'ket', textContent: 'Kurung siku menandai baris yang diragukan keasliannya oleh penyunting.' }));
  if (!en.lengkap) bagian[2].append(buat('p', { className: 'ket', textContent: 'Yang tampil seluruh paragrafnya, jadi bisa lebih panjang dari baris yang dirujuk.' }));
  badan.append(buat('p', { className: 'ket' },
    'Indonesia: terjemahan AI dari teks Yunani, bukan terjemahan resmi. Yunani: A. Rzach, 1908. Inggris: H. G. Evelyn-White, 1914. ',
    buat('a', { href: a.href, target: '_blank', rel: 'noopener', textContent: 'Buka di Theoi' })));
  const tutup = buat('button', { type: 'button', className: 'tutup', textContent: 'Tutup', onclick: () => kotak.close() });
  const kepala = buat('header', {}, buat('h2', { id: 'judul-teks' }, buat('i', { textContent: 'Theogony' }), ' ' + nomor), tutup);
  // Kutipan panjang: tombol untuk melompat antarbahasa
  if (akhir - awal > 5) kepala.append(buat('div', { className: 'lompat' }, ...bagian.map(s => buat('button', {
    type: 'button', textContent: s.firstChild.textContent, onclick: () => { badan.scrollTop = s.offsetTop - badan.offsetTop; },
  }))));
  kotak.replaceChildren(kepala, badan);
  const tema = a.closest('[data-tema]')?.dataset.tema; if (tema) kotak.dataset.tema = tema;
  kotak.style.cssText = '';
  kotak.showModal(); badan.scrollTop = 0;
  // Layar lebar: di dekat tautannya. Layar sempit: menempel di bawah (diatur di gaya.css)
  if (matchMedia('(min-width: 761px)').matches) {
    const r = a.getClientRects()[0], w = kotak.offsetWidth, h = kotak.offsetHeight, L = document.documentElement.clientWidth, T = innerHeight, j = 10;
    const bawah = T - r.bottom - j * 2, atas = r.top - j * 2;
    const y = h <= bawah ? r.bottom + j : h <= atas ? r.top - j - h : Math.max(j, Math.min(r.bottom + j, T - h - j));
    kotak.style.left = Math.max(j, Math.min(r.left - 24, L - w - j)) + 'px'; kotak.style.top = y + 'px';
  }
}
document.querySelectorAll('a.rujuk').forEach(isiRujukan);
