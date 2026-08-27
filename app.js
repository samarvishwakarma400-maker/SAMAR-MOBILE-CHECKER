/**
 * SAMAR MOBILE CHOICE PORTAL - CORE APPLICATION LOGIC & RECOMMENDATION ENGINE
 * Author: Samar Smart Engine
 */

(function () {
  'use strict';

  // --- STATE MANAGEMENT ---
  const state = {
    currency: localStorage.getItem('samar_currency') || 'INR', // 'INR' or 'USD'
    theme: localStorage.getItem('samar_theme') || 'dark',
    budgetINR: 35000,
    budgetUSD: 450,
    selectedRam: 'any',
    selectedStorage: 'any',
    selectedBgmiFps: 'any',
    priority: 'all-rounder',
    selectedBrand: 'all',
    searchQuery: '',
    sortBy: 'samar-score',
    compareList: JSON.parse(localStorage.getItem('samar_compare') || '[]'),
    maxBudgetINR: 150000,
    maxBudgetUSD: 1500,
    minBudgetINR: 7000,
    minBudgetUSD: 85
  };

  const USD_EXCHANGE_RATE = 83; // Standard conversion reference

  // --- DOM ELEMENT REFERENCES ---
  const el = {
    budgetSlider: document.getElementById('budgetSlider'),
    budgetValueText: document.getElementById('budgetValueText'),
    budgetInputNumber: document.getElementById('budgetInputNumber'),
    quickPillsContainer: document.getElementById('quickPillsContainer'),
    ramSelector: document.getElementById('ramSelector'),
    storageSelector: document.getElementById('storageSelector'),
    bgmiFpsSelector: document.getElementById('bgmiFpsSelector'),
    prioritySelect: document.getElementById('prioritySelect'),
    brandChipsContainer: document.getElementById('brandChipsContainer'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    resultsGrid: document.getElementById('resultsGrid'),
    resultsCount: document.getElementById('resultsCount'),
    stretchBanner: document.getElementById('stretchBanner'),
    stretchBannerContent: document.getElementById('stretchBannerContent'),
    currencyToggleBtn: document.getElementById('currencyToggleBtn'),
    currencyLabel: document.getElementById('currencyLabel'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIcon: document.getElementById('themeIcon'),
    compareDrawer: document.getElementById('compareDrawer'),
    compareSlots: document.getElementById('compareSlots'),
    compareCountBadge: document.getElementById('compareCountBadge'),
    compareNavBadge: document.getElementById('compareNavBadge'),
    launchCompareBtn: document.getElementById('launchCompareBtn'),
    clearCompareBtn: document.getElementById('clearCompareBtn'),
    openCompareNavBtn: document.getElementById('openCompareNavBtn'),
    phoneDetailModal: document.getElementById('phoneDetailModal'),
    phoneDetailContent: document.getElementById('phoneDetailContent'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    compareModal: document.getElementById('compareModal'),
    compareModalContent: document.getElementById('compareModalContent'),
    compareModalCloseBtn: document.getElementById('compareModalCloseBtn')
  };

  // --- HELPER FORMATTERS ---
  function formatPrice(amountINR, amountUSD) {
    if (state.currency === 'USD') {
      const val = amountUSD || Math.round(amountINR / USD_EXCHANGE_RATE);
      return `$${val.toLocaleString('en-US')}`;
    }
    return `₹${amountINR.toLocaleString('en-IN')}`;
  }

  function getCurrentBudget() {
    return state.currency === 'USD' ? state.budgetUSD : state.budgetINR;
  }

  function setCurrentBudget(val) {
    if (state.currency === 'USD') {
      state.budgetUSD = Math.max(state.minBudgetUSD, Math.min(val, state.maxBudgetUSD));
      state.budgetINR = Math.round(state.budgetUSD * USD_EXCHANGE_RATE);
    } else {
      state.budgetINR = Math.max(state.minBudgetINR, Math.min(val, state.maxBudgetINR));
      state.budgetUSD = Math.round(state.budgetINR / USD_EXCHANGE_RATE);
    }
    updateBudgetUI();
    renderAll();
  }

  // --- SAMAR SMART MATCH SCORING ENGINE ---
  function calculateSamarScore(phone, budget, reqRam, reqStorage, priority) {
    let score = 0;
    const phonePrice = state.currency === 'USD' ? phone.priceUSD : phone.priceINR;

    // 1. Budget Suitability (Max 35 points)
    if (phonePrice <= budget) {
      // Reward phones that make great use of budget without wasting money
      const budgetUtilization = phonePrice / budget;
      if (budgetUtilization >= 0.75) {
        score += 35; // optimal bang-for-buck within budget
      } else if (budgetUtilization >= 0.5) {
        score += 30;
      } else {
        score += 24; // way below budget, still valid but user has more room
      }
    } else {
      // Over budget (only eligible if within 12% stretch)
      const overPercentage = (phonePrice - budget) / budget;
      if (overPercentage <= 0.12) {
        score += Math.max(5, 25 - overPercentage * 150);
      } else {
        return 0; // Disqualified
      }
    }

    // 2. RAM Match (Max 15 points)
    if (reqRam === 'any') {
      const maxRam = Math.max(...phone.ram);
      score += Math.min(15, (maxRam / 16) * 15);
    } else {
      const targetRam = parseInt(reqRam, 10);
      if (phone.ram.includes(targetRam)) {
        score += 15;
      } else if (phone.ram.some(r => r > targetRam)) {
        score += 15; // Bonus for having higher RAM variant
      } else {
        score += 5; // Has less RAM than requested
      }
    }

    // 3. Storage Match (Max 15 points)
    if (reqStorage === 'any') {
      const maxStorage = Math.max(...phone.storage);
      score += Math.min(15, (maxStorage / 512) * 15);
    } else {
      const targetStorage = parseInt(reqStorage, 10);
      if (phone.storage.includes(targetStorage)) {
        score += 15;
      } else if (phone.storage.some(s => s > targetStorage)) {
        score += 15;
      } else {
        score += 4;
      }
    }

    // 4. Performance / Chipset Tier (Max 15 points)
    const antutuNorm = Math.min(15, (phone.antutuScore / 2200000) * 15);
    score += antutuNorm;

    // 5. Camera & Display Quality (Max 10 points)
    const cameraNorm = (phone.camera.rating / 10) * 6;
    const displayPoints = phone.display.refreshRate === '144Hz' ? 4 : (phone.display.refreshRate === '120Hz' ? 3.5 : 2);
    score += (cameraNorm + displayPoints);

    // 6. Battery & Charging (Max 10 points)
    let batteryPoints = (phone.battery.capacity >= 5500 ? 5 : (phone.battery.capacity >= 5000 ? 4 : 3));
    let chargingPoints = (phone.battery.chargingWatt >= 90 ? 5 : (phone.battery.chargingWatt >= 60 ? 4 : (phone.battery.chargingWatt >= 30 ? 3 : 1.5)));
    score += (batteryPoints + chargingPoints);

    // 7. Priority Bonus (Max 10 bonus points)
    if (priority === phone.primaryTag) {
      score += 10;
    } else if (priority === 'gaming' && phone.antutuScore >= 1400000) {
      score += 8;
    } else if (priority === 'camera' && phone.camera.rating >= 9.2) {
      score += 8;
    } else if (priority === 'battery' && phone.battery.capacity >= 5400) {
      score += 8;
    } else if (priority === 'clean-ui' && (phone.brand === 'Google Pixel' || phone.brand === 'Nothing' || phone.brand === 'Motorola')) {
      score += 8;
    }

    return Math.min(99, Math.round(score));
  }

  // --- GENERATE SMART REASONING ("WHY SAMAR RECOMMENDS THIS") ---
  function getSamarVerdict(phone, budget, reqRam, reqStorage, priority) {
    const phonePrice = state.currency === 'USD' ? phone.priceUSD : phone.priceINR;
    const diff = budget - phonePrice;
    let reasons = [];

    if (diff >= 0) {
      if (diff === 0 || diff < (state.currency === 'USD' ? 20 : 1500)) {
        reasons.push(`Exact fit for your ${formatPrice(budget, budget)} budget with zero compromise.`);
      } else {
        reasons.push(`Saves you ${formatPrice(diff, diff)} while meeting top specs.`);
      }
    } else {
      reasons.push(`Just ${formatPrice(Math.abs(diff), Math.abs(diff))} above budget for massive upgrade.`);
    }

    if (reqRam !== 'any' && phone.ram.includes(parseInt(reqRam, 10))) {
      reasons.push(`Delivers your requested ${reqRam}GB RAM with ${phone.processor.split('(')[0]}.`);
    }

    if (priority === 'gaming') {
      reasons.push(`Top-tier ${phone.processor} with Antutu benchmark score of ${(phone.antutuScore / 100000).toFixed(1)} Lakhs.`);
    } else if (priority === 'camera') {
      reasons.push(`Superb ${phone.camera.rear.split('+')[0].trim()} with dedicated OIS stabilization.`);
    } else if (priority === 'battery') {
      reasons.push(`Huge ${phone.battery.capacity}mAh battery with ${phone.battery.chargingWatt}W fast charging.`);
    } else if (priority === 'clean-ui') {
      reasons.push(`Clean, bloat-free ${phone.os.split('(')[0].trim()} with long-term software updates.`);
    } else {
      reasons.push(`All-round balance: ${phone.display.type} ${phone.display.refreshRate}, ${phone.battery.capacity}mAh, and ${phone.camera.rating}/10 camera.`);
    }

    return reasons.join(' ');
  }

  // --- FILTERING & SORTING LOGIC ---
  function getFilteredAndScoredPhones() {
    const currentBudget = getCurrentBudget();
    const database = window.PHONES_DATABASE || [];

    // Filter by Brand, RAM, Storage, and Search Query
    let list = database.filter(phone => {
      // Brand filter
      if (state.selectedBrand !== 'all' && phone.brand.toLowerCase() !== state.selectedBrand.toLowerCase()) {
        return false;
      }

      // Search Query
      if (state.searchQuery.trim() !== '') {
        const q = state.searchQuery.toLowerCase();
        const matchName = phone.name.toLowerCase().includes(q);
        const matchBrand = phone.brand.toLowerCase().includes(q);
        const matchProc = phone.processor.toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchProc) return false;
      }

      // RAM Filter (if strict variant match needed)
      if (state.selectedRam !== 'any') {
        const requiredRam = parseInt(state.selectedRam, 10);
        if (!phone.ram.some(r => r >= requiredRam)) return false;
      }

      // Storage Filter
      if (state.selectedStorage !== 'any') {
        const requiredStorage = parseInt(state.selectedStorage, 10);
        if (!phone.storage.some(s => s >= requiredStorage)) return false;
      }

      // BGMI FPS Filter
      if (state.selectedBgmiFps !== 'any') {
        const requiredFps = parseInt(state.selectedBgmiFps, 10);
        const phoneFps = phone.bgmiFpsNum || parseInt((phone.bgmiFps || '').split(' ')[0], 10) || 30;
        if (phoneFps < requiredFps) return false;
      }

      return true;
    });

    // Score each phone
    const scoredList = list.map(phone => {
      const score = calculateSamarScore(phone, currentBudget, state.selectedRam, state.selectedStorage, state.priority);
      return {
        ...phone,
        samarScore: score,
        verdict: getSamarVerdict(phone, currentBudget, state.selectedRam, state.selectedStorage, state.priority)
      };
    }).filter(phone => phone.samarScore > 0);

    // Apply Sorting
    scoredList.sort((a, b) => {
      const priceA = state.currency === 'USD' ? a.priceUSD : a.priceINR;
      const priceB = state.currency === 'USD' ? b.priceUSD : b.priceINR;

      if (state.sortBy === 'samar-score') {
        return b.samarScore - a.samarScore;
      } else if (state.sortBy === 'price-low') {
        return priceA - priceB;
      } else if (state.sortBy === 'price-high') {
        return priceB - priceA;
      } else if (state.sortBy === 'antutu') {
        return b.antutuScore - a.antutuScore;
      } else if (state.sortBy === 'rating') {
        return b.camera.rating - a.camera.rating;
      }
      return b.samarScore - a.samarScore;
    });

    return scoredList;
  }

  // --- BUDGET STRETCH ADVICE CALCULATION ---
  function checkBudgetStretchAdvice(currentBudget, rankedPhones) {
    const database = window.PHONES_DATABASE || [];
    const stretchThreshold = state.currency === 'USD' ? 60 : 5000;
    const maxStretchBudget = currentBudget + stretchThreshold;

    // Find phones slightly above budget that offer exceptional value
    const stretchCandidates = database.filter(phone => {
      const price = state.currency === 'USD' ? phone.priceUSD : phone.priceINR;
      return price > currentBudget && price <= maxStretchBudget;
    });

    if (stretchCandidates.length === 0) {
      el.stretchBanner.style.display = 'none';
      return;
    }

    // Pick candidate with highest raw Antutu or camera rating
    stretchCandidates.sort((a, b) => b.antutuScore - a.antutuScore);
    const bestStretch = stretchCandidates[0];
    const stretchPrice = state.currency === 'USD' ? bestStretch.priceUSD : bestStretch.priceINR;
    const extraNeeded = stretchPrice - currentBudget;

    el.stretchBanner.style.display = 'flex';
    el.stretchBannerContent.innerHTML = `
      <div class="stretch-text">
        <span class="stretch-icon">💡</span>
        <div>
          <strong>Samar's Budget Stretch Insight:</strong> Stretch your budget by only 
          <span style="color:var(--primary-glow); font-weight:800;">${formatPrice(extraNeeded, extraNeeded)}</span> 
          to unlock <strong>${bestStretch.name}</strong> (${bestStretch.processor.split('(')[0]}, ${Math.max(...bestStretch.ram)}GB RAM, ${bestStretch.battery.chargingWatt}W Fast Charge)!
        </div>
      </div>
      <button class="stretch-btn" id="applyStretchBtn">Upgrade Budget to ${formatPrice(stretchPrice, stretchPrice)}</button>
    `;

    document.getElementById('applyStretchBtn').addEventListener('click', () => {
      setCurrentBudget(stretchPrice);
    });
  }

  // --- RENDER MAIN UI & CARDS ---
  function renderAll() {
    const phones = getFilteredAndScoredPhones();
    const currentBudget = getCurrentBudget();

    el.resultsCount.textContent = phones.length;

    // Check stretch banner
    checkBudgetStretchAdvice(currentBudget, phones);

    if (phones.length === 0) {
      el.resultsGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3 class="empty-title">No Phones Found Under Exact Filter</h3>
          <p class="empty-desc">Try increasing your budget, choosing "Any" RAM/Storage, or clearing your brand filter.</p>
          <button class="btn-reset-filters" id="resetFiltersBtn">Reset All Filters</button>
        </div>
      `;
      document.getElementById('resetFiltersBtn')?.addEventListener('click', resetFilters);
      return;
    }

    let cardsHtml = '';
    phones.forEach((phone, index) => {
      const phonePrice = state.currency === 'USD' ? phone.priceUSD : phone.priceINR;
      const isTopPick = (index === 0 && state.sortBy === 'samar-score');
      const isInCompare = state.compareList.includes(phone.id);

      // Determine Badge
      let badgeHtml = '';
      if (isTopPick) {
        badgeHtml = `<span class="rank-badge badge-top">🏆 SAMAR'S #1 BEST PICK</span>`;
      } else if (phone.primaryTag === 'gaming' || phone.antutuScore >= 1600000) {
        badgeHtml = `<span class="rank-badge badge-gaming">⚡ GAMING BEAST</span>`;
      } else if (phone.primaryTag === 'camera' || phone.camera.rating >= 9.4) {
        badgeHtml = `<span class="rank-badge badge-camera">📸 CAMERA MASTER</span>`;
      } else if (phone.primaryTag === 'battery' || phone.battery.capacity >= 5500) {
        badgeHtml = `<span class="rank-badge badge-battery">🔋 BATTERY CHAMP</span>`;
      } else if (index <= 2) {
        badgeHtml = `<span class="rank-badge">🔥 TOP VALUE PICK</span>`;
      }

      // Budget Diff Tag
      let diffTagHtml = '';
      if (phonePrice < currentBudget) {
        const saved = currentBudget - phonePrice;
        diffTagHtml = `<span class="budget-diff-tag under">Saves ${formatPrice(saved, saved)}</span>`;
      } else if (phonePrice === currentBudget) {
        diffTagHtml = `<span class="budget-diff-tag exact">Exact Budget</span>`;
      } else {
        const over = phonePrice - currentBudget;
        diffTagHtml = `<span class="budget-diff-tag stretch">+${formatPrice(over, over)} Stretch</span>`;
      }

      const ramOptions = phone.ram.map(r => `${r}GB`).join(' / ');
      const storageOptions = phone.storage.map(s => s >= 1024 ? '1TB' : `${s}GB`).join(' / ');

      cardsHtml += `
        <div class="phone-card ${isTopPick ? 'top-pick-card' : ''}" data-id="${phone.id}">
          <div class="card-header-badge-row">
            ${badgeHtml}
            <span class="samar-score-badge" title="Samar Match Score based on your budget & specs">
              ★ ${phone.samarScore}% Match
            </span>
          </div>

          <div class="card-image-wrap">
            <img src="${phone.image}" alt="${phone.name}" class="phone-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80'">
          </div>

          <div class="card-body">
            <div class="card-brand">${phone.brand}</div>
            <h3 class="card-title">${phone.name}</h3>
            <p class="card-tagline">${phone.tagline}</p>

            <div class="price-container">
              <span class="current-price">${formatPrice(phone.priceINR, phone.priceUSD)}</span>
              ${diffTagHtml}
            </div>

            <div class="specs-mini-grid">
              <div class="spec-item" title="RAM & Storage Variants">
                <span class="spec-icon">💾</span>
                <span class="spec-val">${ramOptions} | ${storageOptions}</span>
              </div>
              <div class="spec-item" title="Processor">
                <span class="spec-icon">⚡</span>
                <span class="spec-val">${phone.processor.split('(')[0]}</span>
              </div>
              <div class="spec-item spec-gaming-highlight" title="BGMI Gaming Frame Rate Support">
                <span class="spec-icon">🎮</span>
                <span class="spec-val"><strong>${phone.bgmiFps || '60 FPS'}</strong></span>
              </div>
              <div class="spec-item" title="Display">
                <span class="spec-icon">📱</span>
                <span class="spec-val">${phone.display.size} ${phone.display.refreshRate} ${phone.display.type.split(' ')[0]}</span>
              </div>
              <div class="spec-item" title="Battery & Fast Charging">
                <span class="spec-icon">🔋</span>
                <span class="spec-val">${phone.battery.capacity}mAh • ${phone.battery.chargingWatt}W</span>
              </div>
            </div>

            <div class="samar-verdict-box">
              <strong>💡 Why Samar Recommends This:</strong>
              ${phone.verdict}
            </div>

            <div class="card-actions">
              <button class="btn-view-details" data-action="view-details" data-id="${phone.id}">View Full Specs</button>
              <button class="btn-compare-add ${isInCompare ? 'in-compare' : ''}" data-action="toggle-compare" data-id="${phone.id}">
                ${isInCompare ? '✓ Compared' : '+ Compare'}
              </button>
            </div>
          </div>
        </div>
      `;
    });

    el.resultsGrid.innerHTML = cardsHtml;
    attachCardListeners();
  }

  // --- LISTENERS FOR DYNAMIC CARD ACTIONS ---
  function attachCardListeners() {
    document.querySelectorAll('[data-action="view-details"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        openPhoneModal(id);
      });
    });

    document.querySelectorAll('[data-action="toggle-compare"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        toggleCompare(id);
      });
    });
  }

  // --- PHONE DETAIL MODAL ---
  function openPhoneModal(id) {
    const database = window.PHONES_DATABASE || [];
    const phone = database.find(p => p.id === id);
    if (!phone) return;

    const currentBudget = getCurrentBudget();
    const score = calculateSamarScore(phone, currentBudget, state.selectedRam, state.selectedStorage, state.priority);
    const verdict = getSamarVerdict(phone, currentBudget, state.selectedRam, state.selectedStorage, state.priority);

    const prosHtml = phone.pros.map(p => `<li>${p}</li>`).join('');
    const consHtml = phone.cons.map(c => `<li>${c}</li>`).join('');
    const badgesHtml = phone.specialBadges.map(b => `<span class="quick-pill active" style="margin-right:0.3rem;">${b}</span>`).join('');

    el.phoneDetailContent.innerHTML = `
      <div class="modal-phone-hero">
        <div class="modal-phone-img-wrap">
          <img src="${phone.image}" alt="${phone.name}" class="modal-phone-img" onerror="this.src='https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80'">
        </div>
        <div>
          <div style="font-size:0.85rem; color:var(--primary-glow); font-weight:700; text-transform:uppercase;">${phone.brand}</div>
          <h2 style="font-size:1.8rem; font-weight:900; margin-bottom:0.5rem;">${phone.name}</h2>
          <p style="color:var(--text-secondary); margin-bottom:1rem; font-size:0.95rem;">${phone.tagline}</p>
          <div style="margin-bottom:1rem;">${badgesHtml}</div>
          <div class="price-container">
            <span class="current-price" style="font-size:2rem;">${formatPrice(phone.priceINR, phone.priceUSD)}</span>
            <span class="samar-score-badge" style="font-size:1rem; padding:0.35rem 0.8rem;">
              Samar Match Score: ${score}%
            </span>
          </div>
        </div>
      </div>

      <div class="samar-verdict-box" style="font-size:0.9rem; padding:1rem; margin-bottom:1.5rem;">
        <strong style="font-size:1rem; margin-bottom:0.3rem;">🎯 Samar's Expert Analysis:</strong>
        ${verdict}
      </div>

      <h3 class="modal-spec-section-title">📊 Key Technical Specifications</h3>
      <table class="spec-table">
        <tbody>
          <tr>
            <td>Processor & Chipset</td>
            <td>${phone.processor} (Antutu Score: ~${phone.antutuScore.toLocaleString()})</td>
          </tr>
          <tr style="background: rgba(245, 158, 11, 0.08);">
            <td><strong>🎮 BGMI / PUBG Gaming FPS</strong></td>
            <td><strong style="color:var(--accent-amber); font-size:1.05rem;">${phone.bgmiFps || '60 FPS'}</strong> (Tested on Battlegrounds Mobile India)</td>
          </tr>
          <tr>
            <td>RAM Options</td>
            <td>${phone.ram.map(r => `${r} GB LPDDR5X`).join(', ')}</td>
          </tr>
          <tr>
            <td>Storage Options</td>
            <td>${phone.storage.map(s => s >= 1024 ? '1 TB UFS 4.0' : `${s} GB UFS 3.1/4.0`).join(', ')}</td>
          </tr>
          <tr>
            <td>Display Details</td>
            <td>${phone.display.size}, ${phone.display.type}, ${phone.display.resolution}, ${phone.display.refreshRate} Refresh Rate, ${phone.display.peakBrightness} Peak Brightness</td>
          </tr>
          <tr>
            <td>Rear Camera System</td>
            <td>${phone.camera.rear}</td>
          </tr>
          <tr>
            <td>Front Selfie Camera</td>
            <td>${phone.camera.front}</td>
          </tr>
          <tr>
            <td>Camera Features & Video</td>
            <td>${phone.camera.features} (Expert Rating: ${phone.camera.rating}/10)</td>
          </tr>
          <tr>
            <td>Battery & Charging</td>
            <td>${phone.battery.capacity} mAh Battery • ${phone.battery.chargingWatt}W Fast Charging ${phone.battery.wirelessCharging ? '• Wireless Charging Supported' : ''}</td>
          </tr>
          <tr>
            <td>Operating System & Support</td>
            <td>${phone.os}</td>
          </tr>
        </tbody>
      </table>

      <div class="pros-cons-grid">
        <div class="pro-box">
          <div class="pro-con-title" style="color:var(--accent-emerald);">✓ Top Advantages</div>
          <ul class="pro-con-list">${prosHtml}</ul>
        </div>
        <div class="con-box">
          <div class="pro-con-title" style="color:var(--accent-rose);">✕ Things to Keep in Mind</div>
          <ul class="pro-con-list">${consHtml}</ul>
        </div>
      </div>
    `;

    el.phoneDetailModal.classList.add('open');
  }

  // --- COMPARISON ENGINE ---
  function toggleCompare(id) {
    const index = state.compareList.indexOf(id);
    if (index > -1) {
      state.compareList.splice(index, 1);
    } else {
      if (state.compareList.length >= 3) {
        alert('You can compare up to 3 smartphones at a time. Please remove one to add another.');
        return;
      }
      state.compareList.push(id);
    }
    localStorage.setItem('samar_compare', JSON.stringify(state.compareList));
    updateCompareUI();
    renderAll();
  }

  function updateCompareUI() {
    const count = state.compareList.length;
    el.compareCountBadge.textContent = `${count}/3`;
    el.compareNavBadge.textContent = count;

    if (count > 0) {
      el.compareDrawer.classList.add('open');
    } else {
      el.compareDrawer.classList.remove('open');
    }

    const database = window.PHONES_DATABASE || [];
    let slotsHtml = '';

    for (let i = 0; i < 3; i++) {
      if (i < state.compareList.length) {
        const id = state.compareList[i];
        const phone = database.find(p => p.id === id);
        if (phone) {
          slotsHtml += `
            <div class="compare-slot filled">
              <span>📱 <strong>${phone.name}</strong></span>
              <button class="remove-slot-btn" data-id="${phone.id}" title="Remove">✕</button>
            </div>
          `;
        }
      } else {
        slotsHtml += `
          <div class="compare-slot">
            <span>+ Add phone (${i + 1})</span>
          </div>
        `;
      }
    }

    el.compareSlots.innerHTML = slotsHtml;

    el.compareSlots.querySelectorAll('.remove-slot-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCompare(btn.dataset.id);
      });
    });
  }

  function openCompareModal() {
    if (state.compareList.length < 2) {
      alert('Please select at least 2 smartphones to compare side-by-side.');
      return;
    }

    const database = window.PHONES_DATABASE || [];
    const phones = state.compareList.map(id => database.find(p => p.id === id)).filter(Boolean);

    let headerCols = phones.map(p => `
      <th style="min-width:240px; text-align:center;">
        <img src="${p.image}" alt="${p.name}" style="height:120px; object-fit:contain; margin-bottom:0.5rem;" onerror="this.src='https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80'">
        <div style="font-size:0.75rem; color:var(--primary-glow);">${p.brand}</div>
        <div style="font-size:1.1rem; font-weight:800;">${p.name}</div>
        <div style="font-size:1.2rem; font-weight:900; color:var(--text-primary); margin:0.3rem 0;">${formatPrice(p.priceINR, p.priceUSD)}</div>
      </th>
    `).join('');

    let rowsHtml = `
      <tr>
        <td><strong>Samar Match Score</strong></td>
        ${phones.map(p => `<td><strong style="color:var(--accent-emerald); font-size:1.1rem;">${calculateSamarScore(p, getCurrentBudget(), state.selectedRam, state.selectedStorage, state.priority)}%</strong></td>`).join('')}
      </tr>
      <tr>
        <td><strong>Processor</strong></td>
        ${phones.map(p => `<td>${p.processor}</td>`).join('')}
      </tr>
      <tr style="background: rgba(245, 158, 11, 0.08);">
        <td><strong>🎮 BGMI Gaming FPS</strong></td>
        ${phones.map(p => `<td><strong style="color:var(--accent-amber); font-size:1.05rem;">${p.bgmiFps || '60 FPS'}</strong></td>`).join('')}
      </tr>
      <tr>
        <td><strong>Antutu Benchmark Score</strong></td>
        ${phones.map(p => `<td><strong>~${p.antutuScore.toLocaleString()}</strong></td>`).join('')}
      </tr>
      <tr>
        <td><strong>RAM Variants</strong></td>
        ${phones.map(p => `<td>${p.ram.map(r => `${r} GB`).join(', ')}</td>`).join('')}
      </tr>
      <tr>
        <td><strong>Storage Options</strong></td>
        ${phones.map(p => `<td>${p.storage.map(s => s >= 1024 ? '1 TB' : `${s} GB`).join(', ')}</td>`).join('')}
      </tr>
      <tr>
        <td><strong>Display & Refresh Rate</strong></td>
        ${phones.map(p => `<td>${p.display.size}, ${p.display.type} (${p.display.refreshRate}, ${p.display.peakBrightness})</td>`).join('')}
      </tr>
      <tr>
        <td><strong>Rear Camera Setup</strong></td>
        ${phones.map(p => `<td>${p.camera.rear}</td>`).join('')}
      </tr>
      <tr>
        <td><strong>Front Camera</strong></td>
        ${phones.map(p => `<td>${p.camera.front}</td>`).join('')}
      </tr>
      <tr>
        <td><strong>Battery & Charging</strong></td>
        ${phones.map(p => `<td>${p.battery.capacity} mAh with ${p.battery.chargingWatt}W Fast Charging ${p.battery.wirelessCharging ? '+ Wireless' : ''}</td>`).join('')}
      </tr>
      <tr>
        <td><strong>Operating System & Policy</strong></td>
        ${phones.map(p => `<td>${p.os}</td>`).join('')}
      </tr>
    `;

    el.compareModalContent.innerHTML = `
      <h2 style="font-size:1.6rem; font-weight:900; margin-bottom:1rem;">⚖️ Head-to-Head Phone Comparison</h2>
      <div class="comparison-table-wrapper">
        <table class="compare-matrix-table">
          <thead>
            <tr>
              <th style="width:20%;">Feature</th>
              ${headerCols}
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    `;

    el.compareModal.classList.add('open');
  }

  // --- CONTROLS & INPUT UPDATES ---
  function updateBudgetUI() {
    const isUSD = state.currency === 'USD';
    const min = isUSD ? state.minBudgetUSD : state.minBudgetINR;
    const max = isUSD ? state.maxBudgetUSD : state.maxBudgetINR;
    const step = isUSD ? 10 : 500;
    const current = isUSD ? state.budgetUSD : state.budgetINR;

    el.budgetSlider.min = min;
    el.budgetSlider.max = max;
    el.budgetSlider.step = step;
    el.budgetSlider.value = current;

    el.budgetValueText.textContent = formatPrice(state.budgetINR, state.budgetUSD);
    el.budgetInputNumber.value = current;
    el.budgetInputNumber.min = min;
    el.budgetInputNumber.max = max;
    el.budgetInputNumber.step = step;

    // Update Slider Track Color Fill
    const percent = ((current - min) / (max - min)) * 100;
    el.budgetSlider.style.background = `linear-gradient(to right, #3b82f6 0%, #8b5cf6 ${percent}%, #1e293b ${percent}%, #1e293b 100%)`;

    updateQuickPillsActiveState(current);
  }

  function updateQuickPillsActiveState(current) {
    const pills = el.quickPillsContainer.querySelectorAll('.quick-pill');
    pills.forEach(pill => {
      const minP = parseInt(pill.dataset.min, 10);
      const maxP = parseInt(pill.dataset.max, 10);
      const targetVal = state.currency === 'USD' ? current * USD_EXCHANGE_RATE : current;
      if (targetVal >= minP && targetVal <= maxP) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });
  }

  function resetFilters() {
    state.selectedRam = 'any';
    state.selectedStorage = 'any';
    state.selectedBgmiFps = 'any';
    state.priority = 'all-rounder';
    state.selectedBrand = 'all';
    state.searchQuery = '';
    state.sortBy = 'samar-score';
    el.searchInput.value = '';
    el.prioritySelect.value = 'all-rounder';
    el.sortSelect.value = 'samar-score';

    // Reset RAM Chips
    el.ramSelector.querySelectorAll('.select-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.val === 'any');
    });

    // Reset Storage Chips
    el.storageSelector.querySelectorAll('.select-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.val === 'any');
    });

    // Reset BGMI FPS Chips
    if (el.bgmiFpsSelector) {
      el.bgmiFpsSelector.querySelectorAll('.select-chip').forEach(c => {
        c.classList.toggle('active', c.dataset.val === 'any');
      });
    }

    // Reset Brand Chips
    el.brandChipsContainer.querySelectorAll('.brand-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.brand === 'all');
    });

    setCurrentBudget(state.currency === 'USD' ? 450 : 35000);
  }

  function toggleCurrency() {
    state.currency = state.currency === 'INR' ? 'USD' : 'INR';
    localStorage.setItem('samar_currency', state.currency);
    el.currencyLabel.textContent = state.currency === 'INR' ? '₹ INR' : '$ USD';
    updateBudgetUI();
    renderAll();
    updateCompareUI();
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('samar_theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
    el.themeIcon.textContent = state.theme === 'dark' ? '🌙' : '☀️';
  }

  // --- INITIALIZE EVENT HANDLERS ---
  function initEventListeners() {
    // Budget Slider
    el.budgetSlider.addEventListener('input', (e) => {
      setCurrentBudget(parseInt(e.target.value, 10));
    });

    // Budget Direct Input
    el.budgetInputNumber.addEventListener('change', (e) => {
      const val = parseInt(e.target.value, 10);
      if (!isNaN(val)) setCurrentBudget(val);
    });

    // Quick Budget Pills
    el.quickPillsContainer.querySelectorAll('.quick-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const targetVal = parseInt(pill.dataset.target, 10);
        if (state.currency === 'USD') {
          setCurrentBudget(Math.round(targetVal / USD_EXCHANGE_RATE));
        } else {
          setCurrentBudget(targetVal);
        }
      });
    });

    // RAM Selector Chips
    el.ramSelector.querySelectorAll('.select-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        el.ramSelector.querySelectorAll('.select-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.selectedRam = chip.dataset.val;
        renderAll();
      });
    });

    // Storage Selector Chips
    el.storageSelector.querySelectorAll('.select-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        el.storageSelector.querySelectorAll('.select-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.selectedStorage = chip.dataset.val;
        renderAll();
      });
    });

    // BGMI FPS Selector Chips
    if (el.bgmiFpsSelector) {
      el.bgmiFpsSelector.querySelectorAll('.select-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          el.bgmiFpsSelector.querySelectorAll('.select-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          state.selectedBgmiFps = chip.dataset.val;
          renderAll();
        });
      });
    }

    // Priority Select
    el.prioritySelect.addEventListener('change', (e) => {
      state.priority = e.target.value;
      renderAll();
    });

    // Brand Filter Chips
    el.brandChipsContainer.querySelectorAll('.brand-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        el.brandChipsContainer.querySelectorAll('.brand-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.selectedBrand = chip.dataset.brand;
        renderAll();
      });
    });

    // Search Box
    el.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderAll();
    });

    // Sort Select
    el.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderAll();
    });

    // Currency & Theme Toggles
    el.currencyToggleBtn.addEventListener('click', toggleCurrency);
    el.themeToggleBtn.addEventListener('click', toggleTheme);

    // Comparison Actions
    el.launchCompareBtn.addEventListener('click', openCompareModal);
    el.openCompareNavBtn.addEventListener('click', () => {
      if (state.compareList.length > 0) openCompareModal();
      else alert('Add at least 2 phones to comparison using "+ Compare" on any phone card.');
    });
    el.clearCompareBtn.addEventListener('click', () => {
      state.compareList = [];
      localStorage.removeItem('samar_compare');
      updateCompareUI();
      renderAll();
    });

    // Modal Close buttons
    el.modalCloseBtn.addEventListener('click', () => el.phoneDetailModal.classList.remove('open'));
    el.phoneDetailModal.addEventListener('click', (e) => {
      if (e.target === el.phoneDetailModal) el.phoneDetailModal.classList.remove('open');
    });

    el.compareModalCloseBtn.addEventListener('click', () => el.compareModal.classList.remove('open'));
    el.compareModal.addEventListener('click', (e) => {
      if (e.target === el.compareModal) el.compareModal.classList.remove('open');
    });

    // ESC Key to close modals
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        el.phoneDetailModal.classList.remove('open');
        el.compareModal.classList.remove('open');
      }
    });
  }

  // --- INITIALIZATION ---
  function init() {
    document.documentElement.setAttribute('data-theme', state.theme);
    el.themeIcon.textContent = state.theme === 'dark' ? '🌙' : '☀️';
    el.currencyLabel.textContent = state.currency === 'INR' ? '₹ INR' : '$ USD';

    initEventListeners();
    updateBudgetUI();
    updateCompareUI();
    renderAll();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
