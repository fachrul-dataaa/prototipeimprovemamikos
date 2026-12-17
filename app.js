(function () {
  'use strict';

  var Data = window.MamikosData;

  function createInitialChatThreads() {
    return {
      'kos-melati': [
        {
          id: 'msg-1',
          sender: 'owner',
          text: 'Halo! Saya Ibu Siti Rahma, pemilik Kos Melati Eksklusif Rawamangun. Ada yang bisa dibantu terkait ketersediaan kamar atau fasilitas?',
          time: 'Baru saja'
        }
      ],
      'kos-cempaka': []
    };
  }

  var appState = {
    role: 'b2c', // 'b2c' | 'b2b'
    screen: 'search', // 'search' | 'detail' | 'checkout'
    selectedListingId: 'kos-melati',
    searchQuery: 'Rawamangun, Jakarta Timur',
    filters: {
      recentlyUpdated: false,
      lowestPrice: false,
      verifiedPhoto: false
    },
    detailTab: 'summary', // 'summary' | 'gallery' | 'faq' | 'owner'
    galleryCategory: 'all', // 'all' | 'kamar' | 'kamar_mandi' | 'lingkungan'
    openFaqIds: { curfew: true },
    includeParking: false,
    activeModal: null, // null | 'verifiedInfo' | 'chat' | 'paymentSuccess' | 'photoPreview'
    previewPhoto: null,
    b2b: {
      showReminderBanner: true,
      draftRooms: null,
      draftFaq: null,
      highlightQuickUpdate: false,
      lastSyncInfo: null,
      faqSyncSaved: false
    },
    chatThreads: createInitialChatThreads()
  };

  var appRoot = document.getElementById('app-root');
  var modalRoot = document.getElementById('modal-root');
  var toastRoot = document.getElementById('toast-root');
  var roleTabs = document.querySelectorAll('.role-tab');
  var resetDemoBtn = document.getElementById('btn-reset-demo');

  // ---------- Inline SVG Icons ----------
  var ICONS = {
    search:
      '<svg class="w-4 h-4 text-ink-secondary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    mapPin:
      '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    shieldCheck:
      '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    clock:
      '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    alertTriangle:
      '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    chevronLeft:
      '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevronDown:
      '<svg class="w-4 h-4 faq-chevron text-ink-secondary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    info:
      '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    checkCircle:
      '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    camera:
      '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    star:
      '<svg class="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    messageCircle:
      '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
    zap:
      '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    x:
      '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    send:
      '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    building:
      '<svg class="w-6 h-6 text-mamikos" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',
    bell:
      '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    minus:
      '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    plus:
      '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    arrowRight:
      '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
  };

  function syncB2BDraftFromStorage() {
    var melati = Data.getListingById('kos-melati');
    if (melati) {
      appState.b2b.draftRooms = melati.availableRooms;
      var faqMap = {};
      if (Array.isArray(melati.faq)) {
        melati.faq.forEach(function (entry) {
          faqMap[entry.id] = entry.answer;
        });
      }
      appState.b2b.draftFaq = faqMap;
    }
  }

  function commitMelatiFaq() {
    var melati = Data.getListingById('kos-melati');
    if (!melati || !Array.isArray(melati.faq)) return;
    var draft = appState.b2b.draftFaq || {};
    var updatedFaq = melati.faq.map(function (entry) {
      var nextAnswer = String(draft[entry.id] !== undefined ? draft[entry.id] : entry.answer).trim();
      return {
        id: entry.id,
        question: entry.question,
        answer: nextAnswer || entry.answer
      };
    });
    Data.updateListing('kos-melati', { faq: updatedFaq });
    var nextDraft = {};
    updatedFaq.forEach(function (entry) {
      nextDraft[entry.id] = entry.answer;
    });
    appState.b2b.draftFaq = nextDraft;
    appState.b2b.faqSyncSaved = true;
  }

  function commitMelatiAvailability(roomCount) {
    var clamped = Math.max(0, Math.min(10, parseInt(roomCount, 10) || 0));
    Data.updateListing('kos-melati', {
      availableRooms: clamped,
      daysAgo: 0,
      updatedLabel: 'Diperbarui baru saja',
      confirmedTimestamp: 'baru saja'
    });
    appState.b2b.draftRooms = clamped;
    appState.b2b.showReminderBanner = false;
    appState.b2b.highlightQuickUpdate = false;
    appState.b2b.lastSyncInfo = {
      availableRooms: clamped,
      updatedLabel: 'Diperbarui baru saja'
    };
  }

  // ---------- Toast Helper ----------
  var toastTimer = null;
  function showToast(message) {
    if (!toastRoot) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastRoot.innerHTML =
      '<div class="toast-enter pointer-events-auto bg-gray-900/95 text-white text-xs font-medium px-3.5 py-2.5 rounded-xl shadow-lg text-center max-w-[340px]">' +
      Data.escapeHtml(message) +
      '</div>';
    toastTimer = setTimeout(function () {
      toastRoot.innerHTML = '';
    }, 2800);
  }

  // ---------- Image Helper with Gradient Fallback ----------
  function renderPhotoBox(url, alt, gradient, extraClasses) {
    return (
      '<div class="img-fallback-wrap ' +
      (extraClasses || '') +
      '" style="background:' +
      gradient +
      ';">' +
      '<img src="' +
      Data.escapeHtml(url) +
      '" alt="' +
      Data.escapeHtml(alt) +
      '" loading="lazy" class="w-full h-full object-cover" onerror="this.style.opacity=0;" />' +
      '</div>'
    );
  }

  // ---------- Role Switcher UI Sync ----------
  function syncRoleControls() {
    roleTabs.forEach(function (btn) {
      var isActive = btn.getAttribute('data-role') === appState.role;
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) {
        btn.classList.add('bg-mamikos', 'text-white', 'shadow-sm');
        btn.classList.remove('text-ink-secondary', 'hover:text-ink-primary');
      } else {
        btn.classList.remove('bg-mamikos', 'text-white', 'shadow-sm');
        btn.classList.add('text-ink-secondary', 'hover:text-ink-primary');
      }
    });
  }

  // ---------- Filtering Logic (Search Screen) ----------
  function getFilteredListings() {
    var state = Data.getState();
    var query = appState.searchQuery.trim().toLowerCase();

    var items = state.listings.filter(function (item) {
      if (query) {
        var haystack = (
          item.name +
          ' ' +
          item.locationFull +
          ' ' +
          item.typeLabel
        ).toLowerCase();
        if (haystack.indexOf(query) === -1) {
          return false;
        }
      }
      if (appState.filters.recentlyUpdated && item.daysAgo > 7) {
        return false;
      }
      if (appState.filters.verifiedPhoto && !item.verified) {
        return false;
      }
      return true;
    });

    if (appState.filters.lowestPrice) {
      items = items.slice().sort(function (a, b) {
        return a.estimatedTotal - b.estimatedTotal;
      });
    }

    return items;
  }

  // ---------- Screen 1: Pencarian Kos (B2C) ----------
  function renderSearchScreen() {
    appRoot.innerHTML =
      '<div class="flex flex-col min-h-full bg-gray-50">' +
      '  <header class="sticky top-0 z-20 shrink-0 bg-white border-b border-gray-100 px-4 pt-4 pb-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">' +
      '    <div class="flex items-center justify-between mb-3">' +
      '      <div class="flex items-center gap-2">' +
      '        <div class="w-8 h-8 rounded-xl bg-mamikos flex items-center justify-center text-white font-extrabold text-base shadow-sm">m</div>' +
      '        <div>' +
      '          <span class="text-lg font-extrabold tracking-tight text-mamikos">mamikos</span>' +
      '          <span class="block text-[10px] font-medium text-ink-secondary -mt-1">Cari Kos Akurat &amp; Transparan</span>' +
      '        </div>' +
      '      </div>' +
      '      <span class="text-[11px] font-semibold text-mamikos-dark bg-mamikos-light px-2.5 py-1 rounded-full border border-emerald-200">Proyek Agile Kel. 6</span>' +
      '    </div>' +
      '    <div class="relative flex items-center bg-gray-100 rounded-xl px-3 py-2.5 border border-transparent focus-within:border-mamikos focus-within:bg-white transition-colors">' +
      '      ' +
      ICONS.search +
      '      <input id="search-input" type="text" value="' +
      Data.escapeHtml(appState.searchQuery) +
      '" placeholder="Cari nama kos atau lokasi (mis. Rawamangun)..." aria-label="Cari kos atau lokasi" class="w-full bg-transparent text-xs sm:text-sm font-medium text-ink-primary placeholder-gray-400 pl-2.5 pr-7 focus:outline-none" />' +
      '      <button id="btn-clear-search" type="button" aria-label="Hapus pencarian" class="absolute right-2.5 text-gray-400 hover:text-gray-600 p-0.5 ' +
      (appState.searchQuery ? '' : 'hidden') +
      '">' +
      ICONS.x +
      '</button>' +
      '    </div>' +
      '    <div id="filter-chips-bar" class="flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 pb-0.5"></div>' +
      '  </header>' +
      '  <section id="search-results-area" class="flex-1 px-4 py-3.5 space-y-3.5"></section>' +
      '</div>';

    renderFilterChips();
    renderSearchResults();
    bindSearchHeaderEvents();
  }

  function renderFilterChips() {
    var chipsBar = document.getElementById('filter-chips-bar');
    if (!chipsBar) return;

    var chips = [
      { key: 'recentlyUpdated', label: 'Baru Diperbarui' },
      { key: 'lowestPrice', label: 'Harga Terendah' },
      { key: 'verifiedPhoto', label: 'Foto Terverifikasi' }
    ];

    chipsBar.innerHTML = chips
      .map(function (chip) {
        var active = Boolean(appState.filters[chip.key]);
        return (
          '<button type="button" data-filter="' +
          chip.key +
          '" aria-pressed="' +
          (active ? 'true' : 'false') +
          '" class="filter-chip shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ' +
          (active
            ? 'bg-mamikos-light text-mamikos-dark border-mamikos shadow-xs'
            : 'bg-white text-ink-secondary border-gray-200 hover:border-gray-300') +
          '">' +
          (active
            ? '<span class="w-1.5 h-1.5 rounded-full bg-mamikos"></span>'
            : '') +
          '<span>' +
          chip.label +
          '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function renderSearchResults() {
    var container = document.getElementById('search-results-area');
    if (!container) return;

    var items = getFilteredListings();

    if (items.length === 0) {
      container.innerHTML =
        '<div class="bg-white rounded-2xl border border-gray-200 p-6 text-center space-y-3 mt-4">' +
        '  <div class="w-12 h-12 rounded-full bg-gray-100 mx-auto flex items-center justify-center text-gray-400">' +
        ICONS.search +
        '</div>' +
        '  <div>' +
        '    <h2 class="text-sm font-bold text-ink-primary">Kos tidak ditemukan</h2>' +
        '    <p class="text-xs text-ink-secondary mt-1">Tidak ada hasil untuk "' +
        Data.escapeHtml(appState.searchQuery || 'filter aktif') +
        '". Coba ubah kata kunci atau filter.</p>' +
        '  </div>' +
        '  <button id="btn-clear-all-filters" type="button" class="inline-flex items-center justify-center bg-mamikos hover:bg-mamikos-dark text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors">Reset Pencarian &amp; Filter</button>' +
        '</div>';

      var clearFiltersBtn = document.getElementById('btn-clear-all-filters');
      if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function () {
          appState.searchQuery = 'Rawamangun, Jakarta Timur';
          appState.filters.recentlyUpdated = false;
          appState.filters.lowestPrice = false;
          appState.filters.verifiedPhoto = false;
          renderSearchScreen();
        });
      }
      return;
    }

    var countHeader =
      '<div class="flex items-center justify-between text-xs text-ink-secondary">' +
      '  <span>Menampilkan <strong class="text-ink-primary">' +
      items.length +
      ' kos</strong> di sekitar area pilihan</span>' +
      (appState.filters.recentlyUpdated
        ? '<span class="text-mamikos-dark font-semibold">≤ 7 hari terakhir</span>'
        : '') +
      '</div>';

    var cardsHtml = items
      .map(function (item) {
        var isMelati = item.id === 'kos-melati';
        var roomBadgeClass =
          item.availableRooms > 0
            ? 'bg-mamikos-light text-mamikos-dark border-emerald-200'
            : 'bg-red-50 text-red-700 border-red-200';

        var verifiedOverlay = item.verified
          ? '<div class="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 bg-mamikos text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">' +
            ICONS.shieldCheck +
            '<span>Foto Terverifikasi • ' +
            Data.escapeHtml(item.verifiedDate) +
            '</span></div>'
          : '<div class="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 bg-gray-900/75 text-white text-[11px] font-medium px-2.5 py-1 rounded-full">' +
            '<span>Foto Belum Terverifikasi</span></div>';

        var roomBadgeText =
          item.availableRooms > 0
            ? 'Sisa ' + item.availableRooms + ' Kamar'
            : 'Kamar Penuh';

        var freshnessBlock = item.verified
          ? '<div class="flex flex-wrap items-center gap-2">' +
            '  <span class="inline-flex items-center text-[11px] font-bold px-2 py-0.5 rounded-md border ' +
            roomBadgeClass +
            '">' +
            roomBadgeText +
            '</span>' +
            '  <span class="inline-flex items-center gap-1 text-[11px] font-medium text-ink-secondary">' +
            ICONS.clock +
            '<span>' +
            Data.escapeHtml(item.updatedLabel) +
            '</span></span>' +
            '</div>'
          : '<div class="space-y-1.5">' +
            '  <span class="inline-flex items-center text-[11px] font-bold px-2 py-0.5 rounded-md border ' +
            (item.availableRooms > 0
              ? 'bg-gray-100 text-ink-primary border-gray-200'
              : 'bg-red-50 text-red-700 border-red-200') +
            '">' +
            roomBadgeText +
            '</span>' +
            '  <div class="flex items-start gap-2 bg-warn-bg text-warn border border-amber-200 rounded-xl px-2.5 py-2 text-[11px] font-semibold leading-snug">' +
            ICONS.alertTriangle +
            '    <span>' +
            Data.escapeHtml(item.updatedLabel) +
            '</span>' +
            '  </div>' +
            '</div>';

        return (
          '<article data-listing-id="' +
          item.id +
          '" tabindex="0" role="button" aria-label="Lihat detail ' +
          Data.escapeHtml(item.name) +
          '" class="listing-card group bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-xs hover:shadow-md hover:border-mamikos/50 transition-all cursor-pointer">' +
          '  <div class="relative h-44">' +
          renderPhotoBox(item.heroUrl, item.name, item.heroGradient, 'w-full h-full') +
          verifiedOverlay +
          '    <span class="absolute bottom-2.5 right-2.5 z-10 bg-white/95 backdrop-blur-xs text-ink-primary text-[11px] font-semibold px-2 py-0.5 rounded-md shadow-xs">' +
          Data.escapeHtml(item.typeLabel) +
          '</span>' +
          '  </div>' +
          '  <div class="p-3.5 space-y-2.5">' +
          freshnessBlock +
          '    <div>' +
          '      <h2 class="text-[15px] font-bold text-ink-primary group-hover:text-mamikos-dark transition-colors leading-snug">' +
          Data.escapeHtml(item.name) +
          '</h2>' +
          '      <p class="flex items-center gap-1 text-xs text-ink-secondary mt-0.5">' +
          ICONS.mapPin +
          '<span>' +
          Data.escapeHtml(item.locationFull) +
          '</span></p>' +
          '    </div>' +
          '    <div class="pt-2 border-t border-gray-100 flex items-end justify-between gap-2">' +
          '      <div class="space-y-1">' +
          '        <div class="flex flex-wrap items-center gap-1.5">' +
          '          <span class="text-xs font-medium text-ink-secondary">' +
          Data.formatRupiah(item.basePrice) +
          '/bln</span>' +
          '          <span class="text-[10px] font-semibold bg-warn-bg text-warn px-1.5 py-0.5 rounded-md border border-amber-200/80">Belum Termasuk Listrik</span>' +
          '        </div>' +
          '        <p class="text-sm font-extrabold text-ink-primary">Estimasi Total: <span class="text-mamikos-dark">' +
          Data.formatRupiah(item.estimatedTotal) +
          '/bln</span></p>' +
          '      </div>' +
          (isMelati
            ? '<span class="shrink-0 text-[11px] font-bold text-mamikos bg-mamikos-light px-2.5 py-1.5 rounded-lg">Lihat Detail</span>'
            : '<span class="shrink-0 text-[11px] font-semibold text-ink-secondary bg-gray-100 px-2.5 py-1.5 rounded-lg">Lihat Detail</span>') +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');

    container.innerHTML = countHeader + cardsHtml;

    container.querySelectorAll('.listing-card').forEach(function (card) {
      function openCard() {
        var id = card.getAttribute('data-listing-id');
        if (id) {
          appState.selectedListingId = id;
          appState.screen = 'detail';
          appState.detailTab = 'summary';
          render();
          appRoot.scrollTop = 0;
        }
      }
      card.addEventListener('click', openCard);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCard();
        }
      });
    });
  }

  function bindSearchHeaderEvents() {
    var searchInput = document.getElementById('search-input');
    var clearBtn = document.getElementById('btn-clear-search');
    var chipsBar = document.getElementById('filter-chips-bar');

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        appState.searchQuery = e.target.value;
        if (clearBtn) {
          clearBtn.classList.toggle('hidden', !appState.searchQuery);
        }
        renderSearchResults();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        appState.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        clearBtn.classList.add('hidden');
        renderSearchResults();
      });
    }

    if (chipsBar) {
      chipsBar.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-chip');
        if (!btn) return;
        var key = btn.getAttribute('data-filter');
        appState.filters[key] = !appState.filters[key];
        renderFilterChips();
        renderSearchResults();
      });
    }
  }

  // ---------- Screen 2: Detail Kos (B2C) ----------
  function renderUnverifiedDetailScreen(item) {
    var isFull = item.availableRooms <= 0;
    var warningBoxHtml = isFull
      ? '<div class="bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 flex items-center gap-2 text-red-700">' +
        ICONS.alertTriangle +
        '  <p class="text-xs font-bold leading-snug">Kamar Penuh • Terakhir diperbarui ' +
        Data.escapeHtml(item.confirmedTimestamp) +
        '</p>' +
        '</div>'
      : '<div class="bg-[#FEF3C7] border border-amber-300 rounded-xl p-3 space-y-2.5 text-[#92400E]">' +
        '  <div class="flex items-start gap-2">' +
        ICONS.alertTriangle +
        '    <p class="text-xs font-semibold leading-relaxed">Sisa ' +
        item.availableRooms +
        ' Kamar • Diperbarui ' +
        Data.escapeHtml(item.confirmedTimestamp) +
        '. Data mungkin tidak akurat, harap konfirmasi ketersediaan ke pemilik terlebih dahulu.</p>' +
        '  </div>' +
        '  <div class="flex justify-end">' +
        '    <button id="btn-force-apply-rent" type="button" class="bg-white/90 hover:bg-white text-[#92400E] border border-amber-300 text-[11px] font-bold px-3 py-1.5 rounded-lg transition-colors shadow-2xs">Tetap Ajukan Sewa</button>' +
        '  </div>' +
        '</div>';

    var feeRowsHtml = item.mandatoryFees
      .map(function (fee) {
        return (
          '<div class="flex items-start justify-between py-2 border-b border-gray-100 last:border-b-0">' +
          '  <div>' +
          '    <p class="text-xs font-semibold text-ink-primary">' +
          Data.escapeHtml(fee.label) +
          '</p>' +
          '    <p class="text-[11px] text-ink-secondary">' +
          Data.escapeHtml(fee.note) +
          '</p>' +
          '  </div>' +
          '  <span class="text-xs font-bold text-ink-primary">' +
          Data.formatRupiah(fee.amount) +
          '/bln</span>' +
          '</div>'
        );
      })
      .join('');

    var facilitiesHtml = item.facilities
      .map(function (f) {
        return (
          '<span class="text-[11px] font-medium bg-white border border-gray-200 text-ink-primary px-2.5 py-1 rounded-lg">' +
          Data.escapeHtml(f) +
          '</span>'
        );
      })
      .join('');

    var owner = item.owner;

    appRoot.innerHTML =
      '<div class="flex flex-col min-h-full bg-white">' +
      '  <!-- Sticky Detail Header (Unverified) -->' +
      '  <header class="sticky top-0 z-20 shrink-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-3 py-2.5 flex items-center justify-between gap-2">' +
      '    <div class="flex items-center gap-2 min-w-0">' +
      '      <button id="btn-back-search" type="button" aria-label="Kembali ke pencarian" class="p-1.5 -ml-1 rounded-xl text-ink-primary hover:bg-gray-100 transition-colors shrink-0">' +
      ICONS.chevronLeft +
      '</button>' +
      '      <h1 class="text-sm font-bold text-ink-primary truncate">' +
      Data.escapeHtml(item.name) +
      '</h1>' +
      '    </div>' +
      '    <span class="shrink-0 inline-flex items-center bg-gray-100 text-gray-600 border border-gray-200 text-[10px] font-bold px-2.5 py-1 rounded-full">Foto Belum Terverifikasi</span>' +
      '  </header>' +
      '  <!-- Hero Photo -->' +
      '  <div class="relative h-52 shrink-0 bg-gray-100">' +
      renderPhotoBox(item.heroUrl, item.name, item.heroGradient, 'w-full h-full') +
      '    <span class="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-gray-900/75 text-white text-xs font-medium px-3 py-1.5 rounded-xl">' +
      ICONS.camera +
      '      <span>1 Foto • Belum diverifikasi</span>' +
      '    </span>' +
      '  </div>' +
      '  <!-- Title, Location & Yellow Warning Availability Box -->' +
      '  <div class="px-4 pt-3.5 pb-3 space-y-3 shrink-0 border-b border-gray-100">' +
      '    <div>' +
      '      <span class="inline-block text-[11px] font-semibold text-ink-secondary bg-gray-100 px-2 py-0.5 rounded-md mb-1">' +
      Data.escapeHtml(item.typeLabel) +
      '</span>' +
      '      <h2 class="text-base font-extrabold text-ink-primary leading-snug">' +
      Data.escapeHtml(item.name) +
      '</h2>' +
      '      <p class="flex items-center gap-1 text-xs text-ink-secondary mt-1">' +
      ICONS.mapPin +
      '<span>' +
      Data.escapeHtml(item.locationFull) +
      '</span></p>' +
      '    </div>' +
      warningBoxHtml +
      '  </div>' +
      '  <!-- Simplified Unverified Body -->' +
      '  <div class="flex-1 px-4 py-4 pb-6 bg-gray-50/70 space-y-4">' +
      '    <div class="bg-white rounded-2xl border border-gray-200 p-3.5">' +
      '      <div class="flex items-center justify-between mb-2">' +
      '        <h3 class="text-xs font-extrabold uppercase tracking-wide text-ink-primary">Rincian Biaya Sederhana</h3>' +
      '        <span class="text-[10px] font-semibold bg-warn-bg text-warn px-2 py-0.5 rounded-full">Perlu Konfirmasi</span>' +
      '      </div>' +
      '      <div>' +
      feeRowsHtml +
      '</div>' +
      '      <div class="mt-2 pt-2.5 border-t border-dashed border-gray-200 flex items-center justify-between">' +
      '        <span class="text-xs font-bold text-ink-primary">Estimasi Total</span>' +
      '        <span class="text-sm font-extrabold text-ink-primary">' +
      Data.formatRupiah(item.estimatedTotal) +
      '/bln</span>' +
      '      </div>' +
      '      <p class="text-[11px] text-ink-secondary mt-2 leading-relaxed">Biaya opsional, ketentuan deposit, serta aturan kos terperinci belum dilengkapi oleh pemilik.</p>' +
      '    </div>' +
      '    <div>' +
      '      <h3 class="text-xs font-bold text-ink-primary mb-2">Fasilitas Dasar</h3>' +
      '      <div class="flex flex-wrap gap-1.5">' +
      facilitiesHtml +
      '</div>' +
      '    </div>' +
      '    <div class="bg-white rounded-2xl border border-gray-200 p-3.5 space-y-3">' +
      '      <div class="flex items-center gap-3">' +
      '        <div class="w-10 h-10 rounded-full bg-gray-200 text-ink-primary font-extrabold text-xs flex items-center justify-center shrink-0">' +
      Data.escapeHtml(owner.initials) +
      '</div>' +
      '        <div class="min-w-0">' +
      '          <div class="flex flex-wrap items-center gap-1.5">' +
      '            <h3 class="text-xs font-extrabold text-ink-primary">' +
      Data.escapeHtml(owner.name) +
      '</h3>' +
      '            <span class="text-[10px] font-semibold bg-gray-100 text-ink-secondary px-2 py-0.5 rounded-full">' +
      Data.escapeHtml(owner.badge) +
      '</span>' +
      '          </div>' +
      '          <p class="text-[11px] text-ink-secondary mt-0.5">' +
      Data.escapeHtml(owner.responseBadge) +
      '</p>' +
      '        </div>' +
      '      </div>' +
      '      <div class="grid grid-cols-3 gap-2 pt-2.5 border-t border-gray-100 text-center">' +
      '        <div class="bg-gray-50 rounded-xl p-2">' +
      '          <span class="block text-xs font-extrabold text-ink-primary">' +
      Data.escapeHtml(owner.replyRate) +
      '</span>' +
      '          <span class="block text-[10px] text-ink-secondary">Balas Chat</span>' +
      '        </div>' +
      '        <div class="bg-gray-50 rounded-xl p-2">' +
      '          <span class="block text-xs font-extrabold text-ink-primary">' +
      Data.escapeHtml(owner.lastActive) +
      '</span>' +
      '          <span class="block text-[10px] text-ink-secondary">Terakhir Aktif</span>' +
      '        </div>' +
      '        <div class="bg-gray-50 rounded-xl p-2">' +
      '          <span class="inline-flex items-center justify-center gap-1 text-xs font-extrabold text-ink-primary">' +
      ICONS.star +
      Data.escapeHtml(owner.rating) +
      '</span>' +
      '          <span class="block text-[10px] text-ink-secondary">' +
      owner.reviewCount +
      ' ulasan</span>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <p class="text-[11px] text-ink-secondary bg-white border border-gray-200 rounded-xl p-3 leading-relaxed">Galeri foto terkategori dan daftar FAQ belum tersedia karena properti ini belum melalui proses verifikasi terbaru Mamikos.</p>' +
      '  </div>' +
      '  <!-- Sticky Bottom Bar -->' +
      '  <footer class="sticky bottom-0 z-20 shrink-0 bg-white border-t border-gray-200 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">' +
      '    <div class="shrink-0">' +
      '      <span class="block text-[11px] font-medium text-ink-secondary">Estimasi Total</span>' +
      '      <span class="text-sm font-extrabold text-ink-primary">' +
      Data.formatRupiah(item.estimatedTotal) +
      '<span class="text-[11px] font-medium text-ink-secondary">/bln</span></span>' +
      '    </div>' +
      '    <button id="btn-confirm-owner-first" type="button" class="flex-1 bg-[#FEF3C7] hover:bg-amber-200 text-[#92400E] border-2 border-[#D97706] font-bold text-xs sm:text-sm py-3 px-3 rounded-xl shadow-xs transition-colors">Konfirmasi ke Pemilik Dulu</button>' +
      '  </footer>' +
      '</div>';

    var backBtn = document.getElementById('btn-back-search');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        appState.screen = 'search';
        render();
        appRoot.scrollTop = 0;
      });
    }

    var forceApplyBtn = document.getElementById('btn-force-apply-rent');
    if (forceApplyBtn) {
      forceApplyBtn.addEventListener('click', function () {
        if (item.availableRooms <= 0) {
          showToast('Maaf, kamar kos saat ini sedang penuh.');
          return;
        }
        appState.screen = 'checkout';
        render();
        appRoot.scrollTop = 0;
      });
    }

    var confirmOwnerBtn = document.getElementById('btn-confirm-owner-first');
    if (confirmOwnerBtn) {
      confirmOwnerBtn.addEventListener('click', function () {
        var autoQuestion =
          'Halo pemilik Kos Cempaka, apakah kamar masih tersedia dan harganya masih Rp 1.350.000/bln?';
        var thread = appState.chatThreads[item.id] || [];
        var alreadySent = thread.some(function (m) {
          return m.text === autoQuestion;
        });
        if (!alreadySent) {
          thread.push({
            id: 'auto-' + Date.now(),
            sender: 'user',
            text: autoQuestion,
            time: 'Baru saja'
          });
        }
        appState.chatThreads[item.id] = thread;
        appState.activeModal = 'chat';
        renderModal();
      });
    }
  }

  function renderDetailScreen() {
    var item = Data.getListingById(appState.selectedListingId);
    if (!item) {
      appState.screen = 'search';
      renderSearchScreen();
      return;
    }

    if (!item.verified) {
      renderUnverifiedDetailScreen(item);
      return;
    }

    var tabs = [
      { id: 'summary', label: 'Ringkasan & Biaya' },
      { id: 'gallery', label: 'Galeri Foto' },
      { id: 'faq', label: 'FAQ' },
      { id: 'owner', label: 'Pemilik' }
    ];

    var tabsHtml = tabs
      .map(function (t) {
        var active = appState.detailTab === t.id;
        return (
          '<button type="button" role="tab" aria-selected="' +
          (active ? 'true' : 'false') +
          '" data-detail-tab="' +
          t.id +
          '" class="detail-tab shrink-0 text-[11px] sm:text-xs font-bold py-2.5 px-2 border-b-2 transition-colors whitespace-nowrap ' +
          (active
            ? 'border-mamikos text-mamikos-dark'
            : 'border-transparent text-ink-secondary hover:text-ink-primary') +
          '">' +
          t.label +
          '</button>'
        );
      })
      .join('');

    var isFull = item.availableRooms <= 0;
    var availabilityBoxHtml = isFull
      ? '<div class="bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 flex items-center gap-2 text-red-700">' +
        ICONS.alertTriangle +
        '  <p class="text-xs font-bold leading-snug">Kamar Penuh • Terakhir dikonfirmasi pemilik ' +
        Data.escapeHtml(item.confirmedTimestamp) +
        '</p>' +
        '</div>'
      : '<div class="bg-mamikos-light border border-emerald-200 rounded-xl px-3 py-2.5 flex items-center gap-2 text-mamikos-dark">' +
        ICONS.checkCircle +
        '  <p class="text-xs font-bold leading-snug">Tersedia ' +
        item.availableRooms +
        ' Kamar • Terakhir dikonfirmasi pemilik ' +
        Data.escapeHtml(item.confirmedTimestamp) +
        '</p>' +
        '</div>';

    var applyButtonHtml = isFull
      ? '<button id="btn-apply-rent" type="button" disabled class="flex-1 bg-gray-300 text-gray-500 font-bold text-sm py-3 px-4 rounded-xl cursor-not-allowed">Kamar Penuh</button>'
      : '<button id="btn-apply-rent" type="button" class="flex-1 bg-mamikos hover:bg-mamikos-dark text-white font-bold text-sm py-3 px-4 rounded-xl shadow-sm transition-colors">Ajukan Sewa</button>';

    appRoot.innerHTML =
      '<div class="flex flex-col min-h-full bg-white">' +
      '  <!-- Sticky Detail Header -->' +
      '  <header class="sticky top-0 z-20 shrink-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-3 py-2.5 flex items-center justify-between gap-2">' +
      '    <div class="flex items-center gap-2 min-w-0">' +
      '      <button id="btn-back-search" type="button" aria-label="Kembali ke pencarian" class="p-1.5 -ml-1 rounded-xl text-ink-primary hover:bg-gray-100 transition-colors shrink-0">' +
      ICONS.chevronLeft +
      '</button>' +
      '      <h1 class="text-sm font-bold text-ink-primary truncate">' +
      Data.escapeHtml(item.name) +
      '</h1>' +
      '    </div>' +
      '    <button id="btn-verified-info" type="button" class="shrink-0 inline-flex items-center gap-1 bg-mamikos-light text-mamikos-dark border border-emerald-200 hover:bg-emerald-100/80 text-[10px] font-bold px-2 py-1 rounded-full transition-colors">' +
      ICONS.shieldCheck +
      '      <span>Foto Terverifikasi • ' +
      Data.escapeHtml(item.verifiedDate) +
      '</span>' +
      ICONS.info +
      '    </button>' +
      '  </header>' +
      '  <!-- Hero Photo -->' +
      '  <div class="relative h-52 shrink-0 bg-gray-100">' +
      renderPhotoBox(item.heroUrl, item.name, item.heroGradient, 'w-full h-full') +
      '    <button id="btn-jump-gallery" type="button" class="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-gray-900/75 hover:bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl backdrop-blur-xs transition-colors">' +
      ICONS.camera +
      '      <span>Lihat ' +
      item.gallery.length +
      ' Foto</span>' +
      '    </button>' +
      '  </div>' +
      '  <!-- Title, Location & Prominent Availability Box -->' +
      '  <div class="px-4 pt-3.5 pb-2 space-y-3 shrink-0">' +
      '    <div>' +
      '      <span class="inline-block text-[11px] font-semibold text-mamikos-dark bg-mamikos-light px-2 py-0.5 rounded-md mb-1">' +
      Data.escapeHtml(item.typeLabel) +
      '</span>' +
      '      <h2 class="text-base font-extrabold text-ink-primary leading-snug">' +
      Data.escapeHtml(item.name) +
      '</h2>' +
      '      <p class="flex items-center gap-1 text-xs text-ink-secondary mt-1">' +
      ICONS.mapPin +
      '<span>' +
      Data.escapeHtml(item.locationFull) +
      '</span></p>' +
      '    </div>' +
      availabilityBoxHtml +
      '  </div>' +
      '  <!-- Sticky Sub-Tab Navigation -->' +
      '  <nav role="tablist" aria-label="Detail Informasi Kos" class="sticky top-[49px] z-10 shrink-0 bg-white border-b border-gray-200 px-2 flex items-center justify-between gap-1">' +
      tabsHtml +
      '  </nav>' +
      '  <!-- Tab Body -->' +
      '  <div id="detail-tab-content" class="flex-1 px-4 py-4 pb-6 bg-gray-50/70"></div>' +
      '  <!-- Sticky Bottom Bar -->' +
      '  <footer class="sticky bottom-0 z-20 shrink-0 bg-white border-t border-gray-200 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">' +
      '    <div>' +
      '      <span class="block text-[11px] font-medium text-ink-secondary">Estimasi Total</span>' +
      '      <span class="text-base font-extrabold text-ink-primary">' +
      Data.formatRupiah(item.estimatedTotal) +
      '<span class="text-xs font-medium text-ink-secondary">/bln</span></span>' +
      '    </div>' +
      applyButtonHtml +
      '  </footer>' +
      '</div>';

    renderDetailTabContent(item);
    bindDetailEvents(item);
  }

  function renderDetailTabContent(item) {
    var container = document.getElementById('detail-tab-content');
    if (!container) return;

    if (appState.detailTab === 'summary') {
      var mandatoryRows = item.mandatoryFees
        .map(function (fee) {
          return (
            '<div class="flex items-start justify-between py-2 border-b border-gray-100 last:border-b-0">' +
            '  <div>' +
            '    <p class="text-xs font-semibold text-ink-primary">' +
            Data.escapeHtml(fee.label) +
            '</p>' +
            '    <p class="text-[11px] text-ink-secondary">' +
            Data.escapeHtml(fee.note) +
            '</p>' +
            '  </div>' +
            '  <span class="text-xs font-bold text-ink-primary">' +
            Data.formatRupiah(fee.amount) +
            '</span>' +
            '</div>'
          );
        })
        .join('');

      var optionalRows = item.optionalFees
        .map(function (fee) {
          return (
            '<div class="flex items-start justify-between py-2 border-b border-gray-100">' +
            '  <div>' +
            '    <p class="text-xs font-semibold text-ink-primary">' +
            Data.escapeHtml(fee.label) +
            ' <span class="text-[10px] font-semibold bg-gray-100 text-ink-secondary px-1.5 py-0.5 rounded">Opsional</span></p>' +
            '    <p class="text-[11px] text-ink-secondary">' +
            Data.escapeHtml(fee.note) +
            '</p>' +
            '  </div>' +
            '  <span class="text-xs font-bold text-ink-primary">' +
            Data.formatRupiah(fee.amount) +
            fee.period +
            '</span>' +
            '</div>'
          );
        })
        .join('');

      var initialRows = item.initialFees
        .map(function (fee) {
          return (
            '<div class="flex items-start justify-between py-2">' +
            '  <div>' +
            '    <p class="text-xs font-semibold text-ink-primary">' +
            Data.escapeHtml(fee.label) +
            '</p>' +
            '    <p class="text-[11px] text-ink-secondary">' +
            Data.escapeHtml(fee.note) +
            '</p>' +
            '  </div>' +
            '  <span class="text-xs font-bold text-ink-primary">' +
            Data.formatRupiah(fee.amount) +
            '</span>' +
            '</div>'
          );
        })
        .join('');

      var facilitiesBadges = item.facilities
        .map(function (f) {
          return (
            '<span class="text-[11px] font-medium bg-white border border-gray-200 text-ink-primary px-2.5 py-1 rounded-lg">' +
            Data.escapeHtml(f) +
            '</span>'
          );
        })
        .join('');

      container.innerHTML =
        '<div class="space-y-4">' +
        '  <!-- Price Overview Card -->' +
        '  <div class="bg-white rounded-2xl border border-gray-200 p-3.5 space-y-2">' +
        '    <div class="flex items-center justify-between">' +
        '      <span class="text-xs text-ink-secondary">Harga Sewa Dasar</span>' +
        '      <span class="text-xs font-semibold text-ink-primary">' +
        Data.formatRupiah(item.basePrice) +
        '/bln</span>' +
        '    </div>' +
        '    <div class="flex items-center justify-between pt-2 border-t border-gray-100">' +
        '      <span class="text-xs font-bold text-ink-primary">Estimasi Total Bulanan</span>' +
        '      <span class="text-sm font-extrabold text-mamikos-dark">' +
        Data.formatRupiah(item.estimatedTotal) +
        '/bln</span>' +
        '    </div>' +
        '  </div>' +
        '  <!-- Block A: Biaya Wajib Bulanan -->' +
        '  <div class="bg-white rounded-2xl border border-gray-200 p-3.5">' +
        '    <div class="flex items-center justify-between mb-2">' +
        '      <h3 class="text-xs font-extrabold uppercase tracking-wide text-ink-primary">(A) Biaya Wajib Bulanan</h3>' +
        '      <span class="text-[10px] font-semibold bg-mamikos-light text-mamikos-dark px-2 py-0.5 rounded-full">Transparan</span>' +
        '    </div>' +
        '    <div>' +
        mandatoryRows +
        '</div>' +
        '    <div class="mt-2 pt-2.5 border-t border-dashed border-gray-200 flex items-center justify-between">' +
        '      <span class="text-xs font-bold text-ink-primary">Subtotal Wajib</span>' +
        '      <span class="text-sm font-extrabold text-mamikos-dark">' +
        Data.formatRupiah(item.mandatorySubtotal) +
        '/bln</span>' +
        '    </div>' +
        '  </div>' +
        '  <!-- Block B: Biaya Opsional & Awal Masuk -->' +
        '  <div class="bg-white rounded-2xl border border-gray-200 p-3.5">' +
        '    <h3 class="text-xs font-extrabold uppercase tracking-wide text-ink-primary mb-2">(B) Biaya Opsional &amp; Awal Masuk</h3>' +
        '    <div>' +
        optionalRows +
        initialRows +
        '</div>' +
        '  </div>' +
        '  <!-- Facilities -->' +
        '  <div>' +
        '    <h3 class="text-xs font-bold text-ink-primary mb-2">Fasilitas Utama</h3>' +
        '    <div class="flex flex-wrap gap-1.5">' +
        facilitiesBadges +
        '</div>' +
        '  </div>' +
        '</div>';
      return;
    }

    if (appState.detailTab === 'gallery') {
      var counts = {
        all: item.gallery.length,
        kamar: item.gallery.filter(function (g) {
          return g.category === 'kamar';
        }).length,
        kamar_mandi: item.gallery.filter(function (g) {
          return g.category === 'kamar_mandi';
        }).length,
        lingkungan: item.gallery.filter(function (g) {
          return g.category === 'lingkungan';
        }).length
      };

      var categories = [
        { id: 'all', label: 'Semua (' + counts.all + ')' },
        { id: 'kamar', label: 'Kamar (' + counts.kamar + ')' },
        { id: 'kamar_mandi', label: 'Kamar Mandi (' + counts.kamar_mandi + ')' },
        { id: 'lingkungan', label: 'Lingkungan Sekitar (' + counts.lingkungan + ')' }
      ];

      var filteredPhotos =
        appState.galleryCategory === 'all'
          ? item.gallery
          : item.gallery.filter(function (g) {
              return g.category === appState.galleryCategory;
            });

      var chipsHtml = categories
        .map(function (cat) {
          var active = appState.galleryCategory === cat.id;
          return (
            '<button type="button" data-gallery-cat="' +
            cat.id +
            '" class="gallery-cat-chip shrink-0 text-[11px] font-bold px-3 py-1.5 rounded-full border transition-colors ' +
            (active
              ? 'bg-mamikos text-white border-mamikos'
              : 'bg-white text-ink-secondary border-gray-200 hover:border-gray-300') +
            '">' +
            cat.label +
            '</button>'
          );
        })
        .join('');

      var gridHtml = filteredPhotos
        .map(function (photo) {
          return (
            '<button type="button" data-photo-id="' +
            photo.id +
            '" class="gallery-photo-card group text-left bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:border-mamikos transition-all">' +
            '  <div class="relative h-28">' +
            renderPhotoBox(photo.url, photo.label, photo.fallbackGradient, 'w-full h-full') +
            '    <span class="absolute top-1.5 left-1.5 z-10 bg-gray-900/70 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">' +
            Data.escapeHtml(photo.categoryLabel) +
            '</span>' +
            '  </div>' +
            '  <p class="p-2 text-[11px] font-semibold text-ink-primary leading-tight line-clamp-2">' +
            Data.escapeHtml(photo.label) +
            '</p>' +
            '</button>'
          );
        })
        .join('');

      container.innerHTML =
        '<div class="space-y-3">' +
        '  <div class="flex flex-wrap items-center gap-1.5 pb-1">' +
        chipsHtml +
        '</div>' +
        '  <div class="grid grid-cols-2 gap-2.5">' +
        gridHtml +
        '</div>' +
        '</div>';

      container.querySelectorAll('.gallery-cat-chip').forEach(function (btn) {
        btn.addEventListener('click', function () {
          appState.galleryCategory = btn.getAttribute('data-gallery-cat');
          renderDetailTabContent(item);
        });
      });

      container.querySelectorAll('.gallery-photo-card').forEach(function (card) {
        card.addEventListener('click', function () {
          var pid = card.getAttribute('data-photo-id');
          var found = item.gallery.find(function (p) {
            return p.id === pid;
          });
          if (found) {
            appState.previewPhoto = found;
            appState.activeModal = 'photoPreview';
            renderModal();
          }
        });
      });
      return;
    }

    if (appState.detailTab === 'faq') {
      var faqHtml = item.faq
        .map(function (entry) {
          var isOpen = Boolean(appState.openFaqIds[entry.id]);
          return (
            '<div class="faq-item bg-white rounded-2xl border border-gray-200 overflow-hidden" data-open="' +
            (isOpen ? 'true' : 'false') +
            '">' +
            '  <button type="button" data-faq-id="' +
            entry.id +
            '" aria-expanded="' +
            (isOpen ? 'true' : 'false') +
            '" class="faq-toggle w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left hover:bg-gray-50 transition-colors">' +
            '    <span class="text-xs font-bold text-ink-primary">' +
            Data.escapeHtml(entry.question) +
            '</span>' +
            ICONS.chevronDown +
            '  </button>' +
            '  <div class="' +
            (isOpen ? '' : 'hidden ') +
            'px-3.5 pb-3.5 pt-0.5 text-xs text-ink-secondary leading-relaxed border-t border-gray-100">' +
            Data.escapeHtml(entry.answer) +
            '  </div>' +
            '</div>'
          );
        })
        .join('');

      container.innerHTML =
        '<div class="space-y-2.5">' +
        '  <p class="text-[11px] font-medium text-ink-secondary mb-1">Informasi aturan &amp; ketentuan penting sebelum mengajukan sewa:</p>' +
        faqHtml +
        '</div>';

      container.querySelectorAll('.faq-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var fid = btn.getAttribute('data-faq-id');
          appState.openFaqIds[fid] = !appState.openFaqIds[fid];
          renderDetailTabContent(item);
        });
      });
      return;
    }

    if (appState.detailTab === 'owner') {
      var owner = item.owner;
      container.innerHTML =
        '<div class="bg-white rounded-2xl border border-gray-200 p-4 space-y-4">' +
        '  <div class="flex items-center gap-3">' +
        '    <div class="w-12 h-12 rounded-full bg-mamikos text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs">' +
        Data.escapeHtml(owner.initials) +
        '</div>' +
        '    <div class="min-w-0">' +
        '      <div class="flex flex-wrap items-center gap-1.5">' +
        '        <h3 class="text-sm font-extrabold text-ink-primary">' +
        Data.escapeHtml(owner.name) +
        '</h3>' +
        '        <span class="inline-flex items-center gap-1 text-[10px] font-bold bg-mamikos-light text-mamikos-dark px-2 py-0.5 rounded-full border border-emerald-200">' +
        ICONS.shieldCheck +
        '<span>' +
        Data.escapeHtml(owner.badge) +
        '</span></span>' +
        '      </div>' +
        '      <div class="mt-1.5 inline-flex items-center gap-1 bg-mamikos-light text-mamikos-dark text-[11px] font-bold px-2.5 py-1 rounded-lg">' +
        ICONS.zap +
        '        <span>' +
        Data.escapeHtml(owner.responseBadge) +
        '</span>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100 text-center">' +
        '    <div class="bg-gray-50 rounded-xl p-2">' +
        '      <span class="block text-sm font-extrabold text-ink-primary">' +
        Data.escapeHtml(owner.replyRate) +
        '</span>' +
        '      <span class="block text-[10px] text-ink-secondary">Tingkat Balas Chat</span>' +
        '    </div>' +
        '    <div class="bg-gray-50 rounded-xl p-2">' +
        '      <span class="block text-xs font-extrabold text-ink-primary leading-5">' +
        Data.escapeHtml(owner.lastActive) +
        '</span>' +
        '      <span class="block text-[10px] text-ink-secondary">Terakhir Aktif</span>' +
        '    </div>' +
        '    <div class="bg-gray-50 rounded-xl p-2">' +
        '      <span class="inline-flex items-center justify-center gap-1 text-sm font-extrabold text-ink-primary">' +
        ICONS.star +
        Data.escapeHtml(owner.rating) +
        '</span>' +
        '      <span class="block text-[10px] text-ink-secondary">' +
        owner.reviewCount +
        ' ulasan</span>' +
        '    </div>' +
        '  </div>' +
        '  <button id="btn-ask-owner" type="button" class="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-mamikos-light text-mamikos-dark border-2 border-mamikos font-bold text-xs py-2.5 px-4 rounded-xl transition-colors">' +
        ICONS.messageCircle +
        '    <span>Tanya Pemilik Kos</span>' +
        '  </button>' +
        '</div>';

      var askBtn = document.getElementById('btn-ask-owner');
      if (askBtn) {
        askBtn.addEventListener('click', function () {
          appState.activeModal = 'chat';
          renderModal();
        });
      }
    }
  }

  function bindDetailEvents(item) {
    var backBtn = document.getElementById('btn-back-search');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        appState.screen = 'search';
        render();
        appRoot.scrollTop = 0;
      });
    }

    var infoBtn = document.getElementById('btn-verified-info');
    if (infoBtn) {
      infoBtn.addEventListener('click', function () {
        appState.activeModal = 'verifiedInfo';
        renderModal();
      });
    }

    var jumpGalleryBtn = document.getElementById('btn-jump-gallery');
    if (jumpGalleryBtn) {
      jumpGalleryBtn.addEventListener('click', function () {
        appState.detailTab = 'gallery';
        renderDetailScreen();
      });
    }

    document.querySelectorAll('.detail-tab').forEach(function (tabBtn) {
      tabBtn.addEventListener('click', function () {
        appState.detailTab = tabBtn.getAttribute('data-detail-tab');
        renderDetailScreen();
      });
    });

    var applyBtn = document.getElementById('btn-apply-rent');
    if (applyBtn) {
      applyBtn.addEventListener('click', function () {
        if (item.availableRooms <= 0) {
          showToast('Maaf, kamar kos saat ini sedang penuh.');
          return;
        }
        appState.screen = 'checkout';
        render();
        appRoot.scrollTop = 0;
      });
    }
  }

  // ---------- Screen 3: Ringkasan Pengajuan Sewa (B2C) ----------
  function computeCheckoutTotals(item) {
    var hasParking = Array.isArray(item.optionalFees) && item.optionalFees.length > 0;
    var hasDeposit = Array.isArray(item.initialFees) && item.initialFees.length > 0;
    var parkingFee = hasParking && appState.includeParking ? item.optionalFees[0].amount : 0;
    var depositFee = hasDeposit ? item.initialFees[0].amount : 0;
    var nextMonthTotal = item.mandatorySubtotal + parkingFee;
    var firstMonthTotal = nextMonthTotal + depositFee;
    return {
      hasParking: hasParking,
      hasDeposit: hasDeposit,
      parkingFee: parkingFee,
      depositFee: depositFee,
      firstMonthTotal: firstMonthTotal,
      nextMonthTotal: nextMonthTotal
    };
  }

  function renderCheckoutScreen() {
    var item = Data.getListingById(appState.selectedListingId);
    if (!item) {
      appState.screen = 'search';
      renderSearchScreen();
      return;
    }
    if (item.availableRooms <= 0) {
      appState.screen = 'detail';
      renderDetailScreen();
      return;
    }

    var totals = computeCheckoutTotals(item);
    var feeSubtitle = item.mandatoryFees
      .map(function (f) {
        return f.label;
      })
      .join(' + ');

    var bannerHtml = item.verified
      ? '<div class="bg-mamikos-light border border-emerald-200 rounded-2xl p-3 flex items-start gap-2.5 text-mamikos-dark">' +
        ICONS.checkCircle +
        '  <p class="text-xs font-semibold leading-relaxed">Rincian biaya sudah sesuai — Informasi biaya konsisten dengan rincian pada halaman sebelumnya.</p>' +
        '</div>'
      : '<div class="bg-[#FEF3C7] border border-amber-300 rounded-2xl p-3 flex items-start gap-2.5 text-[#92400E]">' +
        ICONS.alertTriangle +
        '  <p class="text-xs font-semibold leading-relaxed">Data ketersediaan belum terverifikasi (18 hari lalu). Pastikan pemilik sudah mengonfirmasi ketersediaan dan harga final.</p>' +
        '</div>';

    var parkingSectionHtml = totals.hasParking
      ? '<label for="chk-parking" class="flex items-center justify-between gap-3 py-1 cursor-pointer select-none">' +
        '  <div class="flex items-center gap-2.5">' +
        '    <input id="chk-parking" type="checkbox" class="mamikos-checkbox" ' +
        (appState.includeParking ? 'checked' : '') +
        ' />' +
        '    <div>' +
        '      <span class="block text-xs font-semibold text-ink-primary">Parkir Motor (Opsional) +Rp 50.000</span>' +
        '      <span class="block text-[11px] text-ink-secondary">Tagihan bulanan jika membawa motor</span>' +
        '    </div>' +
        '  </div>' +
        '  <span id="parking-fee-display" class="text-xs font-bold ' +
        (appState.includeParking ? 'text-mamikos-dark' : 'text-ink-secondary') +
        '">' +
        (appState.includeParking ? '+Rp 50.000' : 'Rp 0') +
        '</span>' +
        '</label>'
      : '';

    var depositSectionHtml = totals.hasDeposit
      ? '<div class="flex items-center justify-between text-xs pt-2.5 border-t border-gray-100">' +
        '  <div>' +
        '    <p class="font-semibold text-ink-primary">Deposit Awal</p>' +
        '    <p class="text-[11px] text-ink-secondary">Sekali di awal, dikembalikan saat keluar</p>' +
        '  </div>' +
        '  <span class="font-bold text-ink-primary">' +
        Data.formatRupiah(totals.depositFee) +
        '</span>' +
        '</div>'
      : '';

    appRoot.innerHTML =
      '<div class="flex flex-col min-h-full bg-gray-50">' +
      '  <header class="sticky top-0 z-20 shrink-0 bg-white border-b border-gray-100 px-3 py-3 flex items-center gap-2">' +
      '    <button id="btn-back-detail" type="button" aria-label="Kembali ke detail kos" class="p-1.5 -ml-1 rounded-xl text-ink-primary hover:bg-gray-100 transition-colors">' +
      ICONS.chevronLeft +
      '</button>' +
      '    <h1 class="text-sm font-extrabold text-ink-primary">Ringkasan Pengajuan Sewa</h1>' +
      '  </header>' +
      '  <div class="flex-1 px-4 py-4 space-y-3.5">' +
      '    <!-- Property Summary -->' +
      '    <div class="bg-white rounded-2xl border border-gray-200 p-3 flex items-center gap-3">' +
      renderPhotoBox(item.heroUrl, item.name, item.heroGradient, 'w-16 h-16 rounded-xl shrink-0') +
      '      <div class="min-w-0">' +
      '        <span class="inline-block text-[10px] font-bold ' +
      (item.verified ? 'text-mamikos-dark bg-mamikos-light' : 'text-[#92400E] bg-[#FEF3C7]') +
      ' px-2 py-0.5 rounded">' +
      'Sisa ' +
      item.availableRooms +
      ' Kamar</span>' +
      '        <h2 class="text-xs font-extrabold text-ink-primary truncate mt-1">' +
      Data.escapeHtml(item.name) +
      '</h2>' +
      '        <p class="text-[11px] text-ink-secondary truncate">' +
      Data.escapeHtml(item.locationFull) +
      '</p>' +
      '      </div>' +
      '    </div>' +
      bannerHtml +
      '    <!-- Payment Breakdown -->' +
      '    <div class="bg-white rounded-2xl border border-gray-200 p-4 space-y-3">' +
      '      <h3 class="text-xs font-extrabold uppercase tracking-wide text-ink-primary">Rincian Pembayaran</h3>' +
      '      <div class="flex items-center justify-between text-xs ' +
      (totals.hasParking || totals.hasDeposit ? 'pb-2.5 border-b border-gray-100' : '') +
      '">' +
      '        <div>' +
      '          <p class="font-semibold text-ink-primary">Subtotal Wajib Bulanan</p>' +
      '          <p class="text-[11px] text-ink-secondary">' +
      Data.escapeHtml(feeSubtitle) +
      '</p>' +
      '        </div>' +
      '        <span class="font-bold text-ink-primary">' +
      Data.formatRupiah(item.mandatorySubtotal) +
      '</span>' +
      '      </div>' +
      parkingSectionHtml +
      depositSectionHtml +
      '    </div>' +
      '    <!-- Live Totals Card -->' +
      '    <div class="bg-white rounded-2xl border border-gray-200 p-4 space-y-2.5">' +
      '      <div class="flex items-center justify-between">' +
      '        <span class="text-xs font-bold text-ink-primary">Total Bayar Bulan Pertama</span>' +
      '        <span id="total-first-month" class="text-base font-extrabold text-mamikos-dark">' +
      Data.formatRupiah(totals.firstMonthTotal) +
      '</span>' +
      '      </div>' +
      '      <div class="flex items-center justify-between pt-2 border-t border-dashed border-gray-200">' +
      '        <span class="text-xs text-ink-secondary">Bulan Berikutnya</span>' +
      '        <span id="total-next-month" class="text-sm font-bold text-ink-primary">' +
      Data.formatRupiah(totals.nextMonthTotal) +
      '</span>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <!-- Sticky Checkout Bottom Bar -->' +
      '  <footer class="sticky bottom-0 z-20 bg-white border-t border-gray-200 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">' +
      '    <div>' +
      '      <span class="block text-[11px] font-medium text-ink-secondary">Total Bulan Pertama</span>' +
      '      <span id="footer-first-month" class="text-base font-extrabold text-mamikos-dark">' +
      Data.formatRupiah(totals.firstMonthTotal) +
      '</span>' +
      '    </div>' +
      '    <button id="btn-proceed-payment" type="button" class="flex-1 bg-mamikos hover:bg-mamikos-dark text-white font-bold text-sm py-3 px-4 rounded-xl shadow-sm transition-colors">Lanjut Pembayaran</button>' +
      '  </footer>' +
      '</div>';

    var backBtn = document.getElementById('btn-back-detail');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        appState.screen = 'detail';
        render();
        appRoot.scrollTop = 0;
      });
    }

    var chkParking = document.getElementById('chk-parking');
    if (chkParking) {
      chkParking.addEventListener('change', function (e) {
        appState.includeParking = Boolean(e.target.checked);
        var updated = computeCheckoutTotals(item);
        var firstEl = document.getElementById('total-first-month');
        var nextEl = document.getElementById('total-next-month');
        var footerEl = document.getElementById('footer-first-month');
        var parkingEl = document.getElementById('parking-fee-display');

        if (firstEl) firstEl.textContent = Data.formatRupiah(updated.firstMonthTotal);
        if (nextEl) nextEl.textContent = Data.formatRupiah(updated.nextMonthTotal);
        if (footerEl) footerEl.textContent = Data.formatRupiah(updated.firstMonthTotal);
        if (parkingEl) {
          parkingEl.textContent = appState.includeParking ? '+Rp 50.000' : 'Rp 0';
          parkingEl.className =
            'text-xs font-bold ' +
            (appState.includeParking ? 'text-mamikos-dark' : 'text-ink-secondary');
        }
      });
    }

    var payBtn = document.getElementById('btn-proceed-payment');
    if (payBtn) {
      payBtn.addEventListener('click', function () {
        appState.activeModal = 'paymentSuccess';
        renderModal();
      });
    }
  }

  // ---------- Mode Pemilik Kos / Mitra (B2B) ----------
  function renderB2BDashboard() {
    var melati = Data.getListingById('kos-melati');
    if (!melati) return;

    if (appState.b2b.draftRooms === null || appState.b2b.draftRooms === undefined) {
      appState.b2b.draftRooms = melati.availableRooms;
    }
    if (!appState.b2b.draftFaq) {
      var initialFaqMap = {};
      if (Array.isArray(melati.faq)) {
        melati.faq.forEach(function (entry) {
          initialFaqMap[entry.id] = entry.answer;
        });
      }
      appState.b2b.draftFaq = initialFaqMap;
    }

    var currentRooms = melati.availableRooms;
    var draftRooms = appState.b2b.draftRooms;
    var isCurrentFull = currentRooms <= 0;
    var isDraftFull = draftRooms <= 0;

    var reminderCardHtml = appState.b2b.showReminderBanner
      ? '<section id="b2b-reminder-card" aria-label="Notifikasi Pengingat 7 Hari" class="notif-enter bg-white rounded-2xl border border-gray-200/90 shadow-md p-3.5 space-y-2.5">' +
        '  <div class="flex items-center justify-between gap-2">' +
        '    <div class="flex items-center gap-1.5">' +
        '      <span class="w-5 h-5 rounded-md bg-mamikos text-white font-extrabold text-[11px] flex items-center justify-center shadow-xs">m</span>' +
        '      <span class="text-[11px] font-semibold text-ink-secondary">Mamikos Mitra • sekarang</span>' +
        '    </div>' +
        '    <span class="text-[10px] font-bold bg-warn-bg text-warn px-2 py-0.5 rounded-full">Pengingat 7 Hari</span>' +
        '  </div>' +
        '  <div class="space-y-1">' +
        '    <h2 class="text-xs font-extrabold text-ink-primary">Konfirmasi status kamar</h2>' +
        '    <p class="text-xs text-ink-secondary leading-relaxed">Halo Pemilik Kos Melati Rawamangun, sudah 7 hari status kamar belum dikonfirmasi. Apakah masih tersedia <strong class="text-ink-primary">' +
        currentRooms +
        '</strong> kamar?</p>' +
        '  </div>' +
        '  <div class="grid grid-cols-2 gap-2 pt-0.5">' +
        '    <button id="btn-notif-confirm" type="button" class="bg-mamikos hover:bg-mamikos-dark text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-colors">Ya, Masih ' +
        currentRooms +
        ' Kamar</button>' +
        '    <button id="btn-notif-edit" type="button" class="bg-gray-100 hover:bg-gray-200 text-ink-primary font-bold text-xs py-2.5 px-3 rounded-xl transition-colors">Ubah Jumlah Kamar</button>' +
        '  </div>' +
        '</section>'
      : '';

    var syncBoxHtml = '';
    if (appState.b2b.lastSyncInfo) {
      var syncRooms = appState.b2b.lastSyncInfo.availableRooms;
      var syncStatusText = syncRooms > 0 ? 'Sisa ' + syncRooms + ' Kamar' : 'Kamar Penuh';
      syncBoxHtml =
        '<div id="b2b-sync-box" class="bg-mamikos-light border border-emerald-200 rounded-xl p-3.5 space-y-2">' +
        '  <div class="flex items-start gap-2 text-mamikos-dark">' +
        ICONS.checkCircle +
        '    <p class="text-xs font-semibold leading-relaxed">Tersinkronisasi otomatis: Halaman pencari kos kini menampilkan <strong>' +
        Data.escapeHtml(syncStatusText) +
        ' • ' +
        Data.escapeHtml(appState.b2b.lastSyncInfo.updatedLabel) +
        '</strong></p>' +
        '  </div>' +
        '  <button id="btn-view-b2c-result" type="button" class="inline-flex items-center gap-1.5 text-xs font-extrabold text-mamikos-dark hover:text-mamikos underline underline-offset-2">' +
        '    <span>Lihat hasil di Mode Pencari Kos</span>' +
        ICONS.arrowRight +
        '  </button>' +
        '</div>';
    }

    appRoot.innerHTML =
      '<div class="flex flex-col min-h-full bg-gray-50">' +
      '  <!-- Sticky Header Dasbor Mitra -->' +
      '  <header class="sticky top-0 z-20 shrink-0 bg-white border-b border-gray-100 px-3.5 py-3 flex items-start justify-between gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">' +
      '    <div class="min-w-0">' +
      '      <div class="flex flex-wrap items-center gap-1.5">' +
      '        <h1 class="text-sm font-extrabold text-ink-primary">Dasbor Mitra</h1>' +
      '        <span class="inline-flex items-center gap-1 text-[10px] font-bold bg-mamikos-light text-mamikos-dark px-2 py-0.5 rounded-full border border-emerald-200">' +
      ICONS.shieldCheck +
      '<span>Ibu Siti Rahma</span>' +
      '        </span>' +
      '      </div>' +
      '      <p class="text-[11px] text-ink-secondary mt-0.5">Quick-Update ketersediaan kamar</p>' +
      '    </div>' +
      '    <button id="btn-simulate-notif" type="button" class="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold text-warn bg-warn-bg hover:bg-amber-200/70 border border-amber-200 px-2.5 py-1.5 rounded-xl transition-colors">' +
      ICONS.bell +
      '      <span>Simulasikan Notifikasi 7 Hari</span>' +
      '    </button>' +
      '  </header>' +
      '  <div class="flex-1 px-4 py-4 space-y-3.5">' +
      reminderCardHtml +
      '    <!-- Panel Quick-Update Ketersediaan Kamar -->' +
      '    <section id="quick-update-panel" tabindex="-1" aria-label="Panel Quick-Update Ketersediaan Kamar" class="bg-white rounded-2xl border border-gray-200 p-4 space-y-4 shadow-xs transition-all ' +
      (appState.b2b.highlightQuickUpdate ? 'quick-update-highlight' : '') +
      '">' +
      '      <!-- Property Info & Live Status -->' +
      '      <div class="flex items-center gap-3 pb-3 border-b border-gray-100">' +
      renderPhotoBox(melati.heroUrl, melati.name, melati.heroGradient, 'w-14 h-14 rounded-xl shrink-0') +
      '        <div class="min-w-0 flex-1">' +
      '          <h2 class="text-xs font-extrabold text-ink-primary truncate">' +
      Data.escapeHtml(melati.name) +
      '</h2>' +
      '          <p class="text-[11px] text-ink-secondary truncate mt-0.5">' +
      Data.escapeHtml(melati.locationFull) +
      '</p>' +
      '          <div class="flex flex-wrap items-center gap-1.5 mt-1.5">' +
      '            <span class="text-[10px] font-bold px-2 py-0.5 rounded-md border ' +
      (isCurrentFull
        ? 'bg-red-50 text-red-700 border-red-200'
        : 'bg-mamikos-light text-mamikos-dark border-emerald-200') +
      '">' +
      (isCurrentFull ? 'Kamar Penuh' : 'Sisa ' + currentRooms + ' Kamar') +
      '</span>' +
      '            <span class="text-[10px] font-medium text-ink-secondary">' +
      Data.escapeHtml(melati.updatedLabel) +
      '</span>' +
      '          </div>' +
      '        </div>' +
      '      </div>' +
      '      <!-- Center Stepper Control (0 - 10) -->' +
      '      <div class="py-1 text-center space-y-2">' +
      '        <p class="text-[11px] font-bold uppercase tracking-wide text-ink-secondary">Jumlah Kamar Tersedia</p>' +
      '        <div class="flex items-center justify-center gap-6 py-2">' +
      '          <button id="btn-room-minus" type="button" aria-label="Kurangi jumlah kamar" ' +
      (draftRooms <= 0 ? 'disabled ' : '') +
      'class="w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ' +
      (draftRooms <= 0
        ? 'border-gray-200 bg-gray-100 text-gray-300 cursor-not-allowed'
        : 'border-gray-300 bg-white text-ink-primary hover:border-mamikos hover:bg-mamikos-light hover:text-mamikos-dark active:scale-95') +
      '">' +
      ICONS.minus +
      '</button>' +
      '          <div class="min-w-[84px]">' +
      '            <span id="room-count-display" class="block text-4xl font-extrabold leading-none ' +
      (isDraftFull ? 'text-red-600' : 'text-ink-primary') +
      '">' +
      draftRooms +
      '</span>' +
      '            <span id="room-count-caption" class="block text-[11px] font-semibold mt-1 ' +
      (isDraftFull ? 'text-red-600' : 'text-ink-secondary') +
      '">' +
      (isDraftFull ? 'Kamar Penuh' : 'kamar tersedia') +
      '</span>' +
      '          </div>' +
      '          <button id="btn-room-plus" type="button" aria-label="Tambah jumlah kamar" ' +
      (draftRooms >= 10 ? 'disabled ' : '') +
      'class="w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ' +
      (draftRooms >= 10
        ? 'border-gray-200 bg-gray-100 text-gray-300 cursor-not-allowed'
        : 'border-gray-300 bg-white text-ink-primary hover:border-mamikos hover:bg-mamikos-light hover:text-mamikos-dark active:scale-95') +
      '">' +
      ICONS.plus +
      '</button>' +
      '        </div>' +
      '      </div>' +
      '      <!-- Save & Confirm Button -->' +
      '      <button id="btn-save-room-status" type="button" class="w-full bg-mamikos hover:bg-mamikos-dark text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow-sm transition-colors">Simpan &amp; Konfirmasi Status</button>' +
      syncBoxHtml +
      '    </section>' +
      '    <!-- Panel Kelola FAQ Aturan Kos (PBI-05) -->' +
      '    <section id="b2b-faq-panel" aria-label="Kelola FAQ Aturan Kos" class="bg-white rounded-2xl border border-gray-200 p-4 space-y-3.5 shadow-xs">' +
      '      <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-100">' +
      '        <h2 class="text-xs sm:text-sm font-extrabold text-ink-primary">Kelola FAQ Aturan Kos (PBI-05)</h2>' +
      '        <span class="shrink-0 text-[10px] font-bold bg-mamikos-light text-mamikos-dark px-2 py-0.5 rounded-full border border-emerald-200">Sinkron B2C</span>' +
      '      </div>' +
      '      <div class="space-y-3">' +
      (Array.isArray(melati.faq)
        ? melati.faq
            .map(function (entry) {
              var currentVal =
                appState.b2b.draftFaq && appState.b2b.draftFaq[entry.id] !== undefined
                  ? appState.b2b.draftFaq[entry.id]
                  : entry.answer;
              return (
                '<div class="space-y-1">' +
                '  <label for="faq-input-' +
                entry.id +
                '" class="block text-[11px] font-bold text-ink-primary">' +
                Data.escapeHtml(entry.question) +
                '</label>' +
                '  <textarea id="faq-input-' +
                entry.id +
                '" data-faq-id="' +
                entry.id +
                '" rows="2" class="b2b-faq-input w-full rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-mamikos px-3 py-2 text-xs text-ink-primary leading-relaxed resize-none focus:outline-none transition-colors">' +
                Data.escapeHtml(currentVal) +
                '</textarea>' +
                '</div>'
              );
            })
            .join('')
        : '') +
      '      </div>' +
      '      <button id="btn-save-faq" type="button" class="w-full bg-mamikos hover:bg-mamikos-dark text-white font-bold text-sm py-3 px-4 rounded-xl shadow-sm transition-colors">Simpan Perubahan FAQ</button>' +
      (appState.b2b.faqSyncSaved
        ? '<div id="b2b-faq-sync-box" class="bg-mamikos-light border border-emerald-200 rounded-xl p-3.5 space-y-2">' +
          '  <div class="flex items-start gap-2 text-mamikos-dark">' +
          ICONS.checkCircle +
          '    <p class="text-xs font-semibold leading-relaxed">FAQ berhasil diperbarui dan tersinkronisasi ke halaman Pencari Kos</p>' +
          '  </div>' +
          '  <button id="btn-view-b2c-faq" type="button" class="inline-flex items-center gap-1.5 text-xs font-extrabold text-mamikos-dark hover:text-mamikos underline underline-offset-2">' +
          '    <span>Cek Tab FAQ di Mode Pencari Kos</span>' +
          ICONS.arrowRight +
          '  </button>' +
          '</div>'
        : '') +
      '    </section>' +
      '  </div>' +
      '</div>';

    bindB2BEvents(melati);
  }

  function bindB2BEvents(melati) {
    var simulateBtn = document.getElementById('btn-simulate-notif');
    if (simulateBtn) {
      simulateBtn.addEventListener('click', function () {
        appState.b2b.showReminderBanner = true;
        appState.b2b.highlightQuickUpdate = false;
        renderB2BDashboard();
        appRoot.scrollTop = 0;
      });
    }

    var confirmNotifBtn = document.getElementById('btn-notif-confirm');
    if (confirmNotifBtn) {
      confirmNotifBtn.addEventListener('click', function () {
        commitMelatiAvailability(melati.availableRooms);
        renderB2BDashboard();
      });
    }

    var editNotifBtn = document.getElementById('btn-notif-edit');
    if (editNotifBtn) {
      editNotifBtn.addEventListener('click', function () {
        appState.b2b.showReminderBanner = false;
        appState.b2b.highlightQuickUpdate = true;
        renderB2BDashboard();
        var panel = document.getElementById('quick-update-panel');
        if (panel) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
          panel.focus({ preventScroll: true });
        }
        setTimeout(function () {
          appState.b2b.highlightQuickUpdate = false;
          var activePanel = document.getElementById('quick-update-panel');
          if (activePanel) {
            activePanel.classList.remove('quick-update-highlight');
          }
        }, 2200);
      });
    }

    var minusBtn = document.getElementById('btn-room-minus');
    if (minusBtn) {
      minusBtn.addEventListener('click', function () {
        if (appState.b2b.draftRooms > 0) {
          appState.b2b.draftRooms -= 1;
          appState.b2b.highlightQuickUpdate = false;
          renderB2BDashboard();
        }
      });
    }

    var plusBtn = document.getElementById('btn-room-plus');
    if (plusBtn) {
      plusBtn.addEventListener('click', function () {
        if (appState.b2b.draftRooms < 10) {
          appState.b2b.draftRooms += 1;
          appState.b2b.highlightQuickUpdate = false;
          renderB2BDashboard();
        }
      });
    }

    var saveBtn = document.getElementById('btn-save-room-status');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        commitMelatiAvailability(appState.b2b.draftRooms);
        renderB2BDashboard();
      });
    }

    var viewB2CBtn = document.getElementById('btn-view-b2c-result');
    if (viewB2CBtn) {
      viewB2CBtn.addEventListener('click', function () {
        appState.role = 'b2c';
        appState.screen = 'search';
        render();
        appRoot.scrollTop = 0;
      });
    }

    document.querySelectorAll('.b2b-faq-input').forEach(function (textarea) {
      textarea.addEventListener('input', function (e) {
        var fid = e.target.getAttribute('data-faq-id');
        if (!appState.b2b.draftFaq) {
          appState.b2b.draftFaq = {};
        }
        appState.b2b.draftFaq[fid] = e.target.value;
      });
    });

    var saveFaqBtn = document.getElementById('btn-save-faq');
    if (saveFaqBtn) {
      saveFaqBtn.addEventListener('click', function () {
        var prevScroll = appRoot.scrollTop;
        commitMelatiFaq();
        renderB2BDashboard();
        appRoot.scrollTop = prevScroll;
        var faqSyncBox = document.getElementById('b2b-faq-sync-box');
        if (faqSyncBox) {
          faqSyncBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }

    var viewB2CFaqBtn = document.getElementById('btn-view-b2c-faq');
    if (viewB2CFaqBtn) {
      viewB2CFaqBtn.addEventListener('click', function () {
        appState.role = 'b2c';
        appState.selectedListingId = 'kos-melati';
        appState.screen = 'detail';
        appState.detailTab = 'faq';
        appState.openFaqIds = {
          curfew: true,
          guests: true,
          parking: true,
          payment: true
        };
        render();
        var detailTabEl = document.getElementById('detail-tab-content');
        if (detailTabEl) {
          detailTabEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }

  // ---------- Scoped Modals & Bottom Sheets ----------
  function closeModal() {
    appState.activeModal = null;
    appState.previewPhoto = null;
    renderModal();
  }

  function renderModal() {
    if (!modalRoot) return;
    if (!appState.activeModal) {
      modalRoot.innerHTML = '';
      modalRoot.className = 'pointer-events-none absolute inset-0 z-40';
      return;
    }

    modalRoot.className = 'pointer-events-auto absolute inset-0 z-40';

    if (appState.activeModal === 'verifiedInfo') {
      modalRoot.innerHTML =
        '<div id="modal-backdrop" class="absolute inset-0 bg-gray-900/50 backdrop-blur-[1px] flex items-end justify-center">' +
        '  <div role="dialog" aria-modal="true" aria-labelledby="verified-modal-title" class="sheet-enter w-full bg-white rounded-t-3xl p-5 pb-6 space-y-4 shadow-2xl">' +
        '    <div class="w-10 h-1 bg-gray-300 rounded-full mx-auto -mt-1"></div>' +
        '    <div class="flex items-center justify-between gap-2">' +
        '      <div class="flex items-center gap-2">' +
        '        <span class="w-8 h-8 rounded-full bg-mamikos-light text-mamikos flex items-center justify-center">' +
        ICONS.shieldCheck +
        '</span>' +
        '        <h2 id="verified-modal-title" class="text-sm font-extrabold text-ink-primary">Tentang Foto Terverifikasi</h2>' +
        '      </div>' +
        '      <button id="btn-close-modal" type="button" aria-label="Tutup" class="p-1 text-gray-400 hover:text-gray-600 rounded-lg">' +
        ICONS.x +
        '</button>' +
        '    </div>' +
        '    <ul class="space-y-2.5 text-xs text-ink-primary leading-relaxed">' +
        '      <li class="flex items-start gap-2.5 bg-gray-50 p-2.5 rounded-xl">' +
        '        <span class="text-mamikos mt-0.5">' +
        ICONS.checkCircle +
        '</span>' +
        '        <span>Foto diperbarui maksimal <strong>6 bulan terakhir (Nov 2026)</strong> agar kondisi kamar selalu akurat.</span>' +
        '      </li>' +
        '      <li class="flex items-start gap-2.5 bg-gray-50 p-2.5 rounded-xl">' +
        '        <span class="text-mamikos mt-0.5">' +
        ICONS.checkCircle +
        '</span>' +
        '        <span>Mencakup <strong>kamar, kamar mandi, dan lingkungan sekitar</strong> secara utuh tanpa edit berlebihan.</span>' +
        '      </li>' +
        '      <li class="flex items-start gap-2.5 bg-gray-50 p-2.5 rounded-xl">' +
        '        <span class="text-mamikos mt-0.5">' +
        ICONS.checkCircle +
        '</span>' +
        '        <span>Telah <strong>diverifikasi sesuai standar Mamikos</strong> untuk menjaga kepercayaan pencari kos.</span>' +
        '      </li>' +
        '    </ul>' +
        '    <button id="btn-understand-verified" type="button" class="w-full bg-mamikos hover:bg-mamikos-dark text-white font-bold text-sm py-3 rounded-xl transition-colors">Mengerti</button>' +
        '  </div>' +
        '</div>';

      bindModalDismiss();
      var understandBtn = document.getElementById('btn-understand-verified');
      if (understandBtn) understandBtn.addEventListener('click', closeModal);
      return;
    }

    if (appState.activeModal === 'photoPreview' && appState.previewPhoto) {
      var photo = appState.previewPhoto;
      modalRoot.innerHTML =
        '<div id="modal-backdrop" class="absolute inset-0 bg-gray-900/80 flex items-center justify-center p-4">' +
        '  <div role="dialog" aria-modal="true" class="modal-enter w-full bg-white rounded-2xl overflow-hidden shadow-2xl">' +
        '    <div class="flex items-center justify-between px-3.5 py-2.5 border-b border-gray-100">' +
        '      <div>' +
        '        <span class="block text-[10px] font-bold text-mamikos-dark uppercase">' +
        Data.escapeHtml(photo.categoryLabel) +
        '</span>' +
        '        <p class="text-xs font-bold text-ink-primary">' +
        Data.escapeHtml(photo.label) +
        '</p>' +
        '      </div>' +
        '      <button id="btn-close-modal" type="button" aria-label="Tutup foto" class="p-1.5 text-gray-500 hover:text-gray-700 rounded-lg">' +
        ICONS.x +
        '</button>' +
        '    </div>' +
        '    <div class="h-72">' +
        renderPhotoBox(photo.url, photo.label, photo.fallbackGradient, 'w-full h-full') +
        '    </div>' +
        '  </div>' +
        '</div>';
      bindModalDismiss();
      return;
    }

    if (appState.activeModal === 'chat') {
      var item = Data.getListingById(appState.selectedListingId);
      var listingId = item ? item.id : 'kos-melati';
      var ownerName = item ? item.owner.name : 'Pemilik Kos';
      var ownerInitials = item ? item.owner.initials : 'SR';
      var ownerStatusText =
        item && item.verified
          ? 'Online • ' + item.owner.responseTime
          : 'Terakhir aktif ' +
            (item ? item.owner.lastActive : '3 hari lalu') +
            ' • ' +
            (item ? item.owner.responseTime : 'Biasanya membalas dalam 1 hari');
      var messages = appState.chatThreads[listingId] || [];

      var messagesHtml = messages
        .map(function (m) {
          var isUser = m.sender === 'user';
          return (
            '<div class="flex ' +
            (isUser ? 'justify-end' : 'justify-start') +
            '">' +
            '  <div class="max-w-[82%] rounded-2xl px-3 py-2 text-xs leading-relaxed ' +
            (isUser
              ? 'bg-mamikos text-white rounded-br-sm'
              : 'bg-gray-100 text-ink-primary rounded-bl-sm') +
            '">' +
            '    <p>' +
            Data.escapeHtml(m.text) +
            '</p>' +
            '    <span class="block text-[9px] mt-1 opacity-75 text-right">' +
            Data.escapeHtml(m.time) +
            '</span>' +
            '  </div>' +
            '</div>'
          );
        })
        .join('');

      var unverifiedChatNoteHtml =
        item && !item.verified
          ? '<p class="text-[11px] text-[#92400E] bg-[#FEF3C7] border border-amber-200 rounded-xl px-3 py-2 leading-snug">Pesan konfirmasi otomatis telah disiapkan untuk menanyakan ketersediaan &amp; harga terkini kepada pemilik.</p>'
          : '';

      var quickChipsHtml =
        item && !item.verified
          ? '<button type="button" data-quick-chat="Apakah ada biaya deposit awal atau tambahan?" class="quick-chat-btn shrink-0 text-[11px] font-medium bg-amber-50 text-[#92400E] px-2.5 py-1 rounded-full border border-amber-200">Tanya deposit</button>' +
            '<button type="button" data-quick-chat="Boleh survei lokasi kos besok?" class="quick-chat-btn shrink-0 text-[11px] font-medium bg-amber-50 text-[#92400E] px-2.5 py-1 rounded-full border border-amber-200">Jadwal survei</button>'
          : '<button type="button" data-quick-chat="Apakah 2 kamar masih tersedia?" class="quick-chat-btn shrink-0 text-[11px] font-medium bg-mamikos-light text-mamikos-dark px-2.5 py-1 rounded-full border border-emerald-200">Tanya ketersediaan</button>' +
            '<button type="button" data-quick-chat="Bisa survei kamar besok sore?" class="quick-chat-btn shrink-0 text-[11px] font-medium bg-mamikos-light text-mamikos-dark px-2.5 py-1 rounded-full border border-emerald-200">Jadwal survei</button>';

      modalRoot.innerHTML =
        '<div id="modal-backdrop" class="absolute inset-0 bg-gray-900/50 backdrop-blur-[1px] flex items-end justify-center">' +
        '  <div role="dialog" aria-modal="true" aria-labelledby="chat-modal-title" class="sheet-enter w-full bg-white rounded-t-3xl flex flex-col max-h-[82%] shadow-2xl overflow-hidden">' +
        '    <div class="px-4 py-3 border-b border-gray-100 flex items-center justify-between">' +
        '      <div class="flex items-center gap-2.5">' +
        '        <div class="w-8 h-8 rounded-full ' +
        (item && !item.verified ? 'bg-gray-200 text-ink-primary' : 'bg-mamikos text-white') +
        ' font-bold text-xs flex items-center justify-center">' +
        Data.escapeHtml(ownerInitials) +
        '</div>' +
        '        <div>' +
        '          <h2 id="chat-modal-title" class="text-xs font-extrabold text-ink-primary">' +
        Data.escapeHtml(ownerName) +
        '</h2>' +
        '          <p class="text-[10px] ' +
        (item && !item.verified ? 'text-ink-secondary' : 'text-mamikos-dark') +
        ' font-semibold">' +
        Data.escapeHtml(ownerStatusText) +
        '</p>' +
        '        </div>' +
        '      </div>' +
        '      <button id="btn-close-modal" type="button" aria-label="Tutup chat" class="p-1 text-gray-400 hover:text-gray-600 rounded-lg">' +
        ICONS.x +
        '</button>' +
        '    </div>' +
        '    <div id="chat-thread" class="flex-1 overflow-y-auto p-4 space-y-2.5 min-h-[200px]">' +
        unverifiedChatNoteHtml +
        messagesHtml +
        '    </div>' +
        '    <div class="px-3 pt-2 pb-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-gray-100">' +
        quickChipsHtml +
        '    </div>' +
        '    <form id="chat-form" class="p-3 flex items-center gap-2">' +
        '      <input id="chat-input" type="text" placeholder="Tulis pertanyaan ke pemilik..." class="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-xs text-ink-primary focus:outline-none focus:bg-white focus:ring-2 focus:ring-mamikos" />' +
        '      <button type="submit" aria-label="Kirim pesan" class="bg-mamikos hover:bg-mamikos-dark text-white p-2.5 rounded-xl transition-colors">' +
        ICONS.send +
        '</button>' +
        '    </form>' +
        '  </div>' +
        '</div>';

      bindModalDismiss();
      var chatThread = document.getElementById('chat-thread');
      if (chatThread) chatThread.scrollTop = chatThread.scrollHeight;

      function sendChatMessage(text) {
        var clean = String(text || '').trim();
        if (!clean) return;
        if (!appState.chatThreads[listingId]) {
          appState.chatThreads[listingId] = [];
        }
        appState.chatThreads[listingId].push({
          id: 'u-' + Date.now(),
          sender: 'user',
          text: clean,
          time: 'Baru saja'
        });
        renderModal();

        setTimeout(function () {
          if (appState.activeModal !== 'chat') return;
          var freshListing = Data.getListingById(listingId);
          var roomsLeft = freshListing ? freshListing.availableRooms : 2;
          var replyText;
          if (freshListing && !freshListing.verified) {
            replyText =
              'Halo, terima kasih sudah menghubungi. Sebentar saya cek dulu kondisi kamar terbaru dan tarif listrik bulan ini ya.';
          } else {
            replyText =
              roomsLeft > 0
                ? 'Terima kasih pesannya! Saat ini masih tersedia ' +
                  roomsLeft +
                  ' kamar dan siap survei atau langsung ajukan sewa lewat aplikasi ya.'
                : 'Terima kasih pesannya! Mohon maaf, saat ini seluruh kamar sedang penuh. Saya akan kabari jika ada kamar yang kosong ya.';
          }
          appState.chatThreads[listingId].push({
            id: 'o-' + Date.now(),
            sender: 'owner',
            text: replyText,
            time: 'Baru saja'
          });
          renderModal();
        }, 450);
      }

      modalRoot.querySelectorAll('.quick-chat-btn').forEach(function (qBtn) {
        qBtn.addEventListener('click', function () {
          sendChatMessage(qBtn.getAttribute('data-quick-chat'));
        });
      });

      var chatForm = document.getElementById('chat-form');
      var chatInput = document.getElementById('chat-input');
      if (chatForm && chatInput) {
        chatForm.addEventListener('submit', function (e) {
          e.preventDefault();
          sendChatMessage(chatInput.value);
        });
      }
      return;
    }

    if (appState.activeModal === 'paymentSuccess') {
      var listing = Data.getListingById(appState.selectedListingId);
      var totals = listing ? computeCheckoutTotals(listing) : { firstMonthTotal: 2200000, nextMonthTotal: 1700000 };

      modalRoot.innerHTML =
        '<div id="modal-backdrop" class="absolute inset-0 bg-gray-900/55 backdrop-blur-[1px] flex items-center justify-center p-4">' +
        '  <div role="dialog" aria-modal="true" aria-labelledby="success-modal-title" class="modal-enter w-full bg-white rounded-3xl p-5 text-center space-y-4 shadow-2xl">' +
        '    <div class="w-14 h-14 rounded-full bg-mamikos-light text-mamikos mx-auto flex items-center justify-center">' +
        '      <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>' +
        '    </div>' +
        '    <div class="space-y-1">' +
        '      <h2 id="success-modal-title" class="text-base font-extrabold text-ink-primary">Pengajuan Sewa Berhasil!</h2>' +
        '      <p class="text-xs text-ink-secondary leading-relaxed">Pengajuan sewa untuk <strong>' +
        Data.escapeHtml(listing ? listing.name : 'Kos Melati Eksklusif Rawamangun') +
        '</strong> telah dikirim ke pemilik dan siap ke tahap pembayaran.</p>' +
        '    </div>' +
        '    <div class="bg-gray-50 border border-gray-200 rounded-2xl p-3 text-xs space-y-1.5 text-left">' +
        '      <div class="flex items-center justify-between">' +
        '        <span class="text-ink-secondary">Total Bayar Bulan Pertama</span>' +
        '        <span class="font-extrabold text-mamikos-dark">' +
        Data.formatRupiah(totals.firstMonthTotal) +
        '</span>' +
        '      </div>' +
        '      <div class="flex items-center justify-between">' +
        '        <span class="text-ink-secondary">Tagihan Bulan Berikutnya</span>' +
        '        <span class="font-bold text-ink-primary">' +
        Data.formatRupiah(totals.nextMonthTotal) +
        '</span>' +
        '      </div>' +
        '    </div>' +
        '    <div class="flex flex-col gap-2">' +
        '      <button id="btn-back-to-home" type="button" class="w-full bg-mamikos hover:bg-mamikos-dark text-white font-bold text-xs py-3 rounded-xl transition-colors">Kembali ke Pencarian</button>' +
        '      <button id="btn-close-modal" type="button" class="w-full bg-gray-100 hover:bg-gray-200 text-ink-primary font-semibold text-xs py-2.5 rounded-xl transition-colors">Tutup</button>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      bindModalDismiss();
      var backHomeBtn = document.getElementById('btn-back-to-home');
      if (backHomeBtn) {
        backHomeBtn.addEventListener('click', function () {
          closeModal();
          appState.screen = 'search';
          render();
          appRoot.scrollTop = 0;
        });
      }
    }
  }

  function bindModalDismiss() {
    var backdrop = document.getElementById('modal-backdrop');
    var closeBtn = document.getElementById('btn-close-modal');
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) {
          closeModal();
        }
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
  }

  // ---------- Main Render ----------
  function render() {
    syncRoleControls();

    if (appState.role === 'b2b') {
      renderB2BDashboard();
    } else if (appState.screen === 'detail') {
      renderDetailScreen();
    } else if (appState.screen === 'checkout') {
      renderCheckoutScreen();
    } else {
      renderSearchScreen();
    }

    renderModal();
  }

  // ---------- Global Demo Control Wiring ----------
  roleTabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetRole = btn.getAttribute('data-role');
      if (targetRole && targetRole !== appState.role) {
        appState.role = targetRole;
        if (targetRole === 'b2b') {
          syncB2BDraftFromStorage();
        } else if (appState.screen === 'checkout') {
          var melati = Data.getListingById('kos-melati');
          if (melati && melati.availableRooms <= 0) {
            appState.screen = 'detail';
          }
        }
        closeModal();
        render();
        appRoot.scrollTop = 0;
      }
    });
  });

  if (resetDemoBtn) {
    resetDemoBtn.addEventListener('click', function () {
      Data.resetState();
      appState.screen = 'search';
      appState.searchQuery = 'Rawamangun, Jakarta Timur';
      appState.filters = {
        recentlyUpdated: false,
        lowestPrice: false,
        verifiedPhoto: false
      };
      appState.detailTab = 'summary';
      appState.galleryCategory = 'all';
      appState.openFaqIds = { curfew: true };
      appState.includeParking = false;
      appState.b2b = {
        showReminderBanner: true,
        draftRooms: 2,
        draftFaq: null,
        highlightQuickUpdate: false,
        lastSyncInfo: null,
        faqSyncSaved: false
      };
      appState.chatThreads = createInitialChatThreads();
      closeModal();
      render();
      appRoot.scrollTop = 0;
      showToast('Data demo dikembalikan ke kondisi awal (2 kamar, 2 hari lalu).');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && appState.activeModal) {
      closeModal();
    }
  });

  // Ensure initial localStorage seed exists & render initial screen
  Data.getState();
  render();
})();
