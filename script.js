(() => {
  const STORAGE_KEY = 'esportsManagerCareerSave';
  const DASHBOARD_URL = 'pages/dashboard.html';

  // Data Latar Belakang Manajer
  const BACKGROUNDS = {
    ex_pro: {
      id: 'ex_pro',
      title: 'Mantan Pro Player',
      shortStats: '+Communication, +Clutch',
      bonusText: '+15% Team Chemistry | +10% Mental Resilience',
      modifiers: {
        communication: 15,
        clutch: 15,
        teamChemistry: 0.15,
        mentalResilience: 0.10,
        startingBudgetBonus: 0
      }
    },
    tactical_analyst: {
      id: 'tactical_analyst',
      title: 'Analis Taktik',
      shortStats: '+Game Sense, +Adaptability',
      bonusText: '+15% Draft Strategy | +10% Match Adaptability',
      modifiers: {
        gameSense: 15,
        adaptability: 15,
        draftStrategy: 0.15,
        matchAdaptability: 0.10,
        startingBudgetBonus: 0
      }
    },
    academy_coach: {
      id: 'academy_coach',
      title: 'Pelatih Akademi',
      shortStats: '+Talent Growth, +Morale',
      bonusText: '+20% Rookie Development | +10% Squad Morale',
      modifiers: {
        talentGrowth: 20,
        morale: 10,
        rookieDevelopment: 0.20,
        squadMorale: 0.10,
        startingBudgetBonus: 0
      }
    },
    rookie_manager: {
      id: 'rookie_manager',
      title: 'Manajer Rookie',
      shortStats: '+Budget Bonus',
      bonusText: '+25% Starting Budget | +10% Sponsor Negotiation',
      modifiers: {
        startingBudgetBonus: 0.25,
        sponsorNegotiation: 0.10
      }
    }
  };

  // Data Negara + Flag SVG Minimalis
  const COUNTRIES = [
    {
      code: 'ID',
      name: 'Indonesia',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="8" fill="#E11D48"/><rect y="8" width="24" height="8" fill="#FFFFFF"/></svg>`
    },
    {
      code: 'MY',
      name: 'Malaysia',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#FFFFFF"/><rect y="0" width="24" height="2" fill="#DC2626"/><rect y="4" width="24" height="2" fill="#DC2626"/><rect y="8" width="24" height="2" fill="#DC2626"/><rect y="12" width="24" height="2" fill="#DC2626"/><rect width="12" height="9" fill="#1D4ED8"/><circle cx="5.2" cy="4.5" r="2.4" fill="#FACC15"/><circle cx="6.2" cy="4.5" r="2" fill="#1D4ED8"/></svg>`
    },
    {
      code: 'SG',
      name: 'Singapura',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="8" fill="#EF4444"/><rect y="8" width="24" height="8" fill="#FFFFFF"/><circle cx="6" cy="4" r="2.2" fill="#FFFFFF"/><circle cx="7" cy="4" r="1.9" fill="#EF4444"/></svg>`
    },
    {
      code: 'PH',
      name: 'Filipina',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="8" fill="#1D4ED8"/><rect y="8" width="24" height="8" fill="#DC2626"/><polygon points="0,0 10,8 0,16" fill="#FFFFFF"/><circle cx="3.5" cy="8" r="1.5" fill="#FACC15"/></svg>`
    },
    {
      code: 'TH',
      name: 'Thailand',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#DC2626"/><rect y="2.6" width="24" height="10.8" fill="#FFFFFF"/><rect y="5.2" width="24" height="5.6" fill="#1E3A8A"/></svg>`
    },
    {
      code: 'VN',
      name: 'Vietnam',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#DC2626"/><polygon points="12,3.5 13.4,7.4 17.5,7.4 14.2,9.8 15.4,13.6 12,11.2 8.6,13.6 9.8,9.8 6.5,7.4 10.6,7.4" fill="#FACC15"/></svg>`
    },
    {
      code: 'KR',
      name: 'Korea Selatan',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#FFFFFF"/><circle cx="12" cy="8" r="4" fill="#DC2626"/><path d="M8 8a4 4 0 0 0 8 0a2 2 0 0 1-4 0a2 2 0 0 0-4 0z" fill="#1D4ED8"/></svg>`
    },
    {
      code: 'JP',
      name: 'Jepang',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#FFFFFF"/><circle cx="12" cy="8" r="4.2" fill="#DC2626"/></svg>`
    },
    {
      code: 'CN',
      name: 'Tiongkok',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#DC2626"/><polygon points="5,2.5 5.8,4.9 8.3,4.9 6.3,6.3 7,8.7 5,7.2 3,8.7 3.7,6.3 1.7,4.9 4.2,4.9" fill="#FACC15"/></svg>`
    },
    {
      code: 'RU',
      name: 'Rusia',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="5.33" fill="#FFFFFF"/><rect y="5.33" width="24" height="5.33" fill="#2563EB"/><rect y="10.66" width="24" height="5.34" fill="#DC2626"/></svg>`
    },
    {
      code: 'US',
      name: 'Amerika Serikat',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#FFFFFF"/><rect y="0" width="24" height="2" fill="#DC2626"/><rect y="4" width="24" height="2" fill="#DC2626"/><rect y="8" width="24" height="2" fill="#DC2626"/><rect y="12" width="24" height="2" fill="#DC2626"/><rect width="11" height="9" fill="#1E3A8A"/></svg>`
    },
    {
      code: 'BR',
      name: 'Brasil',
      flag: `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#16A34A"/><polygon points="12,2 21,8 12,14 3,8" fill="#FACC15"/><circle cx="12" cy="8" r="3.2" fill="#1D4ED8"/></svg>`
    }
  ];

  // State Form
  const state = {
    country: COUNTRIES[0],
    age: 26,
    minAge: 18,
    maxAge: 65,
    background: 'ex_pro'
  };

  // DOM Elements
  const careerForm = document.getElementById('careerForm');
  const managerNameInput = document.getElementById('managerName');
  const nameWrapper = document.getElementById('nameWrapper');
  const nameError = document.getElementById('nameError');

  const countrySelect = document.getElementById('countrySelect');
  const countryTrigger = document.getElementById('countryTrigger');
  const selectedCountryName = document.getElementById('selectedCountryName');
  const selectedCountryFlag = document.getElementById('selectedCountryFlag');
  const countrySearchInput = document.getElementById('countrySearchInput');
  const countryList = document.getElementById('countryList');

  const ageValue = document.getElementById('ageValue');
  const decreaseAgeBtn = document.getElementById('decreaseAge');
  const increaseAgeBtn = document.getElementById('increaseAge');

  const bgOptions = document.querySelectorAll('.bg-option');
  const bonusDetail = document.getElementById('bonusDetail');
  const loadSaveBtn = document.getElementById('loadSaveBtn');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  // Tampilkan Notifikasi Toast
  function showToast(message, isError = false) {
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.toggle('toast-error', isError);
    toastEl.classList.add('show');

    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  // Render Negara Terpilih
  function updateSelectedCountry(country) {
    state.country = country;
    selectedCountryName.textContent = country.name;
    selectedCountryFlag.innerHTML = country.flag;
  }

  // Render Daftar Negara di Dropdown
  function renderCountryList(filterText = '') {
    const query = filterText.trim().toLowerCase();
    const filtered = COUNTRIES.filter((c) =>
      c.name.toLowerCase().includes(query) || c.code.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
      countryList.innerHTML = `<li class="country-empty">Negara tidak ditemukan</li>`;
      return;
    }

    countryList.innerHTML = filtered
      .map(
        (country) => `
        <li class="country-item ${country.code === state.country.code ? 'selected' : ''}" data-code="${country.code}" role="option">
          <span class="country-item-left">
            <span class="flag-badge">${country.flag}</span>
            <span>${country.name}</span>
          </span>
        </li>
      `
      )
      .join('');
  }

  // Kontrol Dropdown Negara
  function toggleCountryDropdown(forceState) {
    const isOpen =
      typeof forceState === 'boolean'
        ? forceState
        : !countrySelect.classList.contains('open');

    countrySelect.classList.toggle('open', isOpen);
    countryTrigger.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      countrySearchInput.value = '';
      renderCountryList();
      setTimeout(() => countrySearchInput.focus(), 50);
    }
  }

  countryTrigger.addEventListener('click', () => toggleCountryDropdown());

  countrySearchInput.addEventListener('input', (e) => {
    renderCountryList(e.target.value);
  });

  countryList.addEventListener('click', (e) => {
    const item = e.target.closest('.country-item');
    if (!item) return;

    const chosen = COUNTRIES.find((c) => c.code === item.dataset.code);
    if (chosen) {
      updateSelectedCountry(chosen);
      toggleCountryDropdown(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (!countrySelect.contains(e.target)) {
      toggleCountryDropdown(false);
    }
  });

  // Kontrol Stepper Umur
  function updateAgeDisplay() {
    ageValue.textContent = state.age;
  }

  decreaseAgeBtn.addEventListener('click', () => {
    if (state.age > state.minAge) {
      state.age -= 1;
      updateAgeDisplay();
    }
  });

  increaseAgeBtn.addEventListener('click', () => {
    if (state.age < state.maxAge) {
      state.age += 1;
      updateAgeDisplay();
    }
  });

  // Kontrol Latar Belakang
  bgOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      bgOptions.forEach((item) => item.classList.remove('active'));
      btn.classList.add('active');

      const bgKey = btn.dataset.bg;
      state.background = bgKey;

      const selectedBg = BACKGROUNDS[bgKey];
      if (selectedBg) {
        bonusDetail.textContent = selectedBg.bonusText;
      }
    });
  });

  // Hapus state error saat user mengetik nama
  managerNameInput.addEventListener('input', () => {
    if (nameWrapper.classList.contains('error')) {
      nameWrapper.classList.remove('error');
      nameError.textContent = '';
    }
  });

  // Buat Karir Baru & Redirect ke pages/dashboard.html
  careerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = managerNameInput.value.trim();
    if (!name) {
      nameWrapper.classList.remove('error');
      void nameWrapper.offsetWidth; // restart animasi shake
      nameWrapper.classList.add('error');
      nameError.textContent = 'Nama manajer wajib diisi terlebih dahulu.';
      managerNameInput.focus();
      return;
    }

    const bgData = BACKGROUNDS[state.background];
    const baseBudget = 50000;
    const startingBudget = Math.round(
      baseBudget * (1 + (bgData.modifiers.startingBudgetBonus || 0))
    );

    const newCareerData = {
      version: '1.0.0',
      createdAt: new Date().toISOString(),
      lastPlayedAt: new Date().toISOString(),
      manager: {
        name,
        country: state.country.name,
        countryCode: state.country.code,
        age: state.age,
        backgroundId: bgData.id,
        backgroundTitle: bgData.title,
        bonusText: bgData.bonusText,
        modifiers: bgData.modifiers
      },
      progress: {
        season: 1,
        week: 1,
        budget: startingBudget,
        reputation: 10
      }
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newCareerData));
      showToast('Karir berhasil dibuat! Membuka dashboard...');

      setTimeout(() => {
        window.location.href = DASHBOARD_URL;
      }, 450);
    } catch (err) {
      showToast('Gagal menyimpan data karir ke penyimpanan browser.', true);
    }
  });

  // Cek Save Lama di localStorage
  function getExistingSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.manager || !parsed.manager.name) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function initLoadSaveButton() {
    const existingSave = getExistingSave();
    if (existingSave) {
      loadSaveBtn.classList.add('has-save');
      loadSaveBtn.textContent = `Muat Game Tersimpan (${existingSave.manager.name})`;
    }
  }

  // Load Karir Lama & Redirect ke pages/dashboard.html
  loadSaveBtn.addEventListener('click', () => {
    const existingSave = getExistingSave();

    if (!existingSave) {
      showToast('Belum ada data karir tersimpan.', true);
      return;
    }

    existingSave.lastPlayedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existingSave));

    showToast(`Memuat karir ${existingSave.manager.name}...`);
    setTimeout(() => {
      window.location.href = DASHBOARD_URL;
    }, 400);
  });

  // Inisialisasi Awal
  updateSelectedCountry(state.country);
  updateAgeDisplay();
  initLoadSaveButton();
})();
