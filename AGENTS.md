# Torilino Web — Engineering Rules & Quality Policy

> **Authority:** Project engineering policy & anti-slop guidelines for Torilino Web.  
> **Stack:** Vanilla HTML5 + CSS3 + Modern JavaScript (ES6+) | Vercel Deployment

---

## 1. Core Principles
1. **Preserve Existing Functionality:** Jangan mengubah arsitektur atau alur logika yang sudah stabil tanpa persetujuan eksplisit.
2. **Performance & Lightweight:** Mengingat proyek menggunakan vanilla JS, hindari memasukkan library/bundle berat yang tidak diperlukan.
3. **Responsive & Mobile First:** Pastikan seluruh komponen interaktif dapat diakses dengan mulus di perangkat mobile dan desktop.

---

## 2. Prohibited AI Anti-Patterns
- **"Just make it work":** Jangan mengorbankan kerapian dan standar struktur kode demi kecepatan semata.
- **"Unsolicited Scope Creep":** Kerjakan strictly apa yang diminta pengguna; jangan memodifikasi file di luar lingkup tugas tanpa persetujuan.
- **"Silent Failures":** Jangan menyembunyikan error atau menangkap exception tanpa feedback visual/log yang informatif.

---

## 3. Anti-Slop Quality Policy (Active by Default)
*Standar anti-slop diterapkan langsung selama pengerjaan proyek:*

- **UI / Visual:** Hindari layout generik AI (gradien ungu klise, kartu tanpa hierarki visual, button tanpa state). Wajib sediakan state interaktif lengkap (`hover`, `active`, `focus-visible`, `disabled`) dan transisi yang halus.
- **Copywriting:** Teks harus jelas, natural, bernas, dan humanis. Hindari kalimat klise robotik dan kata-kata marketing kosong (*game-changing, seamless, revolutionary*).
- **Code Comments:** Jangan menulis komentar yang hanya mengulang sintaks kode (*stating the obvious*). Tulis komentar hanya untuk konteks logika kompleks atau alasan keputusan teknis (*why, not what*). Hapus kode mati (*dead code*).
- **Mobile & Layout:** Pastikan bebas dari *horizontal overflow*, ukuran touch target minimal 44×44px, dan teks terbaca jelas di layar kecil.
- **Data & Content:** Gunakan data katalog/produk yang konsisten dengan data riil pada `js/data.js`.

