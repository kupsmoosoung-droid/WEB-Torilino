-- ====================================================================
-- DATABASE SCHEMA & DATA MIGRATION: SANGGAR SENI TORILINO (POSTGRESQL)
-- Production-Ready for Neon / Supabase / Vercel Postgres / Self-Hosted
-- Dialect: PostgreSQL 12+ (Standard ANSI SQL / JSONB Support)
-- ====================================================================

-- 1. TABEL BERITA (News & Publications)
CREATE TABLE IF NOT EXISTS berita (
    id VARCHAR(100) PRIMARY KEY,
    title TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    date VARCHAR(50) NOT NULL,
    author VARCHAR(100) NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    image TEXT,
    images JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_berita_created_at ON berita(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_berita_category ON berita(category);

-- 2. TABEL KARYA (Artworks, Dance, Music, Workshop)
CREATE TABLE IF NOT EXISTS karya (
    id VARCHAR(100) PRIMARY KEY,
    title TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    category_label VARCHAR(100),
    image TEXT,
    short_desc TEXT,
    full_desc TEXT,
    details JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_karya_category ON karya(category);

-- 3. TABEL PENGATURAN SITUS (Identity, About, Profile, Contact)
CREATE TABLE IF NOT EXISTS pengaturan_situs (
    kunci VARCHAR(100) PRIMARY KEY,
    nilai JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ====================================================================
-- SEED DATA MIGRATION (Seluruh Data Asli Sanggar Seni Torilino)
-- ====================================================================

-- MIGRASI BERITA 1: FGD Baina'a Barat
INSERT INTO berita (id, title, category, date, author, summary, content, image, images, created_at, updated_at)
VALUES (
    'fgd-bainaa-2026',
    \\ Pengetahuan Lokal Suku Lauje, Sanggar Seni Torilino Dokumentasikan Ruang Kelola Adat di Baina'a Barat\\$,
    'Penggalian Data',
    '8 Oktober 2026',
    'Humas Sanggar Torilino',
    \\ MOUTONG — Sanggar Seni Torilino melaksanakan penggalian data ruang kelola masyarakat adat Suku Lauje di Desa Baina’a Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, Sulawesi Tengah. Kegiatan yang menjadi bagian dari Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim ini berlangsung dalam rangkaian 3–7 Oktober 2026, dengan pelaksanaan FGD utama pada 6 Oktober 2026.\\$,
    \\ MOUTONG — Sanggar Seni Torilino melaksanakan penggalian data ruang kelola masyarakat adat Suku Lauje di Desa Baina’a Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, Sulawesi Tengah. Kegiatan yang menjadi bagian dari Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim ini berlangsung dalam rangkaian 3–7 Oktober 2026, dengan pelaksanaan FGD utama pada 6 Oktober 2026.

Kegiatan difasilitasi oleh Risnaati bersama empat fasilitator dari Sanggar Seni Torilino dan didukung Dana Indonesiana. Sebanyak 19 orang terlibat, terdiri dari perwakilan lembaga adat, kelompok perempuan, kaum muda, pemerintah desa, BPD, serta tim fasilitator. Dari jumlah tersebut, 10 orang perempuan dan 9 orang laki-laki.

Penggalian data dilakukan melalui diskusi kelompok terarah (FGD), wawancara mendalam, dan pemetaan partisipatif. Pendekatan ini menempatkan masyarakat sebagai subjek utama yang memiliki otoritas atas pengetahuan wilayahnya sendiri, bukan sekadar objek penelitian. Masyarakat diajak merekam toponimi, batas wilayah adat, aturan tradisional, serta praktik perkebunan yang selama ini menjadi pedoman hidup Suku Lauje.

Hasil FGD mengungkap sejumlah istilah lokal dalam sistem kelola ruang, seperti Punsung (puncak gunung), Vuntuan (urat gunung), Doat (hutan rimba), Abo (kebun yang rumputnya sudah menjadi semak), Ulat (kebun dengan semak tinggi dan pepohonan besar), dan Wuyul (gunung). Masyarakat juga mendata toponimi jalur atau Nges, di antaranya Ogojinapi yang berarti air tiupan atau jampi, Polu Sinai Madaruma yang terkait kisah seseorang dari Sidoan yang hilang, Pongi Pisang, Pongunjonang, dan sejumlah nama lain yang memiliki makna sejarah serta budaya.

Selain jalur, tim mendokumentasikan toponimi wilayah pegunungan, seperti Punsung Tagali, Vuntuan Lelang, Vuntuan Boyaba, Punsung Silopung, Punsung Tabilil, Vuntuan Lemo, dan Vuntuan Naanta. Masyarakat juga mengidentifikasi wilayah keramat yang tidak boleh dialihfungsikan, yaitu Polu Tambaga, Polu Sinai Madaruma, dan seluruh area Doat.

Temuan penting lainnya adalah sistem Gane, yakni izin adat untuk membuka lahan, terutama di area Doat. Izin tidak diberikan sembarangan, melainkan melalui permintaan kepada pemilik hutan atau leluhur. Jawaban atas izin diterima melalui mimpi atau peristiwa alam. Jika saat meminta izin turun hujan lebat atau terdengar suara guntur, hal itu menjadi pertanda bahwa lahan tersebut tidak diizinkan untuk dibuka. Pembukaan lahan Doat juga hanya boleh dipimpin oleh lembaga adat.

Dari sisi kearifan lokal, praktik Abo dan Ulat merupakan bentuk pemupukan alami. Masyarakat sengaja membiarkan lahan bekas penanaman jagung atau tanaman jangka pendek ditumbuhi rumput liar hingga menjadi semak dan pepohonan besar. Tujuannya menyuburkan tanah secara alami tanpa bahan kimia. Sementara itu, Doat berfungsi menjaga siklus air yang mengalir ke desa dan keseimbangan alam. Penetapan wilayah keramat seperti Polu Tambaga dan Polu Sinai Madaruma juga menjadi benteng ekologis berbasis kepercayaan yang efektif mencegah alih fungsi lahan.

Data yang dihimpun akan ditindaklanjuti melalui digitalisasi dan pemetaan untuk draf Peta Partisipatif Desa Baina’a Barat, penyusunan naskah Buku Etnoekologi Suku Lauje, serta integrasi aturan adat ke dalam draf Peraturan Desa tentang Pengelolaan Ruang Adat. Tim juga akan melakukan validasi lapangan atau ground check bersama masyarakat untuk memastikan titik koordinat wilayah keramat, jalur Nges, dan area Doat sesuai kondisi riil.

Partisipasi aktif lembaga adat, perempuan, kaum muda, dan pemerintah desa dinilai menunjukkan tingginya kesadaran kolektif untuk menjaga warisan leluhur. Temuan mengenai sistem Abo, Ulat, perlindungan Doat, dan mekanisme Gane membuktikan bahwa masyarakat Suku Lauje telah lama mempraktikkan konservasi lingkungan dan mitigasi perubahan iklim dengan cara mereka sendiri. Data ini menjadi fondasi kuat untuk merumuskan kebijakan dan produk program yang berpihak pada masyarakat adat serta kelestarian alam.\\$,
    'assets/images/fgd-bainaa-1.jpg',
    '["assets/images/fgd-bainaa-1.jpg", "assets/images/fgd-bainaa-2.jpg", "assets/images/fgd-bainaa-3.jpg", "assets/images/fgd-bainaa-4.jpg", "assets/images/fgd-bainaa-5.jpg"]'::jsonb,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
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

-- MIGRASI BERITA 2: Padiatapa FPIC Baina'a Barat
INSERT INTO berita (id, title, category, date, author, summary, content, image, images, created_at, updated_at)
VALUES (
    'padiatapa-bainaa-2026',
    \\ Pengelolaan Ruang Berbasis Adat, Sanggar Seni Torilino Gelar Padiatapa/FPIC di Desa Bainaa Barat\\$,
    'PADIATAPA',
    '1 Oktober 2026',
    'Humas Torilino Sigi',
    \\ Moutong, Sulawesi Tengah - Sanggar Seni Torilino bersama masyarakat adat Suku Lauje menggelar musyawarah Padiatapa/Free, Prior, and Informed Consent (FPIC) di Desa Bainaa Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, pada 29 September 2026. Kegiatan ini menjadi langkah awal pelaksanaan Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim yang didukung oleh Dana Indonesiana.\\$,
    \\ Moutong, Sulawesi Tengah — Sanggar Seni Torilino bersama masyarakat adat Suku Lauje menggelar musyawarah Persetujuan Atas Dasar Informasi Awal Tanpa Paksaan (Padiatapa) atau Free, Prior, and Informed Consent (FPIC) di Desa Bainaa Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, pada 29 September 2026.

Kegiatan musyawarah ini menjadi langkah awal yang sangat penting dalam pelaksanaan Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim yang didukung penuh melalui Program Dana Indonesiana.

Musyawarah Padiatapa ini dihadiri langsung oleh para tokoh adat, dewan pemangku adat, pemerintah desa Bainaa Barat, Badan Permusyawaratan Desa (BPD), perwakilan perempuan adat, serta pemuda generasi penerus Suku Lauje. Kehadiran seluruh elemen ini mencerminkan komitmen bersama dalam memastikan setiap tahapan program berjalan atas persetujuan sukarela, terbuka, dan berakar pada nilai-nilai adat leluhur.

Melalui kegiatan ini, Sanggar Seni Torilino memaparkan secara komprehensif rencana kerja pemetaan partisipatif ruang kelola adat, dokumentasi etnoekologi, serta revitalisasi pengetahuan lokal masyarakat adat Suku Lauje dalam menjaga ekosistem hutan, sumber mata air, dan keanekaragaman hayati dari ancaman krisis iklim.

Masyarakat adat dan Pemerintah Desa Bainaa Barat menyambut hangat dan memberikan persetujuan penuh terhadap program ini. Kesepakatan tersebut dituangkan dalam Berita Acara Padiatapa resmi sebagai landasan hukum adat dan sosial demi masa depan kelestarian alam dan marwah kebudayaan tanah Lauje.\\$,
    'assets/images/padiatapa-bainaa-1.jpg',
    '["assets/images/padiatapa-bainaa-1.jpg", "assets/images/padiatapa-bainaa-2.jpg", "assets/images/padiatapa-bainaa-3.jpg", "assets/images/padiatapa-bainaa-4.jpg", "assets/images/padiatapa-bainaa-5.jpg"]'::jsonb,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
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

-- MIGRASI KARYA SENI
INSERT INTO karya (id, title, category, category_label, image, short_desc, full_desc, details)
VALUES
(
    'mokambu',
    'Tari Mokambu & Peule Cinde',
    'tari-tradisi',
    'Tari Tradisi Kaili',
    'assets/images/hero-dance.jpg',
    'Tarian adat penyambutan tamu agung suku Kaili dengan taburan beras kuning dan bunga sebagai lambang doa keselamatan dan penghormatan tulus.',
    'Tari Mokambu merupakan tarian sakral dan penuh kehormatan dalam tradisi suku Kaili di Sulawesi Tengah. Gerakan lembut dan penuh wibawa melambangkan ketulusan masyarakat Kaili dalam menyambut tamu kehormatan serta memanjatkan doa keselamatan bagi semesta.',
    '[{"label":"Asal Tradisi","value":"Lembah Palu & Kabupaten Sigi"},{"label":"Busana Khas","value":"Baju Nggembe & Sarung Donggala (Bomba)"},{"label":"Iringan Musik","value":"Ansambel Kakula, Lalove, & Tabuhan Gimba"},{"label":"Durasi Pertunjukan","value":"8 - 15 Menit"}]'::jsonb
),
(
    'kakula',
    'Ansambel Kakula Ogo Sigi',
    'musik-kakula',
    'Musik Tradisi & Kakula',
    'assets/images/musik-kakula.jpg',
    'Harmonisasi genta kuningan Kakula yang berpadu dengan hembusan magis seruling bambu Lalove dan detak ritmis kendang Gimba khas tanah Kaili.',
    'Kakula adalah alat musik gong pencon khas Sulawesi Tengah yang dimainkan secara ritmis dan melodis. Di Sanggar Seni Torilino, instrumen Kakula dipadukan harmonis dengan seruling bambu Lalove berdaya magis dan tabuhan Gimba yang bergelora.',
    '[{"label":"Formasi Pemusik","value":"5 - 8 Musisi Tradisi Berpengalaman"},{"label":"Instrumen","value":"Kakula Pencon, Lalove, Gimba, Bawa"},{"label":"Penggunaan Acara","value":"Festival, Resepsi Kenegaraan, & Adat"},{"label":"Repertoar","value":"Nggurinda, Pomonte, & Komposisi Torilino"}]'::jsonb
),
(
    'pontanu',
    'Tari Pontanu & Pamonte',
    'tari-kreasi',
    'Tari Kreasi Baru',
    'assets/images/tari-solo.jpg',
    'Karya tari penuh kelenturan gerak yang menuturkan keuletan gadis penenun sutra Donggala serta keceriaan para pemetik padi di hamparan persawahan Sigi.',
    'Menggambarkan ketekunan perempuan Kaili dalam menenun kain sutra khas Donggala serta rasa syukur para petani saat menuai padi di lembah subur Sigi. Gerakan yang lincah, elok, dan anggun sarat dengan nilai gotong royong (Sintuwu Maroso).',
    '[{"label":"Karakteristik","value":"Dinamis, Edukatif, dan Estetis"},{"label":"Properti Tari","value":"Alat Tenun Tradisional / Bakul Bambu"},{"label":"Jumlah Penari","value":"4 hingga 12 Penari"},{"label":"Pencipta / Penata","value":"Divisi Tari Sanggar Seni Torilino"}]'::jsonb
),
(
    'workshop',
    'Kelas Budaya & Sanggar Cilik',
    'edukasi',
    'Edukasi & Teater',
    'assets/images/workshop-budaya.jpg',
    'Laboratorium belajar tari dan musik bagi generasi muda Desa Tinggede untuk menanamkan kebanggaan pada kearifan lokal sejak usia dini.',
    'Program pendidikan seni budaya berkelanjutan bagi anak-anak dan generasi muda di Desa Tinggede dan sekitarnya. Mencakup pelatihan dasar tari tradisional, pengenalan solmisasi Kakula, dan pemahaman nilai-nilai luhur kearifan lokal Kaili.',
    '[{"label":"Sasaran Peserta","value":"Anak-anak & Remaja (Usia 6 - 18 Tahun)"},{"label":"Jadwal Rutin","value":"Setiap Jumat Sore & Minggu Pagi"},{"label":"Lokasi","value":"Sekretariat Tinggede, Kec. Marawola"},{"label":"Fasilitator","value":"Instruktur Tari & Musisi Senior Torilino"}]'::jsonb
),
(
    'festival',
    'Karya Kolosal "To Rilino"',
    'tari-kreasi',
    'Tari Kreasi Baru',
    'assets/images/festival-pementasan.jpg',
    'Pementasan teatrikal akbar dengan 35 seniman yang memadukan atraksi obor api, tarian berpasangan, dan iringan orkestrasi etnik kontemporer.',
    'Karya mahakarya panggung kolosal yang menceritakan falsafah "To Rilino" (Manusia di Muka Bumi). Menggabungkan harmoni ratusan pukulan tetabuhan, tata cahaya dramatis, serta koreografi puluhan penari yang telah ditampilkan di festival tingkat daerah dan nasional.',
    '[{"label":"Jumlah Seniman","value":"Lebih dari 35 Penari & Musisi"},{"label":"Durasi Show","value":"30 - 45 Menit"},{"label":"Capaian","value":"Juara Penampilan Terbaik Festival Budaya"},{"label":"Spesialisasi","value":"Panggung Terbuka & Pesta Akbar"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    category = EXCLUDED.category,
    category_label = EXCLUDED.category_label,
    image = EXCLUDED.image,
    short_desc = EXCLUDED.short_desc,
    full_desc = EXCLUDED.full_desc,
    details = EXCLUDED.details;

-- MIGRASI PENGATURAN SITUS (Identity, Tentang, Profil, Kontak)
INSERT INTO pengaturan_situs (kunci, nilai, updated_at)
VALUES
(
    'identity',
    '{
        "brandName": "TORILINO",
        "brandSubtitle": "Sanggar Seni • Sigi Sulteng",
        "logoUrl": "assets/images/logo.jpg",
        "heroTitle": "Melestarikan Marwah Adat, Merayakan Harmoni Torilino",
        "heroSubtitle": "Selamat datang di gerbang resmi Sanggar Seni Torilino. Dari Desa Tinggede, Kabupaten Sigi, kami merawat pusaka tradisi leluhur tanah Kaili melalui keanggunan gerak tari, magisnya dawai dan tabuhan Kakula, serta karya seni kontemporer generasi penerus bangsa.",
        "stats": {
            "pementasan": "50+",
            "karyaCipta": "25+",
            "generasiMuda": "100+"
        }
    }'::jsonb,
    CURRENT_TIMESTAMP
),
(
    'tentang',
    '{
        "tag": "Filosofi & Nilai Luhur",
        "title": "Tentang Sanggar Seni Torilino",
        "subtitle": "Memaknai jejak peradaban tanah Kaili sebagai jembatan persaudaraan, keindahan estetika, dan dedikasi abadi bagi bumi pertiwi Sulawesi Tengah.",
        "falsafahTitle": "Makna \"To Rilino\"",
        "falsafahDesc": "\"To Rilino\" dalam bahasa Kaili bermakna \"Manusia di Muka Bumi\" — pengingat bahwa manusia hidup selaras menjaga alam, adat, dan seni.",
        "mainText1": "Sanggar Seni Torilino berkedudukan di Desa Tinggede, Kecamatan Marawola, Kabupaten Sigi, Sulawesi Tengah.",
        "mainText2": "Berakar dari kepedulian mendalam terhadap kelestarian seni karuhun suku Kaili yang kaya akan filosofi kehidupan, Sanggar Seni Torilino hadir sebagai wadah berkumpulnya para empu tradisi, penari muda, musisi etnik, dan pegiat kebudayaan. Kami meyakini bahwa kesenian bukan sekadar tontonan, melainkan tuntunan batin yang mempererat persaudaraan Nosarara Nosabatutu (Bersaudara dan Bersatu).",
        "mainText3": "Melalui karya tari tradisi, tabuhan genta Kakula, seruling bambu Lalove, hingga teater kreasi kontemporer, Torilino konsisten mengibarkan panji kebudayaan Sulawesi Tengah di kancah daerah maupun panggung nasional.",
        "values": [
            { "icon": "🛡️", "title": "Pelestarian Murni", "desc": "Menjaga keaslian ragam gerak tarian sakral dan tata tabuh musik tradisi Kaili tanpa kehilangan pakem leluhur." },
            { "icon": "✨", "title": "Inovasi & Kreasi", "desc": "Melahirkan karya-karya tari kreasi baru yang segar dan relevan dengan generasi muda era masa kini." },
            { "icon": "🤝", "title": "Semangat Nosarara", "desc": "Menjadikan sanggar sebagai rumah kebersamaan, toleransi, dan gotong royong bagi seluruh lapisan masyarakat." },
            { "icon": "🎓", "title": "Pendidikan Generasi", "desc": "Mendidik anak-anak dan remaja agar memiliki karakter beradab dan kecintaan mendalam pada tanah kelahirannya." }
        ]
    }'::jsonb,
    CURRENT_TIMESTAMP
),
(
    'profil',
    '{
        "visi": "Menjadi episentrum pelestarian dan pengembangan seni budaya Kaili terdepan di Sulawesi Tengah yang berakar pada kearifan lokal, berwawasan kemanusiaan universal, serta disegani di panggung kebudayaan nasional dan mancanegara.",
        "misi": [
            "Menggali, mendokumentasikan, dan merevitalisasi seni tari tradisi dan musik Kakula Kaili yang hampir punah.",
            "Menyelenggarakan pembinaan dan pelatihan berkelanjutan bagi anak-anak dan generasi muda di Kabupaten Sigi.",
            "Menciptakan karya seni kreasi baru berdaya saing tinggi yang tetap menjunjung tinggi pakem dan etika adat.",
            "Membangun jejaring kolaborasi dengan pemerintah daerah, komunitas seni, perguruan tinggi, dan industri kreatif."
        ],
        "pengurus": [
            { "role": "Pembina Adat & Sanggar", "name": "Tokoh Adat Kaili Sigi", "desc": "Pengarah Nilai Kebudayaan & Adat Istiadat", "icon": "🛡️" },
            { "role": "Ketua Sanggar", "name": "Pimpinan Sanggar Torilino", "desc": "Penanggung Jawab Kebijakan & Manajemen Seni", "icon": "👤" },
            { "role": "Sekretaris", "name": "Sekretariat Torilino", "desc": "Administrasi, Kemitraan & Tata Arsip Seni", "icon": "📝" },
            { "role": "Bendahara", "name": "Pengelola Keuangan", "desc": "Akuntabilitas Finansial & Aset Sanggar", "icon": "💼" },
            { "role": "Koreografer / Bidang Tari", "name": "Penata Tari Torilino", "desc": "Pelatih Tari Klasik Kaili & Tari Kreasi Baru", "icon": "💃" },
            { "role": "Komposer / Musik Kakula", "name": "Penata Tabuh & Lalove", "desc": "Pengrawit Ansambel Kakula, Gimba & Lalove", "icon": "🎵" },
            { "role": "Divisi Humas & Kreatif", "name": "Tim Media & Publikasi", "desc": "Dokumentasi, Layanan Tamu & Hubungan Publik", "icon": "📢" }
        ],
        "legalitas": [
            { "komponen": "Nama Lembaga", "keterangan": "SANGGAR SENI TORILINO", "status": "✓ Terdaftar Resmi" },
            { "komponen": "Bidang Kesenian", "keterangan": "Seni Pertunjukan Tradisional & Kontemporer (Tari, Musik Kakula, Teater Kaili)", "status": "✓ Aktif" },
            { "komponen": "Wilayah Hukum", "keterangan": "Desa Tinggede, Kecamatan Marawola, Kabupaten Sigi, Provinsi Sulawesi Tengah", "status": "✓ Terverifikasi" },
            { "komponen": "Nomor Induk Kesenian (NIK)", "keterangan": "Terdata pada Dinas Pendidikan dan Kebudayaan Kabupaten Sigi", "status": "✓ Sah" },
            { "komponen": "Kontak Resmi", "keterangan": "0823-4883-5499", "status": "✓ Aktif 24/7" },
            { "komponen": "Basis Wilayah Adat", "keterangan": "Tanah Kaili (Lembah Palu & Kabupaten Sigi)", "status": "✓ Karuhun" }
        ],
        "programKerja": [
            { "icon": "📖", "title": "Latihan Reguler & Olah Rasa", "desc": "Jadwal latihan berkala 3 kali seminggu untuk pengasahan teknik olah tubuh penari dan sinkronisasi ketukan musisi Kakula." },
            { "icon": "🎭", "title": "Layanan Pementasan Profesional", "desc": "Melayani undangan upacara penyambutan tamu VVIP, resepsi pernikahan adat Kaili, festival budaya, hingga event korporasi." },
            { "icon": "🌟", "title": "Kaderisasi Seniman Cilik", "desc": "Pemberian beasiswa pelatihan seni budaya gratis bagi anak-anak usia dini di sekitar wilayah Desa Tinggede Marawola." },
            { "icon": "📜", "title": "Inventarisasi Syair & Tabuhan Tradisi", "desc": "Pencatatan notasi dan falsafah lagu-lagu rakyat Kaili kuno agar tidak tergerus arus perkembangan zaman modern." }
        ]
    }'::jsonb,
    CURRENT_TIMESTAMP
),
(
    'kontak',
    '{
        "alamat": "Desa Tinggede, Kecamatan Marawola, Kabupaten Sigi, Provinsi Sulawesi Tengah",
        "telepon": "0823-4883-5499",
        "jamLayanan": "Senin – Minggu: 08.00 – 21.00 WITA",
        "jadwalLatihan": "Latihan Tari & Musik: Rabu, Jumat, & Minggu Sore",
        "mapsUrl": "https://maps.google.com/?q=Desa+Tinggede+Kecamatan+Marawola+Kabupaten+Sigi+Sulawesi+Tengah"
    }'::jsonb,
    CURRENT_TIMESTAMP
)
ON CONFLICT (kunci) DO UPDATE SET
    nilai = EXCLUDED.nilai,
    updated_at = CURRENT_TIMESTAMP;

-- Selesai: Seluruh skema tabel dan data awal Sanggar Seni Torilino telah siap di PostgreSQL.