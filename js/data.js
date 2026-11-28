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

const STORAGE_KEY = 'torilino_site_data_v6';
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

let _torilinoMemoryCache = null;

function normalizeBeritaList(list) {
  if (!Array.isArray(list)) return;
  list.forEach(b => {
    if (!b.images || !Array.isArray(b.images) || b.images.length === 0) {
      b.images = b.image ? [b.image] : ['assets/images/padiatapa-bainaa-1.jpg'];
    }
    if (!b.image) {
      b.image = b.images[0];
    }
  });
}

// Get current data from memory / localStorage or fallback to default
function getTorilinoData() {
  try {
    if (_torilinoMemoryCache) {
      normalizeBeritaList(_torilinoMemoryCache.berita);
      return JSON.parse(JSON.stringify(_torilinoMemoryCache));
    }
    for (let i = 1; i <= 5; i++) {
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
    normalizeBeritaList(data && data.berita);
    _torilinoMemoryCache = JSON.parse(JSON.stringify(data));
    return data;
  } catch (e) {
    console.error("Error reading localStorage, using default", e);
    return JSON.parse(JSON.stringify(TORILINO_DEFAULT_DATA));
  }
}

// Upsert a single news article (avoids 4.5MB payload limit on Vercel)
async function saveNewsItemToServer(item) {
  if (!item || !item.id) return { success: false, message: 'Data berita tidak valid.' };

  const imgsArr = (Array.isArray(item.images) && item.images.length > 0)
    ? item.images
    : (item.image ? [item.image] : ['assets/images/padiatapa-bainaa-1.jpg']);
  const payloadItem = { ...item, image: '', images: imgsArr };

  // 1. Primary: Serverless API /api/news
  try {
    const apiRes = await fetch('/api/news', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'upsert', item: payloadItem })
    });
    if (apiRes.ok) {
      const json = await apiRes.json().catch(() => ({ success: true }));
      if (json && json.success) {
        console.log('[Torilino Serverless API] Berita berhasil disimpan ke /api/news:', item.id);
        return { success: true, id: item.id, engine: 'api' };
      }
    }
  } catch (apiErr) {
    console.warn('[Torilino Serverless API] /api/news tidak tersedia, melanjutkan ke direct SQL:', apiErr);
  }

  // 2. Fallback: Direct Save to PostgreSQL Neon database
  try {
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
      '',
      JSON.stringify(imgsArr)
    ]);
    console.log('[Torilino PostgreSQL] Berita berhasil disimpan langsung ke PostgreSQL Neon:', item.id);
    return { success: true, id: item.id, engine: 'postgresql' };
  } catch (err) {
    console.error('[Torilino PostgreSQL] Gagal menyimpan berita:', err);
    return { success: false, error: err.message };
  }
}

// Delete a single news article from server
async function deleteNewsItemFromServer(id) {
  if (!id) return { success: false };

  // 1. Primary: Serverless API /api/news?id=...
  try {
    const apiRes = await fetch('/api/news?id=' + encodeURIComponent(id), {
      method: 'DELETE'
    });
    if (apiRes.ok) {
      const json = await apiRes.json().catch(() => ({ success: true }));
      if (json && json.success) {
        return { success: true, engine: 'api' };
      }
    }
  } catch (apiErr) {
    console.warn('[Torilino Serverless API] DELETE /api/news offline, melanjutkan ke direct SQL:', apiErr);
  }

  // 2. Fallback: Direct Delete on PostgreSQL Neon
  try {
    await queryPostgres('DELETE FROM berita WHERE id = $1;', [id]);
    return { success: true, engine: 'postgresql' };
  } catch (err) {
    console.error('[Torilino PostgreSQL] Gagal menghapus berita:', err);
    return { success: false, error: err.message };
  }
}

// Synchronize news array to PostgreSQL Neon and Cloud Backup
async function syncNewsToServer(beritaList) {
  if (!beritaList || !Array.isArray(beritaList)) return { success: false };

  let pgSuccess = false;

  // 1. Primary: Upsert each article via /api/news (avoids 4.5MB bulk payload limit)
  try {
    let allApiOk = true;
    for (const item of beritaList) {
      const res = await saveNewsItemToServer(item);
      if (!res || !res.success) {
        allApiOk = false;
        break;
      }
    }
    if (allApiOk) {
      pgSuccess = true;
    }
  } catch (apiErr) {
    console.warn('[Torilino Serverless API] Bulk sync fallback:', apiErr);
  }

  // 2. Direct Save to PostgreSQL Neon database (only if step 1 failed)
  if (!pgSuccess) {
    try {
      const currentIds = beritaList.map(n => n.id);

      if (currentIds.length > 0) {
        const idPlaceholders = currentIds.map((_, i) => '$' + (i + 1)).join(', ');
        await queryPostgres(`DELETE FROM berita WHERE id NOT IN (${idPlaceholders});`, currentIds);
      } else {
        await queryPostgres('DELETE FROM berita;');
      }

      for (const item of beritaList) {
        const imgsArr = (Array.isArray(item.images) && item.images.length > 0)
          ? item.images
          : (item.image ? [item.image] : ['assets/images/padiatapa-bainaa-1.jpg']);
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
          '',
          JSON.stringify(imgsArr)
        ]);
      }
      pgSuccess = true;
      console.log('[Torilino PostgreSQL] Sukses menyinkronkan ' + beritaList.length + ' berita ke PostgreSQL Neon!');
    } catch (err) {
      console.error('[Torilino PostgreSQL] Gagal menyimpan ke PostgreSQL:', err);
    }
  }

  window.dispatchEvent(new CustomEvent('torilino-cloud-sync-status', {
    detail: { status: pgSuccess ? 'success' : 'fallback', engine: 'postgresql' }
  }));
  return { success: pgSuccess, count: beritaList.length };
}

// Fetch and update latest news from PostgreSQL for all visitors
async function syncNewsFromServer() {
  let fetchedNews = null;

  // 1. Primary: Serverless API /api/news (Vercel production)
  try {
    const apiRes = await fetch('/api/news?t=' + Date.now(), { cache: 'no-store' });
    if (apiRes.ok) {
      const apiJson = await apiRes.json();
      if (apiJson && apiJson.success && Array.isArray(apiJson.data) && apiJson.data.length > 0) {
        fetchedNews = apiJson.data;
        console.log('[Torilino Serverless API] Berhasil memuat ' + fetchedNews.length + ' berita dari /api/news.');
      }
    }
  } catch (apiErr) {}

  // 2. Direct Query to PostgreSQL Neon (only if /api/news did not return data)
  if (!fetchedNews) {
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
  }

  // 3. Fallback: Public Raw CDN / Gist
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
    normalizeBeritaList(fetchedNews);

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

// Save modified data to memory & localStorage safely (handles QuotaExceededError)
function saveTorilinoData(data, skipCloud) {
  normalizeBeritaList(data && data.berita);
  _torilinoMemoryCache = JSON.parse(JSON.stringify(data));

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    // Handle localStorage QuotaExceededError gracefully: strip large base64 images from local cache only
    console.warn('[Torilino Storage] Kuota localStorage penuh, menyimpan cache ringan (foto tetap tersimpan di database):', e.message);
    try {
      const lightCopy = JSON.parse(JSON.stringify(data));
      if (Array.isArray(lightCopy.berita)) {
        lightCopy.berita = lightCopy.berita.map(b => ({
          ...b,
          image: (b.image && b.image.startsWith('data:')) ? 'assets/images/padiatapa-bainaa-1.jpg' : b.image,
          images: Array.isArray(b.images)
            ? b.images.map(img => (typeof img === 'string' && img.startsWith('data:')) ? 'assets/images/padiatapa-bainaa-1.jpg' : img)
            : []
        }));
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lightCopy));
    } catch (innerErr) {
      console.error('Error saving lightweight cache', innerErr);
    }
  }

  window.dispatchEvent(new Event('torilino-data-updated'));
  return true;
}

// Reset data to initial default state
function resetTorilinoData() {
  saveTorilinoData(TORILINO_DEFAULT_DATA);
}