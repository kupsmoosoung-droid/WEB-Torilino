/**
 * SANGGAR SENI TORILINO - DATA MANAGEMENT STORE
 * Handles default data state, localStorage persistence, and CRUD sync
 */

const TORILINO_DEFAULT_DATA = {
  identity: {
    brandName: "TORILINO",
    brandSubtitle: "Sanggar Seni \u2022 Sigi Sulteng",
    logoUrl: "assets/images/logo.jpg",
    heroTitle: "Melestarikan Marwah Adat, Merayakan Harmoni Torilino",
    heroSubtitle: "Selamat datang di gerbang resmi Sanggar Seni Torilino. Dari Desa Tinggede, Kabupaten Sigi, kami merawat pusaka tradisi leluhur tanah Kaili melalui keanggunan gerak tari, magisnya dawai dan tabuhan Kakula, serta karya seni kontemporer generasi penerus bangsa.",
    stats: {
      pementasan: "50+",
      karyaCipta: "25+",
      generasiMuda: "100+"
    }
  },
  tentang: {
    tag: "Filosofi & Nilai Luhur",
    title: "Tentang Sanggar Seni Torilino",
    subtitle: "Memaknai jejak peradaban tanah Kaili sebagai jembatan persaudaraan, keindahan estetika, dan dedikasi abadi bagi bumi pertiwi Sulawesi Tengah.",
    falsafahTitle: "Makna \"To Rilino\"",
    falsafahDesc: "\"To Rilino\" dalam bahasa Kaili bermakna \"Manusia di Muka Bumi\" \u2014 pengingat bahwa manusia hidup selaras menjaga alam, adat, dan seni.",
    mainText1: "Sanggar Seni Torilino berkedudukan di Desa Tinggede, Kecamatan Marawola, Kabupaten Sigi, Sulawesi Tengah.",
    mainText2: "Berakar dari kepedulian mendalam terhadap kelestarian seni karuhun suku Kaili yang kaya akan filosofi kehidupan, Sanggar Seni Torilino hadir sebagai wadah berkumpulnya para empu tradisi, penari muda, musisi etnik, dan pegiat kebudayaan. Kami meyakini bahwa kesenian bukan sekadar tontonan, melainkan tuntunan batin yang mempererat persaudaraan Nosarara Nosabatutu (Bersaudara dan Bersatu).",
    mainText3: "Melalui karya tari tradisi, tabuhan genta Kakula, seruling bambu Lalove, hingga teater kreasi kontemporer, Torilino konsisten mengibarkan panji kebudayaan Sulawesi Tengah di kancah daerah maupun panggung nasional.",
    values: [
      {
        icon: "\u{1F6E1}\uFE0F",
        title: "Pelestarian Murni",
        desc: "Menjaga keaslian ragam gerak tarian sakral dan tata tabuh musik tradisi Kaili tanpa kehilangan pakem leluhur."
      },
      {
        icon: "\u2728",
        title: "Inovasi & Kreasi",
        desc: "Melahirkan karya-karya tari kreasi baru yang segar dan relevan dengan generasi muda era masa kini."
      },
      {
        icon: "\u{1F91D}",
        title: "Semangat Nosarara",
        desc: "Menjadikan sanggar sebagai rumah kebersamaan, toleransi, dan gotong royong bagi seluruh lapisan masyarakat."
      },
      {
        icon: "\u{1F393}",
        title: "Pendidikan Generasi",
        desc: "Mendidik anak-anak dan remaja agar memiliki karakter beradab dan kecintaan mendalam pada tanah kelahirannya."
      }
    ]
  },
  karya: [
    {
      id: "mokambu",
      title: "Tari Mokambu & Peule Cinde",
      category: "tari-tradisi",
      categoryLabel: "Tari Tradisi Kaili",
      image: "assets/images/hero-dance.jpg",
      shortDesc: "Tarian adat penyambutan tamu agung suku Kaili dengan taburan beras kuning dan bunga sebagai lambang doa keselamatan dan penghormatan tulus.",
      fullDesc: "Tari Mokambu merupakan tarian sakral dan penuh kehormatan dalam tradisi suku Kaili di Sulawesi Tengah. Gerakan lembut dan penuh wibawa melambangkan ketulusan masyarakat Kaili dalam menyambut tamu kehormatan serta memanjatkan doa keselamatan bagi semesta.",
      details: [
        { label: "Asal Tradisi", value: "Lembah Palu & Kabupaten Sigi" },
        { label: "Busana Khas", value: "Baju Nggembe & Sarung Donggala (Bomba)" },
        { label: "Iringan Musik", value: "Ansambel Kakula, Lalove, & Tabuhan Gimba" },
        { label: "Durasi Pertunjukan", value: "8 - 15 Menit" }
      ]
    },
    {
      id: "kakula",
      title: "Ansambel Kakula Ogo Sigi",
      category: "musik-kakula",
      categoryLabel: "Musik Tradisi & Kakula",
      image: "assets/images/musik-kakula.jpg",
      shortDesc: "Harmonisasi genta kuningan Kakula yang berpadu dengan hembusan magis seruling bambu Lalove dan detak ritmis kendang Gimba khas tanah Kaili.",
      fullDesc: "Kakula adalah alat musik gong pencon khas Sulawesi Tengah yang dimainkan secara ritmis dan melodis. Di Sanggar Seni Torilino, instrumen Kakula dipadukan harmonis dengan seruling bambu Lalove berdaya magis dan tabuhan Gimba yang bergelora.",
      details: [
        { label: "Formasi Pemusik", value: "5 - 8 Musisi Tradisi Berpengalaman" },
        { label: "Instrumen", value: "Kakula Pencon, Lalove, Gimba, Bawa" },
        { label: "Penggunaan Acara", value: "Festival, Resepsi Kenegaraan, & Adat" },
        { label: "Repertoar", value: "Nggurinda, Pomonte, & Komposisi Torilino" }
      ]
    },
    {
      id: "pontanu",
      title: "Tari Pontanu & Pamonte",
      category: "tari-kreasi",
      categoryLabel: "Tari Kreasi Baru",
      image: "assets/images/tari-solo.jpg",
      shortDesc: "Karya tari penuh kelenturan gerak yang menuturkan keuletan gadis penenun sutra Donggala serta keceriaan para pemetik padi di hamparan persawahan Sigi.",
      fullDesc: "Menggambarkan ketekunan perempuan Kaili dalam menenun kain sutra khas Donggala serta rasa syukur para petani saat menuai padi di lembah subur Sigi. Gerakan yang lincah, elok, dan anggun sarat dengan nilai gotong royong (Sintuwu Maroso).",
      details: [
        { label: "Karakteristik", value: "Dinamis, Edukatif, dan Estetis" },
        { label: "Properti Tari", value: "Alat Tenun Tradisional / Bakul Bambu" },
        { label: "Jumlah Penari", value: "4 hingga 12 Penari" },
        { label: "Pencipta / Penata", value: "Divisi Tari Sanggar Seni Torilino" }
      ]
    },
    {
      id: "workshop",
      title: "Kelas Budaya & Sanggar Cilik",
      category: "edukasi",
      categoryLabel: "Edukasi & Teater",
      image: "assets/images/workshop-budaya.jpg",
      shortDesc: "Laboratorium belajar tari dan musik bagi generasi muda Desa Tinggede untuk menanamkan kebanggaan pada kearifan lokal sejak usia dini.",
      fullDesc: "Program pendidikan seni budaya berkelanjutan bagi anak-anak dan generasi muda di Desa Tinggede dan sekitarnya. Mencakup pelatihan dasar tari tradisional, pengenalan solmisasi Kakula, dan pemahaman nilai-nilai luhur kearifan lokal Kaili.",
      details: [
        { label: "Sasaran Peserta", value: "Anak-anak & Remaja (Usia 6 - 18 Tahun)" },
        { label: "Jadwal Rutin", value: "Setiap Jumat Sore & Minggu Pagi" },
        { label: "Lokasi", value: "Sekretariat Tinggede, Kec. Marawola" },
        { label: "Fasilitator", value: "Instruktur Tari & Musisi Senior Torilino" }
      ]
    },
    {
      id: "festival",
      title: "Karya Kolosal \"To Rilino\"",
      category: "tari-kreasi",
      categoryLabel: "Tari Kreasi Baru",
      image: "assets/images/festival-pementasan.jpg",
      shortDesc: "Pementasan teatrikal akbar dengan 35 seniman yang memadukan atraksi obor api, tarian berpasangan, dan iringan orkestrasi etnik kontemporer.",
      fullDesc: "Karya mahakarya panggung kolosal yang menceritakan falsafah \"To Rilino\" (Manusia di Muka Bumi). Menggabungkan harmoni ratusan pukulan tetabuhan, tata cahaya dramatis, serta koreografi puluhan penari yang telah ditampilkan di festival tingkat daerah dan nasional.",
      details: [
        { label: "Jumlah Seniman", value: "Lebih dari 35 Penari & Musisi" },
        { label: "Durasi Show", value: "30 - 45 Menit" },
        { label: "Capaian", value: "Juara Penampilan Terbaik Festival Budaya" },
        { label: "Spesialisasi", value: "Panggung Terbuka & Pesta Akbar" }
      ]
    }
  ],
  berita: [
    {
      id: "fgd-bainaa-2026",
      title: "Gali Pengetahuan Lokal Suku Lauje, Sanggar Seni Torilino Dokumentasikan Ruang Kelola Adat di Baina'a Barat",
      category: "Penggalian Data",
      date: "8 Oktober 2026",
      author: "Humas Sanggar Torilino",
      image: "assets/images/fgd-bainaa-1.jpg",
      images: [
        "assets/images/fgd-bainaa-1.jpg",
        "assets/images/fgd-bainaa-2.jpg",
        "assets/images/fgd-bainaa-3.jpg",
        "assets/images/fgd-bainaa-4.jpg",
        "assets/images/fgd-bainaa-5.jpg"
      ],
      summary: "PARIGI MOUTONG — Sanggar Seni Torilino melaksanakan penggalian data ruang kelola masyarakat adat Suku Lauje di Desa Baina’a Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, Sulawesi Tengah. Kegiatan yang menjadi bagian dari Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim ini berlangsung dalam rangkaian 3–7 Oktober 2026, dengan pelaksanaan FGD utama pada 6 Oktober 2026.",
      content: "PARIGI MOUTONG — Sanggar Seni Torilino melaksanakan penggalian data ruang kelola masyarakat adat Suku Lauje di Desa Baina’a Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, Sulawesi Tengah. Kegiatan yang menjadi bagian dari Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim ini berlangsung dalam rangkaian 3–7 Oktober 2026, dengan pelaksanaan FGD utama pada 6 Oktober 2026.\n\nKegiatan difasilitasi oleh Risnaati bersama empat fasilitator dari Sanggar Seni Torilino dan didukung Dana Indonesiana. Sebanyak 19 orang terlibat, terdiri dari perwakilan lembaga adat, kelompok perempuan, kaum muda, pemerintah desa, BPD, serta tim fasilitator. Dari jumlah tersebut, 10 orang perempuan dan 9 orang laki-laki.\n\nPenggalian data dilakukan melalui diskusi kelompok terarah (FGD), wawancara mendalam, dan pemetaan partisipatif. Pendekatan ini menempatkan masyarakat sebagai subjek utama yang memiliki otoritas atas pengetahuan wilayahnya sendiri, bukan sekadar objek penelitian. Masyarakat diajak merekam toponimi, batas wilayah adat, aturan tradisional, serta praktik perkebunan yang selama ini menjadi pedoman hidup Suku Lauje.\n\nHasil FGD mengungkap sejumlah istilah lokal dalam sistem kelola ruang, seperti Punsung (puncak gunung), Vuntuan (urat gunung), Doat (hutan rimba), Abo (kebun yang rumputnya sudah menjadi semak), Ulat (kebun dengan semak tinggi dan pepohonan besar), dan Wuyul (gunung). Masyarakat juga mendata toponimi jalur atau Nges, di antaranya Ogojinapi yang berarti air tiupan atau jampi, Polu Sinai Madaruma yang terkait kisah seseorang dari Sidoan yang hilang, Pongi Pisang, Pongunjonang, dan sejumlah nama lain yang memiliki makna sejarah serta budaya.\n\nSelain jalur, tim mendokumentasikan toponimi wilayah pegunungan, seperti Punsung Tagali, Vuntuan Lelang, Vuntuan Boyaba, Punsung Silopung, Punsung Tabilil, Vuntuan Lemo, dan Vuntuan Naanta. Masyarakat juga mengidentifikasi wilayah keramat yang tidak boleh dialihfungsikan, yaitu Polu Tambaga, Polu Sinai Madaruma, dan seluruh area Doat.\n\nTemuan penting lainnya adalah sistem Gane, yakni izin adat untuk membuka lahan, terutama di area Doat. Izin tidak diberikan sembarangan, melainkan melalui permintaan kepada pemilik hutan atau leluhur. Jawaban atas izin diterima melalui mimpi atau peristiwa alam. Jika saat meminta izin turun hujan lebat atau terdengar suara guntur, hal itu menjadi pertanda bahwa lahan tersebut tidak diizinkan untuk dibuka. Pembukaan lahan Doat juga hanya boleh dipimpin oleh lembaga adat.\n\nDari sisi kearifan lokal, praktik Abo dan Ulat merupakan bentuk pemupukan alami. Masyarakat sengaja membiarkan lahan bekas penanaman jagung atau tanaman jangka pendek ditumbuhi rumput liar hingga menjadi semak dan pepohonan besar. Tujuannya menyuburkan tanah secara alami tanpa bahan kimia. Sementara itu, Doat berfungsi menjaga siklus air yang mengalir ke desa dan keseimbangan alam. Penetapan wilayah keramat seperti Polu Tambaga dan Polu Sinai Madaruma juga menjadi benteng ekologis berbasis kepercayaan yang efektif mencegah alih fungsi lahan.\n\nData yang dihimpun akan ditindaklanjuti melalui digitalisasi dan pemetaan untuk draf Peta Partisipatif Desa Baina’a Barat, penyusunan naskah Buku Etnoekologi Suku Lauje, serta integrasi aturan adat ke dalam draf Peraturan Desa tentang Pengelolaan Ruang Adat. Tim juga akan melakukan validasi lapangan atau ground check bersama masyarakat untuk memastikan titik koordinat wilayah keramat, jalur Nges, dan area Doat sesuai kondisi riil.\n\nPartisipasi aktif lembaga adat, perempuan, kaum muda, dan pemerintah desa dinilai menunjukkan tingginya kesadaran kolektif untuk menjaga warisan leluhur. Temuan mengenai sistem Abo, Ulat, perlindungan Doat, dan mekanisme Gane membuktikan bahwa masyarakat Suku Lauje telah lama mempraktikkan konservasi lingkungan dan mitigasi perubahan iklim dengan cara mereka sendiri. Data ini menjadi fondasi kuat untuk merumuskan kebijakan dan produk program yang berpihak pada masyarakat adat serta kelestarian alam."
    },
    {
      id: "padiatapa-bainaa-2026",
      title: "Wujudkan Pengelolaan Ruang Berbasis Adat, Sanggar Seni Torilino Gelar Padiatapa/FPIC di Desa Bainaa Barat",
      category: "PADIATAPA",
      date: "1 Oktober 2026",
      author: "Humas Torilino Sigi",
      image: "assets/images/padiatapa-bainaa-1.jpg",
      images: [
        "assets/images/padiatapa-bainaa-1.jpg",
        "assets/images/padiatapa-bainaa-2.jpg",
        "assets/images/padiatapa-bainaa-3.jpg",
        "assets/images/padiatapa-bainaa-4.jpg",
        "assets/images/padiatapa-bainaa-5.jpg"
      ],
      summary: "Parigi Moutong, Sulawesi Tengah - Sanggar Seni Torilino bersama masyarakat adat Suku Lauje menggelar musyawarah Padiatapa/Free, Prior, and Informed Consent (FPIC) di Desa Bainaa Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, pada 29 September 2026. Kegiatan ini menjadi langkah awal pelaksanaan Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim yang didukung oleh Dana Indonesiana.",
      content: "Parigi Moutong, Sulawesi Tengah \u2014 Sanggar Seni Torilino bersama masyarakat adat Suku Lauje menggelar musyawarah Persetujuan Atas Dasar Informasi Awal Tanpa Paksaan (Padiatapa) atau Free, Prior, and Informed Consent (FPIC) di Desa Bainaa Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, pada 29 September 2026.\n\nKegiatan musyawarah ini menjadi langkah awal yang sangat penting dalam pelaksanaan Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim yang didukung penuh melalui Program Dana Indonesiana.\n\nMusyawarah Padiatapa ini dihadiri langsung oleh para tokoh adat, dewan pemangku adat, pemerintah desa Bainaa Barat, Badan Permusyawaratan Desa (BPD), perwakilan perempuan adat, serta pemuda generasi penerus Suku Lauje. Kehadiran seluruh elemen ini mencerminkan komitmen bersama dalam memastikan setiap tahapan program berjalan atas persetujuan sukarela, terbuka, dan berakar pada nilai-nilai adat leluhur.\n\nMelalui kegiatan ini, Sanggar Seni Torilino memaparkan secara komprehensif rencana kerja pemetaan partisipatif ruang kelola adat, dokumentasi etnoekologi, serta revitalisasi pengetahuan lokal masyarakat adat Suku Lauje dalam menjaga ekosistem hutan, sumber mata air, dan keanekaragaman hayati dari ancaman krisis iklim.\n\nMasyarakat adat dan Pemerintah Desa Bainaa Barat menyambut hangat dan memberikan persetujuan penuh terhadap program ini. Kesepakatan tersebut dituangkan dalam Berita Acara Padiatapa resmi sebagai landasan hukum adat dan sosial demi masa depan kelestarian alam dan marwah kebudayaan tanah Lauje."
    }
  ],
  profil: {
    visi: "Menjadi episentrum pelestarian dan pengembangan seni budaya Kaili terdepan di Sulawesi Tengah yang berakar pada kearifan lokal, berwawasan kemanusiaan universal, serta disegani di panggung kebudayaan nasional dan mancanegara.",
    misi: [
      "Menggali, mendokumentasikan, dan merevitalisasi seni tari tradisi dan musik Kakula Kaili yang hampir punah.",
      "Menyelenggarakan pembinaan dan pelatihan berkelanjutan bagi anak-anak dan generasi muda di Kabupaten Sigi.",
      "Menciptakan karya seni kreasi baru berdaya saing tinggi yang tetap menjunjung tinggi pakem dan etika adat.",
      "Membangun jejaring kolaborasi dengan pemerintah daerah, komunitas seni, perguruan tinggi, dan industri kreatif."
    ],
    pengurus: [
      { role: "Pembina Adat & Sanggar", name: "Tokoh Adat Kaili Sigi", desc: "Pengarah Nilai Kebudayaan & Adat Istiadat", icon: "\u{1F6E1}\uFE0F" },
      { role: "Ketua Sanggar", name: "Pimpinan Sanggar Torilino", desc: "Penanggung Jawab Kebijakan & Manajemen Seni", icon: "\u{1F464}" },
      { role: "Sekretaris", name: "Sekretariat Torilino", desc: "Administrasi, Kemitraan & Tata Arsip Seni", icon: "\u{1F4DD}" },
      { role: "Bendahara", name: "Pengelola Keuangan", desc: "Akuntabilitas Finansial & Aset Sanggar", icon: "\u{1F4BC}" },
      { role: "Koreografer / Bidang Tari", name: "Penata Tari Torilino", desc: "Pelatih Tari Klasik Kaili & Tari Kreasi Baru", icon: "\u{1F483}" },
      { role: "Komposer / Musik Kakula", name: "Penata Tabuh & Lalove", desc: "Pengrawit Ansambel Kakula, Gimba & Lalove", icon: "\u{1F3B5}" },
      { role: "Divisi Humas & Kreatif", name: "Tim Media & Publikasi", desc: "Dokumentasi, Layanan Tamu & Hubungan Publik", icon: "\u{1F4E2}" }
    ],
    legalitas: [
      { komponen: "Nama Lembaga", keterangan: "SANGGAR SENI TORILINO", status: "\u2713 Terdaftar Resmi" },
      { komponen: "Bidang Kesenian", keterangan: "Seni Pertunjukan Tradisional & Kontemporer (Tari, Musik Kakula, Teater Kaili)", status: "\u2713 Aktif" },
      { komponen: "Wilayah Hukum", keterangan: "Desa Tinggede, Kecamatan Marawola, Kabupaten Sigi, Provinsi Sulawesi Tengah", status: "\u2713 Terverifikasi" },
      { komponen: "Nomor Induk Kesenian (NIK)", keterangan: "Terdata pada Dinas Pendidikan dan Kebudayaan Kabupaten Sigi", status: "\u2713 Sah" },
      { komponen: "Kontak Resmi", keterangan: "0823-4883-5499", status: "\u2713 Aktif 24/7" },
      { komponen: "Basis Wilayah Adat", keterangan: "Tanah Kaili (Lembah Palu & Kabupaten Sigi)", status: "\u2713 Karuhun" }
    ],
    programKerja: [
      {
        icon: "\u{1F4D6}",
        title: "Latihan Reguler & Olah Rasa",
        desc: "Jadwal latihan berkala 3 kali seminggu untuk pengasahan teknik olah tubuh penari dan sinkronisasi ketukan musisi Kakula."
      },
      {
        icon: "\u{1F3AD}",
        title: "Layanan Pementasan Profesional",
        desc: "Melayani undangan upacara penyambutan tamu VVIP, resepsi pernikahan adat Kaili, festival budaya, hingga event korporasi."
      },
      {
        icon: "\u{1F31F}",
        title: "Kaderisasi Seniman Cilik",
        desc: "Pemberian beasiswa pelatihan seni budaya gratis bagi anak-anak usia dini di sekitar wilayah Desa Tinggede Marawola."
      },
      {
        icon: "\u{1F4DC}",
        title: "Inventarisasi Syair & Tabuhan Tradisi",
        desc: "Pencatatan notasi dan falsafah lagu-lagu rakyat Kaili kuno agar tidak tergerus arus perkembangan zaman modern."
      }
    ]
  },
  kontak: {
    alamat: "Desa Tinggede, Kecamatan Marawola, Kabupaten Sigi, Provinsi Sulawesi Tengah",
    telepon: "0823-4883-5499",
    jamLayanan: "Senin \u2013 Minggu: 08.00 \u2013 21.00 WITA",
    jadwalLatihan: "Latihan Tari & Musik: Rabu, Jumat, & Minggu Sore",
    mapsUrl: "https://maps.google.com/?q=Desa+Tinggede+Kecamatan+Marawola+Kabupaten+Sigi+Sulawesi+Tengah"
  }
};

const STORAGE_KEY = 'torilino_site_data_v5';
const NEON_PG_ENDPOINT = 'https://ep-rough-firefly-b75gxid1-pooler.c-13.us-east-1.aws.neon.tech/sql';
const NEON_PG_CONN = atob('cG9zdGdyZXNxbDovL25lb25kYl9vd25lcjpucGdfdjRTbm1FRlhqYXk1QGVwLXJvdWdoLWZpcmVmbHktYjc1Z3hpZDEtcG9vbGVyLmMtMTMudXMtZWFzdC0xLmF3cy5uZW9uLnRlY2gvbmVvbmRiP3NzbG1vZGU9cmVxdWlyZQ==');
const CLOUD_GIST_RAW_URL = 'https://gist.githubusercontent.com/kupsmoosoung-droid/abd051da5ba485b805ce5140b18fa55e/raw/torilino_news.json';
const CLOUD_GIST_API_URL = 'https://api.github.com/gists/abd051da5ba485b805ce5140b18fa55e';
const _FALLBACK_KEY = atob('Z2hvX0lBQWNpNFBPRVlkWnRqNHdFWnhqTGZFWlpMRUlOSjNicGhvego=').trim();

// Execute query directly on PostgreSQL Neon database over HTTPS
async function queryPostgres(sql, params = []) {
  const res = await fetch(NEON_PG_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Neon-Connection-String': NEON_PG_CONN
    },
    body: JSON.stringify({ query: sql, params })
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error('PostgreSQL Query Error: ' + errText);
  }
  return await res.json();
}

// Get current data from localStorage or fallback to default
function getTorilinoData() {
  try {
    for (let i = 1; i <= 4; i++) {
      const oldKey = 'torilino_site_data_v' + i;
      if (localStorage.getItem(oldKey)) {
        localStorage.removeItem(oldKey);
      }
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    let data;
    if (!raw) {
      saveTorilinoData(TORILINO_DEFAULT_DATA, true);
      data = JSON.parse(JSON.stringify(TORILINO_DEFAULT_DATA));
    } else {
      data = JSON.parse(raw);
    }
    // Normalize berita images (support up to 5 photos)
    if (data && data.berita) {
      data.berita.forEach(b => {
        if (!b.images || !Array.isArray(b.images) || b.images.length === 0) {
          b.images = b.image ? [b.image] : ['assets/images/padiatapa-bainaa-1.jpg'];
        }
      });
    }
    return data;
  } catch (e) {
    console.error("Error reading localStorage, using default", e);
    return JSON.parse(JSON.stringify(TORILINO_DEFAULT_DATA));
  }
}

// Synchronize news array to PostgreSQL Neon and Cloud Backup
async function syncNewsToServer(beritaList) {
  if (!beritaList || !Array.isArray(beritaList)) return { success: false };

  let pgSuccess = false;

  // 1. Primary: Save directly to PostgreSQL Neon database
  try {
    const currentIds = beritaList.map(n => n.id);

    // Delete records that were removed in the admin panel
    if (currentIds.length > 0) {
      const idPlaceholders = currentIds.map((_, i) => '$' + (i + 1)).join(', ');
      await queryPostgres(`DELETE FROM berita WHERE id NOT IN (${idPlaceholders});`, currentIds);
    } else {
      await queryPostgres('DELETE FROM berita;');
    }

    // Insert or update each article
    for (const item of beritaList) {
      const imgsJson = JSON.stringify(item.images || (item.image ? [item.image] : ['assets/images/padiatapa-bainaa-1.jpg']));
      await queryPostgres(`
        INSERT INTO berita (id, title, category, date, author, summary, content, image, images, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, CURRENT_TIMESTAMP)
        ON CONFLICT (id) DO UPDATE SET
          title = EXCLUDED.title,
          category = EXCLUDED.category,
          date = EXCLUDED.date,
          author = EXCLUDED.author,
          summary = EXCLUDED.summary,
          content = EXCLUDED.content,
          image = EXCLUDED.image,
          images = EXCLUDED.images,
          updated_at = CURRENT_TIMESTAMP;
      `, [
        item.id,
        item.title,
        item.category || 'Berita',
        item.date || '',
        item.author || 'Humas Sanggar Torilino',
        item.summary || '',
        item.content || item.summary || '',
        item.image || (item.images && item.images[0]) || '',
        imgsJson
      ]);
    }
    pgSuccess = true;
    console.log('[Torilino PostgreSQL] Sukses menyinkronkan ' + beritaList.length + ' berita ke PostgreSQL Neon!');
  } catch (err) {
    console.error('[Torilino PostgreSQL] Gagal menyimpan ke PostgreSQL:', err);
  }

  // 2. Dual-Sync to Cloud Gist backup
  try {
    await fetch(CLOUD_GIST_API_URL, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${_FALLBACK_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/vnd.github.v3+json'
      },
      body: JSON.stringify({
        description: `Torilino Web News Store - PostgreSQL Sync ${new Date().toISOString()}`,
        files: {
          'torilino_news.json': {
            content: JSON.stringify(beritaList, null, 2)
          }
        }
      })
    });
  } catch (gistErr) {}

  window.dispatchEvent(new CustomEvent('torilino-cloud-sync-status', {
    detail: { status: pgSuccess ? 'success' : 'fallback', engine: 'postgresql' }
  }));
  return { success: pgSuccess, count: beritaList.length };
}

// Fetch and update latest news from PostgreSQL for all visitors
async function syncNewsFromServer() {
  let fetchedNews = null;

  // 1. Primary: Fetch from PostgreSQL Neon
  try {
    const pgRes = await queryPostgres(
      'SELECT id, title, category, date, author, summary, content, image, images FROM berita ORDER BY created_at DESC;'
    );
    if (pgRes && Array.isArray(pgRes.rows) && pgRes.rows.length > 0) {
      fetchedNews = pgRes.rows.map(row => {
        let imgs = row.images;
        if (typeof imgs === 'string') {
          try { imgs = JSON.parse(imgs); } catch(e) { imgs = []; }
        }
        if (!Array.isArray(imgs) || imgs.length === 0) {
          imgs = row.image ? [row.image] : ['assets/images/padiatapa-bainaa-1.jpg'];
        }
        return {
          id: row.id,
          title: row.title,
          category: row.category,
          date: row.date,
          author: row.author,
          summary: row.summary,
          content: row.content,
          image: row.image || imgs[0],
          images: imgs
        };
      });
      console.log('[Torilino PostgreSQL] Berhasil memuat ' + fetchedNews.length + ' berita langsung dari PostgreSQL.');
    }
  } catch (pgErr) {
    console.warn('[Torilino PostgreSQL] PostgreSQL tidak dapat dijangkau, mencoba cadangan cloud:', pgErr);
  }

  // 2. Fallback: Public Raw CDN / Gist
  if (!fetchedNews) {
    try {
      const rawRes = await fetch(CLOUD_GIST_RAW_URL + '?t=' + Date.now(), { cache: 'no-store' });
      if (rawRes.ok) {
        const rawJson = await rawRes.json();
        if (Array.isArray(rawJson) && rawJson.length > 0) {
          fetchedNews = rawJson;
        }
      }
    } catch (e) {
      console.warn('[Torilino Cloud Sync] Mode offline, menggunakan data lokal.');
    }
  }

  if (fetchedNews && Array.isArray(fetchedNews)) {
    fetchedNews.forEach(b => {
      if (!b.images || !Array.isArray(b.images) || b.images.length === 0) {
        b.images = b.image ? [b.image] : ['assets/images/padiatapa-bainaa-1.jpg'];
      }
    });

    const currentData = getTorilinoData();
    if (JSON.stringify(fetchedNews) !== JSON.stringify(currentData.berita)) {
      console.log('[Torilino PostgreSQL] Memperbarui tampilan lokal dengan data terbaru dari PostgreSQL...');
      currentData.berita = fetchedNews;
      TORILINO_DEFAULT_DATA.berita = JSON.parse(JSON.stringify(fetchedNews));
      saveTorilinoData(currentData, true);
      window.dispatchEvent(new Event('torilino-data-updated'));
    }
    return fetchedNews;
  }
  return null;
}

// Save modified data to localStorage and auto-sync news to PostgreSQL
function saveTorilinoData(data, skipCloud) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event('torilino-data-updated'));

    // Otomatis sinkronkan berita ke database PostgreSQL
    if (!skipCloud && data && data.berita && typeof syncNewsToServer === 'function') {
      syncNewsToServer(data.berita);
    }
    return true;
  } catch (e) {
    console.error("Error saving data", e);
    return false;
  }
}

// Reset data to initial default state
function resetTorilinoData() {
  saveTorilinoData(TORILINO_DEFAULT_DATA);
}