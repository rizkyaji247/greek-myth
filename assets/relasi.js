// Tokoh dan peta hubungan, dipakai bersama oleh semua halaman.
// Setelah sebuah halaman selesai, isi "halaman" pada tokohnya; tautannya otomatis muncul di semua peta.
const TOKOH = {
  chaos:    { nama: 'Chaos', arti: 'Celah', halaman: 'chaos.html' },
  gaia:     { nama: 'Gaia', arti: 'Bumi', halaman: 'gaia.html' },
  tartarus: { nama: 'Tartarus', arti: 'Kedalaman', halaman: 'tartarus.html' },
  eros:     { nama: 'Eros', arti: 'Hasrat', halaman: 'eros.html' },
  erebus:   { nama: 'Erebus', arti: 'Kegelapan', halaman: 'erebus.html' },
  nyx:      { nama: 'Nyx', arti: 'Malam', halaman: 'nyx.html' },
  aether:   { nama: 'Aether', arti: 'Udara terang', halaman: 'aether.html' },
  hemera:   { nama: 'Hemera', arti: 'Siang', halaman: 'hemera.html' },
  uranus:   { nama: 'Uranus', arti: 'Langit', halaman: 'uranus.html' },
  ourea:    { nama: 'Ourea', arti: 'Gunung-gunung', halaman: 'ourea.html' },
  nimfa:    { nama: 'Para Nimfa', arti: 'Penghuni lembah' },
  musai:    { nama: 'Para Musai', arti: 'Penyanyi Helikon' },
  pontos:   { nama: 'Pontos', arti: 'Laut', halaman: 'pontos.html' },
  nereus:   { nama: 'Nereus', arti: 'Orang Tua dari Laut' },
  thaumas:  { nama: 'Thaumas', arti: 'Yang mengagumkan' },
  phorkys:  { nama: 'Phorkys', arti: 'Dewa laut' },
  keto:     { nama: 'Keto', arti: 'Dewi laut' },
  eurybia:  { nama: 'Eurybia', arti: 'Berhati keras' },
  nereid:   { nama: 'Para Nereid', arti: 'Lima puluh dewi laut' },
  iris:     { nama: 'Iris dan Harpyia', arti: 'Pelangi dan badai' },
  monster:  { nama: 'Graiai, Gorgon, Ular', arti: 'Asal banyak monster' },
  angin:    { nama: 'Astraios, Pallas, Perses', arti: 'Cucu Pontos' },
  tidurmaut:{ nama: 'Hypnos dan Thanatos', arti: 'Tidur dan Maut' },
  moirai:   { nama: 'Para Moirai', arti: 'Pembagi nasib' },
  hesperid: { nama: 'Para Hesperides', arti: 'Penjaga apel emas' },
  eris:     { nama: 'Eris', arti: 'Perselisihan' },
  anaklain: { nama: 'Anak-anak lain', arti: 'Nemesis, Mimpi, Usia Tua, …' },
  atlas:    { nama: 'Atlas', arti: 'Penahan langit' },
  anaknyx:  { nama: 'Anak-anak Nyx', arti: 'Maut, Tidur, Moirai, …' },
  titan:    { nama: 'Para Titan', arti: 'Anak Gaia dan Uranus' },
  siklop:   { nama: 'Para Siklop', arti: 'Bermata satu' },
  hekaton:  { nama: 'Hekatonkheir', arti: 'Bertangan seratus' },
  darah:    { nama: 'Erinyes, Raksasa, Meliai', arti: 'Dari darah Uranus' },
  dewalaut: { nama: 'Dewa-dewa laut', arti: 'Thaumas, Phorkys, …' },
  typhon:   { nama: 'Typhon', arti: 'Typhoeus' },
  kronos:   { nama: 'Kronos', arti: 'Titan termuda' },
  rhea:     { nama: 'Rhea', arti: 'Titan' },
  poseidon: { nama: 'Poseidon', arti: 'Saudara Zeus' },
  afrodit:  { nama: 'Afrodit', arti: 'Lahir dari buih' },
  himeros:  { nama: 'Himeros', arti: 'Kerinduan' },
  kharites: { nama: 'Para Kharites', arti: 'Putri Zeus' },
  semua:    { nama: 'Dewa dan manusia', arti: 'Yang ditaklukkannya' },
  menoitios:{ nama: 'Menoitios', arti: 'Putra Iapetos' },
  zeus:     { nama: 'Zeus', arti: 'Cucu Gaia dan Uranus' },
};

// letak: [x, y, lebar]; isi: [penjelasan, baris Theogony (dipisah koma; tautannya dari rujukan.js)]
// garis: [dari, ke, jenis, jalur khusus]. Jenis: lahir, setelah (muncul sesudah, BUKAN anak),
//        pasangan, ganda (anak yang kemudian menjadi pasangan), peristiwa
const PETA = {
  chaos: {
    kotak: '0 0 1010 560',
    letak: { chaos: [500, 60, 118], erebus: [105, 205, 104], nyx: [290, 205, 92], eros: [436, 205, 92], tartarus: [660, 205, 112], gaia: [850, 205, 92], aether: [105, 355, 112], hemera: [230, 355, 100], anaknyx: [385, 355, 164], uranus: [730, 355, 100], ourea: [846, 355, 118], pontos: [955, 355, 86], titan: [730, 505, 158], zeus: [545, 505, 158] },
    garis: [['chaos', 'erebus', 'lahir'], ['chaos', 'nyx', 'lahir'], ['chaos', 'gaia', 'setelah'], ['chaos', 'tartarus', 'setelah'], ['chaos', 'eros', 'setelah'], ['erebus', 'nyx', 'pasangan'], ['erebus+nyx', 'aether', 'lahir'], ['erebus+nyx', 'hemera', 'lahir'], ['nyx', 'anaknyx', 'lahir'], ['gaia', 'uranus', 'lahir'], ['gaia', 'ourea', 'lahir'], ['gaia', 'pontos', 'lahir'], ['uranus', 'titan', 'lahir'], ['titan', 'zeus', 'lahir'], ['zeus', 'chaos', 'peristiwa'], ['titan', 'chaos', 'peristiwa']],
    isi: {
      chaos: ['Yang pertama menjadi ada. Tidak disebut punya orang tua maupun pasangan. Dari Chaos lahir Erebus dan Nyx.', '116, 123'],
      erebus: ['Lahir dari Chaos, bersama Nyx. Ia lalu menjadi pasangan Nyx dan ayah Aether serta Hemera.', '123–125'],
      nyx: ['Lahir dari Chaos, bersama Erebus. Dengan Erebus ia melahirkan Aether dan Hemera; kemudian, tanpa pasangan, ia melahirkan sederet daya gelap.', '123–125, 211–225'],
      eros: ['Disebut setelah Chaos, Gaia, dan Tartarus. Hesiod tidak mengatakan Eros anak Chaos. Penyair lain, Oppian, memang menyebutnya lahir dari Chaos.', '120–122'],
      tartarus: ['Disebut setelah Gaia, berada di dasar bumi. Bukan anak Chaos menurut bunyi teksnya. Kelak, bersama Gaia, menjadi orang tua Typhon.', '119, 820–822'],
      gaia: ['Muncul setelah Chaos. Teks memakai kata “kemudian”, bukan “dari”. Gaia memulai garis keturunannya sendiri.', '116–117, 126–138'],
      aether: ['Cucu Chaos. Terang di langit atas, justru lahir dari dua kegelapan: Nyx dan Erebus.', '124–125'],
      hemera: ['Cucu Chaos. Ia bergantian dengan ibunya: ketika Nyx pulang ke rumahnya, Hemera keluar.', '124–125, 748–757'],
      anaknyx: ['Cucu Chaos yang dilahirkan Nyx tanpa pasangan, antara lain Moros, Ker, Thanatos, Hypnos, Momos, para Moirai, Nemesis, Geras, dan Eris.', '211–225'],
      uranus: ['Dilahirkan Gaia sendirian, lalu menjadi pasangannya. Teks tidak mencatat hubungan darah dengan Chaos.', '126–133'],
      ourea: ['Dilahirkan Gaia sendirian. Teks tidak mencatat hubungan langsung dengan Chaos.', '129–130'],
      pontos: ['Dilahirkan Gaia “tanpa cinta yang manis”. Teks tidak mencatat hubungan langsung dengan Chaos.', '131–132'],
      titan: ['Setelah kalah perang, mereka tinggal jauh dari semua dewa, di seberang Chaos yang gelap.', '133–138, 813–814'],
      zeus: ['Saat ia melepaskan petirnya kepada para Titan, panas yang dahsyat mencengkeram Chaos.', '687–705'],
    },
  },
  gaia: {
    kotak: '0 0 1010 660',
    letak: { chaos: [500, 45, 118], gaia: [500, 180, 104], pontos: [100, 320, 100], ourea: [262, 320, 122], uranus: [500, 320, 104], tartarus: [915, 320, 116], dewalaut: [100, 465, 160], titan: [250, 465, 116], siklop: [405, 465, 112], hekaton: [555, 465, 146], darah: [752, 465, 208], typhon: [935, 465, 112], kronos: [270, 610, 120], rhea: [430, 610, 90], zeus: [640, 610, 164] },
    ganti: { titan: 'Dua belas anak' },
    garis: [['chaos', 'gaia', 'setelah'], ['gaia', 'pontos', 'ganda'], ['gaia', 'ourea', 'lahir'], ['gaia', 'uranus', 'ganda'], ['gaia', 'tartarus', 'pasangan'], ['pontos', 'dewalaut', 'lahir'], ['uranus', 'titan', 'lahir'], ['uranus', 'siklop', 'lahir'], ['uranus', 'hekaton', 'lahir'], ['uranus', 'darah', 'lahir'], ['tartarus', 'typhon', 'lahir'], ['titan', 'kronos', 'lahir'], ['titan', 'rhea', 'lahir'], ['kronos', 'rhea', 'pasangan'], ['rhea', 'zeus', 'lahir'],
      ['gaia', 'zeus', 'peristiwa', 'M640 580V270Q640 180 556 180'], ['gaia', 'kronos', 'peristiwa', 'M316 580Q339 552 339 510V270Q339 180 444 180']],
    isi: {
      chaos: ['Muncul lebih dulu daripada Gaia. Hesiod tidak menyebut Chaos sebagai orang tuanya.', '116–117'],
      gaia: ['Muncul kedua, setelah Chaos. Ia melahirkan langit, gunung, dan laut seorang diri, lalu menjadi ibu, penasihat, dan kadang penentang penguasa dunia.', '117, 126–138'],
      pontos: ['Anak yang dilahirkan Gaia “tanpa cinta yang manis”. Kelak menjadi pasangannya dan ayah para dewa laut.', '131–132, 233–239'],
      ourea: ['Gunung-gunung yang panjang, dilahirkan Gaia. Hesiod tidak menyebut seorang ayah.', '129–130'],
      uranus: ['Anak pertama Gaia, dilahirkan setara dengan dirinya untuk menutupinya dari segala sisi. Ia menjadi pasangan Gaia, lalu dikebiri atas rencana Gaia sendiri.', '126–128, 133–182'],
      tartarus: ['Muncul setelah Gaia, di kedalaman bumi. Lama kemudian menjadi pasangannya dan ayah Typhon.', '119, 820–822'],
      dewalaut: ['Thaumas, Phorkys, Keto, dan Eurybia lahir dari Gaia dan Pontos. Nereus hanya disebut anak Pontos; Apollodorus kemudian menyebut Gaia sebagai ibunya.', '233–239'],
      titan: ['Okeanos, Koios, Krios, Hyperion, Iapetos, Theia, Rhea, Themis, Mnemosyne, Phoibe, Tethys, dan Kronos. Semuanya anak Gaia dan Uranus.', '133–138'],
      siklop: ['Brontes, Steropes, dan Arges, anak Gaia dan Uranus. Merekalah pembuat petir Zeus.', '139–146'],
      hekaton: ['Kottos, Briareos, dan Gyges, anak Gaia dan Uranus. Atas nasihat Gaia, Zeus membebaskan mereka untuk melawan para Titan.', '147–153, 617–628'],
      darah: ['Darah Uranus jatuh ke tanah dan diterima Gaia. Setelah tahun-tahun berganti ia melahirkan para Erinyes, Raksasa, dan para nimfa Meliai.', '183–187'],
      typhon: ['Anak bungsu Gaia, dari Tartarus. Ia lahir setelah Zeus mengusir para Titan, dan menjadi lawan besar Zeus berikutnya.', '820–868'],
      kronos: ['Anak termuda Gaia dan Uranus. Ia menerima sabit dari Gaia. Kemudian Gaia dan Uranus meramalkan kejatuhannya, dan Gaia memperdayanya agar memuntahkan anak-anaknya.', '137–182, 463–465, 494'],
      rhea: ['Putri Gaia dan Uranus. Saat akan melahirkan Zeus ia memohon bantuan kedua orang tuanya, dan mereka mengabulkannya.', '135, 468–480'],
      zeus: ['Cucu Gaia. Gaia menerima dan menyembunyikannya di Kreta, membuka jalan kemenangannya, lalu menganjurkan para dewa menjadikannya raja.', '479–484, 626–628, 883–893'],
    },
  },
  tartarus: {
    kotak: '0 0 1010 430',
    letak: { chaos: [330, 50, 118], gaia: [180, 205, 104], tartarus: [500, 205, 130], eros: [770, 205, 92], titan: [100, 370, 164], typhon: [340, 370, 112], hekaton: [500, 370, 150], poseidon: [655, 370, 122], nyx: [775, 370, 86], zeus: [920, 370, 164] },
    garis: [['chaos', 'gaia', 'setelah'], ['chaos', 'tartarus', 'setelah'], ['chaos', 'eros', 'setelah'], ['gaia', 'tartarus', 'pasangan'], ['gaia+tartarus', 'typhon', 'lahir'], ['gaia', 'titan', 'lahir'], ['tartarus', 'titan', 'peristiwa'], ['tartarus', 'hekaton', 'peristiwa'], ['tartarus', 'poseidon', 'peristiwa'], ['tartarus', 'nyx', 'peristiwa'], ['tartarus', 'zeus', 'peristiwa']],
    isi: {
      chaos: ['Muncul lebih dulu. Hesiod tidak menyebutnya sebagai orang tua Tartarus. Kelak para Titan disebut tinggal di seberang Chaos.', '116–119, 813–814'],
      gaia: ['Tartarus berada di relungnya yang terdalam. Lama kemudian ia menjadi pasangan Tartarus dan ibu Typhon.', '119, 820–822'],
      tartarus: ['Disebut ketiga, setelah Chaos dan Gaia. Ia jurang yang berkabut, penjara para Titan, dan sekali tampil sebagai ayah Typhon.', '118–119, 720–725, 820–822'],
      eros: ['Disebut tepat setelah Tartarus. Teks tidak mencatat hubungan darah di antara keduanya.', '120–122'],
      titan: ['Kalah perang, lalu dibelenggu dan dikurung di balik pagar perunggu. Mereka gemetar saat Zeus melawan Typhon di atas sana.', '717–735, 850–851'],
      typhon: ['Anak Tartarus dan Gaia. Setelah dikalahkan Zeus, ia dilempar ke Tartarus, ke dalam ayahnya sendiri.', '820–822, 868'],
      hekaton: ['Kottos, Briareos, dan Gyges mengubur para Titan dengan tiga ratus batu, mengirim mereka ke bawah, lalu menjadi penjaganya.', '713–721, 734–735'],
      poseidon: ['Memasang pintu perunggu pada penjara para Titan. Ia juga menjadikan Briareos menantunya.', '732–733, 807–819'],
      nyx: ['Malam tertuang tiga lapis di sekitar leher Tartarus, dan rumah Nyx berdiri di dekat jurang itu.', '726–735, 744–745'],
      zeus: ['Atas kehendaknya para Titan disembunyikan di sana. Ia sendiri yang melempar Typhon ke Tartarus.', '730, 868'],
    },
  },
  eros: {
    kotak: '0 0 1010 430',
    letak: { chaos: [505, 50, 118], gaia: [120, 205, 104], tartarus: [310, 205, 116], eros: [580, 205, 130], erebus: [880, 205, 110], uranus: [120, 370, 104], afrodit: [310, 370, 140], himeros: [490, 370, 112], semua: [690, 370, 184], kharites: [890, 370, 150] },
    garis: [['chaos', 'gaia', 'setelah'], ['chaos', 'tartarus', 'setelah'], ['chaos', 'eros', 'setelah'], ['chaos', 'erebus', 'lahir'], ['gaia', 'uranus', 'lahir'], ['uranus', 'afrodit', 'lahir'], ['eros', 'afrodit', 'peristiwa'], ['eros', 'himeros', 'peristiwa'], ['eros', 'semua', 'peristiwa'], ['eros', 'kharites', 'peristiwa']],
    isi: {
      chaos: ['Muncul paling dulu. Hesiod tidak menyebutnya sebagai orang tua Eros. Penyair lain, Oppianos, memang menyebut Eros lahir dari Chaos.', '116–122'],
      gaia: ['Muncul kedua. Setelah Eros disebut pun, Gaia masih melahirkan Uranus, gunung-gunung, dan Pontos tanpa pasangan.', '117, 126–132'],
      tartarus: ['Disebut tepat sebelum Eros. Teks tidak mencatat hubungan darah di antara keduanya.', '119–122'],
      eros: ['Disebut keempat. Ia yang tercantik di antara para dewa, melemaskan tubuh, dan menaklukkan akal semua dewa dan manusia. Tidak punya orang tua atau anak dalam teks.', '120–122, 201–202'],
      erebus: ['Disebut tepat sesudah Eros. Bersama Nyx ia menjadi pasangan pertama yang bersatu dalam cinta. Teks tidak menyebut Eros sebagai penyebabnya.', '123–125'],
      uranus: ['Dari potongan tubuhnya yang jatuh ke laut tumbuh Afrodit, dewi yang kemudian diiringi Eros.', '188–206'],
      afrodit: ['Eros menyertainya sejak ia lahir dan ketika ia pergi menemui para dewa. Hesiod tidak menyebutnya ibu Eros. Penulis kemudian yang menyebut begitu.', '201–206'],
      himeros: ['Kerinduan yang elok. Bersama Eros ia mengiringi Afrodit yang baru lahir.', '201–202'],
      semua: ['Pikiran dan rencana bijak mereka ditaklukkan Eros di dalam dada. Tidak ada yang dikecualikan.', '120–122'],
      kharites: ['Aglaia, Euphrosyne, dan Thalia, putri Zeus dan Eurynome. Dari mata mereka menetes cinta yang melemaskan tubuh, kata yang sama dengan julukan Eros.', '907–911'],
    },
  },
  erebus: {
    kotak: '20 0 1000 430',
    letak: { chaos: [350, 50, 118], nyx: [175, 205, 92], erebus: [525, 205, 130], zeus: [810, 205, 164], aether: [270, 370, 116], hemera: [430, 370, 104], menoitios: [680, 370, 136], hekaton: [900, 370, 156] },
    garis: [['chaos', 'erebus', 'lahir'], ['chaos', 'nyx', 'lahir'], ['nyx', 'erebus', 'pasangan'], ['nyx+erebus', 'aether', 'lahir'], ['nyx+erebus', 'hemera', 'lahir'], ['erebus', 'menoitios', 'peristiwa'], ['erebus', 'hekaton', 'peristiwa'], ['zeus', 'menoitios', 'peristiwa'], ['zeus', 'hekaton', 'peristiwa']],
    isi: {
      chaos: ['Orang tua tunggal Erebus. Di sini teks memakai kata “dari”, bukan “kemudian”, sehingga Erebus dan Nyx benar-benar keturunan Chaos.', '123'],
      nyx: ['Saudari yang lahir bersamanya, lalu pasangannya. Ia mengandung Aether dan Hemera dari Erebus. Anak-anaknya yang lain lahir tanpa pasangan.', '123–125, 211–225'],
      erebus: ['Kegelapan yang lahir dari Chaos. Ia ayah Aether dan Hemera, dan namanya juga dipakai untuk kegelapan di bawah bumi.', '123–125, 514–516, 669'],
      aether: ['Anaknya bersama Nyx: udara terang di langit atas, kebalikan dari ayahnya.', '124–125'],
      hemera: ['Putrinya bersama Nyx: siang hari. Ia bergantian dengan ibunya melewati ambang perunggu.', '124–125, 748–757'],
      menoitios: ['Putra Iapetos yang angkuh. Zeus menyambarnya dengan petir dan mengirimnya ke Erebus. Di sini Erebus berarti tempat.', '514–516'],
      hekaton: ['Kottos, Briareos, dan Gyges, yang dibawa Zeus ke cahaya dari Erebus di bawah bumi untuk melawan para Titan.', '617–628, 669'],
      zeus: ['Ia mengirim Menoitios ke Erebus, dan mengangkat para Hekatonkheir dari sana. Teks tidak mencatat pertemuannya dengan Erebus sebagai sosok.', '514–516, 669'],
    },
  },
  nyx: {
    kotak: '0 0 1010 430',
    letak: { chaos: [325, 50, 118], tartarus: [660, 50, 116], erebus: [150, 205, 110], nyx: [500, 205, 120], anaklain: [860, 205, 220], aether: [85, 370, 116], hemera: [215, 370, 104], tidurmaut: [400, 370, 208], moirai: [585, 370, 130], hesperid: [750, 370, 160], eris: [910, 370, 116] },
    garis: [['chaos', 'erebus', 'lahir'], ['chaos', 'nyx', 'lahir'], ['erebus', 'nyx', 'pasangan'], ['erebus+nyx', 'aether', 'lahir', 'M325 205L85 370'], ['erebus+nyx', 'hemera', 'lahir', 'M325 205L215 370'], ['nyx', 'tidurmaut', 'lahir'], ['nyx', 'moirai', 'lahir'], ['nyx', 'hesperid', 'lahir'], ['nyx', 'eris', 'lahir'], ['nyx', 'anaklain', 'lahir'], ['tartarus', 'nyx', 'peristiwa']],
    isi: {
      chaos: ['Orang tua tunggal Nyx. Teks memakai kata “dari”, jadi Nyx dan Erebus benar-benar keturunan Chaos.', '123'],
      tartarus: ['Malam tertuang tiga lapis di sekitar lehernya, dan rumah Nyx berdiri di dekat jurang itu.', '726–735, 744–745'],
      erebus: ['Saudaranya, dan satu-satunya pasangannya dalam teks. Bersamanya Nyx melahirkan Aether dan Hemera.', '123–125'],
      nyx: ['Malam yang lahir dari Chaos. Ia melahirkan terang bersama Erebus, lalu sendirian melahirkan Maut, Tidur, nasib, dan perselisihan.', '123–125, 211–225, 744–757'],
      anaklain: ['Moros, Ker, bangsa Mimpi, Momos, Oizys, para Keres, Nemesis, Apate, Philotes, dan Geras. Semuanya lahir tanpa ayah.', '211–225'],
      aether: ['Anaknya bersama Erebus: udara terang di langit atas.', '124–125'],
      hemera: ['Putrinya, siang hari. Mereka berbagi rumah, tetapi hanya bertemu di ambang perunggu saat bergantian.', '124–125, 748–757'],
      tidurmaut: ['Lahir tanpa ayah dan tinggal di dekat rumah ibu mereka. Nyx menggendong Hypnos ketika berkeliling. Thanatos berhati besi.', '211–212, 756–757, 758–766'],
      moirai: ['Klotho, Lakhesis, dan Atropos, yang membagikan nasib baik dan buruk saat manusia lahir. Di bagian lain mereka disebut putri Zeus dan Themis.', '217–222, 904–906'],
      hesperid: ['Menjaga apel emas di seberang Okeanos, di ujung dunia ke arah malam.', '213–216, 274–275'],
      eris: ['Anak yang disebut terakhir. Ia melahirkan belasan malapetaka, dari Kelaparan sampai Sumpah.', '223–225, 226–232'],
    },
  },
  aether: {
    kotak: '0 0 1010 430',
    letak: { chaos: [430, 50, 118], erebus: [270, 205, 116], nyx: [590, 205, 110], anaknyx: [860, 205, 180], zeus: [110, 370, 170], aether: [430, 370, 130], hemera: [650, 370, 112] },
    garis: [['chaos', 'erebus', 'lahir'], ['chaos', 'nyx', 'lahir'], ['erebus', 'nyx', 'pasangan'], ['erebus+nyx', 'aether', 'lahir'], ['erebus+nyx', 'hemera', 'lahir'], ['nyx', 'anaknyx', 'lahir'], ['zeus', 'aether', 'peristiwa']],
    isi: {
      chaos: ['Asal kedua orang tuanya. Saat perang melawan Titan, api Zeus mencapai aether dan panasnya mencengkeram Chaos.', '123, 697, 700'],
      erebus: ['Ayahnya, kegelapan. Ia bersatu dengan Nyx dalam cinta.', '124–125'],
      nyx: ['Ibunya, malam. Aether termasuk anak pertama yang ia lahirkan, sebelum Maut, Tidur, dan lainnya.', '124–125'],
      anaknyx: ['Saudara seibu Aether, dilahirkan Nyx sendirian. Mereka gelap, sedangkan Aether dan Hemera terang.', '211–225'],
      zeus: ['Nyala petirnya naik sampai ke aether dalam perang melawan para Titan. Dalam Kerja dan Hari, ia tinggal di sana.', '697'],
      aether: ['Terang di langit paling atas, lahir dari malam dan kegelapan. Hesiod tidak menyebut pasangan atau anaknya.', '124–125, 697'],
      hemera: ['Saudari kandungnya, siang hari. Ia datang dan pergi bergantian dengan Nyx.', '124–125, 748–757'],
    },
  },
  hemera: {
    kotak: '0 0 1010 430',
    letak: { chaos: [430, 50, 118], erebus: [270, 205, 116], nyx: [590, 205, 110], anaknyx: [860, 205, 180], aether: [270, 370, 130], hemera: [590, 370, 120], atlas: [860, 370, 140] },
    garis: [['chaos', 'erebus', 'lahir'], ['chaos', 'nyx', 'lahir'], ['erebus', 'nyx', 'pasangan'], ['erebus+nyx', 'aether', 'lahir'], ['erebus+nyx', 'hemera', 'lahir'], ['nyx', 'anaknyx', 'lahir'], ['nyx', 'hemera', 'peristiwa'], ['atlas', 'hemera', 'peristiwa']],
    isi: {
      chaos: ['Asal kedua orang tuanya, jadi Hemera adalah cucu Chaos.', '123'],
      erebus: ['Ayahnya, kegelapan. Ia bersatu dengan Nyx dalam cinta.', '124–125'],
      nyx: ['Ibunya, malam. Mereka berbagi rumah, tetapi hanya bertukar salam di ambang perunggu ketika yang satu masuk dan yang lain keluar.', '124–125, 748–757'],
      anaknyx: ['Saudara seibu Hemera, dilahirkan Nyx sendirian. Salah satunya, Hypnos, digendong Nyx saat Hemera pulang.', '211–225, 756–757'],
      aether: ['Saudara kandungnya, terang di langit atas. Aether adalah tempat yang terang, Hemera datang dan pergi.', '124–125'],
      hemera: ['Siang hari, lahir dari malam dan kegelapan. Ia mengelilingi bumi sambil membawa cahaya.', '124–125, 748–757'],
      atlas: ['Ia menahan langit di depan rumah Nyx, di tempat Nyx dan Hemera bertemu.', '744–748'],
    },
  },
  uranus: {
    kotak: '0 0 1010 565',
    letak: { gaia: [450, 50, 104], ourea: [110, 195, 122], pontos: [262, 195, 100], uranus: [450, 195, 124], nyx: [870, 195, 100], titan: [110, 350, 150], siklop: [290, 350, 116], hekaton: [450, 350, 146], darah: [660, 350, 208], afrodit: [870, 350, 146], kronos: [110, 505, 120], rhea: [290, 505, 90], zeus: [470, 505, 164] },
    ganti: { titan: 'Dua belas anak' },
    garis: [['gaia', 'uranus', 'ganda'], ['gaia', 'ourea', 'lahir'], ['gaia', 'pontos', 'lahir'], ['uranus', 'titan', 'lahir'], ['uranus', 'siklop', 'lahir'], ['uranus', 'hekaton', 'lahir'], ['uranus', 'darah', 'lahir'], ['uranus', 'afrodit', 'lahir'], ['titan', 'kronos', 'lahir'], ['titan', 'rhea', 'lahir'], ['kronos', 'rhea', 'pasangan'], ['rhea', 'zeus', 'lahir'], ['nyx', 'uranus', 'peristiwa'],
      ['kronos', 'uranus', 'peristiwa', 'M140 476Q208 440 208 400V310Q208 262 388 212'], ['zeus', 'uranus', 'peristiwa', 'M500 476Q540 440 540 400V310Q540 262 490 224']],
    isi: {
      gaia: ['Ibunya, yang melahirkannya setara dengan dirinya. Ia lalu menjadi pasangannya, dan akhirnya merancang kejatuhannya.', '126–128, 132–138, 159–175'],
      ourea: ['Saudaranya, gunung-gunung yang dilahirkan Gaia sesudah dia.', '129–130'],
      pontos: ['Saudaranya, laut yang dilahirkan Gaia “tanpa cinta yang manis”.', '131–132'],
      uranus: ['Langit berbintang yang menutupi Bumi dari segala sisi. Ia menyembunyikan anak-anaknya, lalu dikebiri oleh putra bungsunya.', '126–128, 154–160, 173–182'],
      nyx: ['Malam datang bersamanya pada saat ia disergap. Bukan hubungan keluarga menurut Hesiod.', '176–177'],
      titan: ['Enam putra dan enam putrinya bersama Gaia. Nama “Titan” adalah teguran darinya, disertai ancaman pembalasan.', '132–138, 207–210'],
      siklop: ['Brontes, Steropes, dan Arges. Ia mengikat mereka. Zeus kelak membebaskan mereka dan menerima petir sebagai balasan.', '139–146, 501–506'],
      hekaton: ['Kottos, Briareos, dan Gyges. Ia mengurung mereka di bawah bumi karena iri pada kekuatan dan ukuran mereka.', '147–153, 617–623'],
      darah: ['Lahir dari tetes darahnya yang diterima Gaia: para Erinyes, para Raksasa, dan nimfa Meliai.', '183–187'],
      afrodit: ['Tumbuh dalam buih di sekeliling potongan tubuhnya yang jatuh ke laut.', '188–206'],
      kronos: ['Putra bungsu yang membencinya dan mengebirinya dengan sabit. Uranus dan Gaia kemudian meramalkan bahwa Kronos juga akan dikalahkan anaknya.', '137–138, 173–182, 463–465'],
      rhea: ['Putrinya. Atas permohonannya, Uranus dan Gaia merencanakan penyelamatan Zeus.', '135, 468–480'],
      zeus: ['Cucunya. Uranus dan Gaia menasihatinya untuk menelan Metis supaya tidak digulingkan.', '886–893'],
    },
  },
  ourea: {
    kotak: '0 0 1010 430',
    letak: { gaia: [500, 50, 104], uranus: [300, 205, 104], ourea: [500, 205, 134], pontos: [700, 205, 100], nimfa: [92, 370, 150], musai: [260, 370, 150], zeus: [435, 370, 164], titan: [612, 370, 158], typhon: [762, 370, 106], afrodit: [905, 370, 146] },
    garis: [['gaia', 'uranus', 'lahir'], ['gaia', 'ourea', 'lahir'], ['gaia', 'pontos', 'lahir'], ['ourea', 'nimfa', 'peristiwa'], ['ourea', 'musai', 'peristiwa'], ['ourea', 'zeus', 'peristiwa'], ['ourea', 'titan', 'peristiwa'], ['ourea', 'typhon', 'peristiwa'], ['ourea', 'afrodit', 'peristiwa']],
    isi: {
      gaia: ['Ibu mereka. Ia melahirkan gunung-gunung setelah langit dan sebelum laut. Seorang ayah tidak disebut.', '129–130'],
      uranus: ['Saudara mereka, langit. Ia disiapkan sebagai tempat tinggal para dewa, sedangkan gunung menjadi kediaman para Nimfa.', '126–130'],
      ourea: ['Gunung-gunung yang panjang. Hesiod menyebut mereka bersama-sama, tanpa nama dan tanpa cerita sendiri.', '129–130'],
      pontos: ['Saudara mereka, laut, yang lahir sesudahnya “tanpa cinta yang manis”.', '131–132'],
      nimfa: ['Para dewi yang tinggal di lembah-lembah gunung. Hesiod tidak menyebut mereka anak Ourea.', '129–130'],
      musai: ['Mereka menari di Gunung Helikon, dan mengajari Hesiod bernyanyi di kakinya.', '1–4, 22–23'],
      zeus: ['Bayinya disembunyikan di Gunung Aigaion. Kelak ia menancapkan batu di bawah Parnassos dan berperang dari Olympos.', '481–484, 498–500, 632–634'],
      titan: ['Dalam perang sepuluh tahun mereka bertempur dari Gunung Othrys.', '632–634'],
      typhon: ['Desisnya membuat gunung-gunung yang panjang bergema. Ia jatuh terbakar di lembah gunung.', '834–835, 859–861'],
      afrodit: ['Ia melahirkan Aineias di puncak Gunung Ida.', '1008–1010'],
    },
  },
  pontos: {
    kotak: '0 0 1010 565',
    letak: { gaia: [500, 50, 104], uranus: [120, 195, 104], ourea: [285, 195, 122], pontos: [500, 195, 124], afrodit: [870, 195, 146], nereus: [110, 350, 150], thaumas: [300, 350, 150], phorkys: [490, 350, 130], keto: [660, 350, 116], eurybia: [870, 350, 140], nereid: [110, 505, 180], iris: [320, 505, 176], monster: [575, 505, 236], angin: [870, 505, 200] },
    garis: [['gaia', 'pontos', 'ganda'], ['gaia', 'uranus', 'lahir'], ['gaia', 'ourea', 'lahir'], ['pontos', 'nereus', 'lahir'], ['pontos', 'thaumas', 'lahir'], ['pontos', 'phorkys', 'lahir'], ['pontos', 'keto', 'lahir'], ['pontos', 'eurybia', 'lahir'], ['phorkys', 'keto', 'pasangan'], ['nereus', 'nereid', 'lahir'], ['thaumas', 'iris', 'lahir'], ['phorkys+keto', 'monster', 'lahir'], ['eurybia', 'angin', 'lahir'], ['pontos', 'afrodit', 'peristiwa']],
    isi: {
      gaia: ['Ibunya, yang melahirkannya tanpa pasangan. Ia kemudian menjadi ibu dari empat anak Pontos.', '131–132, 237–239'],
      uranus: ['Saudaranya, langit, yang dilahirkan paling dulu.', '126–128'],
      ourea: ['Saudaranya, gunung-gunung, yang lahir tepat sebelum dia.', '129–130'],
      pontos: ['Laut yang tandus dan bergelora. Ia tidak punya kisah sendiri, tetapi keturunannya memenuhi mitologi.', '131–132, 233–239'],
      afrodit: ['Tumbuh dalam buih yang terbawa di atas laut. Laut membawanya, tetapi bukan orang tuanya.', '188–206'],
      nereus: ['Anak sulungnya, Orang Tua dari Laut, yang jujur dan lembut. Ibunya tidak disebut.', '233–236'],
      thaumas: ['Putranya dengan Gaia. Bersama Elektra ia menjadi ayah Iris dan para Harpyia.', '237–239, 265–269'],
      phorkys: ['Putranya dengan Gaia. Ia berpasangan dengan saudarinya, Keto.', '237–239, 270–336'],
      keto: ['Putrinya dengan Gaia, “berpipi indah”. Ibu para Graiai, Gorgon, dan ular penjaga apel emas.', '237–239, 270–336'],
      eurybia: ['Putrinya dengan Gaia, berhati sekeras adamas. Pasangan Titan Krios.', '237–239, 375–377'],
      nereid: ['Lima puluh cucunya dari Nereus dan Doris, termasuk Amphitrite, Galateia, dan Thetis.', '240–264'],
      iris: ['Cucu-cucunya dari Thaumas dan Elektra: Iris yang cepat, serta Aello dan Okypete.', '265–269'],
      monster: ['Graiai, Gorgon, dan ular penjaga apel emas. Ekhidna, Kerberos, dan Hydra juga masuk keluarga ini.', '270–336'],
      angin: ['Cucu-cucunya dari Eurybia dan Krios. Dari mereka kelak lahir angin, bintang, Nike, dan Hekate.', '375–377, 378–382, 383–385, 409–411'],
    },
  },
};

function gambarPeta(pusat, svg, panel) {
  const { kotak, letak, garis: hubungan, isi, ganti = {} } = PETA[pusat];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t) e.textContent = t; return e; };
  const titik = id => { const p = id.split('+').map(i => letak[i]); return [p.reduce((s, q) => s + q[0], 0) / p.length, p[0][1]]; };
  svg.setAttribute('viewBox', kotak);
  const garis = hubungan.map(([a, b, jenis, jalur]) => {
    const [x1, y1] = titik(a), [x2, y2] = titik(b), g = el('g', { class: 'garis ' + jenis });
    g.append(el('path', { d: jalur || `M${x1} ${y1}L${x2} ${y2}` }));
    if (jenis === 'pasangan' || jenis === 'ganda') {
      const L = Math.hypot(x2 - x1, y2 - y1), dx = -(y2 - y1) / L * 8, dy = (x2 - x1) / L * 8;
      g.append(el('path', { class: 'kedua', d: `M${x1 + dx} ${y1 + dy}L${x2 + dx} ${y2 + dy}` }));
    }
    svg.append(g);
    return { g, ids: [...a.split('+'), b] };
  });
  const simpul = {};
  for (const [id, [x, y, w]] of Object.entries(letak)) {
    const { nama, arti } = TOKOH[id], a = ganti[id] || arti;
    const g = el('g', { class: 'simpul', role: 'button', tabindex: 0, 'aria-label': `${nama}, ${a}`, transform: `translate(${x} ${y})` });
    g.append(el('rect', { class: 'kotak', x: -w / 2, y: -30, width: w, height: 60, rx: 8 }), el('text', { y: -3, class: 'n' }, nama), el('text', { y: 17, class: 'a' }, a));
    if (URUTAN.includes(id)) { g.setAttribute('data-warna', id); g.append(el('rect', { class: 'warna', x: -w / 2 + 10, y: 22.5, width: w - 20, height: 4 })); }
    g.addEventListener('click', () => pilih(id));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pilih(id); } });
    svg.append(g); simpul[id] = g;
  }
  function pilih(id) {
    const dekat = new Set([id]);
    for (const { g, ids } of garis) { const ya = ids.includes(id); g.classList.toggle('aktif', ya); if (ya) ids.forEach(i => dekat.add(i)); }
    for (const i in simpul) { simpul[i].classList.toggle('pilih', i === id); simpul[i].classList.toggle('redup', !dekat.has(i)); simpul[i].setAttribute('aria-pressed', i === id); }
    const { nama, halaman } = TOKOH[id], tautan = panel.querySelector('.buka-halaman');
    panel.querySelector('h3').textContent = nama;
    panel.querySelector('.isi').textContent = isi[id][0];
    const baris = panel.querySelector('.baris'); baris.textContent = 'Theogony ';
    isi[id][1].split(', ').forEach((n, i) => { const a = document.createElement('a'); a.textContent = n; isiRujukan(a); baris.append(i ? ', ' : '', a); });
    tautan.hidden = !halaman || id === pusat;
    if (halaman) { tautan.href = halaman; tautan.textContent = 'Buka halaman ' + nama; }
  }
  pilih(pusat);
  const gulir = svg.parentElement;
  gulir.scrollLeft = (gulir.scrollWidth - gulir.clientWidth) / 2;
}

// Urutan kemunculan dalam Theogony
const URUTAN = ['chaos', 'gaia', 'tartarus', 'eros', 'erebus', 'nyx', 'aether', 'hemera', 'uranus', 'ourea', 'pontos'];
function isiUrutan(ol, kini) {
  for (const id of URUTAN) {
    const li = document.createElement('li'), { nama, halaman } = TOKOH[id];
    li.dataset.warna = id;
    if (id === kini) { li.className = 'kini'; li.setAttribute('aria-current', 'page'); li.textContent = nama; }
    else if (halaman) { const a = document.createElement('a'); a.href = halaman; a.textContent = nama; li.append(a); }
    else { li.className = 'belum'; li.textContent = nama; }
    ol.append(li);
  }
  const li = document.createElement('li');
  if (kini === 'narasi') { li.className = 'kini'; li.dataset.warna = ''; li.setAttribute('aria-current', 'page'); li.textContent = 'Narasi utuh'; }
  else { const a = document.createElement('a'); a.href = 'narasi.html'; a.textContent = 'Narasi utuh'; li.append(a); }
  ol.append(li);
}
