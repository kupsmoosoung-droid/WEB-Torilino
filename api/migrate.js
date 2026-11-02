/**
 * SANGGAR SENI TORILINO - POSTGRESQL AUTO-MIGRATOR
 * Endpoint: /api/migrate?secret=_Torilino
 * Creates all tables and seeds official data into PostgreSQL
 */

import { executeQuery, getDatabaseUrl } from './db.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const { secret } = req.query;
  const authHeader = req.headers.authorization;
  const isAuthorized = secret === '_Torilino' || authHeader === 'Bearer _Torilino';

  if (!isAuthorized) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized. Masukkan parameter ?secret=_Torilino untuk menjalankan migrasi.'
    });
  }

  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    return res.status(400).json({
      success: false,
      message: 'DATABASE_URL atau POSTGRES_URL belum diatur di Vercel Environment Variables.'
    });
  }

  try {
    // 1. Create Tables
    await executeQuery(`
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
    `);

    await executeQuery(`
      CREATE INDEX IF NOT EXISTS idx_berita_created_at ON berita(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_berita_category ON berita(category);
    `);

    await executeQuery(`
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
    `);

    await executeQuery(`
      CREATE TABLE IF NOT EXISTS pengaturan_situs (
        kunci VARCHAR(100) PRIMARY KEY,
        nilai JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Seed News 1 (FGD Baina'a)
    await executeQuery(`
      INSERT INTO berita (id, title, category, date, author, summary, content, image, images)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb)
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
      'fgd-bainaa-2026',
      "Gali Pengetahuan Lokal Suku Lauje, Sanggar Seni Torilino Dokumentasikan Ruang Kelola Adat di Baina'a Barat",
      'Penggalian Data',
      '8 Oktober 2026',
      'Humas Sanggar Torilino',
      'PARIGI MOUTONG — Sanggar Seni Torilino melaksanakan penggalian data ruang kelola masyarakat adat Suku Lauje di Desa Baina’a Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, Sulawesi Tengah. Kegiatan yang menjadi bagian dari Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim ini berlangsung dalam rangkaian 3–7 Oktober 2026, dengan pelaksanaan FGD utama pada 6 Oktober 2026.',
      `PARIGI MOUTONG — Sanggar Seni Torilino melaksanakan penggalian data ruang kelola masyarakat adat Suku Lauje di Desa Baina’a Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, Sulawesi Tengah. Kegiatan yang menjadi bagian dari Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim ini berlangsung dalam rangkaian 3–7 Oktober 2026, dengan pelaksanaan FGD utama pada 6 Oktober 2026.

Kegiatan difasilitasi oleh Risnaati bersama empat fasilitator dari Sanggar Seni Torilino dan didukung Dana Indonesiana. Sebanyak 19 orang terlibat, terdiri dari perwakilan lembaga adat, kelompok perempuan, kaum muda, pemerintah desa, BPD, serta tim fasilitator. Dari jumlah tersebut, 10 orang perempuan dan 9 orang laki-laki.

Penggalian data dilakukan melalui diskusi kelompok terarah (FGD), wawancara mendalam, dan pemetaan partisipatif. Pendekatan ini menempatkan masyarakat sebagai subjek utama yang memiliki otoritas atas pengetahuan wilayahnya sendiri, bukan sekadar objek penelitian. Masyarakat diajak merekam toponimi, batas wilayah adat, aturan tradisional, serta praktik perkebunan yang selama ini menjadi pedoman hidup Suku Lauje.

Hasil FGD mengungkap sejumlah istilah lokal dalam sistem kelola ruang, seperti Punsung (puncak gunung), Vuntuan (urat gunung), Doat (hutan rimba), Abo (kebun yang rumputnya sudah menjadi semak), Ulat (kebun dengan semak tinggi dan pepohonan besar), dan Wuyul (gunung). Masyarakat juga mendata toponimi jalur atau Nges, di antaranya Ogojinapi yang berarti air tiupan atau jampi, Polu Sinai Madaruma yang terkait kisah seseorang dari Sidoan yang hilang, Pongi Pisang, Pongunjonang, dan sejumlah nama lain yang memiliki makna sejarah serta budaya.

Selain jalur, tim mendokumentasikan toponimi wilayah pegunungan, seperti Punsung Tagali, Vuntuan Lelang, Vuntuan Boyaba, Punsung Silopung, Punsung Tabilil, Vuntuan Lemo, dan Vuntuan Naanta. Masyarakat juga mengidentifikasi wilayah keramat yang tidak boleh dialihfungsikan, yaitu Polu Tambaga, Polu Sinai Madaruma, dan seluruh area Doat.

Temuan penting lainnya adalah sistem Gane, yakni izin adat untuk membuka lahan, terutama di area Doat. Izin tidak diberikan sembarangan, melainkan melalui permintaan kepada pemilik hutan atau leluhur. Jawaban atas izin diterima melalui mimpi atau peristiwa alam. Jika saat meminta izin turun hujan lebat atau terdengar suara guntur, hal itu menjadi pertanda bahwa lahan tersebut tidak diizinkan untuk dibuka. Pembukaan lahan Doat juga hanya boleh dipimpin oleh lembaga adat.

Dari sisi kearifan lokal, praktik Abo dan Ulat merupakan bentuk pemupukan alami. Masyarakat sengaja membiarkan lahan bekas penanaman jagung atau tanaman jangka pendek ditumbuhi rumput liar hingga menjadi semak dan pepohonan besar. Tujuannya menyuburkan tanah secara alami tanpa bahan kimia. Sementara itu, Doat berfungsi menjaga siklus air yang mengalir ke desa dan keseimbangan alam. Penetapan wilayah keramat seperti Polu Tambaga dan Polu Sinai Madaruma juga menjadi benteng ekologis berbasis kepercayaan yang efektif mencegah alih fungsi lahan.

Data yang dihimpun akan ditindaklanjuti melalui digitalisasi dan pemetaan untuk draf Peta Partisipatif Desa Baina’a Barat, penyusunan naskah Buku Etnoekologi Suku Lauje, serta integrasi aturan adat ke dalam draf Peraturan Desa tentang Pengelolaan Ruang Adat. Tim juga akan melakukan validasi lapangan atau ground check bersama masyarakat untuk memastikan titik koordinat wilayah keramat, jalur Nges, dan area Doat sesuai kondisi riil.

Partisipasi aktif lembaga adat, perempuan, kaum muda, dan pemerintah desa dinilai menunjukkan tingginya kesadaran kolektif untuk menjaga warisan leluhur. Temuan mengenai sistem Abo, Ulat, perlindungan Doat, dan mekanisme Gane membuktikan bahwa masyarakat Suku Lauje telah lama mempraktikkan konservasi lingkungan dan mitigasi perubahan iklim dengan cara mereka sendiri. Data ini menjadi fondasi kuat untuk merumuskan kebijakan dan produk program yang berpihak pada masyarakat adat serta kelestarian alam.`,
      'assets/images/fgd-bainaa-1.jpg',
      JSON.stringify([
        'assets/images/fgd-bainaa-1.jpg',
        'assets/images/fgd-bainaa-2.jpg',
        'assets/images/fgd-bainaa-3.jpg',
        'assets/images/fgd-bainaa-4.jpg',
        'assets/images/fgd-bainaa-5.jpg'
      ])
    ]);

    // 3. Seed News 2 (Padiatapa)
    await executeQuery(`
      INSERT INTO berita (id, title, category, date, author, summary, content, image, images)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb)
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
      'padiatapa-bainaa-2026',
      'Wujudkan Pengelolaan Ruang Berbasis Adat, Sanggar Seni Torilino Gelar Padiatapa/FPIC di Desa Bainaa Barat',
      'PADIATAPA',
      '1 Oktober 2026',
      'Humas Torilino Sigi',
      'Parigi Moutong, Sulawesi Tengah - Sanggar Seni Torilino bersama masyarakat adat Suku Lauje menggelar musyawarah Padiatapa/Free, Prior, and Informed Consent (FPIC) di Desa Bainaa Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, pada 29 September 2026. Kegiatan ini menjadi langkah awal pelaksanaan Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim yang didukung oleh Dana Indonesiana.',
      `Parigi Moutong, Sulawesi Tengah — Sanggar Seni Torilino bersama masyarakat adat Suku Lauje menggelar musyawarah Persetujuan Atas Dasar Informasi Awal Tanpa Paksaan (Padiatapa) atau Free, Prior, and Informed Consent (FPIC) di Desa Bainaa Barat, Kecamatan Tinombo, Kabupaten Parigi Moutong, pada 29 September 2026.

Kegiatan musyawarah ini menjadi langkah awal yang sangat penting dalam pelaksanaan Program Etnoekologi Kelola Ruang Masyarakat Adat Suku Lauje untuk Kelestarian Lingkungan dan Mitigasi Perubahan Iklim yang didukung penuh melalui Program Dana Indonesiana.

Musyawarah Padiatapa ini dihadiri langsung oleh para tokoh adat, dewan pemangku adat, pemerintah desa Bainaa Barat, Badan Permusyawaratan Desa (BPD), perwakilan perempuan adat, serta pemuda generasi penerus Suku Lauje. Kehadiran seluruh elemen ini mencerminkan komitmen bersama dalam memastikan setiap tahapan program berjalan atas persetujuan sukarela, terbuka, dan berakar pada nilai-nilai adat leluhur.

Melalui kegiatan ini, Sanggar Seni Torilino memaparkan secara komprehensif rencana kerja pemetaan partisipatif ruang kelola adat, dokumentasi etnoekologi, serta revitalisasi pengetahuan lokal masyarakat adat Suku Lauje dalam menjaga ekosistem hutan, sumber mata air, dan keanekaragaman hayati dari ancaman krisis iklim.

Masyarakat adat dan Pemerintah Desa Bainaa Barat menyambut hangat dan memberikan persetujuan penuh terhadap program ini. Kesepakatan tersebut dituangkan dalam Berita Acara Padiatapa resmi sebagai landasan hukum adat dan sosial demi masa depan kelestarian alam dan marwah kebudayaan tanah Lauje.`,
      'assets/images/padiatapa-bainaa-1.jpg',
      JSON.stringify([
        'assets/images/padiatapa-bainaa-1.jpg',
        'assets/images/padiatapa-bainaa-2.jpg',
        'assets/images/padiatapa-bainaa-3.jpg',
        'assets/images/padiatapa-bainaa-4.jpg',
        'assets/images/padiatapa-bainaa-5.jpg'
      ])
    ]);

    // Check count
    const countRes = await executeQuery('SELECT COUNT(*) AS total FROM berita;');
    const totalBerita = countRes.rows?.[0]?.total || 0;

    return res.status(200).json({
      success: true,
      message: 'Migrasi skema dan data PostgreSQL berhasil tanpa error!',
      totalBerita,
      tables: ['berita', 'karya', 'pengaturan_situs'],
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('[Migration Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Migrasi PostgreSQL gagal',
      error: err.message
    });
  }
}