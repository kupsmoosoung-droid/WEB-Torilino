/**
 * SANGGAR SENI TORILINO - ADMIN PANEL CONTROLLER
 * Full administrative suite to edit and manage:
 * - Logo & Identity
 * - Tentang Kami (Philosophy & Values)
 * - Karya Kami (CRUD: Add, Edit, Delete, Filter)
 * - Berita Kami (CRUD: Add, Edit, Delete)
 * - Profil Lembaga (Visi, Misi, Struktur Pengurus, Legalitas, Program Kerja)
 * - Alamat & Kontak (Desa Tinggede, Marawola, Sigi & 0823-4883-5499)
 * - Backup & Restore (JSON Export / Import / Factory Reset)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Admin Authentication & Modal Controls
  const AUTH_KEY = 'torilino_admin_logged_in';
  const VALID_USER = 'Admin';
  const VALID_PASS = '_Torilino';

  const adminOverlay = document.getElementById('adminModalOverlay');
  const adminLoginModal = document.getElementById('adminLoginModal');
  const formAdminLogin = document.getElementById('formAdminLogin');
  const loginUsername = document.getElementById('loginUsername');
  const loginPassword = document.getElementById('loginPassword');
  const loginErrorMsg = document.getElementById('loginErrorMsg');
  const loginErrorText = document.getElementById('loginErrorText');
  const btnTogglePassword = document.getElementById('btnTogglePassword');
  const eyeIconShow = document.getElementById('eyeIconShow');
  const eyeIconHide = document.getElementById('eyeIconHide');
  const btnCloseLoginModal = document.getElementById('btnCloseLoginModal');
  const btnAdminLogout = document.getElementById('btnAdminLogout');
  const loginLogoPreview = document.getElementById('loginLogoPreview');

  const btnOpenAdmin = document.getElementById('btnOpenAdmin');
  const navLinkAdmin = document.getElementById('navLinkAdmin');
  const btnCloseAdmin = document.getElementById('btnCloseAdmin');
  const adminSidebarTabs = document.querySelectorAll('.admin-sidebar-tab');
  const adminPanels = document.querySelectorAll('.admin-tab-panel');

  const isAdminLoggedIn = () => {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  };

  const showLoginModal = () => {
    if (loginLogoPreview) {
      const currentData = getTorilinoData();
      loginLogoPreview.src = currentData?.identity?.logoUrl || 'assets/images/logo.jpg';
    }
    if (loginErrorMsg) loginErrorMsg.style.display = 'none';
    if (formAdminLogin) formAdminLogin.reset();
    if (loginPassword) loginPassword.type = 'password';
    if (eyeIconShow && eyeIconHide) {
      eyeIconShow.style.display = 'block';
      eyeIconHide.style.display = 'none';
    }
    adminLoginModal?.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => loginUsername?.focus(), 150);
  };

  const hideLoginModal = () => {
    adminLoginModal?.classList.remove('active');
    if (!adminOverlay?.classList.contains('active')) {
      document.body.style.overflow = '';
    }
  };

  const openAdmin = () => {
    if (typeof syncNewsFromServer === 'function') {
      syncNewsFromServer().then(() => {
        const freshData = getTorilinoData();
        renderAdminBeritaList(freshData?.berita);
      });
    }
    loadAllAdminForms();
    adminOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeAdmin = () => {
    adminOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  window.handleAdminAccessRequest = (e) => {
    if (e) e.preventDefault();
    if (isAdminLoggedIn()) {
      openAdmin();
    } else {
      showLoginModal();
    }
  };

  btnOpenAdmin?.addEventListener('click', window.handleAdminAccessRequest);
  navLinkAdmin?.addEventListener('click', window.handleAdminAccessRequest);
  btnCloseAdmin?.addEventListener('click', closeAdmin);
  btnCloseLoginModal?.addEventListener('click', hideLoginModal);

  // Close Login Modal by clicking backdrop
  adminLoginModal?.addEventListener('click', (e) => {
    if (e.target === adminLoginModal) {
      hideLoginModal();
    }
  });

  // Toggle Password Visibility
  btnTogglePassword?.addEventListener('click', () => {
    if (!loginPassword) return;
    const isPass = loginPassword.type === 'password';
    loginPassword.type = isPass ? 'text' : 'password';
    if (eyeIconShow && eyeIconHide) {
      eyeIconShow.style.display = isPass ? 'none' : 'block';
      eyeIconHide.style.display = isPass ? 'block' : 'none';
    }
  });

  // Handle Login Submission
  formAdminLogin?.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = loginUsername?.value?.trim() || '';
    const p = loginPassword?.value || '';

    if (u.toLowerCase() === VALID_USER.toLowerCase() && p === VALID_PASS) {
      sessionStorage.setItem(AUTH_KEY, 'true');
      hideLoginModal();
      openAdmin();
      showToast('Login berhasil! Selamat datang Admin Torilino.', 'success');
    } else {
      if (loginErrorMsg) {
        loginErrorMsg.style.display = 'flex';
        loginErrorText.textContent = 'Nama pengguna (User) atau kata sandi salah. Silakan coba kembali.';
      }
      const card = adminLoginModal?.querySelector('.login-modal-card');
      if (card) {
        card.classList.remove('shake');
        void card.offsetWidth; // Trigger reflow
        card.classList.add('shake');
        setTimeout(() => card.classList.remove('shake'), 450);
      }
      loginPassword?.select();
    }
  });

  // Logout Handler
  btnAdminLogout?.addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_KEY);
    closeAdmin();
    showToast('Anda telah keluar dari Panel Admin.', 'info');
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (adminLoginModal?.classList.contains('active')) {
        hideLoginModal();
      } else if (adminOverlay?.classList.contains('active')) {
        closeAdmin();
      }
    }
  });

  // 2. Admin Tab Switching
  adminSidebarTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      adminSidebarTabs.forEach(t => t.classList.remove('active'));
      adminPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-target');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // 3. Populate Admin Forms from Current Store
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = (val !== undefined && val !== null) ? val : '';
  };

  function loadAllAdminForms() {
    const data = getTorilinoData() || {};

    // Tab 1: Logo & Identitas
    setVal('admBrandName', data.identity?.brandName);
    setVal('admBrandSubtitle', data.identity?.brandSubtitle);
    setVal('admLogoUrl', data.identity?.logoUrl);
    setVal('admHeroTitle', data.identity?.heroTitle);
    setVal('admHeroSubtitle', data.identity?.heroSubtitle);
    setVal('admStatPementasan', data.identity?.stats?.pementasan);
    setVal('admStatKarya', data.identity?.stats?.karyaCipta);
    setVal('admStatGenerasi', data.identity?.stats?.generasiMuda);
    updateLogoPreview(data.identity?.logoUrl);

    // Tab 2: Tentang Kami
    if (data.tentang) {
      setVal('admTentangTag', data.tentang.tag);
      setVal('admTentangTitle', data.tentang.title);
      setVal('admTentangSubtitle', data.tentang.subtitle);
      setVal('admFalsafahTitle', data.tentang.falsafahTitle);
      setVal('admFalsafahDesc', data.tentang.falsafahDesc);
      setVal('admTentangText1', data.tentang.mainText1);
      setVal('admTentangText2', data.tentang.mainText2);
      setVal('admTentangText3', data.tentang.mainText3);
    }

    // Tab 3: Karya Kami (Render list)
    if (Array.isArray(data.karya)) renderAdminKaryaList(data.karya);

    // Tab 4: Berita (Render list)
    if (Array.isArray(data.berita)) renderAdminBeritaList(data.berita);

    // Tab 5: Profil Lembaga
    if (data.profil) {
      setVal('admProfilVisi', data.profil.visi);
      if (Array.isArray(data.profil.misi)) renderAdminMisiList(data.profil.misi);
      if (Array.isArray(data.profil.pengurus)) renderAdminPengurusList(data.profil.pengurus);
      if (Array.isArray(data.profil.legalitas)) renderAdminLegalitasList(data.profil.legalitas);
      renderAdminProgramList(data.profil.programKerja || (typeof TORILINO_DEFAULT_DATA !== 'undefined' ? TORILINO_DEFAULT_DATA.profil.programKerja : []));
    }

    // Tab 6: Alamat & Kontak
    if (data.kontak) {
      setVal('admAlamatLengkap', data.kontak.alamat);
      setVal('admNomorTelepon', data.kontak.telepon);
      setVal('admJamLayanan', data.kontak.jamLayanan);
      setVal('admJadwalLatihan', data.kontak.jadwalLatihan);
    }
  }

  // 4. File Upload & Image Preview Helpers
  const admLogoUrl = document.getElementById('admLogoUrl');
  const admLogoPreview = document.getElementById('admLogoPreview');
  const karyaFormImage = document.getElementById('karyaFormImage');
  const karyaImagePreview = document.getElementById('karyaImagePreview');
  const beritaFormImage = document.getElementById('beritaFormImage');
  const beritaImagePreview = document.getElementById('beritaImagePreview');

  function updateLogoPreview(url) {
    if (admLogoPreview) {
      admLogoPreview.src = url || 'assets/images/logo.jpg';
    }
  }
  admLogoUrl?.addEventListener('input', () => {
    updateLogoPreview(admLogoUrl.value);
  });

  karyaFormImage?.addEventListener('input', () => {
    if (karyaImagePreview) karyaImagePreview.src = karyaFormImage.value || 'assets/images/hero-dance.jpg';
  });

  beritaFormImage?.addEventListener('input', () => {
    if (beritaImagePreview) beritaImagePreview.src = beritaFormImage.value || 'assets/images/padiatapa-bainaa-1.jpg';
  });

  // Reusable File Uploader using FileReader + Canvas Compression for Optimal Storage
  function setupImageUploader(fileInputId, targetInputId, previewImgId, statusBadgeId) {
    const fileInput = document.getElementById(fileInputId);
    if (!fileInput) return;

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        showToast('File yang dipilih harus berupa berkas gambar (JPG, PNG, WEBP).', 'warning');
        return;
      }

      showToast(`Sedang memproses foto: ${file.name}...`, 'info');

      const reader = new FileReader();
      reader.onload = function(event) {
        const rawDataUrl = event.target.result;
        const img = new Image();
        img.onload = function() {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          // Resize proportionally to max 1200px width/height for fast load & storage efficiency
          const maxDim = 1200;
          let w = img.width;
          let h = img.height;

          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }

          canvas.width = w;
          canvas.height = h;
          ctx.drawImage(img, 0, 0, w, h);

          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.86);

          // Update target form input
          const targetInput = document.getElementById(targetInputId);
          if (targetInput) {
            targetInput.value = compressedDataUrl;
            targetInput.dispatchEvent(new Event('input'));
          }

          // Update preview thumbnail
          const previewEl = document.getElementById(previewImgId);
          if (previewEl) {
            previewEl.src = compressedDataUrl;
          }

          // Show success badge with file info
          if (statusBadgeId) {
            const badge = document.getElementById(statusBadgeId);
            if (badge) {
              const sizeKb = (file.size / 1024).toFixed(1);
              badge.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="display:inline; vertical-align:-1px; margin-right:4px;"><polyline points="20 6 9 17 4 12"></polyline></svg> Foto berhasil dimuat: <strong>${file.name}</strong> (${sizeKb} KB)`;
              badge.style.display = 'inline-block';
            }
          }

          showToast(`Foto "${file.name}" berhasil diunggah!`, 'success');
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  // Initialize upload tools for Logo, Karya, and Berita
  setupImageUploader('admUploadLogoInput', 'admLogoUrl', 'admLogoPreview', 'admLogoUploadBadge');
  setupImageUploader('admUploadKaryaInput', 'karyaFormImage', 'karyaImagePreview', 'admKaryaUploadBadge');
  setupImageUploader('admUploadBeritaInput', 'beritaFormImage', 'beritaImagePreview', 'admBeritaUploadBadge');

  // Preset Image Selector Buttons
  document.querySelectorAll('.btn-use-preset').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetInputId = btn.getAttribute('data-for');
      const presetUrl = btn.getAttribute('data-url');
      const targetInput = document.getElementById(targetInputId);
      if (targetInput) {
        targetInput.value = presetUrl;
        targetInput.dispatchEvent(new Event('input'));
        showToast('Preset foto dipilih: ' + presetUrl.split('/').pop(), 'info');
      }
    });
  });

  // 5. Save Handlers for Each Section
  // --- Save Identitas & Logo ---
  document.getElementById('formAdminIdentitas')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getTorilinoData();
    data.identity.brandName = document.getElementById('admBrandName').value.trim();
    data.identity.brandSubtitle = document.getElementById('admBrandSubtitle').value.trim();
    data.identity.logoUrl = document.getElementById('admLogoUrl').value.trim();
    data.identity.heroTitle = document.getElementById('admHeroTitle').value.trim();
    data.identity.heroSubtitle = document.getElementById('admHeroSubtitle').value.trim();
    data.identity.stats = {
      pementasan: document.getElementById('admStatPementasan').value.trim(),
      karyaCipta: document.getElementById('admStatKarya').value.trim(),
      generasiMuda: document.getElementById('admStatGenerasi').value.trim()
    };
    saveTorilinoData(data);
    showToast('Identitas & Logo berhasil diperbarui!', 'success');
  });

  // --- Save Tentang Kami ---
  document.getElementById('formAdminTentang')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getTorilinoData();
    data.tentang.tag = document.getElementById('admTentangTag').value.trim();
    data.tentang.title = document.getElementById('admTentangTitle').value.trim();
    data.tentang.subtitle = document.getElementById('admTentangSubtitle').value.trim();
    data.tentang.falsafahTitle = document.getElementById('admFalsafahTitle').value.trim();
    data.tentang.falsafahDesc = document.getElementById('admFalsafahDesc').value.trim();
    data.tentang.mainText1 = document.getElementById('admTentangText1').value.trim();
    data.tentang.mainText2 = document.getElementById('admTentangText2').value.trim();
    data.tentang.mainText3 = document.getElementById('admTentangText3').value.trim();
    saveTorilinoData(data);
    showToast('Halaman Tentang Kami berhasil disimpan!', 'success');
  });

  // --- Save Profil Lembaga (Visi, Misi, Legalitas) ---
  document.getElementById('formAdminProfil')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getTorilinoData();
    data.profil.visi = document.getElementById('admProfilVisi').value.trim();
    
    // Gather Misi
    const misiInputs = document.querySelectorAll('.adm-misi-input');
    data.profil.misi = Array.from(misiInputs).map(inp => inp.value.trim()).filter(Boolean);

    saveTorilinoData(data);
    showToast('Profil Lembaga berhasil diperbarui!', 'success');
  });

  // --- Save Alamat & Kontak ---
  document.getElementById('formAdminKontak')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getTorilinoData();
    data.kontak.alamat = document.getElementById('admAlamatLengkap').value.trim();
    data.kontak.telepon = document.getElementById('admNomorTelepon').value.trim();
    data.kontak.jamLayanan = document.getElementById('admJamLayanan').value.trim();
    data.kontak.jadwalLatihan = document.getElementById('admJadwalLatihan').value.trim();
    saveTorilinoData(data);
    showToast('Alamat & Kontak resmi berhasil disimpan!', 'success');
  });

  // 6. KARYA KAMI CRUD
  function renderAdminKaryaList(karyaList) {
    const container = document.getElementById('adminKaryaListContainer');
    if (!container) return;

    if (!karyaList || karyaList.length === 0) {
      container.innerHTML = `<div class="adm-empty-box">Belum ada karya. Klik "+ Tambah Karya Baru" di atas.</div>`;
      return;
    }

    container.innerHTML = karyaList.map((item, idx) => `
      <div class="adm-item-card">
        <img src="${item.image}" alt="${item.title}" class="adm-item-thumb">
        <div class="adm-item-info">
          <span class="adm-badge-category">${item.categoryLabel || item.category}</span>
          <h4 class="adm-item-title">${item.title}</h4>
          <p class="adm-item-desc">${item.shortDesc}</p>
        </div>
        <div class="adm-item-actions">
          <button class="btn-adm-edit" onclick="editKarya('${item.id}')">Edit & Ganti Foto</button>
          <button class="btn-adm-delete" onclick="deleteKarya('${item.id}')">Hapus</button>
        </div>
      </div>
    `).join('');
  }

  // Open Form to Add New Karya
  window.openAddKaryaForm = function() {
    document.getElementById('formKaryaModalTitle').textContent = 'Tambah Karya Baru';
    document.getElementById('formKaryaEditId').value = '';
    document.getElementById('karyaFormTitle').value = '';
    document.getElementById('karyaFormCategory').value = 'tari-tradisi';
    document.getElementById('karyaFormImage').value = 'assets/images/hero-dance.jpg';
    document.getElementById('karyaImagePreview').src = 'assets/images/hero-dance.jpg';
    document.getElementById('admKaryaUploadBadge').style.display = 'none';
    document.getElementById('admUploadKaryaInput').value = '';
    document.getElementById('karyaFormShortDesc').value = '';
    document.getElementById('karyaFormFullDesc').value = '';
    document.getElementById('karyaFormAsal').value = 'Lembah Palu & Kabupaten Sigi';
    document.getElementById('karyaFormBusana').value = 'Baju Nggembe & Sarung Donggala (Bomba)';
    document.getElementById('karyaFormMusik').value = 'Ansambel Kakula, Lalove, & Tabuhan Gimba';
    document.getElementById('karyaFormDurasi').value = '10 - 15 Menit';

    document.getElementById('karyaEditModal').classList.add('active');
  };

  // Open Form to Edit Existing Karya
  window.editKarya = function(id) {
    const data = getTorilinoData();
    const item = data.karya.find(k => k.id === id);
    if (!item) return;

    document.getElementById('formKaryaModalTitle').textContent = 'Edit Karya Seni';
    document.getElementById('formKaryaEditId').value = item.id;
    document.getElementById('karyaFormTitle').value = item.title;
    document.getElementById('karyaFormCategory').value = item.category;
    document.getElementById('karyaFormImage').value = item.image;
    document.getElementById('karyaImagePreview').src = item.image || 'assets/images/hero-dance.jpg';
    document.getElementById('admKaryaUploadBadge').style.display = 'none';
    document.getElementById('admUploadKaryaInput').value = '';
    document.getElementById('karyaFormShortDesc').value = item.shortDesc;
    document.getElementById('karyaFormFullDesc').value = item.fullDesc;

    const findDetail = (labelKey) => {
      const d = item.details?.find(x => x.label.toLowerCase().includes(labelKey.toLowerCase()));
      return d ? d.value : '';
    };

    document.getElementById('karyaFormAsal').value = findDetail('asal') || '';
    document.getElementById('karyaFormBusana').value = findDetail('busana') || '';
    document.getElementById('karyaFormMusik').value = findDetail('iringan') || findDetail('instrumen') || '';
    document.getElementById('karyaFormDurasi').value = findDetail('durasi') || '';

    document.getElementById('karyaEditModal').classList.add('active');
  };

  // Delete Karya
  window.deleteKarya = function(id) {
    if (!confirm('Apakah Anda yakin ingin menghapus karya ini?')) return;
    const data = getTorilinoData();
    data.karya = data.karya.filter(k => k.id !== id);
    saveTorilinoData(data);
    renderAdminKaryaList(data.karya);
    showToast('Karya seni berhasil dihapus.', 'warning');
  };

  // Save Karya (Add or Edit)
  document.getElementById('formKaryaDetail')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('formKaryaEditId').value;
    const data = getTorilinoData();

    const categorySelect = document.getElementById('karyaFormCategory');
    const categoryLabel = categorySelect.options[categorySelect.selectedIndex].text;

    const newKarya = {
      id: editId || 'karya_' + Date.now(),
      title: document.getElementById('karyaFormTitle').value.trim(),
      category: categorySelect.value,
      categoryLabel: categoryLabel,
      image: document.getElementById('karyaFormImage').value.trim() || 'assets/images/hero-dance.jpg',
      shortDesc: document.getElementById('karyaFormShortDesc').value.trim(),
      fullDesc: document.getElementById('karyaFormFullDesc').value.trim(),
      details: [
        { label: 'Asal Tradisi', value: document.getElementById('karyaFormAsal').value.trim() },
        { label: 'Busana Khas', value: document.getElementById('karyaFormBusana').value.trim() },
        { label: 'Iringan Musik', value: document.getElementById('karyaFormMusik').value.trim() },
        { label: 'Durasi Pertunjukan', value: document.getElementById('karyaFormDurasi').value.trim() }
      ]
    };

    if (editId) {
      const idx = data.karya.findIndex(k => k.id === editId);
      if (idx !== -1) data.karya[idx] = newKarya;
    } else {
      data.karya.unshift(newKarya);
    }

    saveTorilinoData(data);
    renderAdminKaryaList(data.karya);
    document.getElementById('karyaEditModal').classList.remove('active');
    showToast('Data karya seni berhasil disimpan!', 'success');
  });

  // 7. BERITA CRUD
  // Current editing news photos array (up to 5 photos)
  let currentBeritaPhotos = [];

  function renderAdminBeritaList(beritaList) {
    const container = document.getElementById('adminBeritaListContainer');
    if (!container) return;

    if (!beritaList || beritaList.length === 0) {
      container.innerHTML = `<div class="adm-empty-box">Belum ada berita. Klik "+ Tulis Berita Baru" di atas.</div>`;
      return;
    }

    container.innerHTML = beritaList.map((item) => {
      const photoCount = (item.images && item.images.length) ? item.images.length : (item.image ? 1 : 0);
      return `
      <div class="adm-item-card">
        <div style="position: relative; flex-shrink: 0;">
          <img src="${item.image || (item.images && item.images[0]) || 'assets/images/padiatapa-bainaa-1.jpg'}" alt="${item.title}" class="adm-item-thumb">
          ${photoCount > 1 ? `<span style="position: absolute; bottom: 4px; right: 4px; background: rgba(0,0,0,0.75); color: #fff; font-size: 0.65rem; font-weight: 700; padding: 2px 6px; border-radius: 4px;">${photoCount} Foto</span>` : ''}
        </div>
        <div class="adm-item-info">
          <span class="adm-badge-category">${item.category} &bull; ${item.date}</span>
          <h4 class="adm-item-title">${item.title}</h4>
          <p class="adm-item-desc">${item.summary}</p>
        </div>
        <div class="adm-item-actions">
          <button class="btn-adm-edit" onclick="editBerita('${item.id}')">Edit (${photoCount} Foto)</button>
          <button class="btn-adm-delete" onclick="deleteBerita('${item.id}')">Hapus</button>
        </div>
      </div>
      `;
    }).join('');
  }

  // Multi-Photo Controller for Admin Berita
  function renderAdminBeritaPhotosGrid() {
    const grid = document.getElementById('admBeritaPhotosGrid');
    const badge = document.getElementById('admBeritaPhotoCountBadge');
    if (!grid) return;

    if (badge) {
      badge.textContent = `${currentBeritaPhotos.length} / 5 Foto Terpilih`;
      if (currentBeritaPhotos.length >= 5) {
        badge.style.background = '#fef3c7';
        badge.style.color = '#b45309';
      } else {
        badge.style.background = 'var(--color-primary-surface)';
        badge.style.color = 'var(--color-primary-dark)';
      }
    }

    if (currentBeritaPhotos.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; background: #ffffff; border: 1.5px dashed #cbd5e1; padding: 18px; border-radius: var(--radius-sm); text-align: center; color: var(--color-text-subtle); font-size: 0.84rem;">
          Belum ada foto yang dipilih. Silakan pilih foto dari komputer atau klik tombol preset di bawah (maksimal 5 foto).
        </div>
      `;
      return;
    }

    grid.innerHTML = currentBeritaPhotos.map((url, idx) => `
      <div class="adm-photo-slot ${idx === 0 ? 'is-cover' : ''}">
        <button type="button" class="btn-remove-photo" title="Hapus foto ini" onclick="removeBeritaPhoto(${idx})">&times;</button>
        <img src="${url}" alt="Foto ${idx + 1}">
        <span class="slot-badge">${idx === 0 ? "Sampul Utama" : `Foto ${idx + 1}`}</span>
        ${idx > 0 ? `<button type="button" class="btn-set-cover" onclick="setBeritaCoverPhoto(${idx})">Jadikan Sampul</button>` : ''}
      </div>
    `).join('');
  }

  window.removeBeritaPhoto = function(index) {
    currentBeritaPhotos.splice(index, 1);
    renderAdminBeritaPhotosGrid();
    showToast('Foto telah dihapus dari daftar.', 'info');
  };

  window.setBeritaCoverPhoto = function(index) {
    if (index <= 0 || index >= currentBeritaPhotos.length) return;
    const chosen = currentBeritaPhotos.splice(index, 1)[0];
    currentBeritaPhotos.unshift(chosen);
    renderAdminBeritaPhotosGrid();
    showToast('Foto berhasil dijadikan sampul utama.', 'success');
  };

  window.addBeritaPresetPhoto = function(presetUrl) {
    if (currentBeritaPhotos.length >= 5) {
      showToast('Maksimal 5 foto per berita telah tercapai.', 'warning');
      return;
    }
    currentBeritaPhotos.push(presetUrl);
    renderAdminBeritaPhotosGrid();
    showToast(`Foto preset ditambahkan (${currentBeritaPhotos.length}/5)`, 'info');
  };

  // Multiple File Upload Handler (Canvas Compression)
  const admUploadBeritaInput = document.getElementById('admUploadBeritaInput');
  admUploadBeritaInput?.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const remainingSlots = 5 - currentBeritaPhotos.length;
    if (remainingSlots <= 0) {
      showToast('Batas maksimal 5 foto per berita sudah penuh.', 'warning');
      admUploadBeritaInput.value = '';
      return;
    }

    const filesToProcess = files.slice(0, remainingSlots);
    if (files.length > remainingSlots) {
      showToast(`Hanya ${remainingSlots} foto yang dapat ditambahkan (maksimal 5 foto).`, 'warning');
    }

    let processed = 0;
    filesToProcess.forEach((file) => {
      if (!file.type.startsWith('image/')) {
        processed++;
        return;
      }

      const reader = new FileReader();
      reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 800;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }
          canvas.width = Math.round(width);
          canvas.height = Math.round(height);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);

          if (currentBeritaPhotos.length < 5) {
            currentBeritaPhotos.push(compressedDataUrl);
            renderAdminBeritaPhotosGrid();
          }

          processed++;
          if (processed === filesToProcess.length) {
            showToast(`Berhasil menambahkan ${processed} foto! Total: ${currentBeritaPhotos.length}/5`, 'success');
          }
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });

    admUploadBeritaInput.value = '';
  });

  // Open Form to Add New Berita
  window.openAddBeritaForm = function() {
    document.getElementById('formBeritaModalTitle').textContent = 'Tulis Berita Baru';
    document.getElementById('formBeritaEditId').value = '';
    document.getElementById('beritaFormTitle').value = '';
    document.getElementById('beritaFormCategory').value = 'Pementasan & Prestasi';
    document.getElementById('beritaFormDate').value = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    document.getElementById('beritaFormAuthor').value = 'Humas Sanggar Torilino';
    
    currentBeritaPhotos = ['assets/images/padiatapa-bainaa-1.jpg'];
    renderAdminBeritaPhotosGrid();

    if (admUploadBeritaInput) admUploadBeritaInput.value = '';
    document.getElementById('beritaFormSummary').value = '';
    document.getElementById('beritaFormContent').value = '';

    document.getElementById('beritaEditModal').classList.add('active');
  };

  // Open Form to Edit Existing Berita
  window.editBerita = function(id) {
    const data = getTorilinoData();
    const item = data.berita.find(b => b.id === id);
    if (!item) return;

    document.getElementById('formBeritaModalTitle').textContent = 'Edit Berita';
    document.getElementById('formBeritaEditId').value = item.id;
    document.getElementById('beritaFormTitle').value = item.title;
    document.getElementById('beritaFormCategory').value = item.category;
    document.getElementById('beritaFormDate').value = item.date;
    document.getElementById('beritaFormAuthor').value = item.author;

    if (item.images && Array.isArray(item.images) && item.images.length > 0) {
      currentBeritaPhotos = [...item.images];
    } else if (item.image) {
      currentBeritaPhotos = [item.image];
    } else {
      currentBeritaPhotos = ['assets/images/padiatapa-bainaa-1.jpg'];
    }
    renderAdminBeritaPhotosGrid();

    if (admUploadBeritaInput) admUploadBeritaInput.value = '';
    document.getElementById('beritaFormSummary').value = item.summary;
    document.getElementById('beritaFormContent').value = item.content;

    document.getElementById('beritaEditModal').classList.add('active');
  };

  // Delete Berita
  // Delete Berita with Cloud Server & PostgreSQL synchronization
  window.deleteBerita = async function(id) {
    if (!confirm('Apakah Anda yakin ingin menghapus berita ini secara permanen dari website dan server publik?')) return;
    const data = getTorilinoData();
    data.berita = data.berita.filter(b => b.id !== id);
    saveTorilinoData(data);
    renderAdminBeritaList(data.berita);
    showToast('Menghapus berita dari server database...', 'info');
    try {
      if (typeof syncNewsToServer === 'function') {
        const res = await syncNewsToServer(data.berita);
        if (res && res.success) {
          showToast('Berita berhasil dihapus dari website dan server database.', 'warning');
        } else {
          showToast('Berita dihapus di browser lokal. Sedang menyinkronkan ke server.', 'info');
        }
      }
    } catch (e) {
      showToast('Berita dihapus di browser lokal.', 'info');
    }
  };

  // Save Berita (Add or Edit) with Cloud Server & PostgreSQL synchronization
  document.getElementById('formBeritaDetail')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const editId = document.getElementById('formBeritaEditId').value;
    const data = getTorilinoData();

    if (currentBeritaPhotos.length === 0) {
      currentBeritaPhotos = ['assets/images/padiatapa-bainaa-1.jpg'];
    }

    const primaryImage = currentBeritaPhotos[0];
    const newBerita = {
      id: editId || 'news_' + Date.now(),
      title: document.getElementById('beritaFormTitle').value.trim(),
      category: document.getElementById('beritaFormCategory').value.trim(),
      date: document.getElementById('beritaFormDate').value.trim(),
      author: document.getElementById('beritaFormAuthor').value.trim(),
      image: primaryImage,
      images: [...currentBeritaPhotos],
      summary: document.getElementById('beritaFormSummary').value.trim(),
      content: document.getElementById('beritaFormContent').value.trim()
    };

    if (editId) {
      const idx = data.berita.findIndex(b => b.id === editId);
      if (idx !== -1) data.berita[idx] = newBerita;
    } else {
      data.berita.unshift(newBerita);
    }

    saveTorilinoData(data);
    renderAdminBeritaList(data.berita);
    document.getElementById('beritaEditModal').classList.remove('active');

    showToast('Menyimpan berita ke server database publik...', 'info');
    try {
      if (typeof syncNewsToServer === 'function') {
        const res = await syncNewsToServer(data.berita);
        if (res && res.success) {
          showToast('Berhasil! Berita tersimpan di database & langsung tayang untuk semua pengunjung.', 'success');
        } else {
          showToast('Berita tersimpan secara lokal. Sinkronisasi database sedang berjalan.', 'info');
        }
      } else {
        showToast('Berita tersimpan di browser lokal.', 'success');
      }
    } catch (err) {
      showToast('Berita tersimpan di browser lokal.', 'info');
    }
  });
  // 8. MISI & PENGURUS HELPERS
  function renderAdminMisiList(misiList) {
    const container = document.getElementById('adminMisiContainer');
    if (!container) return;

    container.innerHTML = misiList.map((m, idx) => `
      <div class="adm-dynamic-row">
        <span class="adm-row-num">${idx + 1}</span>
        <input type="text" class="form-control adm-misi-input" value="${m}" required>
        <button type="button" class="btn-adm-remove" onclick="removeMisiRow(this)">&times;</button>
      </div>
    `).join('');
  }

  window.addMisiRow = function() {
    const container = document.getElementById('adminMisiContainer');
    const count = container.querySelectorAll('.adm-dynamic-row').length + 1;
    const row = document.createElement('div');
    row.className = 'adm-dynamic-row';
    row.innerHTML = `
      <span class="adm-row-num">${count}</span>
      <input type="text" class="form-control adm-misi-input" placeholder="Tuliskan butir misi baru..." required>
      <button type="button" class="btn-adm-remove" onclick="removeMisiRow(this)">&times;</button>
    `;
    container.appendChild(row);
  };

  window.removeMisiRow = function(btn) {
    btn.closest('.adm-dynamic-row').remove();
  };

  function renderAdminPengurusList(pengurusList) {
    const container = document.getElementById('adminPengurusContainer');
    if (!container) return;

    container.innerHTML = pengurusList.map((p, idx) => `
      <div class="adm-pengurus-card">
        <div style="font-size: 1.8rem;">&#128100;</div><div style="flex-grow: 1;"><input type="text" class="form-control form-control-sm adm-p-role" value="${p.role}" placeholder="Jabatan" style="font-weight:700; margin-bottom: 4px;">
          <input type="text" class="form-control form-control-sm adm-p-name" value="${p.name}" placeholder="Nama Pengurus" style="margin-bottom: 4px;">
          <input type="text" class="form-control form-control-sm adm-p-desc" value="${p.desc}" placeholder="Tugas / Peran">
        </div>
        <button type="button" class="btn-adm-remove" onclick="this.closest('.adm-pengurus-card').remove()">&times;</button>
      </div>
    `).join('');
  }

  window.savePengurusList = function() {
    const data = getTorilinoData();
    const cards = document.querySelectorAll('.adm-pengurus-card');
    const newList = [];

    cards.forEach(card => {
      const role = card.querySelector('.adm-p-role').value.trim();
      const name = card.querySelector('.adm-p-name').value.trim();
      const desc = card.querySelector('.adm-p-desc').value.trim();
      if (role && name) {
        newList.push({ role, name, desc, icon: "" });
      }
    });

    data.profil.pengurus = newList;
    saveTorilinoData(data);
    showToast('Struktur pengurus berhasil disimpan!', 'success');
  };

  window.addPengurusCard = function() {
    const container = document.getElementById('adminPengurusContainer');
    const div = document.createElement('div');
    div.className = 'adm-pengurus-card';
    div.innerHTML = `
      <div style="font-size: 1.8rem;">&#128100;</div><div style="flex-grow: 1;"><input type="text" class="form-control form-control-sm adm-p-role" placeholder="Jabatan / Bidang" style="font-weight:700; margin-bottom: 4px;">
        <input type="text" class="form-control form-control-sm adm-p-name" placeholder="Nama Pengurus" style="margin-bottom: 4px;">
        <input type="text" class="form-control form-control-sm adm-p-desc" placeholder="Tugas / Peran">
      </div>
      <button type="button" class="btn-adm-remove" onclick="this.closest('.adm-pengurus-card').remove()">&times;</button>
    `;
    container.appendChild(div);
  };

  function renderAdminLegalitasList(legalitasList) {
    const tbody = document.getElementById('adminLegalitasTbody');
    if (!tbody) return;

    tbody.innerHTML = legalitasList.map((l, idx) => `
      <tr>
        <td><input type="text" class="form-control form-control-sm adm-leg-komp" value="${l.komponen}"></td>
        <td><input type="text" class="form-control form-control-sm adm-leg-ket" value="${l.keterangan}"></td>
        <td><input type="text" class="form-control form-control-sm adm-leg-stat" value="${l.status}"></td>
        <td><button type="button" class="btn-adm-remove" onclick="this.closest('tr').remove()">&times;</button></td>
      </tr>
    `).join('');
  }

  window.saveLegalitasList = function() {
    const data = getTorilinoData();
    const rows = document.querySelectorAll('#adminLegalitasTbody tr');
    const newList = [];

    rows.forEach(r => {
      const komp = r.querySelector('.adm-leg-komp').value.trim();
      const ket = r.querySelector('.adm-leg-ket').value.trim();
      const stat = r.querySelector('.adm-leg-stat').value.trim();
      if (komp && ket) {
        newList.push({ komponen: komp, keterangan: ket, status: stat });
      }
    });

    data.profil.legalitas = newList;
    saveTorilinoData(data);
    showToast('Tabel legalitas lembaga berhasil disimpan!', 'success');
  };

  window.addLegalitasRow = function() {
    const tbody = document.getElementById('adminLegalitasTbody');
    if (!tbody) return;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><input type="text" class="form-control form-control-sm adm-leg-komp" placeholder="Contoh: Nomor Akta Notaris"></td>
      <td><input type="text" class="form-control form-control-sm adm-leg-ket" placeholder="Contoh: No. 12/AHU/2026"></td>
      <td><input type="text" class="form-control form-control-sm adm-leg-stat" value="Terverifikasi" placeholder="Status"></td>
      <td><button type="button" class="btn-adm-remove" onclick="this.closest('tr').remove()">&times;</button></td>
    `;
    tbody.appendChild(tr);
    tr.querySelector('.adm-leg-komp').focus();
  };

  // PROGRAM KERJA UNGGULAN CONTROLLER
  function renderAdminProgramList(programList) {
    const container = document.getElementById('adminProgramContainer');
    if (!container) return;

    if (!programList || programList.length === 0) {
      container.innerHTML = `<div class="adm-empty-box" style="background:#fff; padding:20px; text-align:center; border-radius:var(--radius-sm); border:1px dashed var(--color-border); color:var(--color-text-subtle);">Belum ada program kerja. Klik "+ Tambah Program Kerja" di atas.</div>`;
      return;
    }

    container.innerHTML = programList.map((p, idx) => `
      <div class="adm-program-card">
        <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 10px;">
          <div style="width: 68px;">
            <label style="font-size: 0.72rem; color: var(--color-text-subtle); font-weight: 700; display: block; margin-bottom: 2px;">Ikon / Emoji</label>
            <input type="text" class="form-control form-control-sm adm-prog-icon" value="${p.icon || ''}" style="text-align: center; font-size: 1.25rem; padding: 6px;">
          </div>
          <div style="flex-grow: 1;">
            <label style="font-size: 0.72rem; color: var(--color-text-subtle); font-weight: 700; display: block; margin-bottom: 2px;">Judul Program Kerja *</label>
            <input type="text" class="form-control form-control-sm adm-prog-title" value="${p.title || ''}" placeholder="Contoh: Latihan Reguler & Olah Rasa" style="font-weight: 700;">
          </div>
          <button type="button" class="btn-adm-remove" title="Hapus Program" style="margin-top: 18px;" onclick="this.closest('.adm-program-card').remove()">&times;</button>
        </div>
        <div>
          <label style="font-size: 0.72rem; color: var(--color-text-subtle); font-weight: 700; display: block; margin-bottom: 2px;">Deskripsi / Rincian Program *</label>
          <textarea class="form-control form-control-sm adm-prog-desc" style="min-height: 55px;" placeholder="Penjelasan rincian pelaksanaan program...">${p.desc || ''}</textarea>
        </div>
      </div>
    `).join('');
  }

  window.addProgramCard = function() {
    const container = document.getElementById('adminProgramContainer');
    if (!container) return;

    const emptyBox = container.querySelector('.adm-empty-box');
    if (emptyBox) emptyBox.remove();

    const div = document.createElement('div');
    div.className = 'adm-program-card';
    div.innerHTML = `
      <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 10px;">
        <div style="width: 68px;">
          <label style="font-size: 0.72rem; color: var(--color-text-subtle); font-weight: 700; display: block; margin-bottom: 2px;">Ikon / Emoji</label>
          <input type="text" class="form-control form-control-sm adm-prog-icon" value="" style="text-align: center; font-size: 1.25rem; padding: 6px;">
        </div>
        <div style="flex-grow: 1;">
          <label style="font-size: 0.72rem; color: var(--color-text-subtle); font-weight: 700; display: block; margin-bottom: 2px;">Judul Program Kerja *</label>
          <input type="text" class="form-control form-control-sm adm-prog-title" placeholder="Tuliskan nama program kerja baru..." style="font-weight: 700;">
        </div>
        <button type="button" class="btn-adm-remove" title="Hapus Program" style="margin-top: 18px;" onclick="this.closest('.adm-program-card').remove()">&times;</button>
      </div>
      <div>
        <label style="font-size: 0.72rem; color: var(--color-text-subtle); font-weight: 700; display: block; margin-bottom: 2px;">Deskripsi / Rincian Program *</label>
        <textarea class="form-control form-control-sm adm-prog-desc" style="min-height: 55px;" placeholder="Penjelasan rincian pelaksanaan program kerja..."></textarea>
      </div>
    `;
    container.appendChild(div);
    div.querySelector('.adm-prog-title').focus();
  };

  window.saveProgramList = function() {
    const data = getTorilinoData();
    const cards = document.querySelectorAll('#adminProgramContainer .adm-program-card');
    const newList = [];

    cards.forEach(card => {
      const icon = card.querySelector('.adm-prog-icon').value.trim();
      const title = card.querySelector('.adm-prog-title').value.trim();
      const desc = card.querySelector('.adm-prog-desc').value.trim();
      if (title) {
        newList.push({ icon, title, desc });
      }
    });

    if (!data.profil) data.profil = {};
    data.profil.programKerja = newList;
    saveTorilinoData(data);
    showToast('Program kerja unggulan berhasil disimpan!', 'success');
  };

  // 9. BACKUP & RESTORE / FACTORY RESET / PUBLISH DATA.JS
  function exportDataJs() {
    const data = getTorilinoData();
    const dataClone = JSON.parse(JSON.stringify(data));
    const timestamp = Date.now();
    const jsContent = `/**
 * SANGGAR SENI TORILINO - DATA MANAGEMENT STORE
 * Handles default data state, localStorage persistence, and CRUD sync
 * Terakhir diperbarui: ${new Date().toLocaleString('id-ID')}
 */

const TORILINO_DEFAULT_DATA = ${JSON.stringify(dataClone, null, 2)};

const STORAGE_KEY = 'torilino_site_data_v${timestamp}';

// Get current data from localStorage or fallback to default
function getTorilinoData() {
  try {
    for (let i = 1; i <= 50; i++) {
      const oldKey = 'torilino_site_data_v' + i;
      if (localStorage.getItem(oldKey) && oldKey !== STORAGE_KEY) {
        localStorage.removeItem(oldKey);
      }
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    let data;
    if (!raw) {
      saveTorilinoData(TORILINO_DEFAULT_DATA);
      data = JSON.parse(JSON.stringify(TORILINO_DEFAULT_DATA));
    } else {
      data = JSON.parse(raw);
    }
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

// Save modified data to localStorage
function saveTorilinoData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event('torilino-data-updated'));
    return true;
  } catch (e) {
    console.error("Error saving data to localStorage", e);
    return false;
  }
}

// Reset data to initial default state
function resetTorilinoData() {
  saveTorilinoData(TORILINO_DEFAULT_DATA);
}
`;

    const blob = new Blob([jsContent], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('File data.js berhasil diunduh! Silakan jalankan file Push_ke_GitHub.bat untuk mempublikasikannya ke web publik.', 'success');
  }

  document.getElementById('btnExportDataJs')?.addEventListener('click', exportDataJs);
  document.getElementById('btnPublishLive')?.addEventListener('click', exportDataJs);
  // Export JSON
  document.getElementById('btnExportJson')?.addEventListener('click', () => {
    const data = getTorilinoData();
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `torilino_backup_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Berkas cadangan data (JSON) berhasil diunduh.', 'success');
  });

  // Import JSON
  document.getElementById('inputImportJson')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.identity && parsed.karya && parsed.berita) {
          saveTorilinoData(parsed);
          loadAllAdminForms();
          showToast('Data berhasil dipulihkan dari berkas JSON!', 'success');
        } else {
          showToast('Format berkas JSON tidak valid untuk data Torilino.', 'warning');
        }
      } catch (err) {
        showToast('Gagal membaca berkas JSON: ' + err.message, 'warning');
      }
    };
    reader.readAsText(file);
  });

  // Handle direct URL hash access (#admin, #login, ?admin)
  function handleAdminUrlRouting() {
    const hash = (window.location.hash || '').toLowerCase();
    const search = (window.location.search || '').toLowerCase();
    if (hash === '#admin' || hash === '#login' || hash === '#dashboard' || search.includes('admin=true') || search.includes('login=true')) {
      setTimeout(() => {
        if (typeof window.handleAdminAccessRequest === 'function') {
          window.handleAdminAccessRequest();
        }
      }, 250);
    }
  }
  window.addEventListener('hashchange', handleAdminUrlRouting);
  handleAdminUrlRouting();

  window.openAdminModal = function() {
    if (typeof window.handleAdminAccessRequest === 'function') {
      window.handleAdminAccessRequest();
    }
  };

  // Factory Reset
  document.getElementById('btnFactoryReset')?.addEventListener('click', () => {
    if (confirm('PERINGATAN: Apakah Anda yakin ingin mengembalikan seluruh data ke bawaan pabrik (Desa Tinggede Sigi)? Semua perubahan yang belum dicadangkan akan hilang.')) {
      resetTorilinoData();
      loadAllAdminForms();
      showToast('Seluruh data telah diatur ulang ke data awal!', 'info');
    }
  });
});
