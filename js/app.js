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

  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isExpanded = navMenu.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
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
        `• Nama: ${name}\n` +
        `• Kontak / WA: ${phone}\n` +
        `• Jenis Layanan: ${service}\n` +
        `• Rencana Tanggal Acara: ${date || 'Menyesuaikan'}\n` +
        `• Catatan / Pesan: ${message || 'Mohon informasi paket dan ketersediaan jadwal.'}\n\n` +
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
        <div class="org-avatar-box">${p.icon || '👤'}</div>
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
        <div class="value-icon">${p.icon || '📅'}</div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>
    `).join('');
  }

  // 5. Berita Tentang Kami
  const newsGrid = document.querySelector('.news-grid');
  if (newsGrid && data.berita) {
    newsGrid.innerHTML = data.berita.map(item => `
      <article class="news-card">
        <div class="news-thumb">
          <img src="${item.image}" alt="${item.title}">
          <span class="news-date-badge">${item.date}</span>
        </div>
        <div class="news-body">
          <span class="news-category">${item.category}</span>
          <h3 class="news-title">${item.title}</h3>
          <p class="news-summary">${item.summary}</p>
          <button class="news-read-more-btn" onclick="openNewsModalById('${item.id}')">
            <span>Baca Selengkapnya</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      </article>
    `).join('');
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
  if (highlightAddress) highlightAddress.textContent = `📍 ${data.kontak.alamat}`;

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
  if (footerContactBadge) {
    footerContactBadge.textContent = `📞 ${data.kontak.telepon}`;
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

  modalImg.src = item.image;
  modalImg.alt = item.title;
  modalCategory.textContent = item.categoryLabel || item.category;
  modalTitle.textContent = item.title;
  modalDescription.textContent = item.fullDesc || item.shortDesc;

  modalMetaBox.innerHTML = (item.details || []).map(d => `
    <div class="modal-meta-item">
      <h6>${d.label}</h6>
      <p>${d.value}</p>
    </div>
  `).join('');

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.openNewsModalById = function(id) {
  const data = getTorilinoData();
  const item = data.berita.find(b => b.id === id);
  if (!item) return;

  const modalOverlay = document.getElementById('itemModal');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalMetaBox = document.getElementById('modalMetaBox');

  modalImg.src = item.image;
  modalImg.alt = item.title;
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
      <h6>Penyusun</h6>
      <p>${item.author}</p>
    </div>
    <div class="modal-meta-item">
      <h6>Wilayah</h6>
      <p>Sigi, Sulawesi Tengah</p>
    </div>
  `;

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

// Modal close handler
document.addEventListener('DOMContentLoaded', () => {
  const modalOverlay = document.getElementById('itemModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const closeModal = () => {
    modalOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  };
  modalCloseBtn?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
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
  const icon = type === 'success' ? '✅' : type === 'warning' ? '⚠️' : '🌿';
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
