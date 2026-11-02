/**
 * SANGGAR SENI TORILINO - OFFICIAL WEBSITE JAVASCRIPT
 * Dynamic rendering from central data store (data.js), live updates, modals, audio, and navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initial dynamic render
  renderPublicWebsite();

  // Listen for data updates triggered by Admin Panel
  window.addEventListener('torilino-data-updated', () => {
    renderPublicWebsite();
  });

  // Background Cloud Sync: Auto-fetches newest news from server so any visitor gets real-time updates
  async function syncFromCloudServer() {
    try {
      if (typeof CLOUD_SYNC_URL === 'undefined') return;
      const res = await fetch(CLOUD_SYNC_URL + '?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const cloudData = await res.json();
        if (cloudData && cloudData.berita && Array.isArray(cloudData.berita)) {
          const currentData = getTorilinoData();
          if (JSON.stringify(cloudData.berita) !== JSON.stringify(currentData.berita)) {
            currentData.berita = cloudData.berita;
            saveTorilinoData(currentData, true);
            renderPublicWebsite();
          }
        }
      }
    } catch (e) {
      // Offline fallback
    }
  }
  syncFromCloudServer();

  // 1. Mobile Menu Toggle & Backdrop Overlay
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('mobileNavBackdrop');

  function closeMobileNav() {
    navMenu?.classList.remove('open');
    mobileToggle?.classList.remove('active');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    navBackdrop?.classList.remove('active');
    document.body.classList.remove('nav-open');
  }

  function openMobileNav() {
    navMenu?.classList.add('open');
    mobileToggle?.classList.add('active');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    navBackdrop?.classList.add('active');
    document.body.classList.add('nav-open');
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navMenu.classList.contains('open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close menu when clicking any nav link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    // Close menu when clicking backdrop
    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => {
        closeMobileNav();
      });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        closeMobileNav();
      }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileNav();
      }
    });
  }

  // 2. Header Scroll Effect & Active Link Spy
  const header = document.querySelector('.site-header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    let currentId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      } else if (link.getAttribute('href')?.startsWith('#')) {
        link.classList.remove('active');
      }
    });
  });

  // 3. Karya Kami (Portfolio) Filtering
  setupPortfolioFilterEvents();

  // 4. Profil Lembaga Tabs
  const profileTabBtns = document.querySelectorAll('.profile-tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  profileTabBtns.forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      profileTabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      tabBtn.classList.add('active');
      const targetTab = tabBtn.getAttribute('data-tab');
      const activePane = document.getElementById(targetTab);
      if (activePane) {
        activePane.classList.add('active');
      }
    });
  });

  // 5. Contact WhatsApp Booking Form Handler
  const contactForm = document.getElementById('consultationForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const service = document.getElementById('formService').value;
      const date = document.getElementById('formDate').value;
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !phone) {
        showToast('Mohon lengkapi nama dan nomor WhatsApp Anda.', 'warning');
        return;
      }

      const data = getTorilinoData();
      const rawPhone = data.kontak.telepon.replace(/[^0-9]/g, '');
      const targetPhone = rawPhone.startsWith('0') ? '62' + rawPhone.slice(1) : rawPhone;

      const encodedMsg = encodeURIComponent(
        `Halo Sanggar Seni Torilino,\n\n` +
        `Saya ingin menanyakan informasi / memesan pementasan seni budaya:\n` +
        `- Nama: ${name}\n` +
        `- Kontak / WA: ${phone}\n` +
        `- Jenis Layanan: ${service}\n` +
        `- Rencana Tanggal Acara: ${date || "Menyesuaikan"}\n` +
        `- Catatan / Pesan: ${message || "Mohon informasi paket dan ketersediaan jadwal."}\n\n` +
        `Terima kasih!\nAlamat Sanggar: ${data.kontak.alamat}`
      );

      const waUrl = `https://wa.me/${targetPhone}?text=${encodedMsg}`;

      showToast('Menghubungkan ke WhatsApp Sanggar Seni Torilino...', 'success');
      setTimeout(() => {
        window.open(waUrl, '_blank');
        contactForm.reset();
      }, 700);
    });
  }

  // 6. Interactive Audio Simulation (Kakula Cultural Ambience using Web Audio API)
  let audioCtx = null;
  let isPlayingAmbience = false;
  let ambienceTimer = null;
  const audioPill = document.getElementById('audioPill');

  const playKakulaChime = () => {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    const frequencies = [329.63, 369.99, 440.00, 493.88, 587.33, 659.25];
    const freq = frequencies[Math.floor(Math.random() * frequencies.length)];

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.5);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 2.6);
  };

  if (audioPill) {
    audioPill.addEventListener('click', () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }

      if (!isPlayingAmbience) {
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        isPlayingAmbience = true;
        audioPill.querySelector('.sound-label').textContent = 'Suasana Kakula (Aktif)';
        audioPill.style.background = 'var(--color-primary-dark)';
        showToast('Memainkan alunan simulasi harmoni Kakula tradisional Kaili', 'info');

        playKakulaChime();
        ambienceTimer = setInterval(() => {
          playKakulaChime();
        }, 1800);
      } else {
        isPlayingAmbience = false;
        clearInterval(ambienceTimer);
        audioPill.querySelector('.sound-label').textContent = 'Putar Suasana Seni';
        audioPill.style.background = 'rgba(7, 31, 19, 0.85)';
        showToast('Suara harmoni dinonaktifkan', 'info');
      }
    });
  }
});

/**
 * Render all website sections from Central Data Store
 */
function renderPublicWebsite() {
  const data = getTorilinoData();

  // 1. Identity & Logo
  document.querySelectorAll('.brand-logo-img').forEach(img => img.src = data.identity.logoUrl);
  document.querySelectorAll('.brand-title').forEach(t => t.textContent = data.identity.brandName);
  document.querySelectorAll('.brand-tagline').forEach(t => t.textContent = data.identity.brandSubtitle);
  
  const heroTitleEl = document.querySelector('.hero-title');
  if (heroTitleEl) {
    heroTitleEl.innerHTML = `Melestarikan Marwah Adat, Merayakan Harmoni <span class="highlight-text">${data.identity.brandName}</span>`;
  }
  const heroSubtitleEl = document.querySelector('.hero-subtitle');
  if (heroSubtitleEl) {
    heroSubtitleEl.innerHTML = data.identity.heroSubtitle;
  }
  const statsElements = document.querySelectorAll('.stat-item');
  if (statsElements.length >= 3 && data.identity.stats) {
    statsElements[0].querySelector('h3').textContent = data.identity.stats.pementasan || '50+';
    statsElements[1].querySelector('h3').textContent = data.identity.stats.karyaCipta || '25+';
    statsElements[2].querySelector('h3').textContent = data.identity.stats.generasiMuda || '100+';
  }

  // 2. Tentang Kami
  const tentangSection = document.getElementById('tentang');
  if (tentangSection) {
    const tagEl = tentangSection.querySelector('.section-tag');
    if (tagEl) tagEl.textContent = data.tentang.tag;
    const titleEl = tentangSection.querySelector('.section-title');
    if (titleEl) titleEl.textContent = data.tentang.title;
    const descEl = tentangSection.querySelector('.section-description');
    if (descEl) descEl.textContent = data.tentang.subtitle;

    const falsafahBadge = tentangSection.querySelector('.about-accent-badge');
    if (falsafahBadge) {
      falsafahBadge.querySelector('h4').textContent = data.tentang.falsafahTitle;
      falsafahBadge.querySelector('p').textContent = data.tentang.falsafahDesc;
    }

    const aboutLead = tentangSection.querySelector('.about-lead-text');
    if (aboutLead) aboutLead.textContent = data.tentang.mainText1;

    const aboutTexts = tentangSection.querySelectorAll('.about-text');
    if (aboutTexts.length >= 2) {
      aboutTexts[0].textContent = data.tentang.mainText2;
      aboutTexts[1].textContent = data.tentang.mainText3;
    }

    const valuesList = tentangSection.querySelector('.about-values-list');
    if (valuesList && data.tentang.values) {
      valuesList.innerHTML = data.tentang.values.map(v => `
        <div class="about-value-card">
          <div class="value-icon">${v.icon}</div>
          <h4>${v.title}</h4>
          <p>${v.desc}</p>
        </div>
      `).join('');
    }
  }

  // 3. Karya Kami (Portfolio)
  const portfolioGrid = document.getElementById('portfolioGrid');
  if (portfolioGrid && data.karya) {
    portfolioGrid.innerHTML = data.karya.map(item => `
      <div class="portfolio-card" data-category="${item.category}">
        <div class="portfolio-thumb">
          <img src="${item.image}" alt="${item.title}">
          <span class="portfolio-category-tag">${item.categoryLabel || item.category}</span>
        </div>
        <div class="portfolio-body">
          <h3 class="portfolio-title">${item.title}</h3>
          <p class="portfolio-desc">${item.shortDesc}</p>
          <div class="portfolio-meta">
            <span class="meta-label">${item.details?.[1]?.value || 'Adat Kaili'}</span>
            <button class="portfolio-details-btn" onclick="openKaryaModalById('${item.id}')">
              <span>Lihat Detail</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');
    setupPortfolioFilterEvents();
  }

  // 4. Profil Lembaga
  const visiCard = document.querySelector('.visi-card p');
  if (visiCard) visiCard.textContent = `"${data.profil.visi}"`;

  const misiListEl = document.querySelector('.misi-list');
  if (misiListEl && data.profil.misi) {
    misiListEl.innerHTML = data.profil.misi.map((m, idx) => `
      <div class="misi-item">
        <span class="misi-number">${idx + 1}</span>
        <p>${m}</p>
      </div>
    `).join('');
  }

  const orgGrid = document.querySelector('.org-chart-grid');
  if (orgGrid && data.profil.pengurus) {
    orgGrid.innerHTML = data.profil.pengurus.map(p => `
      <div class="org-card">
        <div class="org-avatar-box">${p.icon || "&#128100;"}</div>
        <span class="org-role">${p.role}</span>
        <h4 class="org-name">${p.name}</h4>
        <p class="org-desc">${p.desc}</p>
      </div>
    `).join('');
  }

  const legalitasTbody = document.querySelector('.legalitas-table tbody');
  if (legalitasTbody && data.profil.legalitas) {
    legalitasTbody.innerHTML = data.profil.legalitas.map(l => `
      <tr>
        <td><strong>${l.komponen}</strong></td>
        <td>${l.keterangan}</td>
        <td><span class="badge-verified">${l.status}</span></td>
      </tr>
    `).join('');
  }

  const programListEl = document.getElementById('programListContainer');
  if (programListEl && data.profil.programKerja) {
    programListEl.innerHTML = data.profil.programKerja.map(p => `
      <div class="about-value-card">
        <div class="value-icon">${p.icon || "&#128214;"}</div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>
    `).join('');
  }

  // 5. Berita Tentang Kami
  const newsGrid = document.querySelector('.news-grid');
  if (newsGrid && data.berita) {
    newsGrid.innerHTML = data.berita.map(item => {
      const photos = (item.images && item.images.length > 0) ? item.images : (item.image ? [item.image] : ['assets/images/padiatapa-bainaa-1.jpg']);
      const photoCount = photos.length;
      return `
      <article class="news-card">
        <div class="news-thumb">
          <img src="${photos[0]}" alt="${item.title}">
          <span class="news-date-badge">${item.date}</span>
          ${photoCount > 1 ? `<span class="news-photo-count-tag">${photoCount} Foto</span>` : ''}
        </div>
        <div class="news-body">
          <span class="news-category">${item.category}</span>
          <h3 class="news-title">${item.title}</h3>
          <p class="news-summary">${item.summary}</p>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 14px; border-top: 1px solid var(--color-border); gap: 8px;">
            <button class="news-read-more-btn" onclick="openNewsModalById('${item.id}')">
              <span>Baca Selengkapnya</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <button type="button" class="btn-quick-share-link" onclick="copyNewsDirectLink('${item.id}', event)" title="Salin Tautan Berita Ini">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span>Salin Link</span>
            </button>
          </div>
        </div>
      </article>
      `;
    }).join('');
  }

  // 6. Alamat & Kontak (Top button, Contact section, Footer)
  const rawPhone = data.kontak.telepon.replace(/[^0-9]/g, '');
  const waNumber = rawPhone.startsWith('0') ? '62' + rawPhone.slice(1) : rawPhone;

  // Header quick WA
  const topWaBtn = document.getElementById('btnQuickWaTop');
  if (topWaBtn) {
    topWaBtn.href = `https://wa.me/${waNumber}?text=Halo%20Sanggar%20Seni%20Torilino,%20saya%20tertarik%20dengan%20layanan%20pementasan%20seni.`;
    topWaBtn.querySelector('span').textContent = data.kontak.telepon;
  }

  // Contact section texts
  const addressItem = document.querySelector('.contact-info-item .info-text p');
  if (addressItem) addressItem.textContent = data.kontak.alamat;
  
  const highlightAddress = document.querySelector('.highlight-address');
  if (highlightAddress) highlightAddress.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; vertical-align:-2px; margin-right:4px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> ${data.kontak.alamat}`;

  const phoneLink = document.getElementById('telLinkNumber');
  if (phoneLink) {
    phoneLink.href = `tel:${data.kontak.telepon.replace(/[^0-9+]/g, '')}`;
    phoneLink.textContent = data.kontak.telepon;
  }

  const btnWaChatDirect = document.getElementById('btnWaChatDirect');
  if (btnWaChatDirect) {
    btnWaChatDirect.href = `https://wa.me/${waNumber}?text=Halo%20Sanggar%20Seni%20Torilino,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20seni%20dan%20pementasan.`;
  }

  const btnPhoneCallDirect = document.getElementById('btnPhoneCallDirect');
  if (btnPhoneCallDirect) {
    btnPhoneCallDirect.href = `tel:${data.kontak.telepon.replace(/[^0-9+]/g, '')}`;
  }

  const floatingWaBtn = document.getElementById('floatingWaBtn');
  if (floatingWaBtn) {
    floatingWaBtn.href = `https://wa.me/${waNumber}?text=Halo%20Sanggar%20Seni%20Torilino,%20saya%20ingin%20berkonsultasi%20tentang%20pementasan%20seni.`;
  }

  // Footer address & phone
  const footerAddressP = document.querySelector('.footer-address-text');
  if (footerAddressP) {
    footerAddressP.innerHTML = `
      <strong>${data.identity.brandName.toUpperCase()}</strong><br>
      ${data.kontak.alamat.replace(/,/g, '<br>')}<br>
      Indonesia
    `;
  }
  const footerContactBadge = document.querySelector('.footer-contact-badge');
  if (footerContactBadge) { footerContactBadge.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; vertical-align:-2px; margin-right:4px;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> ${data.kontak.telepon}`;
  }
}

// Portfolio filter helper
function setupPortfolioFilterEvents() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.onclick = () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    };
  });
}

// Global Modal Handlers
window.openKaryaModalById = function(id) {
  const data = getTorilinoData();
  const item = data.karya.find(k => k.id === id);
  if (!item) return;

  const modalOverlay = document.getElementById('itemModal');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalMetaBox = document.getElementById('modalMetaBox');
  const modalGalleryStrip = document.getElementById('modalGalleryStrip');
  const modalShareBar = document.getElementById('modalShareBar');
  const modalWaActionContainer = document.getElementById('modalWaActionContainer');

  modalImg.src = item.image;
  modalImg.alt = item.title;
  modalCategory.textContent = item.categoryLabel || item.category;
  modalTitle.textContent = item.title;
  modalDescription.textContent = item.fullDesc || item.shortDesc;

  if (modalGalleryStrip) modalGalleryStrip.style.display = 'none';
  if (modalShareBar) modalShareBar.style.display = 'none';
  if (modalWaActionContainer) modalWaActionContainer.style.display = 'flex';

  modalMetaBox.innerHTML = (item.details || []).map(d => `
    <div class="modal-meta-item">
      <h6>${d.label}</h6>
      <p>${d.value}</p>
    </div>
  `).join('');

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

// Portable shareable URL builder for cross-device compatibility
function buildShareableNewsUrl(item) {
  try {
    const base = window.location.origin + window.location.pathname;
    const url = new URL(base);
    url.searchParams.set('berita', item.id);

    const isDefault = (typeof TORILINO_DEFAULT_DATA !== 'undefined' && TORILINO_DEFAULT_DATA.berita) ?
      TORILINO_DEFAULT_DATA.berita.some(b => b.id === item.id) :
      (item.id === 'padiatapa-bainaa-2026');

    if (!isDefault) {
      let cleanImg = (item.image && !item.image.startsWith('data:')) ? item.image : (item.images?.find(im => im && !im.startsWith('data:')) || 'assets/images/padiatapa-bainaa-1.jpg');
      const payload = {
        i: item.id,
        t: item.title,
        c: item.category,
        d: item.date,
        a: item.author,
        s: item.summary,
        b: item.content,
        img: cleanImg
      };
      const jsonStr = JSON.stringify(payload);
      const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
      url.searchParams.set('bdata', b64);
    }
    return url.toString();
  } catch (e) {
    return window.location.origin + window.location.pathname + '?berita=' + encodeURIComponent(item.id);
  }
}

window.openNewsModalById = async function(id) {
  let initialData = getTorilinoData();
  let existing = initialData.berita?.find(b => b.id === id);
  if (!existing && typeof syncNewsFromServer === 'function') {
    showToast('Memeriksa berita dari server cloud...', 'info');
    await syncNewsFromServer();
  }
  const data = getTorilinoData();
  const item = data.berita?.find(b => b.id === id);
  if (!item) { showToast('Berita sedang disinkronkan atau tidak ditemukan di perangkat ini.', 'warning'); return; }

  const modalOverlay = document.getElementById('itemModal');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalMetaBox = document.getElementById('modalMetaBox');
  const modalGalleryStrip = document.getElementById('modalGalleryStrip');
  const modalShareBar = document.getElementById('modalShareBar');
  const modalWaActionContainer = document.getElementById('modalWaActionContainer');

  // Multi-photo gallery handling (up to 5 photos)
  const photos = (item.images && item.images.length > 0) ? item.images : (item.image ? [item.image] : ['assets/images/padiatapa-bainaa-1.jpg']);
  modalImg.src = photos[0];
  modalImg.alt = item.title;

  if (modalGalleryStrip) {
    if (photos.length > 1) {
      modalGalleryStrip.style.display = 'flex';
      modalGalleryStrip.innerHTML = photos.map((src, idx) => `
        <button type="button" class="modal-gallery-thumb ${idx === 0 ? 'active' : ''}" onclick="switchModalPhoto('${src}', this, ${idx + 1}, ${photos.length})">
          <img src="${src}" alt="Foto ${idx + 1}">
          <span>Foto ${idx + 1}</span>
        </button>
      `).join('');
    } else {
      modalGalleryStrip.style.display = 'none';
      modalGalleryStrip.innerHTML = '';
    }
  }

  modalCategory.textContent = item.category;
  modalTitle.textContent = item.title;

  const formattedContent = item.content.split('\n\n').map(p => `<p style="margin-bottom: 14px;">${p}</p>`).join('');
  modalDescription.innerHTML = formattedContent;

  modalMetaBox.innerHTML = `
    <div class="modal-meta-item">
      <h6>Tanggal Terbit</h6>
      <p>${item.date}</p>
    </div>
    <div class="modal-meta-item">
      <h6>Penyusun / Humas</h6>
      <p>${item.author}</p>
    </div>
    <div class="modal-meta-item">
      <h6>Galeri Foto</h6>
      <p>${photos.length} Foto Dokumentasi</p>
    </div>
  `;

  // Setup Share Bar
  if (modalShareBar) {
    modalShareBar.style.display = 'flex';
    
    // Construct Direct Share Link with Portable Data
    const shareUrl = buildShareableNewsUrl(item);

    // Copy link button
    const copyBtn = document.getElementById('modalBtnCopyLink');
    if (copyBtn) {
      copyBtn.onclick = () => copyNewsDirectLink(item.id);
    }

    // WhatsApp share button
    const waShareBtn = document.getElementById('modalBtnShareWa');
    if (waShareBtn) {
      const waText = `Baca Berita dari Sanggar Seni Torilino: "${item.title}"\n\nBuka tautan: ${shareUrl}`;
      waShareBtn.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(waText)}`;
    }

    // Native Web Share (for smartphones)
    const nativeShareBtn = document.getElementById('modalBtnShareNative');
    if (nativeShareBtn) {
      if (navigator.share) {
        nativeShareBtn.style.display = 'inline-flex';
        nativeShareBtn.onclick = () => {
          navigator.share({
            title: item.title,
            text: `Warta Sanggar Seni Torilino: ${item.title}`,
            url: shareUrl
          }).catch(() => {});
        };
      } else {
        nativeShareBtn.style.display = 'none';
      }
    }
  }

  if (modalWaActionContainer) modalWaActionContainer.style.display = 'none';

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Update browser URL query parameter for deep link sharing (supports portable payload)
  try {
    const portableUrl = buildShareableNewsUrl(item);
    window.history.replaceState({ newsId: item.id }, '', portableUrl);
  } catch (e) {}
};

window.switchModalPhoto = function(src, btnEl, num, total) {
  const modalImg = document.getElementById('modalImg');
  if (modalImg) {
    modalImg.style.opacity = '0.35';
    setTimeout(() => {
      modalImg.src = src;
      modalImg.style.opacity = '1';
    }, 120);
  }
  const thumbs = document.querySelectorAll('.modal-gallery-thumb');
  thumbs.forEach(t => t.classList.remove('active'));
  btnEl.classList.add('active');
  showToast(`Menampilkan foto ${num} dari ${total}`, 'info');
};

window.copyNewsDirectLink = function(id, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const data = getTorilinoData();
  const item = data.berita?.find(b => b.id === id);
  if (!item) {
    showToast('Data berita tidak ditemukan.', 'warning');
    return;
  }

  const shareUrl = buildShareableNewsUrl(item);

  const handleSuccess = () => {
    showToast('Tautan berita berhasil disalin ke clipboard! Siap dibagikan ke WhatsApp / media sosial.', 'success');
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).then(handleSuccess).catch(() => {
      fallbackCopyText(shareUrl, handleSuccess);
    });
  } else {
    fallbackCopyText(shareUrl, handleSuccess);
  }
};

function fallbackCopyText(text, callback) {
  const input = document.createElement('textarea');
  input.value = text;
  input.style.position = 'fixed';
  input.style.left = '-9999px';
  document.body.appendChild(input);
  input.select();
  try {
    document.execCommand('copy');
    if (callback) callback();
    else showToast('Tautan berita berhasil disalin ke clipboard!', 'success');
  } catch (e) {
    prompt('Salin tautan berita berikut:', text);
  }
  document.body.removeChild(input);
}

// Modal close handler
document.addEventListener('DOMContentLoaded', () => {
  const modalOverlay = document.getElementById('itemModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const closeModal = () => {
    modalOverlay?.classList.remove('active');
    document.body.style.overflow = '';
    
    // Clean up ?berita= from URL bar
    try {
      const cleanUrl = new URL(window.location.href);
      if (cleanUrl.searchParams.has('berita') || cleanUrl.searchParams.has('bdata')) {
        cleanUrl.searchParams.delete('berita');
        cleanUrl.searchParams.delete('bdata');
        window.history.replaceState({}, '', cleanUrl.pathname + (cleanUrl.search ? cleanUrl.search : '') + (cleanUrl.hash ? cleanUrl.hash : ''));
      }
    } catch (e) {}
  };
  modalCloseBtn?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Check URL on load for direct deep link (supports portable news payload)
  function checkUrlForDirectNews() {
    try {
      const params = new URLSearchParams(window.location.search);
      const bdata = params.get('bdata');

      // Auto-decode portable news link and save to recipient's local feed
      if (bdata) {
        try {
          const jsonStr = decodeURIComponent(escape(atob(bdata)));
          const payload = JSON.parse(jsonStr);
          if (payload && payload.t) {
            const sharedItem = {
              id: payload.i || ('news_' + Date.now()),
              title: payload.t,
              category: payload.c || 'Warta Sanggar',
              date: payload.d || 'Terbaru',
              author: payload.a || 'Humas Torilino',
              summary: payload.s || '',
              content: payload.b || payload.s || '',
              image: payload.img || 'assets/images/padiatapa-bainaa-1.jpg',
              images: [payload.img || 'assets/images/padiatapa-bainaa-1.jpg']
            };

            const localData = getTorilinoData();
            if (!localData.berita) localData.berita = [];
            const existingIdx = localData.berita.findIndex(b => b.id === sharedItem.id);
            if (existingIdx === -1) {
              localData.berita.unshift(sharedItem);
              saveTorilinoData(localData);
              renderPublicWebsite();
            }
          }
        } catch (err) {
          console.error("Error decoding portable news link", err);
        }
      }

      const newsId = params.get('berita') || params.get('news') || params.get('id');
      if (newsId) {
        setTimeout(() => {
          openNewsModalById(newsId);
          const beritaSec = document.getElementById('berita');
          if (beritaSec) beritaSec.scrollIntoView({ behavior: 'smooth' });
        }, 350);
        return;
      }

      if (window.location.hash.startsWith('#berita-')) {
        const hashId = window.location.hash.replace('#berita-', '');
        if (hashId) {
          setTimeout(() => {
            openNewsModalById(hashId);
            const beritaSec = document.getElementById('berita');
            if (beritaSec) beritaSec.scrollIntoView({ behavior: 'smooth' });
          }, 350);
        }
      }
    } catch (e) {}
  }
  checkUrlForDirectNews();
});

// Toast notification helper
window.showToast = function(msg, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = type === "success" ? "&check;" : type === "warning" ? "&excl;" : "&bull;";
  toast.innerHTML = `<span>${icon}</span> <span>${msg}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

// Copy address helper
window.copyAddress = function() {
  const data = getTorilinoData();
  const address = data.kontak.alamat;
  navigator.clipboard.writeText(address).then(() => {
    showToast('Alamat lengkap berhasil disalin ke clipboard!', 'success');
  }).catch(() => {
    showToast('Alamat: ' + address, 'info');
  });
};
