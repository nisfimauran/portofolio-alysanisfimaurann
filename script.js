// 1. Kamus Terjemahan 2 Bahasa (Indonesia & Inggris)
const translations = {
  id: {
    nav_about: "Tentang Saya",
    nav_cert: "Sertifikat",
    nav_skills: "Keahlian",
    nav_contact: "Kontak",
    welcome_text: "Selamat Datang",
    badge_tjkt_title: "Pelajar TJKT",
    badge_tjkt_sub: "Jaringan & Telekomunikasi",
    badge_school_sub: "Sekolah Menengah Kejuruan",
    badge_paskibra_sub: "Aktif Sejak SMP",
    mini_tjkt: "Jurusan TJKT",
    about_label: "Tentang Saya",
    about_desc: "Saya pelajar jurusan TJKT di SMKN 1 Kota Blitar dan aktif ekstrakurikuler Paskibra sejak SMP.",
    cert_badge: "Pencapaian & Kompetensi",
    cert_title: "Sertifikat & Penghargaan",
    utk_title: "Sertifikat UTK",
    view_full: "Lihat Penuh",
    lkbb_title: "Sertifikat Lomba Kreasi Baris Berbaris (LKBB) Paskibra",
    lkbb_hint: "Geser ke samping atau gunakan tombol panah untuk berpindah per sertifikat.",
    cert_lkbb_item: "Sertifikat LKBB Paskibra #",
    tap_zoom: "Klik untuk memperbesar",
    skills_badge: "Kompetensi Diri",
    skills_title: "Keahlian & Bidang Minat",
    skill_cat_tjkt: "Teknik Jaringan Komputer & Telekomunikasi",
    skill_tjkt_1: "Instalasi Jaringan Komputer",
    skill_tjkt_2: "Pengkabelan LAN & Crimping",
    skill_tjkt_3: "Konfigurasi Dasar Router & Switch",
    skill_tjkt_4: "Perakitan & Perawatan Perangkat Keras",
    skill_tjkt_5: "Sistem Operasi & Troubleshooting Dasar",
    skill_cat_paskibra: "Paskibra & Pengembangan Diri",
    skill_cat_paskibra_sub: "Aktif Sejak SMP",
    skill_pas_1: "Peraturan Baris-Berbaris (PBB)",
    skill_pas_2: "Formasi & Variasi LKBB",
    skill_pas_3: "Kedisiplinan & Ketahanan Fisik",
    skill_pas_4: "Kepemimpinan & Tanggung Jawab",
    skill_pas_5: "Kerja Sama & Kekompakan Tim",
    contact_badge: "Mari Terhubung",
    contact_title: "Hubungi Saya",
    contact_desc: "Silakan hubungi saya melalui email atau kunjungi akun Instagram saya untuk berdiskusi maupun menjalin silaturahmi.",
    btn_send_email: "Kirim Email",
    btn_visit_ig: "Buka Instagram",
    footer_rights: "Hak Cipta Dilindungi.",
    toast_copied: "Alamat email berhasil disalin!"
  },
  en: {
    nav_about: "About Me",
    nav_cert: "Certificates",
    nav_skills: "Skills",
    nav_contact: "Contact",
    welcome_text: "Welcome",
    badge_tjkt_title: "TJKT Student",
    badge_tjkt_sub: "Network & Telecom Engineering",
    badge_school_sub: "Vocational High School",
    badge_paskibra_sub: "Active Since Junior High",
    mini_tjkt: "TJKT Major",
    about_label: "About Me",
    about_desc: "I am a Computer and Network Engineering (TJKT) student at SMKN 1 Kota Blitar and have been active in the Paskibra extracurricular since junior high school.",
    cert_badge: "Achievements & Competencies",
    cert_title: "Certificates & Awards",
    utk_title: "UTK Certificate",
    view_full: "View Fullscreen",
    lkbb_title: "Paskibra Marching Creation Competition (LKBB) Certificates",
    lkbb_hint: "Swipe horizontally or use the arrow buttons to browse one certificate at a time.",
    cert_lkbb_item: "Paskibra LKBB Certificate #",
    tap_zoom: "Click to enlarge",
    skills_badge: "Core Competencies",
    skills_title: "Skills & Areas of Interest",
    skill_cat_tjkt: "Computer & Network Engineering (TJKT)",
    skill_tjkt_1: "Computer Network Installation",
    skill_tjkt_2: "LAN Cabling & Crimping",
    skill_tjkt_3: "Basic Router & Switch Configuration",
    skill_tjkt_4: "Hardware Assembly & Maintenance",
    skill_tjkt_5: "Operating Systems & Basic Troubleshooting",
    skill_cat_paskibra: "Paskibra & Personal Development",
    skill_cat_paskibra_sub: "Active Since Junior High School",
    skill_pas_1: "Marching Regulations (PBB)",
    skill_pas_2: "LKBB Formations & Variations",
    skill_pas_3: "Discipline & Physical Endurance",
    skill_pas_4: "Leadership & Responsibility",
    skill_pas_5: "Teamwork & Unity",
    contact_badge: "Get In Touch",
    contact_title: "Contact Me",
    contact_desc: "Feel free to reach out to me via email or visit my Instagram profile to connect and collaborate.",
    btn_send_email: "Send Email",
    btn_visit_ig: "Open Instagram",
    footer_rights: "All Rights Reserved.",
    toast_copied: "Email address copied to clipboard!"
  }
};

let currentLang = 'id';
let currentSlideIndex = 0;
const totalCertificates = 10;

function getTranslation(key) {
  return translations[currentLang][key] || key;
}

// 2. Render 10 Sertifikat LKBB (1.jpeg sampai 10.jpeg) dalam 1 Baris Horizontal
function renderLKBBSlider() {
  const sliderContainer = document.getElementById('lkbb-slider');
  const dotsContainer = document.getElementById('slider-dots');
  sliderContainer.innerHTML = '';
  dotsContainer.innerHTML = '';

  for (let i = 1; i <= totalCertificates; i++) {
    const fileName = `${i}.jpeg`;
    const certTitle = `${getTranslation('cert_lkbb_item')}${i}`;

    // Slide Item (Bersih Tanpa Label Kapsul yang Menutupi Gambar)
    const slideDiv = document.createElement('div');
    slideDiv.className = 'cert-slide-item';
    slideDiv.innerHTML = `
      <div
        onclick="openLightbox('${fileName}', '${certTitle}')"
        class="cert-preview-box bg-pastel-50 rounded-4 p-3 p-sm-4 border border-pastel-200"
      >
        <div class="position-relative rounded-3 overflow-hidden bg-white border border-pastel-100 ratio ratio-16x9 d-flex align-items-center justify-content-center">
          <img
            src="${fileName}"
            alt="${certTitle}"
            class="w-100 h-100 object-fit-contain"
            onerror="this.onerror=null; this.src='https://placehold.co/800x500/E0F2FE/0369A1?text=Sertifikat+LKBB+${i}+(${fileName})';"
          />
        </div>
        <div class="mt-3 d-flex align-items-center justify-content-between px-1">
          <span class="fw-bold text-slate-800 small">${certTitle}</span>
          <span class="extra-small fw-semibold text-pastel-600">${getTranslation('tap_zoom')}</span>
        </div>
      </div>
    `;
    sliderContainer.appendChild(slideDiv);

    // Dot Indicator
    const dotBtn = document.createElement('button');
    dotBtn.className = `slider-dot-btn rounded-pill ${
      i - 1 === currentSlideIndex ? 'slider-dot-active' : 'slider-dot-inactive'
    }`;
    dotBtn.setAttribute('aria-label', `Sertifikat ${i}`);
    dotBtn.onclick = () => goToSlide(i - 1);
    dotsContainer.appendChild(dotBtn);
  }
}

// 3. Fungsi Geser Carousel Per Sertifikat
function goToSlide(index) {
  const slider = document.getElementById('lkbb-slider');
  const items = slider.querySelectorAll('.cert-slide-item');
  if (!items.length) return;

  currentSlideIndex = Math.max(0, Math.min(index, items.length - 1));
  const targetItem = items[currentSlideIndex];

  const scrollLeftPos = targetItem.offsetLeft - (slider.clientWidth - targetItem.clientWidth) / 2;
  slider.scrollTo({
    left: scrollLeftPos,
    behavior: 'smooth'
  });

  updateSliderUI();
}

function slideCert(direction) {
  let nextIndex = currentSlideIndex + direction;
  if (nextIndex < 0) nextIndex = totalCertificates - 1;
  if (nextIndex >= totalCertificates) nextIndex = 0;
  goToSlide(nextIndex);
}

function updateSliderUI() {
  const counter = document.getElementById('slider-counter');
  counter.textContent = `${currentSlideIndex + 1} / ${totalCertificates}`;

  const dots = document.getElementById('slider-dots').children;
  for (let i = 0; i < dots.length; i++) {
    if (i === currentSlideIndex) {
      dots[i].className = 'slider-dot-btn rounded-pill slider-dot-active';
    } else {
      dots[i].className = 'slider-dot-btn rounded-pill slider-dot-inactive';
    }
  }
}

// Sinkronisasi indikator saat pengguna menggeser (swipe) manual
const sliderEl = document.getElementById('lkbb-slider');
let scrollTimeout;
sliderEl.addEventListener('scroll', () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    const items = sliderEl.querySelectorAll('.cert-slide-item');
    const sliderCenter = sliderEl.scrollLeft + sliderEl.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Infinity;

    items.forEach((item, idx) => {
      const itemCenter = item.offsetLeft + item.clientWidth / 2;
      const dist = Math.abs(sliderCenter - itemCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    currentSlideIndex = closestIndex;
    updateSliderUI();
  }, 60);
});

// 4. Fungsi Ganti Bahasa (ID / EN)
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  const btnId = document.getElementById('btn-lang-id');
  const btnEn = document.getElementById('btn-lang-en');

  if (lang === 'id') {
    btnId.className = 'btn btn-sm rounded-pill fw-bold px-3 py-1 lang-btn-active';
    btnEn.className = 'btn btn-sm rounded-pill fw-bold px-3 py-1 lang-btn-inactive';
  } else {
    btnEn.className = 'btn btn-sm rounded-pill fw-bold px-3 py-1 lang-btn-active';
    btnId.className = 'btn btn-sm rounded-pill fw-bold px-3 py-1 lang-btn-inactive';
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  renderLKBBSlider();
  updateSliderUI();
}

// 5. Bootstrap Modal Lightbox untuk Melihat Sertifikat Secara Penuh
function openLightbox(src, title) {
  const modalEl = document.getElementById('lightboxModal');
  const img = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');

  titleEl.textContent = title;
  img.src = src;
  img.onerror = function() {
    this.onerror = null;
    this.src = `https://placehold.co/900x600/E0F2FE/0369A1?text=${encodeURIComponent(title + ' (' + src + ')')}`;
  };

  const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  bsModal.show();
}

// 6. Salin Alamat Email ke Clipboard
function copyEmail() {
  const email = 'nisfimauran@gmail.com';
  const tempInput = document.createElement('input');
  tempInput.value = email;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);

  const toast = document.getElementById('toast');
  toast.textContent = getTranslation('toast_copied');
  toast.classList.add('show-toast');

  setTimeout(() => {
    toast.classList.remove('show-toast');
  }, 2500);
}

// Inisialisasi Halaman Saat Dimuat
document.getElementById('year').textContent = new Date().getFullYear();
renderLKBBSlider();
updateSliderUI();