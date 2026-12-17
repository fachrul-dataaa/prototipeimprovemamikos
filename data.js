(function (global) {
  'use strict';

  var STORAGE_KEY = 'mamikos_redesign_demo_v1';

  var DEFAULT_STATE = {
    version: 1,
    listings: [
      {
        id: 'kos-melati',
        name: 'Kos Melati Eksklusif Rawamangun',
        typeLabel: 'Kos Putri • Eksklusif',
        location: 'Rawamangun, Jakarta Timur',
        landmark: 'dekat UNJ',
        locationFull: 'Rawamangun, Jakarta Timur (dekat UNJ)',
        availableRooms: 2,
        totalRooms: 12,
        daysAgo: 2,
        updatedLabel: 'Diperbarui 2 hari lalu',
        confirmedTimestamp: '2 hari lalu',
        verified: true,
        verifiedDate: 'Nov 2026',
        basePrice: 1500000,
        includesElectricity: false,
        mandatoryFees: [
          { id: 'rent', label: 'Sewa Kamar', amount: 1500000, note: 'Tarif sewa bulanan' },
          { id: 'electricity', label: 'Estimasi Listrik', amount: 150000, note: 'Pemakaian token rata-rata' },
          { id: 'water', label: 'Air & Kebersihan', amount: 50000, note: 'Air bersih & pengangkutan sampah' }
        ],
        mandatorySubtotal: 1700000,
        estimatedTotal: 1700000,
        optionalFees: [
          { id: 'parking', label: 'Parkir Motor', amount: 50000, period: '/bln', note: 'Opsional' }
        ],
        initialFees: [
          { id: 'deposit', label: 'Deposit Awal', amount: 500000, note: 'Sekali di awal, dikembalikan saat keluar' }
        ],
        facilities: ['AC', 'Wi-Fi Cepat', 'Kamar Mandi Dalam', 'Kasur & Lemari', 'Akses 24 Jam'],
        heroUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
        heroGradient: 'linear-gradient(135deg, #10b981 0%, #065f46 100%)',
        gallery: [
          {
            id: 'm-kamar-1',
            category: 'kamar',
            categoryLabel: 'Kamar',
            label: 'Tampak Utama Kamar',
            url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #d1fae5 0%, #10b981 100%)'
          },
          {
            id: 'm-kamar-2',
            category: 'kamar',
            categoryLabel: 'Kamar',
            label: 'Area Meja Belajar & Wi-Fi',
            url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #a7f3d0 0%, #059669 100%)'
          },
          {
            id: 'm-kamar-3',
            category: 'kamar',
            categoryLabel: 'Kamar',
            label: 'Lemari & Penyimpanan',
            url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #6ee7b7 0%, #047857 100%)'
          },
          {
            id: 'm-kamar-4',
            category: 'kamar',
            categoryLabel: 'Kamar',
            label: 'Pencahayaan & Jendela Kamar',
            url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #d1fae5 0%, #065f46 100%)'
          },
          {
            id: 'm-km-1',
            category: 'kamar_mandi',
            categoryLabel: 'Kamar Mandi',
            label: 'Kamar Mandi Dalam Bersih',
            url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #cffafe 0%, #0e7490 100%)'
          },
          {
            id: 'm-km-2',
            category: 'kamar_mandi',
            categoryLabel: 'Kamar Mandi',
            label: 'Area Shower & Kloset Duduk',
            url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #e0f2fe 0%, #0369a1 100%)'
          },
          {
            id: 'm-ling-1',
            category: 'lingkungan',
            categoryLabel: 'Lingkungan Sekitar',
            label: 'Fasad & Gerbang Utama Kos',
            url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #fef3c7 0%, #d97706 100%)'
          },
          {
            id: 'm-ling-2',
            category: 'lingkungan',
            categoryLabel: 'Lingkungan Sekitar',
            label: 'Area Parkir Motor Tertutup',
            url: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #e5e7eb 0%, #4b5563 100%)'
          },
          {
            id: 'm-ling-3',
            category: 'lingkungan',
            categoryLabel: 'Lingkungan Sekitar',
            label: 'Akses Jalan Lingkungan Rawamangun',
            url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=640&q=80',
            fallbackGradient: 'linear-gradient(135deg, #dcfce7 0%, #15803d 100%)'
          }
        ],
        faq: [
          {
            id: 'curfew',
            question: 'Jam Malam',
            answer: 'Gerbang dikunci pukul 23.00 WIB, penghuni mendapat kunci akses sendiri.'
          },
          {
            id: 'guests',
            question: 'Aturan Tamu',
            answer: 'Tamu berkunjung maks. pukul 21.00 WIB di ruang tamu; lawan jenis dilarang masuk kamar.'
          },
          {
            id: 'parking',
            question: 'Parkir',
            answer: 'Tersedia parkir motor dengan biaya opsional Rp 50.000/bulan.'
          },
          {
            id: 'payment',
            question: 'Ketentuan Pembayaran',
            answer: 'Pembayaran sewa bulanan melalui aplikasi Mamikos, deposit awal Rp 500.000.'
          }
        ],
        owner: {
          name: 'Ibu Siti Rahma',
          initials: 'SR',
          badge: 'Pemilik Terverifikasi',
          responseTime: 'Biasanya membalas dalam 1 jam',
          responseBadge: 'Respon Cepat • Biasanya membalas dalam 1 jam',
          replyRate: '96%',
          lastActive: '15 menit lalu',
          rating: '4.9',
          reviewCount: 42,
          ratingLabel: '4.9 (42 ulasan)'
        }
      },
      {
        id: 'kos-cempaka',
        name: 'Kos Cempaka Rawamangun',
        typeLabel: 'Kos Campur • Standar',
        location: 'Rawamangun, Jakarta Timur',
        landmark: 'Rawamangun',
        locationFull: 'Rawamangun, Jakarta Timur',
        availableRooms: 1,
        totalRooms: 10,
        daysAgo: 18,
        updatedLabel: 'Diperbarui 18 hari lalu - Perlu konfirmasi ketersediaan ke pemilik',
        confirmedTimestamp: '18 hari lalu',
        verified: false,
        verifiedDate: null,
        basePrice: 1350000,
        includesElectricity: false,
        mandatoryFees: [
          { id: 'rent', label: 'Sewa Kamar', amount: 1350000, note: 'Tarif sewa bulanan' },
          { id: 'electricity', label: 'Estimasi Listrik', amount: 150000, note: 'Belum termasuk listrik' }
        ],
        mandatorySubtotal: 1500000,
        estimatedTotal: 1500000,
        optionalFees: [],
        initialFees: [],
        facilities: ['AC', 'Wi-Fi', 'Kasur & Lemari'],
        heroUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
        heroGradient: 'linear-gradient(135deg, #fde68a 0%, #b45309 100%)',
        gallery: [],
        faq: [],
        owner: {
          name: 'Bapak Hendra',
          initials: 'BH',
          badge: 'Pemilik Kos',
          responseTime: 'Biasanya membalas dalam 1 hari',
          responseBadge: 'Biasanya membalas dalam 1 hari',
          replyRate: '74%',
          lastActive: '3 hari lalu',
          rating: '4.4',
          reviewCount: 15,
          ratingLabel: '4.4 (15 ulasan)'
        }
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getState() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var initial = clone(DEFAULT_STATE);
        saveState(initial);
        return initial;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.listings) || parsed.listings.length === 0) {
        return resetState();
      }
      return parsed;
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState(nextState) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (e) {
      // Ignore storage quota/private mode errors gracefully
    }
    return nextState;
  }

  function resetState() {
    var fresh = clone(DEFAULT_STATE);
    saveState(fresh);
    return fresh;
  }

  function getListingById(id) {
    var state = getState();
    for (var i = 0; i < state.listings.length; i++) {
      if (state.listings[i].id === id) {
        return state.listings[i];
      }
    }
    return null;
  }

  function updateListing(id, patch) {
    var state = getState();
    var updated = null;
    state.listings = state.listings.map(function (item) {
      if (item.id === id) {
        updated = Object.assign({}, item, patch);
        return updated;
      }
      return item;
    });
    saveState(state);
    return updated;
  }

  function formatRupiah(amount) {
    var num = Number(amount) || 0;
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  global.MamikosData = {
    STORAGE_KEY: STORAGE_KEY,
    DEFAULT_STATE: DEFAULT_STATE,
    getState: getState,
    saveState: saveState,
    resetState: resetState,
    getListingById: getListingById,
    updateListing: updateListing,
    formatRupiah: formatRupiah,
    escapeHtml: escapeHtml
  };
})(window);
