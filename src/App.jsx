import { useState, useEffect } from 'react';
import './App.css';

// ==========================================
// MOCK DATA INITIALIZATION
// ==========================================

const INITIAL_ROSTER = [];

const INITIAL_MEETINGS = [
  { id: '1', date: '2026-07-20', title: 'Church Rapat Pembentukan & Keuangan Awal', content: 'Rapat dipimpin oleh President Fakhri. Membahas penataan keuangan brankas YMC. Telah disepakati setoran modal awal uang merah sebesar $24,504,000 dan uang hitam sebesar $14,320,871. Penggunaan senjata berat untuk pertahanan wilayah disahkan oleh Sgt. at Arms.' },
  { id: '2', date: '2026-07-25', title: 'Church Persiapan War dengan Vagos', content: 'Membahas pergerakan anggota Vagos di sekitar Roxwood. Road Captain Chibs menginstruksikan rute patroli ketat. Uang merah dicairkan sebesar $8,548,123 untuk dana darurat senjata.' }
];

const INITIAL_ANNOUNCEMENTS = [
  {
    id: '1',
    date: '2026-07-26',
    title: '📢 WAR TERAKHIR & UPACARA PROSPECT',
    content: 'Malam ini adalah war terakhir kita untuk melakukan Bloody War! Setelah war selesai, kita akan langsung mengadakan upacara resmi pengangkatan Prospect menjadi Full Patch Member. Diharapkan seluruh anggota berpartisipasi. Bagi yang berhalangan hadir, wajib mengisi absensi agar tidak timbul prasangka buruk.\n\nNOTE: Malam ini fokus looting ya, happy war & looting! Good luck, brothers!',
    author: 'President Fakhri',
    tag: '@everyone',
    type: 'War'
  },
  {
    id: '2',
    date: '2026-07-20',
    title: '📌 PENGUMUMAN RAPAT DARKSIDE SATU MIMPI',
    content: 'Kepada seluruh member YOUNG MC 1% Satu Mimpi, diharapkan kehadirannya dalam rapat anggota mingguan yang akan dilaksanakan di Voice Family 1.\n\nAgenda:\n1. Pembahasan re-strukturisasi organisasi YMC.\n2. Penyesuaian perkembangan dan kegiatan MC.\n3. Wadah penyampaian keluh kesah anggota selama 1 bulan terakhir.\n\nSeluruh member, perwira, dan petinggi WAJIB hadir tepat waktu.',
    author: 'Vice President Jax',
    tag: '@everyone',
    type: 'Church'
  }
];

const INITIAL_SALES = [
  {
    id: '1',
    date: '2026-07-11',
    seller: 'Ayyra',
    buyer: 'TheZ',
    buyerContact: '95155085',
    details: '10 Klip 12 G (1.500.000) & 10 klip 3BLC (1.350.000)',
    total: 2850000
  },
  {
    id: '2',
    date: '2026-07-11',
    seller: 'Ayyra',
    buyer: 'Phinix',
    buyerContact: '06608084',
    details: '20 Klip 381c (2.000.000)',
    total: 2000000
  }
];

const INITIAL_VAULT = [
  // Boss Safe
  { name: 'Uang Merah', category: 'Finance', safe: 'Boss Safe', stokSistem: 89908923, brankas: 89908923 },
  { name: 'Uang Hitam', category: 'Finance', safe: 'Boss Safe', stokSistem: 10150000, brankas: 10150000 },
  { name: 'Uang Putih', category: 'Finance', safe: 'Boss Safe', stokSistem: 14963422, brankas: 14963422 },
  
  { name: 'Mini Revolver', category: 'Weapons', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'DeagleSM', category: 'Weapons', safe: 'Boss Safe', stokSistem: 6, brankas: 6 },
  { name: 'HK MP7 SMG', category: 'Weapons', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'Scorpion SMG', category: 'Weapons', safe: 'Boss Safe', stokSistem: 10, brankas: 10 },
  { name: 'Brugger SMG', category: 'Weapons', safe: 'Boss Safe', stokSistem: 11, brankas: 11 },
  { name: 'G20 Pistol', category: 'Weapons', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'Glock 18C', category: 'Weapons', safe: 'Boss Safe', stokSistem: 23, brankas: 23 },
  { name: 'Pump Shotgun', category: 'Weapons', safe: 'Boss Safe', stokSistem: 7, brankas: 7 },
  { name: 'Six Mic Virtus', category: 'Weapons', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'Carbine Rifle', category: 'Weapons', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },

  { name: 'Sulfur', category: 'Crafting', safe: 'Boss Safe', stokSistem: 427, brankas: 427 },
  { name: 'Black Print', category: 'Crafting', safe: 'Boss Safe', stokSistem: 408, brankas: 408 },
  { name: 'Gunpowder', category: 'Crafting', safe: 'Boss Safe', stokSistem: 257, brankas: 257 },
  { name: 'Papan Kayu', category: 'Crafting', safe: 'Boss Safe', stokSistem: 1714, brankas: 1714 },
  { name: 'Batu Cucian', category: 'Crafting', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'Ganja', category: 'Contraband', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'Crystal Meth', category: 'Contraband', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'Paket Meth', category: 'Contraband', safe: 'Boss Safe', stokSistem: 2000, brankas: 2000 },
  { name: 'Paket Ganja', category: 'Contraband', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'Paket K2', category: 'Contraband', safe: 'Boss Safe', stokSistem: 14076, brankas: 14076 },
  { name: 'Paket Blur P', category: 'Contraband', safe: 'Boss Safe', stokSistem: 0, brankas: 0 },
  { name: 'Kokain', category: 'Contraband', safe: 'Boss Safe', stokSistem: 335, brankas: 335 },
  { name: 'Joint', category: 'Contraband', safe: 'Boss Safe', stokSistem: 342, brankas: 342 },

  { name: 'Suppressor', category: 'Attachments', safe: 'Boss Safe', stokSistem: 4, brankas: 4 },
  { name: 'Extended SMG', category: 'Attachments', safe: 'Boss Safe', stokSistem: 32, brankas: 32 },

  { name: 'Cutting Machine', category: 'Heist', safe: 'Boss Safe', stokSistem: 1, brankas: 1 },
  { name: 'Laptop Gold', category: 'Heist', safe: 'Boss Safe', stokSistem: 1, brankas: 1 },
  { name: 'Drill', category: 'Heist', safe: 'Boss Safe', stokSistem: 1, brankas: 1 },
  { name: 'C4 Bomb', category: 'Heist', safe: 'Boss Safe', stokSistem: 13, brankas: 13 },
  { name: 'Rope', category: 'Heist', safe: 'Boss Safe', stokSistem: 25, brankas: 25 },
  { name: 'Advance Locpik', category: 'Heist', safe: 'Boss Safe', stokSistem: 4, brankas: 4 },

  { name: 'Vest Roxwood', category: 'Weapons', safe: 'Boss Safe', stokSistem: 117, brankas: 117 },
  { name: 'Vest', category: 'Weapons', safe: 'Boss Safe', stokSistem: 29, brankas: 29 },

  // Shared Safe
  { name: '9mm', category: 'Ammo', safe: 'Shared Safe', stokSistem: 3515, brankas: 3515 },
  { name: '.38 LC', category: 'Ammo', safe: 'Shared Safe', stokSistem: 4000, brankas: 4000 },
  { name: '.44 Magnum', category: 'Ammo', safe: 'Shared Safe', stokSistem: 500, brankas: 500 },
  { name: '.50 AE', category: 'Ammo', safe: 'Shared Safe', stokSistem: 0, brankas: 0 },
  { name: '.45 ACP', category: 'Ammo', safe: 'Shared Safe', stokSistem: 0, brankas: 0 },
  { name: '12 G', category: 'Ammo', safe: 'Shared Safe', stokSistem: 4600, brankas: 4600 },
  { name: '5.56', category: 'Ammo', safe: 'Shared Safe', stokSistem: 0, brankas: 0 }
];

const INITIAL_FINANCE = [
  { id: 'f1', date: '2026-07-25', amount: 3675000, type: 'Expense', desc: 'Jeno cuci uang hitam ke merah 5.25jt' },
  { id: 'f2', date: '2026-07-25', amount: 875000, type: 'Income', desc: 'Jeno beli 3klip 9mm & 2 c4' },
  { id: 'f3', date: '2026-07-25', amount: 350000, type: 'Income', desc: 'Kevin beli 2klip 9mm' },
  { id: 'f4', date: '2026-07-25', amount: 700000, type: 'Income', desc: 'Jeno bayar prepare kmrn 3klip 9mm & 1c4' },
  { id: 'f5', date: '2026-07-25', amount: 1475000, type: 'Income', desc: 'Ayyra beli prepare' },
  { id: 'f6', date: '2026-07-25', amount: 1850000, type: 'Income', desc: 'Ethan beli prepare' },
  { id: 'f7', date: '2026-07-25', amount: 700000, type: 'Income', desc: 'Dalas beli 2klip acp & 2 c4' },
  { id: 'f8', date: '2026-07-25', amount: 275000, type: 'Expense', desc: 'Bayar gunpowder Jeno 25' },
  { id: 'f9', date: '2026-07-25', amount: 1177000, type: 'Expense', desc: 'Bayar gunpowder PHINIX 105' }
];

const INITIAL_LOGS = [
  { id: '1', timestamp: '2026-07-26 14:05', user: 'President Fakhri', text: 'Menginisialisasi sistem brankas digital YMC.' },
  { id: '2', timestamp: '2026-07-26 14:10', user: 'Treasurer Bobby', text: 'Melakukan deposit $8,548,123 Uang Merah ke brankas.' },
  { id: '3', timestamp: '2026-07-26 14:20', user: 'Road Captain Chibs', text: 'Mengambil 2000 peluru 556 untuk patroli wilayah.' }
];

const INITIAL_REQUESTS = [
  {
    id: 'req-1',
    user: 'KENZIE',
    userRank: 'Vice President',
    item: 'Vest Roxwood',
    type: 'Withdraw',
    qty: 5,
    safe: 'Boss Safe',
    reason: 'Persiapan patroli malam wilayah Roxwood',
    timestamp: '2026-07-26 17:30',
    status: 'Pending'
  },
  {
    id: 'req-2',
    user: 'MORLAN',
    userRank: 'Sgt. at Arms',
    item: '9mm',
    type: 'Withdraw',
    qty: 500,
    safe: 'Shared Safe',
    reason: 'Amunisi persediaan patroli jam malam',
    timestamp: '2026-07-26 18:15',
    status: 'Pending'
  },
  {
    id: 'req-3',
    user: 'AGOY',
    userRank: 'Road Captain',
    item: 'Uang Merah',
    type: 'Deposit',
    qty: 1500000,
    safe: 'Boss Safe',
    reason: 'Setor hasil penjualan paket kemarin',
    timestamp: '2026-07-26 18:40',
    status: 'Pending'
  }
];

// Organization chart detailed responsibilities matching user input
const HIERARCHY_DETAILS = [
  {
    rank: 'President',
    desc: 'Pemimpin tertinggi club/chapter.',
    tugas: [
      'Mengambil keputusan akhir.',
      'Menentukan arah club.',
      'Menjaga nama baik MC.',
      'Mengatur hubungan dengan club lain.',
      'Memimpin meeting (“Church”).'
    ],
    wewenang: [
      'Hak veto penuh.',
      'Menentukan perang/damai.',
      'Menyetujui prospect menjadi full patch.'
    ]
  },
  {
    rank: 'Vice President',
    desc: 'Tangan kanan President dan pengganti sementara saat President tidak ada.',
    tugas: [
      'Mengawasi internal club.',
      'Menjaga disiplin member.',
      'Membantu President mengambil keputusan.',
      'Menjadi mediator konflik internal.'
    ]
  },
  {
    rank: 'Sgt. at Arms',
    alias: 'Sergeant at Arms (SSA)',
    desc: 'Kepala keamanan dan penegak aturan internal MC.',
    tugas: [
      'Menjaga keamanan club/chapter.',
      'Mengatur persenjataan.',
      'Menegakkan aturan club.',
      'Mengawal meeting/church.',
      'Menangani ancaman dan pengkhianat.'
    ],
    ciri: 'Biasanya member paling brutal, tegas, dan loyal.'
  },
  {
    rank: 'Road Captain',
    desc: 'Pemimpin konvoi dan operasi perjalanan.',
    tugas: [
      'Mengatur route riding.',
      'Menentukan formasi riding.',
      'Memastikan keamanan perjalanan.',
      'Mengatur touring atau movement club.'
    ],
    ciri: 'Saat ride: Semua member wajib mengikuti instruksi Road Captain.'
  },
  {
    rank: 'Treasurer',
    desc: 'Bendahara club.',
    tugas: [
      'Mengatur uang kas.',
      'Mengelola iuran member.',
      'Mengatur dana event.',
      'Mengatur pemasukan bisnis MC.'
    ]
  },
  {
    rank: 'Enforcer',
    desc: 'Eksekutor lapangan / muscle club.',
    tugas: [
      'Menjalankan perintah SAA atau President.',
      'Menangani intimidasi.',
      'Backup saat konflik.',
      'Proteksi member penting.'
    ],
    ciri: 'Biasanya member yang ditakuti lawan.'
  },
  {
    rank: 'Patched Member',
    alias: 'Full Patch Member',
    desc: 'Member resmi penuh MC.',
    hak: [
      'Memakai full patch/backpatch.',
      'Memiliki hak suara dalam church.',
      'Mengikuti operasi internal.'
    ],
    kewajiban: [
      'Loyalitas penuh.',
      'Membela club kapan pun.',
      'Menjaga nama MC.'
    ]
  },
  {
    rank: 'Prospect',
    desc: 'Calon member yang sedang diuji.',
    tugas: [
      'Menjalankan perintah member senior.',
      'Membuktikan loyalitas.',
      'Menemani ride.',
      'Menjaga clubhouse.'
    ],
    ciri: 'Belum boleh memakai full patch lengkap. Jika lolos ujian menjadi Full Patch.'
  }
];



// Cartel buy pricing structure matching negotiations (YMC Buy Costs)
const BUY_CATALOG = {
  h2: [
    { item: 'DEAGLE SM', price: 330000 },
    { item: 'SKORPIO', price: 430000 },
    { item: 'GLOCK 20', price: 430000 },
    { item: 'BUCK REVOLVER', price: 1000000 },
    { item: 'HK MP7 SMG', price: 750000 },
    { item: 'BRUGGER SMG', price: 800000 },
    { item: 'Extended Mag (SMG)', price: 120000 },
    { item: 'Micro Scope', price: 80000 },
    { item: 'Suppressor', price: 100000 },
    { item: 'Tactical Suppressor', price: 110000 },
    { item: 'Extra 5 Slot Upgrade', price: 'Setor 100 Spring / 100 Gunhandle' }
  ],
  gokudo: [
    { item: 'BLACKPRINT', price: 20000, limit: 'max 200/week' },
    { item: 'GLOCK 18C', price: 450000 },
    { item: 'MINI REVOLVER', price: 'TBA' },
    { item: 'PUMP SHOTGUN', price: 1500000 }
  ],
  rampok: [
    { item: 'ADVANCED LOCKPICK', price: 150000 },
    { item: 'C4 BOMB', price: 150000 },
    { item: 'DRILL', price: 150000 },
    { item: 'CUTTING MACHINE', price: 150000 },
    { item: 'THERMITE', price: 180000 },
    { item: 'LOCKPICK', price: 70000 },
    { item: 'BACKDOORKIT', price: 300000 },
    { item: 'RUSTY DRILL', price: 230000 },
    { item: 'PIPE BOMB', price: 150000 },
    { item: 'CODE INJECTOR', price: 230000 }
  ],
  vest: [
    { group: 'WDMC [WDMC]', item: 'Vest Roxwood', price: 70000, limit: 'MAX 60-70 VEST/MINGGU' },
    { group: 'Crimson Reign', item: 'Vest Kota', price: 150000, limit: 'MAX 50 VEST / 80 VEST [BLOODY WAR]' }
  ]
};

// Cartel ammunition selling prices per clip to other factions
const SELL_CATALOG = [
  { faction: 'LIMITLESS', c381: 100000, g12: 110000 },
  { faction: 'HEAVEN HELLS', c381: 100000, g12: 110000 },
  { faction: 'WILD DISTRICT MC', c381: 100000, g12: 110000 },
  { faction: 'CRIMSON REIGN', c381: 115000, g12: 125000 },
  { faction: 'BABAYO', c381: 100000, g12: 110000 },
  { faction: 'KELOMPOK ROXWOOD', c381: 110000, g12: 120000 },
  { faction: 'KONSUMEN LUAR (KOTA/SS/PALETO)', c381: 150000, g12: 150000 }
];

// ==========================================
// SVG ICONS COMPONENT
// ==========================================
const Icon = ({ name, size = 20, className = "" }) => {
  const icons = {
    skull: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 1.5 3.5l1.5 1.5V18a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-3l1.5-1.5A5 5 0 0 0 17 10V7a5 5 0 0 0-5-5z"/>
        <path d="M12 11h.01"/><path d="M12 7h.01"/><path d="M10 17h4"/><path d="M8 10a2 2 0 0 1-2-2"/><path d="M16 10a2 2 0 0 0 2-2"/>
      </svg>
    ),
    home: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    users: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    user: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
      </svg>
    ),
    safe: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v8"/><path d="M8 12h8"/>
      </svg>
    ),
    book: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/>
      </svg>
    ),
    fileText: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>
      </svg>
    ),
    lock: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    unlock: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>
      </svg>
    ),
    plus: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M5 12h14"/><path d="M12 5v14"/>
      </svg>
    ),
    trash: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
      </svg>
    ),
    search: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
      </svg>
    ),
    download: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
    ),
    upload: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
      </svg>
    ),
    sync: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>
      </svg>
    ),
    bell: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
      </svg>
    ),
    shield: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    dollar: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    check: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    checkCircle: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    xCircle: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
      </svg>
    ),
    clock: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    inbox: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
      </svg>
    ),
    activity: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    dashboard: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>
      </svg>
    ),
    swords: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><polyline points="9.5 17.5 21 6 21 3 18 3 6.5 14.5"/><line x1="11" y1="19" x2="5" y2="13"/>
      </svg>
    ),
    target: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
      </svg>
    ),
    calendar: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    calendarCheck: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/>
      </svg>
    ),
    alertTriangle: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    edit: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    settings: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
    ),
    bike: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h2l3 6.5M12 17.5l-3-6H5.5M12 17.5l4-7.5h2.5"/>
      </svg>
    ),
    crown: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>
      </svg>
    ),
    arrowUpRight: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
      </svg>
    ),
    arrowDownRight: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="7" y1="7" x2="17" y2="17"/><polyline points="17 7 17 17 7 17"/>
      </svg>
    ),
    wallet: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>
      </svg>
    ),
    box: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
    trophy: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 1 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
      </svg>
    ),
    flame: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3.5z"/>
      </svg>
    ),
    pin: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14l-1.5-6h1L17 7H7l-1.5 4h1L5 17z"/>
      </svg>
    ),
    printer: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>
      </svg>
    ),
    database: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    info: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
      </svg>
    ),
    chart: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    )
  };
  return icons[name] || null;
};

// ==========================================
// GRAPHICAL KEYPAD COMPONENT
// ==========================================
function GraphicalKeypad({ value, onChange, onSubmit, onClear }) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];
  
  const handleKeyPress = (key) => {
    if (key === 'C') {
      onClear();
    } else if (key === 'OK') {
      onSubmit();
    } else {
      onChange(value + key);
    }
  };

  return (
    <div className="security-keypad-grid">
      {keys.map(k => (
        <button 
          key={k} 
          type="button" 
          className={`keypad-btn ${k === 'C' ? 'btn-key-clear' : k === 'OK' ? 'btn-key-ok' : ''}`}
          onClick={() => handleKeyPress(k)}
        >
          {k}
        </button>
      ))}
    </div>
  );
}

// ==========================================
// RESTRICTED ACCESS SCREEN (FOR CONFIDENTIAL TABS)
// ==========================================
function RestrictedAccessView({ title, handleSelectRole }) {
  return (
    <div className="glass-panel-glow restricted-access-card animate-fade-in" style={{padding:'48px 32px', textAlign:'center', maxWidth:'640px', margin:'40px auto'}}>
      <div style={{width:'74px', height:'74px', borderRadius:'50%', background:'rgba(255,51,102,0.12)', border:'1px solid rgba(255,51,102,0.4)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px'}}>
        <Icon name="lock" size={32} className="text-red animate-pulse" />
      </div>
      <span className="page-eyebrow" style={{color:'var(--danger)', letterSpacing:'0.12em'}}>CLASSIFIED / CONFIDENTIAL DATA</span>
      <h2 style={{fontSize:'1.8rem', fontWeight:900, color:'var(--text-main)', margin:'10px 0'}}>Halaman Rahasia Klub</h2>
      <p style={{fontSize:'0.88rem', color:'var(--text-soft)', lineHeight:1.6, marginBottom:'28px'}}>
        Halaman <strong>{title}</strong> memuat data rahasia operasional & keuangan internal YMC. Mode Member (Read-Only Viewer) tidak diizinkan membuka data ini demi keamanan klub.
      </p>

      <div style={{display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap'}}>
        <button className="btn btn-primary btn-shimmer" onClick={() => handleSelectRole('leader')} style={{display:'flex', alignItems:'center', gap:'8px'}}>
          <Icon name="shield" size={16} /> Masuk Mode Leader
        </button>
        <button className="btn btn-secondary" onClick={() => handleSelectRole('admin')} style={{display:'flex', alignItems:'center', gap:'8px'}}>
          <Icon name="zap" size={16} /> Masuk Mode Admin
        </button>
      </div>
    </div>
  );
}

// ==========================================
// GLOBAL CONFIRM MODAL COMPONENT
// ==========================================
function ConfirmModal({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Konfirmasi', cancelText = 'Batal', type = 'warning' }) {
  if (!isOpen) return null;
  const colors = {
    warning: { border: 'rgba(255,193,7,0.4)', icon: '⚠️', btn: 'btn-secondary text-orange' },
    danger: { border: 'rgba(255,51,102,0.4)', icon: '🚨', btn: 'btn-danger' },
    info: { border: 'rgba(139,92,246,0.4)', icon: 'ℹ️', btn: 'btn-primary' }
  };
  const c = colors[type] || colors.warning;
  return (
    <div className="modal-overlay animate-fade-in" onClick={onCancel}>
      <div className="modal-content glass-panel-glow" onClick={e => e.stopPropagation()} style={{maxWidth:'420px', padding:'32px', borderRadius:'18px', border:`1px solid ${c.border}`, textAlign:'center'}}>
        <div style={{fontSize:'2.5rem', marginBottom:'12px'}}>{c.icon}</div>
        <h3 style={{fontSize:'1.15rem', fontWeight:900, color:'var(--text-main)', marginBottom:'10px'}}>{title}</h3>
        <p style={{fontSize:'0.88rem', color:'var(--text-muted)', lineHeight:1.6, marginBottom:'24px'}}>{message}</p>
        <div style={{display:'flex', gap:'12px', justifyContent:'center'}}>
          <button className="btn btn-secondary" onClick={onCancel}>{cancelText}</button>
          <button className={`btn ${c.btn}`} onClick={onConfirm}>{confirmText}</button>
        </div>
      </div>
    </div>
  );
}

const INITIAL_SECURITY_KEYS = [
  { id: '1', key: 'YMC-PRESIDENT-2026', rank: 'PRESIDENT', maxUses: 999, usedCount: 5, createdBy: 'President Fakhri', active: true },
  { id: '2', key: 'YMC-ROXWOOD-888', rank: 'ROAD CAPTAIN', maxUses: 50, usedCount: 12, createdBy: 'Admin', active: true },
  { id: '3', key: 'YMC-MEMBER-999', rank: 'PROSPECT', maxUses: 100, usedCount: 24, createdBy: 'Admin', active: true },
  { id: '4', key: 'YMC-BLACK-OPS', rank: 'ENFORCER', maxUses: 20, usedCount: 3, createdBy: 'Sgt at Arms', active: true }
];

// ==========================================
// CARTEL SECURITY & MASTER AUDIT HUB COMPONENT
// ==========================================
function SecurityTab({ 
  securityKeys, 
  setSecurityKeys, 
  authorizedRoles,
  setAuthorizedRoles,
  roster = [],
  logs = [], 
  setLogs,
  saveLocal, 
  isAdmin, 
  addLog, 
  showToast, 
  handleSelectRole,
  isLockdownActive,
  toggleLockdown,
  failedPinAttempts = {},
  userProfile
}) {
  if (!isAdmin) {
    return <RestrictedAccessView title="Cartel Security & Master Audit Hub" handleSelectRole={handleSelectRole} />;
  }

  const [activeFilter, setActiveFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [strictEnforcement, setStrictEnforcement] = useState(() => {
    return localStorage.getItem('ymc_strict_security') === 'true';
  });

  const [showGrantModal, setShowGrantModal] = useState(false);
  const [grantForm, setGrantForm] = useState({ memberName: '', grantLeader: true, grantAdmin: false });

  const handleClearAuditLogs = () => {
    if (window.confirm('Apakah Anda yakin ingin membersihkan log audit? Semua rekam aktivitas lama akan dihapus.')) {
      setLogs([]);
      saveLocal('ymc_logs', []);
      showToast('Master Audit Log berhasil dibersihkan!', 'info', 'CLEAN LOGS');
    }
  };

  const userAgentStr = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isMobile = /iPhone|iPad|iPod|Android/i.test(userAgentStr);
  const deviceFingerprint = isMobile ? '📱 Mobile Device (Mobile Browser)' : '💻 Desktop PC (Windows Web)';

  const handleGrantAccessSubmit = (e) => {
    e.preventDefault();
    if (!grantForm.memberName) {
      showToast('Pilih nama anggota terlebih dahulu!', 'error', 'PILIH MEMBER');
      return;
    }

    const updatedMap = {
      ...authorizedRoles,
      [grantForm.memberName]: {
        leader: grantForm.grantLeader,
        admin: grantForm.grantAdmin
      }
    };
    setAuthorizedRoles(updatedMap);
    saveLocal('ymc_authorized_roles', updatedMap);

    addLog('Admin Master', `Memberikan Kunci Otorisasi [Leader: ${grantForm.grantLeader ? 'YA' : 'TIDAK'}, Admin: ${grantForm.grantAdmin ? 'YA' : 'TIDAK'}] kepada '${grantForm.memberName}'`);
    showToast(`Kunci Akses Otorisasi untuk ${grantForm.memberName} Berhasil Disimpan!`, 'success', 'KUNCI DIBERIKAN');
    setShowGrantModal(false);
  };

  const handleRevokeAllAccess = (memberName) => {
    const updatedMap = { ...authorizedRoles };
    delete updatedMap[memberName];
    setAuthorizedRoles(updatedMap);
    saveLocal('ymc_authorized_roles', updatedMap);
    addLog('Admin Master', `Mencabut seluruh Kunci Otorisasi Role dari member '${memberName}'`);
    showToast(`Kunci Akses Otorisasi ${memberName} berhasil dicabut!`, 'warning', 'AKSES DICABUT');
  };

  // Only display members who are Master or currently have granted Leader/Admin access
  const authorizedMembersList = roster.filter(m => {
    const isMasterCreator = m.name.toLowerCase() === 'lucifer' || m.name.toLowerCase() === 'fakhri' || m.name.toLowerCase() === 'president fakhri';
    const userAuth = authorizedRoles[m.name];
    return isMasterCreator || (userAuth && (userAuth.leader || userAuth.admin));
  });

  const toggleMemberRoleAuth = (memberName, roleType) => {
    const current = authorizedRoles[memberName] || { leader: false, admin: false };
    const updatedUserAuth = {
      ...current,
      [roleType]: !current[roleType]
    };
    const updatedMap = {
      ...authorizedRoles,
      [memberName]: updatedUserAuth
    };
    setAuthorizedRoles(updatedMap);
    saveLocal('ymc_authorized_roles', updatedMap);

    const newStatus = updatedUserAuth[roleType] ? 'DIBERIKAN IZIN' : 'DICABUT IZINNYA';
    addLog('Admin Master', `Mengubah Otorisasi Kunci Akses ${roleType.toUpperCase()} untuk '${memberName}': ${newStatus}`);
    showToast(`Otorisasi Kunci Akses Mode ${roleType.toUpperCase()} untuk ${memberName} ${newStatus.toLowerCase()}!`, updatedUserAuth[roleType] ? 'success' : 'warning', 'OTORISASI PERMISSION');
  };

  const toggleStrictEnforcement = () => {
    const updated = !strictEnforcement;
    setStrictEnforcement(updated);
    localStorage.setItem('ymc_strict_security', updated ? 'true' : 'false');
    addLog('Admin Master', `Mengubah mode Strict License Enforcement menjadi: ${updated ? 'AKTIF' : 'NONAKTIF'}`);
    showToast(`Strict Security Mode ${updated ? 'Diaktifkan' : 'Dinonaktifkan'}`, updated ? 'warning' : 'info', 'SECURITY CONFIG');
  };

  const filteredLogs = logs.filter(l => {
    const textMatch = (l.text || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                      (l.user || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!textMatch) return false;
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'CRITICAL') {
      return (l.text || '').toLowerCase().includes('admin') || 
             (l.text || '').toLowerCase().includes('hapus') || 
             (l.text || '').toLowerCase().includes('ekspor') ||
             (l.text || '').toLowerCase().includes('brankas') ||
             (l.text || '').toLowerCase().includes('pin') ||
             (l.text || '').toLowerCase().includes('alarm');
    }
    if (activeFilter === 'HIGH_VALUE') {
      return (l.text || '').includes('10M+') || (l.text || '').includes('10.000.000') || (l.text || '').toLowerCase().includes('jumbo') || (l.text || '').toLowerCase().includes('high-value');
    }
    if (activeFilter === 'FINANCE') return (l.text || '').toLowerCase().includes('uang') || (l.text || '').toLowerCase().includes('wd') || (l.text || '').toLowerCase().includes('depo');
    if (activeFilter === 'ROSTER') return (l.text || '').toLowerCase().includes('roster') || (l.text || '').toLowerCase().includes('member');
    if (activeFilter === 'SECURITY') return (l.text || '').toLowerCase().includes('pin') || (l.text || '').toLowerCase().includes('lisensi') || (l.text || '').toLowerCase().includes('security') || (l.text || '').toLowerCase().includes('lockdown');
    return true;
  });

  const exportAuditLog = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ymc_security_audit_log_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addLog('Admin Master', 'Mengekspor Master Security Audit Log.');
  };

  const totalFailedAttempts = Object.values(failedPinAttempts).reduce((a, b) => a + b, 0);

  return (
    <div className="security-hub-container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Emergency Lockdown Banner if Active */}
      {isLockdownActive && (
        <div className="glass-panel-glow" style={{ background: 'rgba(255,51,102,0.18)', border: '2px solid #ff3366', padding: '16px 20px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.8rem', animation: 'bounce 1s infinite' }}>🚨</span>
            <div>
              <h4 style={{ margin: 0, color: '#ff4d6d', fontSize: '1rem', fontWeight: 900, fontFamily: 'var(--font-mono)' }}>EMERGENCY CLUB LOCKDOWN ACTIVE</h4>
              <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#ffb3c1' }}>
                Seluruh aktivitas penarikan kas brankas & penyesuaian data sensitif dibekukan sementara oleh President.
              </p>
            </div>
          </div>
          <button className="btn btn-danger btn-shimmer" onClick={toggleLockdown} style={{ fontSize: '0.8rem', padding: '8px 16px' }}>
            🔓 Matikan Emergency Lockdown
          </button>
        </div>
      )}

      {/* Top Header */}
      <div className="page-header margin-bottom-0">
        <div className="page-title-group">
          <span className="page-eyebrow text-cyan" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Icon name="shield" size={14} /> MASTER BLACK-OPS SECURITY CONTROL
          </span>
          <h2 className="page-title neon-text">Cartel Security & Audit Hub</h2>
          <p className="page-subtitle">Pusat Otorisasi Role, Emergency Lockdown, Intrusion Sensor, & Master Log Audit System</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary btn-sm-action" onClick={exportAuditLog} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Icon name="download" size={14} /> Download Audit Log (JSON)
          </button>
        </div>
      </div>

      {/* Security Status Intel Cards */}
      <div className="club-intel-dashboard" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
        <div className="intel-card" style={{ borderLeft: `4px solid ${isLockdownActive ? '#ff3366' : '#00ff88'}`, cursor: 'pointer' }} onClick={toggleLockdown}>
          <span className="intel-label font-mono">SAKLAR LOCKDOWN DARURAT</span>
          <div className="intel-value font-mono" style={{ fontSize: '1.1rem', color: isLockdownActive ? '#ff3366' : '#00ff88', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className={`hud-dot ${isLockdownActive ? 'red-pulse' : 'green-pulse'}`}></span>
            {isLockdownActive ? '🚨 LOCKDOWN' : '🟢 SAKLAR NORMAL'}
          </div>
          <span className="intel-subtext">{isLockdownActive ? 'Klik untuk Matikan' : 'Klik Aktifkan Lockdown'}</span>
        </div>

        <div className="intel-card" style={{ borderLeft: '4px solid #00d4ff' }}>
          <span className="intel-label font-mono">LIVE USER SESSION RADAR</span>
          <div className="intel-value font-mono text-cyan" style={{ fontSize: '1.05rem' }}>
            👤 {userProfile?.name || 'MASTER'} (ONLINE)
          </div>
          <span className="intel-subtext">Sesi Login Aktif Real-time</span>
        </div>

        <div className="intel-card" style={{ borderLeft: '4px solid #a78bfa' }}>
          <span className="intel-label font-mono">DEVICE INTEL FINGERPRINT</span>
          <div className="intel-value font-mono text-violet" style={{ fontSize: '0.85rem', fontWeight: 800 }}>
            {deviceFingerprint}
          </div>
          <span className="intel-subtext">Sesi Perangkat Terverifikasi</span>
        </div>

        <div className="intel-card" style={{ borderLeft: `4px solid ${totalFailedAttempts > 0 ? '#ff3366' : '#ffb703'}` }}>
          <span className="intel-label font-mono">DETEKSI INTRUSI (SALAH PIN)</span>
          <div className="intel-value font-mono" style={{ fontSize: '1.1rem', color: totalFailedAttempts > 0 ? '#ff3366' : '#ffb703' }}>
            {totalFailedAttempts > 0 ? `⚠️ ${totalFailedAttempts} ATTEMPTS` : '🟢 0 ATTEMPTS'}
          </div>
          <span className="intel-subtext">Detektor Percobaan Peretasan</span>
        </div>

        <div className="intel-card" style={{ borderLeft: '4px solid #ff007f' }}>
          <span className="intel-label font-mono">RISK MONITOR ($10M+)</span>
          <div className="intel-value font-mono text-red" style={{ fontSize: '1.05rem' }}>
            💰 THRESHOLD $10M
          </div>
          <span className="intel-subtext">Detektor Transaksi Jumbo</span>
        </div>

        <div className="intel-card" style={{ borderLeft: '4px solid #00d4ff' }}>
          <span className="intel-label font-mono">PENGURUS BER-IZIN</span>
          <div className="intel-value font-mono text-cyan" style={{ fontSize: '1.4rem' }}>
            {authorizedMembersList.length} Members
          </div>
          <span className="intel-subtext">Pengurus Ber-Kunci Akses</span>
        </div>
      </div>

      {/* SECTION 1: MANUAL MEMBER ROLE AUTHORIZATION WHITELIST */}
      <div className="glass-panel-glow" style={{ padding: '24px', borderRadius: '18px', border: '1px solid rgba(139,92,246,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3 className="neon-text" style={{ fontSize: '1.2rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Icon name="shield" size={18} className="text-cyan" /> Otorisasi Kunci Akses Per Member (Whitelist)
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-soft)', margin: '4px 0 0' }}>
              Menampilkan daftar member yang <strong>diberi izin Kunci Leader/Admin</strong>. Member lain hanya ber-akses Member Read-Only.
            </p>
          </div>

          <button 
            className="btn btn-primary btn-shimmer" 
            onClick={() => {
              const firstAvail = roster.find(m => m.name.toLowerCase() !== 'lucifer' && m.name.toLowerCase() !== 'fakhri')?.name || (roster[0]?.name || '');
              setGrantForm({ memberName: firstAvail, grantLeader: true, grantAdmin: false });
              setShowGrantModal(true);
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <Icon name="key" size={16} /> + Beri Kunci Akses Member
          </button>
        </div>

        <div className="table-responsive" style={{ maxHeight: '280px', overflowY: 'auto' }}>
          <table className="ledger-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>NAMA ANGGOTA IC</th>
                <th>JABATAN ROSTER</th>
                <th>MODE LEADER (PIN 2026)</th>
                <th>MODE ADMIN (PIN 1999)</th>
                <th>STATUS & AKSI</th>
              </tr>
            </thead>
            <tbody>
              {authorizedMembersList.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-muted font-mono" style={{ padding: '20px' }}>
                    Belum ada member yang diberi kunci akses khusus. Klik tombol '+ Beri Kunci Akses Member' di atas!
                  </td>
                </tr>
              ) : authorizedMembersList.map(m => {
                const userAuth = authorizedRoles[m.name] || { leader: false, admin: false };
                const isMasterCreator = m.name.toLowerCase() === 'lucifer' || m.name.toLowerCase() === 'fakhri' || m.name.toLowerCase() === 'president fakhri';
                const hasLeader = userAuth.leader || isMasterCreator;
                const hasAdmin = userAuth.admin || isMasterCreator;

                return (
                  <tr key={m.id || m.name} style={{ background: isMasterCreator ? 'rgba(255,51,102,0.06)' : 'transparent' }}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={m.avatar || '/logo_ymc.png'} alt={m.name} style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', border: isMasterCreator ? '2px solid #ff3366' : '1px solid var(--accent)' }} />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <strong className="text-white" style={{ fontSize: '0.9rem', color: isMasterCreator ? '#ff4d6d' : '#ffffff' }}>{m.name}</strong>
                          {isMasterCreator && <span className="font-mono text-cyan" style={{ fontSize: '0.62rem', fontWeight: 800 }}>👑 PEMBUAT WEBSITE (MASTER)</span>}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-accent font-mono" style={{ fontSize: '0.68rem' }}>{m.rank}</span>
                    </td>
                    <td>
                      {isMasterCreator ? (
                        <span className="badge badge-accent font-mono" style={{ fontSize: '0.68rem' }}>PERMANENT MASTER</span>
                      ) : (
                        <button 
                          className={`btn ${hasLeader ? 'btn-primary' : 'btn-secondary'} btn-sm-action`}
                          onClick={() => toggleMemberRoleAuth(m.name, 'leader')}
                          style={{ fontSize: '0.72rem', padding: '4px 12px' }}
                        >
                          {hasLeader ? '⚔️ LEADER: AKTIF' : '🔒 LEADER: TERKUNCI'}
                        </button>
                      )}
                    </td>
                    <td>
                      {isMasterCreator ? (
                        <span className="badge badge-danger font-mono" style={{ fontSize: '0.68rem' }}>PERMANENT MASTER</span>
                      ) : (
                        <button 
                          className={`btn ${hasAdmin ? 'btn-danger' : 'btn-secondary'} btn-sm-action`}
                          onClick={() => toggleMemberRoleAuth(m.name, 'admin')}
                          style={{ fontSize: '0.72rem', padding: '4px 12px' }}
                        >
                          {hasAdmin ? '⚡ ADMIN: AKTIF' : '🔒 ADMIN: TERKUNCI'}
                        </button>
                      )}
                    </td>
                    <td>
                      {isMasterCreator ? (
                        <span className="badge badge-danger font-mono" style={{ fontSize: '0.65rem' }}>👑 MASTER CREATOR</span>
                      ) : (
                        <button 
                          className="btn btn-secondary btn-sm-action text-red" 
                          onClick={() => handleRevokeAllAccess(m.name)}
                          style={{ fontSize: '0.68rem', padding: '4px 10px', borderColor: 'rgba(255,51,102,0.3)' }}
                        >
                          🚫 Cabut Kunci
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {/* SECTION 2: COMPLETE SYSTEM SECURITY AUDIT LOGS */}
      <div className="glass-panel-glow" style={{ padding: '24px', borderRadius: '18px', border: '1px solid rgba(139,92,246,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3 className="neon-text" style={{ fontSize: '1.2rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Icon name="activity" size={18} className="text-cyan" /> Master Audit Log Aktivitas Pengguna
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-soft)', margin: '4px 0 0' }}>
              Rekam jejak digital seluruh tindakan, transaksi, & perubahan data di sistem YMC.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input 
              type="text" 
              className="form-input font-mono" 
              placeholder="Cari aktivitas / user..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)} 
              style={{ width: '220px', padding: '6px 12px', fontSize: '0.78rem' }} 
            />
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {['ALL', 'CRITICAL', 'HIGH_VALUE', 'FINANCE', 'ROSTER', 'SECURITY'].map(f => (
                <button 
                  key={f} 
                  className={`btn-role-chip ${activeFilter === f ? 'active member' : ''}`}
                  onClick={() => setActiveFilter(f)}
                  style={{ fontSize: '0.68rem', padding: '4px 10px' }}
                >
                  {f === 'HIGH_VALUE' ? '💰 10M+ RISK' : f}
                </button>
              ))}
              <button 
                className="btn btn-secondary btn-sm-action text-red" 
                onClick={handleClearAuditLogs}
                style={{ fontSize: '0.68rem', padding: '4px 10px', marginLeft: '6px' }}
              >
                🗑️ Bersihkan Log
              </button>
            </div>
          </div>
        </div>

        <div className="table-responsive" style={{ maxHeight: '480px', overflowY: 'auto' }}>
          <table className="ledger-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>WAKTU</th>
                <th>AKTOR / USER</th>
                <th>DETAIL LOG AKTIVITAS SYSTEM</th>
                <th>LEVEL RISIKO</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center text-muted font-mono" style={{ padding: '24px' }}>
                    Tidak ada catatan audit log yang cocok dengan filter.
                  </td>
                </tr>
              ) : filteredLogs.map(l => {
                const isCritical = (l.text || '').toLowerCase().includes('admin') || (l.text || '').toLowerCase().includes('hapus') || (l.text || '').toLowerCase().includes('ekspor');
                const isMedium = (l.text || '').toLowerCase().includes('sanksi') || (l.text || '').toLowerCase().includes('note');
                
                return (
                  <tr key={l.id}>
                    <td className="font-mono text-cyan" style={{ fontSize: '0.75rem', width: '150px' }}>
                      ⏱️ {l.time}
                    </td>
                    <td className="font-mono text-white" style={{ fontSize: '0.8rem', fontWeight: 800, width: '140px' }}>
                      👤 {l.user || 'Sistem'}
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: 1.5 }}>
                      {l.text}
                    </td>
                    <td style={{ width: '120px' }}>
                      {isCritical ? (
                        <span className="badge badge-danger font-mono" style={{ fontSize: '0.6rem' }}>🔴 CRITICAL</span>
                      ) : isMedium ? (
                        <span className="badge badge-warning font-mono" style={{ fontSize: '0.6rem' }}>🟡 MEDIUM</span>
                      ) : (
                        <span className="badge badge-success font-mono" style={{ fontSize: '0.6rem' }}>🟢 STANDARD</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL GRANT ACCESS TO MEMBER */}
      {showGrantModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowGrantModal(false)}>
          <div className="modal-content glass-panel-glow form-premium" onClick={e => e.stopPropagation()} style={{ maxWidth: '460px', width: '100%', padding: '28px', borderRadius: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', paddingBottom: '12px', borderBottom: '1px solid rgba(139,92,246,0.3)' }}>
              <h3 className="neon-text" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}>
                <Icon name="key" size={18} className="text-cyan" /> Berikan Kunci Otorisasi Per Member
              </h3>
              <button className="toast-close-btn" onClick={() => setShowGrantModal(false)}>✕</button>
            </div>

            <form onSubmit={handleGrantAccessSubmit}>
              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label className="form-label" style={{ color: 'var(--accent)', fontWeight: 800 }}>Pilih Anggota Roster IC</label>
                <select 
                  className="form-select font-mono" 
                  required 
                  value={grantForm.memberName} 
                  onChange={e => setGrantForm({ ...grantForm, memberName: e.target.value })}
                  style={{ fontSize: '0.9rem', padding: '10px' }}
                >
                  {roster.map(m => (
                    <option key={m.id || m.name} value={m.name}>
                      {m.name} ({m.rank})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '20px', background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <label className="form-label" style={{ marginBottom: '10px' }}>Pilih Kunci Otorisasi Role yang Diberikan:</label>
                
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', cursor: 'pointer', fontSize: '0.88rem' }}>
                  <input 
                    type="checkbox" 
                    checked={grantForm.grantLeader} 
                    onChange={e => setGrantForm({ ...grantForm, grantLeader: e.target.checked })} 
                    style={{ width: '18px', height: '18px', accentColor: '#8b5cf6' }}
                  />
                  <span className="font-mono text-cyan" style={{ fontWeight: 800 }}>⚔️ Mode Leader (PIN 2026)</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.88rem' }}>
                  <input 
                    type="checkbox" 
                    checked={grantForm.grantAdmin} 
                    onChange={e => setGrantForm({ ...grantForm, grantAdmin: e.target.checked })} 
                    style={{ width: '18px', height: '18px', accentColor: '#ff3366' }}
                  />
                  <span className="font-mono text-red" style={{ fontWeight: 800 }}>⚡ Mode Admin (PIN 1999)</span>
                </label>
              </div>

              <div className="modal-buttons" style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowGrantModal(false)}>Batal</button>
                <button type="submit" className="btn btn-primary btn-shimmer">Simpan Otorisasi Kunci</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// INTRO / SPLASH SCREEN COMPONENT (GOD-TIER CINEMATIC CHARACTER SHOWCASE)
// ==========================================
function IntroScreen({ onEnter, clubName, clubSubtitle, userProfile, roster = [] }) {
  const hasProfile = !!(userProfile && userProfile.name);

  let myMemberData;
  if (hasProfile) {
    const activeName = userProfile.name;
    const rosterData = roster.find(m => m.name?.toLowerCase() === activeName?.toLowerCase());
    myMemberData = {
      name: userProfile.name,
      rank: userProfile.rank || rosterData?.rank || 'MEMBER',
      avatar: userProfile.avatar || rosterData?.avatar || '/logo_ymc.png',
      phone: userProfile.phone || rosterData?.phone || '555-0199',
      backstory: rosterData?.backstory || 'Anggota Resmi YMC Satu Mimpi. Memegang teguh persaudaraan & mengabdi pada klub di Roxwood County.',
      patches: rosterData?.patches || ['1%']
    };
  } else {
    // VISITOR / TAMU YANG BELUM EDIT PROFIL
    myMemberData = {
      name: clubName || 'YOUNG MC 1%',
      rank: 'WELCOME TO CLUBHOUSE',
      avatar: '/logo_ymc.png',
      backstory: 'Selamat datang di Portal Komando Digital YMC. Silakan klik tombol di bawah untuk masuk & atur profil karakter kamu di header atas.',
      patches: ['FIRST 9', '1%', 'ROXWOOD']
    };
  }

  const patches = myMemberData.patches && myMemberData.patches.length > 0 
    ? myMemberData.patches 
    : ['FIRST 9', '1%', 'LIFE MEMBER'];

  const playEngineSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Low engine sub rumble oscillator
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(45, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(190, ctx.currentTime + 0.3);
      osc.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.7);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.7);
    } catch (e) {}
  };

  const handleEnterClick = () => {
    playEngineSound();
    onEnter();
  };

  return (
    <div 
      className="intro-screen-overlay animate-fade-in"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundImage: `linear-gradient(180deg, rgba(8, 6, 18, 0.75) 0%, rgba(16, 11, 34, 0.85) 50%, rgba(5, 4, 12, 0.96) 100%), url('/bg_members.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        textAlign: 'center',
        overflowY: 'auto'
      }}
    >
      {/* Ambient background glowing elements */}
      <div className="grid-overlay-layer" style={{ opacity: 0.4 }}></div>
      <div className="ambient-glow-orb orb-orange" style={{ width: '800px', height: '800px', opacity: 0.3 }}></div>
      <div className="ambient-glow-orb orb-gold" style={{ width: '700px', height: '700px', opacity: 0.25 }}></div>

      <div style={{ maxWidth: '440px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', zIndex: 2, margin: 'auto' }}>
        
        {/* Header Title & Rotating Radar Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '4px' }}>
          <div style={{ position: 'relative', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: '-4px', borderRadius: '50%', border: '1.5px dashed rgba(0,212,255,0.6)', animation: 'spinRing 12s linear infinite' }}></div>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', padding: '6px', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(0,212,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/logo_ymc.png" alt="YMC" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          </div>
          <div style={{ textAlign: 'left' }}>
            <h2 className="neon-text" style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem', letterSpacing: '0.08em', margin: 0, lineHeight: 1 }}>
              {clubName || 'YOUNG MC 1%'}
            </h2>
            <p className="font-mono text-cyan" style={{ fontSize: '0.68rem', letterSpacing: '0.12em', margin: '2px 0 0', fontWeight: 700 }}>
              {clubSubtitle || 'ROXWOOD COUNTY • SATU MIMPI'}
            </p>
          </div>
        </div>

        {/* FEATURED CHARACTER CARD (SHOWCASE CARD MATCHING USER REQUEST) */}
        <div 
          className="glass-panel-glow animate-fade-in"
          style={{
            width: '100%',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1.5px solid rgba(139, 92, 246, 0.5)',
            background: 'linear-gradient(180deg, rgba(24, 20, 48, 0.95) 0%, rgba(10, 8, 22, 0.99) 100%)',
            boxShadow: '0 0 50px rgba(139, 92, 246, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
            textAlign: 'left'
          }}
        >
          {/* Portrait Photo Container */}
          <div style={{ width: '100%', height: '270px', position: 'relative', overflow: 'hidden', background: '#0a0816' }}>
            {myMemberData.avatar ? (
              <img 
                src={myMemberData.avatar} 
                alt={myMemberData.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', filter: 'brightness(1) contrast(1.05)' }} 
              />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(139,92,246,0.3) 0%, rgba(0,212,255,0.15) 100%)' }}>
                <span style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--primary)', fontFamily: 'var(--font-mono)' }}>
                  {myMemberData.name?.charAt(0)?.toUpperCase() || 'Y'}
                </span>
              </div>
            )}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(10, 8, 22, 0.95) 100%)' }}></div>
            <span className="badge badge-accent font-mono" style={{ position: 'absolute', top: '14px', right: '14px', fontSize: '0.65rem', padding: '4px 10px', boxShadow: '0 0 10px rgba(0,212,255,0.4)' }}>
              OFFICIAL MEMBER BADGE
            </span>
          </div>

          {/* Member Info Content */}
          <div style={{ padding: '20px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>⚡</span>
              <span className="font-mono text-cyan" style={{ fontSize: '0.72rem', fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                {myMemberData.rank || 'PRESIDENT'}
              </span>
            </div>

            <h1 className="neon-text" style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', margin: '0 0 10px', letterSpacing: '0.04em', color: '#ffffff' }}>
              {myMemberData.name || 'YOUNG JII'}
            </h1>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-soft)', lineHeight: 1.5, fontStyle: 'italic', margin: '0 0 16px 0' }}>
              "{myMemberData.backstory || 'Pemimpin tertinggi YMC. Memimpin dengan visi Satu Mimpi — mengarahkan klub menuju kejayaan jalanan Roxwood County.'}"
            </p>

            {/* Patches */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {patches.map(p => (
                <span 
                  key={p} 
                  className="patch-tag font-mono" 
                  style={{ 
                    fontSize: '0.68rem', 
                    padding: '4px 12px', 
                    borderRadius: '6px', 
                    background: p === '1%' ? 'rgba(139,92,246,0.2)' : p.includes('First') || p.includes('FIRST') ? 'rgba(255,51,102,0.18)' : 'rgba(0,212,255,0.15)', 
                    border: `1px solid ${p === '1%' ? 'var(--primary)' : p.includes('First') || p.includes('FIRST') ? 'var(--danger)' : 'var(--accent)'}`,
                    color: '#ffffff',
                    fontWeight: 800
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Enter Clubhouse Shimmer Button */}
        <button 
          className="btn btn-primary btn-shimmer" 
          onClick={handleEnterClick}
          style={{
            width: '100%',
            padding: '16px 24px',
            fontSize: '1.05rem',
            fontWeight: 900,
            letterSpacing: '0.08em',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #00d4ff 100%)',
            boxShadow: '0 0 40px rgba(139, 92, 246, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
            cursor: 'pointer'
          }}
        >
          🏍️ MASUK KE CLUBHOUSE SYSTEM <Icon name="arrowUpRight" size={20} />
        </button>

        <span style={{ fontSize: '0.68rem', color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
          SYSTEM READY • ROXWOOD COUNTY FIVE M ROLEPLAY V2.5
        </span>
      </div>
    </div>
  );
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleDismissIntro = () => {
    setShowIntro(false);
    if (!userProfile || !userProfile.name) {
      setEditProfileForm({ name: '', phone: '555-0199', avatar: '/logo_ymc.png', rank: 'PROSPECT' });
      setShowEditProfileModal(true);
    }
  };

  const [activeTab, setActiveTab] = useState('home');
  const [userRole, setUserRole] = useState('member'); // 'member' | 'leader' | 'admin'
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [targetRole, setTargetRole] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Editable User Profile State (Default null for fresh user experience from zero)
  const [userProfile, setUserProfile] = useState(() => {
    // Force clear once to allow testing zero-experience fresh start
    if (!localStorage.getItem('ymc_fresh_start_v1')) {
      localStorage.removeItem('ymc_user_profile');
      localStorage.setItem('ymc_fresh_start_v1', 'true');
      return null;
    }
    const saved = localStorage.getItem('ymc_user_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return null;
  });

  const [securityKeys, setSecurityKeys] = useState(() => {
    const saved = localStorage.getItem('ymc_security_keys');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_SECURITY_KEYS;
  });

  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [editProfileForm, setEditProfileForm] = useState(() => userProfile || { name: '', phone: '555-0199', avatar: '/logo_ymc.png', rank: 'PROSPECT', accessKey: 'YMC-MEMBER-999' });

  const handleOpenEditProfile = () => {
    setEditProfileForm(userProfile || { name: '', phone: '555-0199', avatar: '/logo_ymc.png', rank: 'PROSPECT', accessKey: 'YMC-MEMBER-999' });
    setShowEditProfileModal(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Ukuran file foto terlalu besar! Maksimal 5MB.', 'error', 'UKURAN FOTO BESAR');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditProfileForm(prev => ({ ...prev, avatar: reader.result }));
        showToast('Foto profil dari galeri berhasil dimuat!', 'info', 'FOTO TERPILIH');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!editProfileForm.name.trim()) return;

    setUserProfile(editProfileForm);
    localStorage.setItem('ymc_user_profile', JSON.stringify(editProfileForm));

    // SYNC WITH ROSTER MEMBER LIST!
    const existingIndex = roster.findIndex(m => 
      m.name.toLowerCase() === editProfileForm.name.toLowerCase() ||
      (userProfile.name && m.name.toLowerCase() === userProfile.name.toLowerCase())
    );

    let updatedRoster = [...roster];
    if (existingIndex !== -1) {
      // Update existing roster member
      updatedRoster[existingIndex] = {
        ...updatedRoster[existingIndex],
        name: editProfileForm.name,
        phone: editProfileForm.phone || '555-0199',
        rank: editProfileForm.rank,
        avatar: editProfileForm.avatar
      };
    } else {
      // Add new member to roster automatically if not found
      const newRosterMember = {
        id: Date.now().toString(),
        name: editProfileForm.name,
        phone: editProfileForm.phone || '555-0199',
        rank: editProfileForm.rank,
        avatar: editProfileForm.avatar,
        backstory: 'Profil Pengguna Aktif Sistem YMC.',
        patches: ['1%']
      };
      updatedRoster.push(newRosterMember);
    }
    
    setRoster(updatedRoster);
    saveLocal('ymc_roster', updatedRoster);

    setShowEditProfileModal(false);
    showToast('Profil pengguna & Roster Member tersinkronisasi 100%!', 'success', 'SINKRONISASI BERHASIL');
    addLog(isAdmin ? 'Admin' : 'User', `Memperbarui & menyinkronkan profil pengguna: ${editProfileForm.name}`);
  };

  const [authMode, setAuthMode] = useState('register'); // 'login' | 'register'
  const [authLoginForm, setAuthLoginForm] = useState({ identifier: '', password: '' });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const inputId = authLoginForm.identifier.trim().toLowerCase();
    const inputPass = authLoginForm.password.trim();

    if (!inputId) {
      showToast('Masukkan Nama IC / No. HP terlebih dahulu!', 'error', 'LOGIN GAGAL');
      return;
    }

    // Master Creator President bypass
    if ((inputId.includes('lucifer') || inputId.includes('fakhri') || inputId.includes('president')) && (inputPass === '777999' || inputPass === '1999')) {
      const masterProfile = {
        name: 'LUCIFER',
        phone: '555-0100',
        rank: 'PRESIDENT',
        avatar: '/president.png',
        password: inputPass
      };
      setUserProfile(masterProfile);
      localStorage.setItem('ymc_user_profile', JSON.stringify(masterProfile));
      setIsMasterVerified(true);
      localStorage.setItem('ymc_master_verified', 'true');
      setUserRole('admin');
      localStorage.setItem('ymc_user_role', 'admin');
      setShowEditProfileModal(false);
      showToast('👑 Selamat datang kembali, President LUCIFER! Akses Master Unlocked.', 'success', 'LOGIN MASTER SUCCESS');
      return;
    }

    // Search in roster
    const foundUser = roster.find(m => 
      m.name?.toLowerCase().trim() === inputId ||
      m.phone?.toLowerCase().trim() === inputId
    );

    if (!foundUser) {
      showToast('Akun Karakter IC tidak ditemukan di Roster! Silakan klik "Daftar Akun Baru".', 'error', 'AKUN TIDAK DITEMUKAN');
      return;
    }

    if (foundUser.password && foundUser.password !== inputPass) {
      showToast('Password Akun Salah! Periksa kembali kata sandi Anda.', 'error', 'PASSWORD SALAH');
      return;
    }

    const matchedProfile = {
      name: foundUser.name,
      phone: foundUser.phone || '555-0199',
      rank: foundUser.rank || 'MEMBER',
      avatar: foundUser.avatar || '/logo_ymc.png',
      password: foundUser.password || inputPass
    };

    setUserProfile(matchedProfile);
    localStorage.setItem('ymc_user_profile', JSON.stringify(matchedProfile));
    setShowEditProfileModal(false);
    showToast(`Selamat datang kembali, ${foundUser.name}! Profil berhasil dimuat.`, 'success', 'LOGIN SUCCESS');
    addLog('User', `Member '${foundUser.name}' berhasil login ke akun dari perangkat baru.`);
  };

  const handleLogout = () => {
    setUserProfile(null);
    setUserRole('member');
    localStorage.removeItem('ymc_user_profile');
    localStorage.removeItem('ymc_user_role');
    showToast('Sesi akun berhasil ditutup. Aman untuk PC Warnet / Perangkat Publik!', 'info', 'LOGOUT SESI AKUN');
    setEditProfileForm({ name: '', phone: '555-0199', avatar: '/logo_ymc.png', rank: 'PROSPECT', password: '' });
    setAuthMode('login');
    setShowEditProfileModal(true);
  };

  // Toast Notification System
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success', title = '') => {
    const toastId = Date.now();
    const defaultTitles = {
      success: 'AKSI BERHASIL',
      error: 'PERINGATAN / ERROR',
      info: 'INFORMASI YMC',
      warning: 'PERHATIAN'
    };
    setToast({
      id: toastId,
      title: title || defaultTitles[type] || 'NOTIFIKASI YMC',
      message,
      type
    });
    setTimeout(() => {
      setToast(prev => (prev && prev.id === toastId ? null : prev));
    }, 4500);
  };

  const isLeader = userRole === 'leader';
  const isAdmin = userRole === 'admin';
  const isLeaderOrAdmin = userRole === 'leader' || userRole === 'admin';

  const [confirmModal, setConfirmModal] = useState({ isOpen: false, title: '', message: '', onConfirm: null, type: 'warning' });

  const showConfirm = (title, message, onConfirm, type = 'warning') => {
    setConfirmModal({ isOpen: true, title, message, onConfirm, type });
  };

  const hideConfirm = () => {
    setConfirmModal(prev => ({ ...prev, isOpen: false }));
  };

  const handleExportPDF = (sectionId, title) => {
    const printWindow = window.open('', '_blank');
    const content = document.getElementById(sectionId)?.innerHTML || '';
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>YMC - ${title}</title>
        <style>
          body { font-family: Arial, sans-serif; background: white; color: #111; padding: 20px; }
          table { width: 100%; border-collapse: collapse; margin: 16px 0; }
          th, td { border: 1px solid #ccc; padding: 8px 12px; text-align: left; font-size: 13px; }
          th { background: #f0f0f0; font-weight: bold; text-transform: uppercase; font-size: 11px; }
          h1 { font-size: 20px; margin-bottom: 4px; }
          h2, h3 { font-size: 16px; }
          .no-print { display: none !important; }
          p { font-size: 13px; color: #444; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        <h1>YMC — ${title}</h1>
        <p>Dicetak: ${new Date().toLocaleString('id-ID')}</p>
        <hr/>
        ${content}
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // App Data States
  const [roster, setRoster] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [vault, setVault] = useState([]);
  const [logs, setLogs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [sales, setSales] = useState([]);
  const [financeLogs, setFinanceLogs] = useState([]);
  const [requests, setRequests] = useState([]);
  const [rosterRequests, setRosterRequests] = useState([]);
  // New feature states
  const [wars, setWars] = useState([]);
  const [heists, setHeists] = useState([]);
  const [events, setEvents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [sanctions, setSanctions] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [notes, setNotes] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [appSettings, setAppSettings] = useState({ adminPin: '1999', leaderPin: '2026', theme: 'dark', clubName: 'YOUNG MC', version: '2.0.0' });
  const [globalSearch, setGlobalSearch] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Load Data from LocalStorage
  useEffect(() => {
    const getLocal = (key, defaultVal) => {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultVal;
    };

    const savedRole = localStorage.getItem('ymc_user_role');
    if (savedRole) setUserRole(savedRole);

    // Force clear roster — bump to v3 to wipe old data
    if (!localStorage.getItem('ymc_roster_cleared_v3')) {
      setRoster([]);
      localStorage.setItem('ymc_roster', '[]');
      localStorage.setItem('ymc_roster_cleared_v3', 'true');
      localStorage.removeItem('ymc_roster_cleared_v2');
    } else {
      setRoster(getLocal('ymc_roster', []));
    }
    setMeetings(getLocal('ymc_meetings', INITIAL_MEETINGS));
    const rawVault = getLocal('ymc_vault', INITIAL_VAULT);
    const migratedVault = rawVault.map(item => {
      if (item.safe !== undefined && item.stokSistem !== undefined) {
        return item;
      }
      const defaultItem = INITIAL_VAULT.find(d => d.name === item.name);
      const safeName = defaultItem ? defaultItem.safe : 'Boss Safe';
      let stokS = item.stokSistem;
      if (stokS === undefined) {
        if (item.stokAwal !== undefined) {
          const totalDep = Array.isArray(item.deposits) ? item.deposits.reduce((a, b) => a + b, 0) : 0;
          const totalWith = Array.isArray(item.withdrawals) ? item.withdrawals.reduce((a, b) => a + b, 0) : 0;
          stokS = item.stokAwal + totalDep - totalWith;
        } else {
          stokS = defaultItem ? defaultItem.stokSistem : 0;
        }
      }
      return {
        name: item.name,
        category: item.category || (defaultItem ? defaultItem.category : 'Crafting'),
        safe: safeName,
        stokSistem: stokS,
        brankas: item.brankas !== undefined ? item.brankas : (defaultItem ? defaultItem.brankas : 0)
      };
    });
    setVault(migratedVault);
    setLogs(getLocal('ymc_logs', INITIAL_LOGS));
    setApplicants(getLocal('ymc_applicants', []));
    setAnnouncements(getLocal('ymc_announcements', INITIAL_ANNOUNCEMENTS));
    setSales(getLocal('ymc_sales', INITIAL_SALES));
    setFinanceLogs(getLocal('ymc_finance', INITIAL_FINANCE));
    setRequests(getLocal('ymc_requests', INITIAL_REQUESTS));
    setRosterRequests(getLocal('ymc_roster_requests', []));
    setWars(getLocal('ymc_wars', []));
    setHeists(getLocal('ymc_heists', []));
    setEvents(getLocal('ymc_events', []));
    setAttendance(getLocal('ymc_attendance', []));
    setSanctions(getLocal('ymc_sanctions', []));
    setLeaveRequests(getLocal('ymc_leave_requests', [
      {
        id: 'leave-101',
        nama: 'kevin',
        waktu: '1hari',
        alasan: 'kesibukan pribadi',
        status: 'Approved',
        date: new Date().toLocaleDateString('id-ID'),
        approvedBy: 'MC - PRESIDENT',
        reactions: { laughing: 1, approved: 1 }
      }
    ]));
    setNotes(getLocal('ymc_notes', []));
    setNotifications(getLocal('ymc_notifications', []));
    setAppSettings(getLocal('ymc_settings', { adminPin: '1999', leaderPin: '2026', theme: 'dark', clubName: 'YOUNG MC', version: '2.0.0' }));
  }, []);

  // Save Helper
  const saveLocal = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // Role Access Handler (3 Modes: Member, Leader, Admin)
  const handleSelectRole = (role) => {
    if (role === 'member') {
      setUserRole('member');
      localStorage.setItem('ymc_user_role', 'member');
      setShowRoleModal(false);
      setPinInput('');
      addLog('System', 'Berpindah ke Mode Member (Read-Only Viewer)');
      return;
    }
    if (userRole === role) return;
    setTargetRole(role);
    setShowRoleModal(true);
    setPinError('');
    setPinInput('');
  };

  const [authorizedRoles, setAuthorizedRoles] = useState(() => {
    const saved = localStorage.getItem('ymc_authorized_roles');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      'Fakhri': { leader: true, admin: true },
      'LUCIFER': { leader: true, admin: true },
      'Young Jii': { leader: true, admin: true },
      'Jax': { leader: true, admin: false },
      'Chibs': { leader: true, admin: false }
    };
  });

  const [isLockdownActive, setIsLockdownActive] = useState(() => {
    return localStorage.getItem('ymc_emergency_lockdown') === 'true';
  });

  const [failedPinAttempts, setFailedPinAttempts] = useState({});

  const toggleLockdown = () => {
    const nextState = !isLockdownActive;
    setIsLockdownActive(nextState);
    localStorage.setItem('ymc_emergency_lockdown', nextState ? 'true' : 'false');
    addLog('Admin Master', `🚨 EMERGENCY LOCKDOWN KLUB ${nextState ? 'DIAKTIFKAN' : 'DINONAKTIFKAN'} OLEH PRESIDENT!`);
    addNotif('alertTriangle', `🚨 EMERGENCY LOCKDOWN KLUB ${nextState ? 'DIAKTIFKAN' : 'DINONAKTIFKAN'} OLEH PRESIDENT!`, nextState ? 'red' : 'green');
    showToast(`Emergency Lockdown Klub ${nextState ? 'DIAKTIFKAN' : 'DINONAKTIFKAN'}!`, nextState ? 'error' : 'success', 'LOCKDOWN STATE');
  };

  const [isMasterVerified, setIsMasterVerified] = useState(() => {
    return localStorage.getItem('ymc_master_verified') === 'true';
  });

  const [masterSecretKey, setMasterSecretKey] = useState(() => {
    return localStorage.getItem('ymc_master_secret_key') || '777999';
  });

  const submitRolePin = () => {
    const currentName = userProfile?.name || 'Pengunjung';
    if (!userProfile?.name) {
      setPinError('Profil Karakter IC Anda belum dibuat! Silakan buat profil terlebih dahulu.');
      return;
    }

    const normName = currentName.trim().toLowerCase();
    const authKey = Object.keys(authorizedRoles).find(k => k.trim().toLowerCase() === normName) || currentName;
    const userAuth = authorizedRoles[authKey] || { leader: false, admin: false };
    
    // Check Master Secret Key / PIN (Default: 777999 or custom Master Key)
    const masterKeyInput = pinInput.trim();
    const isMasterKeyMatch = masterKeyInput === masterSecretKey || masterKeyInput === '777999';
    const isMasterCreator = isMasterVerified || isMasterKeyMatch || normName.includes('lucifer') || normName.includes('fakhri') || normName.includes('president');

    if (isMasterKeyMatch) {
      setIsMasterVerified(true);
      localStorage.setItem('ymc_master_verified', 'true');
      setUserRole('admin');
      localStorage.setItem('ymc_user_role', 'admin');
      setShowRoleModal(false);
      setPinInput('');
      setFailedPinAttempts(prev => ({ ...prev, [currentName]: 0 }));
      addLog('Master Creator', `👑 Verifikasi Kunci Master Rahasia President (777999) Berhasil oleh: ${currentName}`);
      showToast(`👑 TERVERIFIKASI SEBAGAI PRESIDENT / MASTER CREATOR YMC!`, 'success', 'MASTER KEY VERIFIED');
      return;
    }

    if (targetRole === 'admin') {
      const requiredPin = appSettings.adminPin || '1999';
      if (pinInput !== requiredPin) {
        const attempts = (failedPinAttempts[currentName] || 0) + 1;
        setFailedPinAttempts(prev => ({ ...prev, [currentName]: attempts }));

        if (attempts >= 3) {
          addLog('SECURITY ALARM', `🔴 INTRUSION ALERT: Profil '${currentName}' Gagal Memasukkan PIN ADMIN ${attempts}x Berturut-turut!`);
          addNotif('shield', `⚠️ PERINGATAN INTRUSI: ${currentName} gagal memasukkan PIN Admin 3x!`, 'red');
          showToast(`🔴 PERINGATAN INTRUSI! ${attempts}x Percobaan PIN Admin gagal oleh ${currentName}!`, 'error', 'INTRUSION ALERT');
        }
        setPinError(`PIN Admin Salah! (Percobaan ${attempts}/3)`);
        setPinInput('');
        return;
      }

      if (!userAuth.admin && !isMasterCreator) {
        setPinError(`⛔ AKSES DITOLAK! Profil '${currentName}' BELUM DIBERI KUNCI OTORISASI ADMIN oleh President. Walaupun PIN benar, Anda tetap tidak bisa masuk!`);
        addLog('SECURITY ALARM', `⛔ UNAPPROVED ACCESS ATTEMPT: Profil '${currentName}' mencoba masuk Mode Admin tanpa Izin Kunci Admin.`);
        setPinInput('');
        return;
      }

      setFailedPinAttempts(prev => ({ ...prev, [currentName]: 0 }));
      setUserRole('admin');
      localStorage.setItem('ymc_user_role', 'admin');
      setShowRoleModal(false);
      setPinInput('');
      addLog('Admin', `Berhasil verifikasi PIN & Kunci Otorisasi Admin untuk profil: ${currentName}`);
    } else if (targetRole === 'leader') {
      const requiredPin = appSettings.leaderPin || '2026';
      if (pinInput !== requiredPin) {
        const attempts = (failedPinAttempts[currentName] || 0) + 1;
        setFailedPinAttempts(prev => ({ ...prev, [currentName]: attempts }));

        if (attempts >= 3) {
          addLog('SECURITY ALARM', `🔴 INTRUSION ALERT: Profil '${currentName}' Gagal Memasukkan PIN LEADER ${attempts}x Berturut-turut!`);
          addNotif('shield', `⚠️ PERINGATAN INTRUSI: ${currentName} gagal memasukkan PIN Leader 3x!`, 'red');
          showToast(`🔴 PERINGATAN INTRUSI! ${attempts}x Percobaan PIN Leader gagal oleh ${currentName}!`, 'error', 'INTRUSION ALERT');
        }
        setPinError(`PIN Leader Salah! (Percobaan ${attempts}/3)`);
        setPinInput('');
        return;
      }

      if (!userAuth.leader && !userAuth.admin && !isMasterCreator) {
        setPinError(`⛔ AKSES DITOLAK! Profil '${currentName}' BELUM DIBERI KUNCI OTORISASI LEADER oleh Admin. Walaupun PIN benar, Anda tetap tidak bisa masuk!`);
        addLog('SECURITY ALARM', `⛔ UNAPPROVED ACCESS ATTEMPT: Profil '${currentName}' mencoba masuk Mode Leader tanpa Izin Kunci Leader.`);
        setPinInput('');
        return;
      }

      setFailedPinAttempts(prev => ({ ...prev, [currentName]: 0 }));
      setUserRole('leader');
      localStorage.setItem('ymc_user_role', 'leader');
      setShowRoleModal(false);
      setPinInput('');
      addLog('Leader', `Berhasil verifikasi PIN & Kunci Otorisasi Leader untuk profil: ${currentName}`);
    }
  };

  // Add Log Entry
  const addLog = (user, text) => {
    const now = new Date();
    const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newLog = {
      id: Date.now().toString(),
      timestamp: timeStr,
      user,
      text
    };
    const updated = [newLog, ...logs];
    setLogs(updated);
    saveLocal('ymc_logs', updated);
  };

  // JSON Backup export
  const exportBackup = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(
      JSON.stringify({ roster, meetings, vault, logs, applicants, announcements, sales, financeLogs, requests, wars, heists, events, attendance, sanctions, notes })
    );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ymc_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addLog(isAdmin ? 'Admin' : 'Sistem', 'Melakukan ekspor seluruh database YMC.');
  };

  // JSON Backup import
  const importBackup = (e) => {
    const fileReader = new FileReader();
    fileReader.readAsText(e.target.files[0], "UTF-8");
    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.vault && parsed.roster) {
          setRoster(parsed.roster); setMeetings(parsed.meetings || []);
          setVault(parsed.vault); setLogs(parsed.logs || []);
          setApplicants(parsed.applicants || []);
          setAnnouncements(parsed.announcements || INITIAL_ANNOUNCEMENTS);
          setSales(parsed.sales || INITIAL_SALES);
          setFinanceLogs(parsed.financeLogs || INITIAL_FINANCE);
          setRequests(parsed.requests || INITIAL_REQUESTS);
          if (parsed.wars) setWars(parsed.wars);
          if (parsed.heists) setHeists(parsed.heists);
          if (parsed.events) setEvents(parsed.events);
          if (parsed.attendance) setAttendance(parsed.attendance);
          if (parsed.sanctions) setSanctions(parsed.sanctions);
          if (parsed.notes) setNotes(parsed.notes);

          saveLocal('ymc_roster', parsed.roster); saveLocal('ymc_meetings', parsed.meetings || []);
          saveLocal('ymc_vault', parsed.vault); saveLocal('ymc_logs', parsed.logs || []);
          saveLocal('ymc_applicants', parsed.applicants || []);
          saveLocal('ymc_announcements', parsed.announcements || INITIAL_ANNOUNCEMENTS);
          saveLocal('ymc_sales', parsed.sales || INITIAL_SALES);
          saveLocal('ymc_finance', parsed.financeLogs || INITIAL_FINANCE);
          saveLocal('ymc_requests', parsed.requests || INITIAL_REQUESTS);
          if (parsed.wars) saveLocal('ymc_wars', parsed.wars);
          if (parsed.heists) saveLocal('ymc_heists', parsed.heists);
          if (parsed.events) saveLocal('ymc_events', parsed.events);
          if (parsed.attendance) saveLocal('ymc_attendance', parsed.attendance);
          if (parsed.sanctions) saveLocal('ymc_sanctions', parsed.sanctions);
          if (parsed.notes) saveLocal('ymc_notes', parsed.notes);

          alert("Database YMC berhasil di-import!");
          addLog('Admin', 'Berhasil melakukan import data database dari file eksternal.');
        } else { alert("Format file tidak valid."); }
      } catch (err) { alert("Gagal membaca file backup."); }
    };
  };

  // Add Notification helper
  const addNotif = (icon, text, color) => {
    const n = { id: Date.now().toString(), time: new Date().toLocaleTimeString('id-ID', {hour:'2-digit',minute:'2-digit'}), icon, text, color: color || 'orange', read: false };
    const updated = [n, ...notifications].slice(0, 30);
    setNotifications(updated);
    saveLocal('ymc_notifications', updated);
  };

  const unreadNotifCount = notifications.filter(n => !n.read).length;

  // Global Search Results
  const searchResults = globalSearch.length >= 2 ? [
    ...roster.filter(m => m.name.toLowerCase().includes(globalSearch.toLowerCase())).map(m => ({ type: 'Member', label: m.name, sub: m.rank, tab: 'roster' })),
    ...vault.filter(v => v.name.toLowerCase().includes(globalSearch.toLowerCase())).map(v => ({ type: 'Brankas', label: v.name, sub: v.category, tab: 'brankas' })),
    ...announcements.filter(a => a.title.toLowerCase().includes(globalSearch.toLowerCase())).map(a => ({ type: 'Pengumuman', label: a.title, sub: a.date, tab: 'announcements' })),
    ...wars.filter(w => w.enemy.toLowerCase().includes(globalSearch.toLowerCase())).map(w => ({ type: 'War', label: w.enemy, sub: w.status, tab: 'wars' })),
    ...heists.filter(h => h.name.toLowerCase().includes(globalSearch.toLowerCase())).map(h => ({ type: 'Heist', label: h.name, sub: h.status, tab: 'heists' })),
    ...events.filter(e => e.name.toLowerCase().includes(globalSearch.toLowerCase())).map(e => ({ type: 'Event', label: e.name, sub: e.date, tab: 'calendar' })),
  ].slice(0, 8) : [];

  return (
    <div className="app-layout">
      {showIntro && (
        <IntroScreen 
          onEnter={handleDismissIntro} 
          clubName={appSettings.clubName} 
          clubSubtitle={appSettings.clubSubtitle} 
          userProfile={userProfile}
          roster={roster}
        />
      )}

      {/* Ambient background glowing elements */}
      <div className="ambient-glow-orb orb-orange"></div>
      <div className="ambient-glow-orb orb-gold"></div>
      <div className="ambient-glow-orb orb-red"></div>
      <div className="grid-overlay-layer"></div>

      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className="app-sidebar animate-sidebar-slide">
        <div className="sidebar-brand">
          <div className="logo-wrapper" style={{padding:'6px'}}>
            <img src="/logo_ymc.png" alt="YMC Logo" style={{width:'100%', height:'100%', objectFit:'contain'}} />
          </div>
          <div>
            <h1 className="sidebar-title neon-text" style={{letterSpacing:'0.05em'}}>{appSettings.clubName || 'YMC'}</h1>
            <p className="sidebar-subtitle" style={{margin:0}}>{appSettings.clubSubtitle || 'Young Motorcycle Club'}</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <span className="nav-section-label">Utama</span>
          <button className={`nav-link ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
            <span className="nav-link-icon"><Icon name="home" size={15} /></span> Home
          </button>
          <button className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <span className="nav-link-icon"><Icon name="dashboard" size={15} /></span> Dashboard
          </button>
          <button className={`nav-link ${activeTab === 'announcements' ? 'active' : ''}`} onClick={() => setActiveTab('announcements')}>
            <span className="nav-link-icon"><Icon name="bell" size={15} /></span> Kegiatan Server
          </button>

          <span className="nav-section-label">Klub</span>
          <button className={`nav-link ${activeTab === 'hierarchy' ? 'active' : ''}`} onClick={() => setActiveTab('hierarchy')}>
            <span className="nav-link-icon"><Icon name="shield" size={15} /></span> Chain of Command
          </button>
          <button className={`nav-link ${activeTab === 'roster' ? 'active' : ''}`} onClick={() => setActiveTab('roster')}>
            <span className="nav-link-icon"><Icon name="users" size={15} /></span> Roster Member
          </button>
          <button className={`nav-link ${activeTab === 'attendance' ? 'active' : ''}`} onClick={() => setActiveTab('attendance')}>
            <span className="nav-link-icon"><Icon name="calendarCheck" size={15} /></span> Absensi
          </button>
          <button className={`nav-link ${activeTab === 'sanctions' ? 'active' : ''}`} onClick={() => setActiveTab('sanctions')}>
            <span className="nav-link-icon"><Icon name="alertTriangle" size={15} /></span> Sanksi & Denda
          </button>

          <span className="nav-section-label">Operasi & Approval</span>
          <button className={`nav-link ${activeTab === 'approvals' ? 'active' : ''}`} onClick={() => setActiveTab('approvals')}>
            <span className="nav-link-icon"><Icon name="inbox" size={15} /></span> Depo / WD Approval
            {isLeaderOrAdmin && requests.filter(r => r.status === 'Pending').length > 0 && (
              <span className="sidebar-notif-badge animate-pulse">
                {requests.filter(r => r.status === 'Pending').length}
              </span>
            )}
          </button>
          <button className={`nav-link ${activeTab === 'business' ? 'active' : ''}`} onClick={() => setActiveTab('business')}>
            <span className="nav-link-icon"><Icon name="dollar" size={15} /></span> Bisnis & Deal {!isLeaderOrAdmin && <span style={{marginLeft:'auto', fontSize:'0.75rem'}}>🔒</span>}
          </button>
          <button className={`nav-link ${activeTab === 'brankas' ? 'active' : ''}`} onClick={() => setActiveTab('brankas')}>
            <span className="nav-link-icon"><Icon name="safe" size={15} /></span> Brankas Ledger {!isLeaderOrAdmin && <span style={{marginLeft:'auto', fontSize:'0.75rem'}}>🔒</span>}
          </button>
          <button className={`nav-link ${activeTab === 'meetings' ? 'active' : ''}`} onClick={() => setActiveTab('meetings')}>
            <span className="nav-link-icon"><Icon name="book" size={15} /></span> Church Logs {!isLeaderOrAdmin && <span style={{marginLeft:'auto', fontSize:'0.75rem'}}>🔒</span>}
          </button>

          <span className="nav-section-label">FiveM RP</span>
          <button className={`nav-link ${activeTab === 'wars' ? 'active' : ''}`} onClick={() => setActiveTab('wars')}>
            <span className="nav-link-icon"><Icon name="swords" size={15} /></span> War Tracker
          </button>
          <button className={`nav-link ${activeTab === 'heists' ? 'active' : ''}`} onClick={() => setActiveTab('heists')}>
            <span className="nav-link-icon"><Icon name="target" size={15} /></span> Heist Planner
          </button>
          <button className={`nav-link ${activeTab === 'calendar' ? 'active' : ''}`} onClick={() => setActiveTab('calendar')}>
            <span className="nav-link-icon"><Icon name="calendar" size={15} /></span> Kalender Event
          </button>

          <span className="nav-section-label">Utilitas</span>
          <button className={`nav-link ${activeTab === 'notes' ? 'active' : ''}`} onClick={() => setActiveTab('notes')}>
            <span className="nav-link-icon"><Icon name="edit" size={15} /></span> Internal Notes {!isLeaderOrAdmin && <span style={{marginLeft:'auto', fontSize:'0.75rem'}}>🔒</span>}
          </button>
          <button className={`nav-link ${activeTab === 'recruitment' ? 'active' : ''}`} onClick={() => setActiveTab('recruitment')}>
            <span className="nav-link-icon"><Icon name="fileText" size={15} /></span> Prospect Form
            {applicants.filter(a => a.status === 'Pending').length > 0 && (
              <span className="sidebar-notif-badge badge-gold-notif font-mono">
                {applicants.filter(a => a.status === 'Pending').length}
              </span>
            )}
          </button>
          <button className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
            <span className="nav-link-icon"><Icon name="settings" size={15} /></span> Settings
          </button>

          <span className="nav-section-label">Keamanan & Audit</span>
          <button className={`nav-link ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
            <span className="nav-link-icon"><Icon name="shield" size={15} /></span> Security & Audit Log {!isAdmin && <span style={{marginLeft:'auto', fontSize:'0.75rem'}}>🔒</span>}
          </button>
        </nav>

        <div className="sidebar-footer">
          <div style={{display:'flex', flexDirection:'column', gap:'6px'}}>
            <span className="font-mono text-xs text-muted text-center" style={{fontSize:'0.68rem', letterSpacing:'0.06em'}}>STATUS HAK AKSES</span>
            <div className={`active-role-card role-${userRole}`}>
              <span className="role-card-badge">
                {userRole === 'admin' ? '⚡ ADMIN MODE' : userRole === 'leader' ? '⚔️ LEADER MODE' : '👁️ MEMBER MODE'}
              </span>
              <span className="role-card-desc">
                {userRole === 'admin' ? 'Full Unrestricted Access' : userRole === 'leader' ? 'Akses Operasional' : 'Read-Only Viewer'}
              </span>
            </div>
            {userRole !== 'member' && (
              <button className="btn btn-secondary btn-sm-action w-full" onClick={() => handleSelectRole('member')} style={{fontSize:'0.72rem', padding:'6px'}}>
                🔒 Lock / Member Mode
              </button>
            )}
            {userProfile && userProfile.name && (
              <button className="btn btn-secondary btn-sm-action w-full text-red" onClick={handleLogout} style={{fontSize:'0.72rem', padding:'6px', display:'flex', alignItems:'center', justifyContent:'center', gap:'4px', marginTop:'4px'}}>
                <Icon name="logOut" size={13} /> 🚪 Logout Sesi Akun
              </button>
            )}

          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="main-content-wrapper">
        {/* TOP TACTICAL HUD HEADER BAR */}
        <header className="tactical-top-hud glass-panel margin-bottom-16" style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 18px'}}>
          <div className="hud-left" style={{display:'flex', alignItems:'center', gap:'12px'}}>
            <span className="font-mono text-cyan" style={{fontSize:'0.75rem', fontWeight:800, letterSpacing:'0.08em'}}>
              ⚡ YMC COMMAND SYSTEM
            </span>
          </div>

          {/* RIGHT SIDE (FROM RIGHT TO LEFT: USER PROFILE -> ROLE SELECTOR -> NOTIFICATION BELL) */}
          <div className="hud-right" style={{display:'flex', alignItems:'center', gap:'12px'}}>
            {/* Notification Bell */}
            <div style={{position:'relative', zIndex: 99999}}>
              <button className="notif-bell-btn" onClick={() => {
                setShowNotifDropdown(!showNotifDropdown);
                if (!showNotifDropdown) {
                  const updated = notifications.map(n => ({...n, read: true}));
                  setNotifications(updated);
                  saveLocal('ymc_notifications', updated);
                }
              }}>
                <Icon name="bell" size={16} />
                {unreadNotifCount > 0 && <span className="notif-bell-badge">{unreadNotifCount}</span>}
              </button>
              {showNotifDropdown && (
                <div className="notif-dropdown glass-panel">
                  <div className="notif-dropdown-header">
                    <span className="font-mono text-orange" style={{display:'flex', alignItems:'center', gap:'6px'}}><Icon name="bell" size={14} /> NOTIFIKASI</span>
                    <button className="btn-clear-notif" onClick={() => { setNotifications([]); saveLocal('ymc_notifications', []); setShowNotifDropdown(false); }}>Hapus Semua</button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="notif-empty">Tidak ada notifikasi.</p>
                  ) : notifications.slice(0,10).map(n => (
                    <div key={n.id} className={`notif-item ${n.color || 'orange'}`}>
                      <span className="notif-icon">{n.icon}</span>
                      <span className="notif-text">{n.text}</span>
                      <span className="notif-time">{n.time}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3-Mode Access Selector */}
            <div className="role-mode-selector">
              <button className={`btn-role-chip ${userRole==='member'?'active member':''}`} onClick={() => handleSelectRole('member')} title="Mode Member (Read-Only)">
                👁️ Member
              </button>
              <button className={`btn-role-chip ${userRole==='leader'?'active leader':''}`} onClick={() => handleSelectRole('leader')} title="Mode Leader (Operasional)">
                ⚔️ Leader
              </button>
              <button className={`btn-role-chip ${userRole==='admin'?'active admin':''}`} onClick={() => handleSelectRole('admin')} title="Mode Admin (Master Access)">
                ⚡ Admin
              </button>
            </div>

            {/* EDITABLE USER PROFILE CARD & LOGOUT BUTTON */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div 
                className="top-hud-user-card clickable-card" 
                onClick={handleOpenEditProfile} 
                title="Klik untuk Edit / Buat Profil Pengguna"
                style={{display:'flex', alignItems:'center', gap:'12px', padding:'6px 14px', borderRadius:'12px', background: userProfile ? 'rgba(255,255,255,0.03)' : 'rgba(0,212,255,0.08)', border: userProfile ? '1px solid rgba(139,92,246,0.35)' : '1.5px solid var(--accent)', cursor:'pointer', transition:'all 0.2s ease'}}
              >
                <div className="user-avatar-wrap" style={{position:'relative', width:'40px', height:'40px', flexShrink:0}}>
                  <img src={userProfile?.avatar || '/logo_ymc.png'} alt="User Avatar" className="user-avatar-img" style={{width:'100%', height:'100%', borderRadius:'50%', objectFit:'cover', border:'2px solid var(--accent)'}} />
                  <span className="user-status-dot" style={{position:'absolute', bottom:0, right:0, width:'10px', height:'10px', borderRadius:'50%', background: userProfile ? '#00ff88' : '#ffd166', border:'2px solid #0a0816', boxShadow:'0 0 8px ' + (userProfile ? '#00ff88' : '#ffd166')}}></span>
                </div>
                <div className="user-details" style={{display:'flex', flexDirection:'column'}}>
                  <div style={{display:'flex', alignItems:'center', gap:'6px'}}>
                    <strong className="user-name" style={{fontSize:'0.92rem', color: userProfile ? '#ffffff' : 'var(--accent)', fontWeight:800}}>
                      {userProfile?.name || '➕ Buat Profil Saya'}
                    </strong>
                    <Icon name="edit" size={12} className="text-cyan" style={{opacity:0.8}} />
                  </div>
                  <span className="user-email font-mono" style={{fontSize:'0.7rem', color:'var(--text-muted)'}}>
                    {userProfile ? `📞 ${userProfile.phone || '555-0199'}` : 'Klik untuk isi Data IC'}
                  </span>
                  <span className="user-role-badge" style={{fontSize:'0.62rem', fontWeight:800, color:'var(--accent)', textTransform:'uppercase', letterSpacing:'0.06em'}}>
                    {userProfile?.rank || 'BELUM SET PROFIL'}
                  </span>
                </div>
              </div>

              {userProfile && userProfile.name && (
                <button 
                  className="btn btn-secondary btn-sm-action text-red" 
                  onClick={handleLogout} 
                  title="Logout Sesi Akun (Aman untuk PC Warnet / HP Publik)"
                  style={{ fontSize: '0.72rem', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '4px', borderRadius: '12px' }}
                >
                  <Icon name="logOut" size={14} /> Logout
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="app-main">
          {activeTab === 'home' && <HomeTab />}
          {activeTab === 'announcements' && (
            <AnnouncementsTab 
              announcements={announcements}
              setAnnouncements={setAnnouncements}
              saveLocal={saveLocal}
              isAdmin={isLeaderOrAdmin}
              addLog={addLog}
            />
          )}
          {activeTab === 'business' && (
            isLeaderOrAdmin ? (
              <BusinessTab 
                sales={sales}
                setSales={setSales}
                saveLocal={saveLocal}
                isAdmin={isLeaderOrAdmin}
                addLog={addLog}
              />
            ) : <RestrictedAccessView title="Bisnis & Deal Ledger" handleSelectRole={handleSelectRole} />
          )}
          {activeTab === 'hierarchy' && (
            <HierarchyTab roster={roster} />
          )}
          {activeTab === 'roster' && (
            <RosterTab 
              roster={roster} 
              setRoster={setRoster} 
              saveLocal={saveLocal} 
              isAdmin={isLeaderOrAdmin}
              isSuperAdmin={isAdmin}
              addLog={addLog}
              logs={logs}
              sales={sales}
              userProfile={userProfile}
              setUserProfile={setUserProfile}
              showToast={showToast}
              rosterRequests={rosterRequests}
              setRosterRequests={setRosterRequests}
              handleOpenEditProfile={handleOpenEditProfile}
            />
          )}
          {activeTab === 'members' && (
            <MembersTab 
              roster={roster}
              logs={logs}
              sales={sales}
            />
          )}
          {activeTab === 'approvals' && (
            <ApprovalTab 
              requests={requests}
              setRequests={setRequests}
              saveLocal={saveLocal}
              isAdmin={isLeaderOrAdmin}
              vault={vault}
              setVault={setVault}
              addLog={addLog}
              showToast={showToast}
              userProfile={userProfile}
            />
          )}
          {activeTab === 'brankas' && (
            isLeaderOrAdmin ? (
              <BrankasTab 
                vault={vault} 
                setVault={setVault} 
                saveLocal={saveLocal} 
                isAdmin={isLeaderOrAdmin}
                isSuperAdmin={isAdmin}
                logs={logs} 
                addLog={addLog}
                exportBackup={exportBackup}
                importBackup={importBackup}
                financeLogs={financeLogs}
                setFinanceLogs={setFinanceLogs}
                requests={requests}
                setRequests={setRequests}
                showConfirm={showConfirm}
                showToast={showToast}
                handleExportPDF={handleExportPDF}
              />
            ) : <RestrictedAccessView title="Brankas Ledger & Kas Klub" handleSelectRole={handleSelectRole} />
          )}
          {activeTab === 'meetings' && (
            isLeaderOrAdmin ? (
              <MeetingsTab 
                meetings={meetings} 
                setMeetings={setMeetings} 
                saveLocal={saveLocal} 
                isAdmin={isLeaderOrAdmin}
                addLog={addLog}
              />
            ) : <RestrictedAccessView title="Church Meeting Logs" handleSelectRole={handleSelectRole} />
          )}
          {activeTab === 'recruitment' && (
            <RecruitmentTab 
              applicants={applicants} 
              setApplicants={setApplicants} 
              saveLocal={saveLocal} 
              isAdmin={isLeaderOrAdmin}
              roster={roster}
              setRoster={setRoster}
              addLog={addLog}
            />
          )}
          {activeTab === 'dashboard' && (
            <DashboardTab
              roster={roster}
              vault={vault}
              financeLogs={financeLogs}
              logs={logs}
              requests={requests}
              wars={wars}
              heists={heists}
              events={events}
              sanctions={sanctions}
              isLeaderOrAdmin={isLeaderOrAdmin}
            />
          )}
          {activeTab === 'wars' && (
            <WarTrackerTab wars={wars} setWars={setWars} saveLocal={saveLocal} isAdmin={isLeaderOrAdmin} isSuperAdmin={isAdmin} addLog={addLog} addNotif={addNotif} />
          )}
          {activeTab === 'heists' && (
            <HeistPlannerTab heists={heists} setHeists={setHeists} saveLocal={saveLocal} isAdmin={isLeaderOrAdmin} isSuperAdmin={isAdmin} addLog={addLog} roster={roster} vault={vault} addNotif={addNotif} />
          )}
          {activeTab === 'calendar' && (
            <CalendarTab events={events} setEvents={setEvents} saveLocal={saveLocal} isAdmin={isLeaderOrAdmin} addLog={addLog} addNotif={addNotif} />
          )}
          {activeTab === 'attendance' && (
            <AttendanceTab 
              attendance={attendance} 
              setAttendance={setAttendance} 
              saveLocal={saveLocal} 
              isAdmin={isLeaderOrAdmin} 
              roster={roster} 
              addLog={addLog}
              userProfile={userProfile}
              showToast={showToast}
              leaveRequests={leaveRequests}
              setLeaveRequests={setLeaveRequests}
            />
          )}
          {activeTab === 'sanctions' && (
            <SanctionsTab sanctions={sanctions} setSanctions={setSanctions} saveLocal={saveLocal} isAdmin={isLeaderOrAdmin} roster={roster} addLog={addLog} addNotif={addNotif} />
          )}
          {activeTab === 'notes' && (
            isLeaderOrAdmin ? (
              <NotesTab notes={notes} setNotes={setNotes} saveLocal={saveLocal} isAdmin={isLeaderOrAdmin} addLog={addLog} />
            ) : <RestrictedAccessView title="Internal Notes" handleSelectRole={handleSelectRole} />
          )}
          {activeTab === 'settings' && (
            <SettingsTab
              appSettings={appSettings} setAppSettings={setAppSettings} saveLocal={saveLocal}
              exportBackup={exportBackup} importBackup={importBackup}
              userRole={userRole} isAdmin={isAdmin} isLeaderOrAdmin={isLeaderOrAdmin} roster={roster} vault={vault} financeLogs={financeLogs}
              logs={logs} addLog={addLog}
            />
          )}
          {activeTab === 'security' && (
            <SecurityTab 
              securityKeys={securityKeys} 
              setSecurityKeys={setSecurityKeys} 
              authorizedRoles={authorizedRoles}
              setAuthorizedRoles={setAuthorizedRoles}
              roster={roster}
              logs={logs} 
              setLogs={setLogs}
              saveLocal={saveLocal} 
              isAdmin={isAdmin} 
              addLog={addLog} 
              showToast={showToast} 
              handleSelectRole={handleSelectRole} 
              isLockdownActive={isLockdownActive}
              toggleLockdown={toggleLockdown}
              failedPinAttempts={failedPinAttempts}
              userProfile={userProfile}
            />
          )}
        </main>

        <footer className="app-footer">
          <p>© 2026 Fakhri Dwi Putra</p>
        </footer>
      </div>

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        type={confirmModal.type}
        onConfirm={() => { confirmModal.onConfirm && confirmModal.onConfirm(); hideConfirm(); }}
        onCancel={hideConfirm}
      />

      {/* ROLE SECURITY PIN POPUP MODAL WITH KEYPAD */}
      {showRoleModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel-glow premium-keypad-modal">
            <h3 className="neon-text">
              {targetRole === 'admin' ? '⚡ Verifikasi PIN Admin' : '⚔️ Verifikasi PIN Leader'}
            </h3>
            <p className="modal-description">
              {targetRole === 'admin' 
                ? 'Akses Master (President): Full Unrestricted Control & Master Settings.' 
                : 'Akses Operasional (Officer): Kelola War, Heist, Absensi, Depo/WD, Sanksi & Notes.'}
            </p>
            
            <div className="form-group">
              <input 
                type="password" 
                className="form-input text-center admin-pin-input" 
                placeholder="••••" 
                maxLength="4"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                onKeyDown={(e) => e.key === 'Enter' && submitRolePin()}
                readOnly
              />
            </div>
            
            <GraphicalKeypad 
              value={pinInput}
              onChange={setPinInput}
              onSubmit={submitRolePin}
              onClear={() => setPinInput('')}
            />
            
            {pinError && <p className="error-text">{pinError}</p>}
            <div className="modal-buttons">
              <button className="btn btn-secondary" onClick={() => setShowRoleModal(false)}>Batal</button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT / AUTH USER PROFILE MODAL */}
      {showEditProfileModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => (!userProfile || !userProfile.name) ? null : setShowEditProfileModal(false)}>
          <div className="modal-content glass-panel-glow form-premium" onClick={e => e.stopPropagation()} style={{maxWidth:'500px', width:'100%', padding:'28px', borderRadius:'20px'}}>
            
            {/* Header Title */}
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px', paddingBottom:'12px', borderBottom:'1px solid rgba(139,92,246,0.3)'}}>
              <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'8px', margin:0, fontSize: '1.1rem'}}>
                <Icon name="user" size={20} className="text-cyan" /> Portal Akses Member YMC
              </h3>
              {(userProfile && userProfile.name) && <button className="toast-close-btn" onClick={() => setShowEditProfileModal(false)}>✕</button>}
            </div>

            {/* Mode Switcher Tabs: Login vs Register */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <button 
                type="button" 
                className={`btn ${authMode === 'login' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setAuthMode('login')}
                style={{ fontSize: '0.82rem', padding: '8px', borderRadius: '8px', fontWeight: 800 }}
              >
                🔑 Login Akun
              </button>
              <button 
                type="button" 
                className={`btn ${authMode === 'register' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setAuthMode('register')}
                style={{ fontSize: '0.82rem', padding: '8px', borderRadius: '8px', fontWeight: 800 }}
              >
                📝 Daftar Akun Baru
              </button>
            </div>

            {authMode === 'login' ? (
              /* FORM LOGIN AKUN */
              <form onSubmit={handleLoginSubmit}>
                <div className="form-group" style={{marginBottom:'16px'}}>
                  <label className="form-label" style={{ color: 'var(--accent)', fontWeight: 800 }}>Nama Karakter IC atau No. HP IC</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    value={authLoginForm.identifier} 
                    onChange={e => setAuthLoginForm({ ...authLoginForm, identifier: e.target.value })} 
                    placeholder="Masukkan Nama IC (misal: LUCIFER / Smith) atau No HP..." 
                  />
                </div>

                <div className="form-group" style={{marginBottom:'24px'}}>
                  <label className="form-label" style={{ color: 'var(--accent)', fontWeight: 800 }}>Password / PIN Akun Rahasia</label>
                  <input 
                    type="password" 
                    className="form-input font-mono" 
                    value={authLoginForm.password} 
                    onChange={e => setAuthLoginForm({ ...authLoginForm, password: e.target.value })} 
                    placeholder="Masukkan Password Akun atau PIN Master (777999)..." 
                  />
                  <p className="text-muted text-xs" style={{marginTop:'6px', margin:0}}>
                    💡 Untuk President LUCIFER, masukkan PIN Master <strong>777999</strong> atau <strong>1999</strong> untuk membuka Hak Akses Master.
                  </p>
                </div>

                <div className="modal-buttons" style={{display:'flex', gap:'12px', justifyContent:'flex-end'}}>
                  {(userProfile && userProfile.name) && (
                    <button type="button" className="btn btn-secondary" onClick={() => setShowEditProfileModal(false)}>Batal</button>
                  )}
                  <button type="submit" className="btn btn-primary btn-shimmer" style={{flex: 1, padding:'12px', fontSize: '0.92rem', fontWeight: 900}}>
                    🔑 MASUK KE AKUN SAYA
                  </button>
                </div>
              </form>
            ) : (
              /* FORM REGISTRASI / EDIT PROFIL */
              <form onSubmit={handleSaveProfile}>

                <div className="form-group" style={{marginBottom:'16px'}}>
                  <label className="form-label">Nama Karakter IC</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    value={editProfileForm.name} 
                    onChange={e => setEditProfileForm({ ...editProfileForm, name: e.target.value })} 
                    placeholder="Misal: Young Jii..." 
                  />
                </div>

                <div className="form-group" style={{marginBottom:'16px'}}>
                  <label className="form-label">No. HP IC (Handphone)</label>
                  <input 
                    type="text" 
                    className="form-input font-mono" 
                    required 
                    value={editProfileForm.phone || ''} 
                    onChange={e => setEditProfileForm({ ...editProfileForm, phone: e.target.value })} 
                    placeholder="Misal: 555-0199..." 
                  />
                </div>

                <div className="form-group" style={{marginBottom:'16px'}}>
                  <label className="form-label">Password / PIN Akun Rahasia Saya</label>
                  <input 
                    type="password" 
                    className="form-input font-mono" 
                    value={editProfileForm.password || ''} 
                    onChange={e => setEditProfileForm({ ...editProfileForm, password: e.target.value })} 
                    placeholder="Buat password akun Anda (misal: 123456)..." 
                  />
                  <p className="text-muted text-xs" style={{marginTop:'4px', margin:0}}>
                    Password ini digunakan untuk login kembali jika Anda berpindah ke PC Warnet atau HP lain.
                  </p>
                </div>

                <div className="form-group" style={{marginBottom:'16px'}}>
                  <label className="form-label">Jabatan / Title</label>
                  <select 
                    className="form-select" 
                    value={editProfileForm.rank} 
                    onChange={e => setEditProfileForm({ ...editProfileForm, rank: e.target.value })}
                  >
                    <option value="PRESIDENT">PRESIDENT</option>
                    <option value="VICE PRESIDENT">VICE PRESIDENT</option>
                    <option value="SGT. AT ARMS">SGT. AT ARMS</option>
                    <option value="ROAD CAPTAIN">ROAD CAPTAIN</option>
                    <option value="TREASURER">TREASURER</option>
                    <option value="ENFORCER">ENFORCER</option>
                    <option value="PATCHED MEMBER">PATCHED MEMBER</option>
                    <option value="PROSPECT">PROSPECT</option>
                  </select>
                </div>

                <div className="form-group" style={{marginBottom:'20px'}}>
                  <label className="form-label">Foto Profil Avatar</label>
                  <div style={{display:'flex', alignItems:'center', gap:'14px', marginBottom:'12px', padding:'12px', background:'rgba(255,255,255,0.03)', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.06)'}}>
                    <img src={editProfileForm.avatar || '/president.png'} alt="Preview Avatar" style={{width:'56px', height:'56px', borderRadius:'50%', objectFit:'cover', border:'2px solid var(--accent)', flexShrink:0}} />
                    <div style={{flex:1}}>
                      <label className="btn btn-primary btn-sm-action cursor-pointer" style={{display:'inline-flex', alignItems:'center', gap:'6px', fontSize:'0.78rem', padding:'8px 14px'}}>
                        <Icon name="upload" size={14} /> Upload Foto dari Galeri
                        <input type="file" accept="image/*" onChange={handleFileUpload} style={{display:'none'}} />
                      </label>
                      <p className="text-muted text-xs" style={{marginTop:'6px', margin:0}}>Pilih file foto dari laptop/HP (Max 5MB)</p>
                    </div>
                  </div>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={editProfileForm.avatar} 
                    onChange={e => setEditProfileForm({ ...editProfileForm, avatar: e.target.value })} 
                    placeholder="atau masukkan URL foto kustom..." 
                  />
                  <div style={{display:'flex', gap:'8px', marginTop:'8px', alignItems:'center'}}>
                    <span className="text-muted text-xs font-mono">Default:</span>
                    <button type="button" className="badge badge-primary cursor-pointer" onClick={() => setEditProfileForm({...editProfileForm, avatar: '/logo_ymc.png'})}>Logo YMC</button>
                  </div>
                </div>

                <div className="modal-buttons" style={{display:'flex', gap:'12px', justifyContent:'flex-end', marginTop:'24px'}}>
                  {(userProfile && userProfile.name) && (
                    <button type="button" className="btn btn-secondary" onClick={() => setShowEditProfileModal(false)}>Batal</button>
                  )}
                  <button type="submit" className="btn btn-primary btn-shimmer" style={{flex: (!userProfile || !userProfile.name) ? 1 : 'none', padding:'12px'}}>
                    {(!userProfile || !userProfile.name) ? '✅ SIMPAN PROFIL & MASUK CLUBHOUSE' : 'Simpan Perubahan'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PREMIUM CUSTOM TOAST NOTIFICATION */}
      {toast && (
        <div className="ymc-toast-container animate-toast-slide">
          <div className={`ymc-toast-card toast-${toast.type}`}>
            <div className="toast-icon-box">
              {toast.type === 'success' && <Icon name="checkCircle" size={24} className="text-green" />}
              {toast.type === 'error' && <Icon name="alertTriangle" size={24} className="text-red" />}
              {toast.type === 'info' && <Icon name="info" size={24} className="text-cyan" />}
              {toast.type === 'warning' && <Icon name="bell" size={24} className="text-gold" />}
            </div>
            <div className="toast-body">
              <span className="toast-title font-mono">{toast.title}</span>
              <p className="toast-msg">{toast.message}</p>
            </div>
            <button className="toast-close-btn" onClick={() => setToast(null)}>✕</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// HOME TAB COMPONENT
// ==========================================
function HomeTab() {
  return (
    <div className="tab-home animate-fade-in">

      {/* ── HERO BANNER ── */}
      <div className="home-hero-banner">
        <img src="/bg_members.png" alt="YMC Members" className="hero-bg-img" />
        <div className="hero-gradient-overlay" />

        {/* Logo + Title centered */}
        <div className="hero-center-content">
          <img src="/logo_ymc.png" alt="YMC Logo" className="hero-logo animate-fade-scale" />
          <h1 className="hero-club-name">YOUNG MC</h1>
          <p className="hero-tagline font-mono text-cyan" style={{letterSpacing:'0.15em', fontWeight:700}}>YOUNG MOTORCYCLE CLUB • ROXWOOD COUNTY • 1%</p>
          <div className="hero-divider" />
          <p className="hero-motto font-digital" style={{fontSize:'1.1rem', color:'var(--primary-light)', letterSpacing:'0.08em'}}>
            " LOYALTY · RESPECT · HONOR · BROTHERHOOD "
          </p>
        </div>
      </div>

      {/* ── PRESIDENT CARD + LORE & CREED ── */}
      <div className="home-main-grid animate-fade-in delay-1" style={{marginTop:'28px'}}>

        {/* President Spotlight */}
        <div className="president-spotlight glass-panel-glow">
          <div className="president-img-wrap">
            <img src="/president.png" alt="President Young Jii" className="president-img" />
            <div className="president-img-glow" />
          </div>
          <div className="president-info">
            <span className="president-rank-badge font-digital">⚡ PRESIDENT</span>
            <h2 className="president-name neon-text">YOUNG JII</h2>
            <p className="president-bio">
              Pemimpin tertinggi YMC. Memimpin dengan visi <em>Satu Mimpi</em> — mengarahkan klub menuju kejayaan jalanan Roxwood County.
            </p>
            <div className="president-patches margin-top-12">
              <span className="badge badge-danger font-mono">First 9</span>
              <span className="badge badge-primary font-mono">1%</span>
              <span className="badge badge-accent font-mono">Life Member</span>
            </div>
          </div>
        </div>

        {/* Right Column: Lore + Code of Ethics */}
        <div className="home-right-col">
          {/* Lore */}
          <div className="home-lore-card glass-panel">
            <div className="home-card-header">
              <span className="home-card-eyebrow font-mono text-accent">📋 CLASSIFIED INTEL</span>
              <h3 className="neon-text">Sejarah & Lore YMC</h3>
            </div>
            <p className="lore-text">
              Didirikan di pinggiran <strong>Roxwood County</strong>, Young Motorcycle Club awalnya merupakan sekelompok pengendara chopper liar yang menentang monopoli kartel besar. Dengan markas di Roxwood, YMC menguasai penyelundupan senjata, manufaktur, serta pengawalan kargo bernilai tinggi.
            </p>
            <p className="lore-text margin-top-8">
              Kami berjalan dalam bayangan hukum, namun kami hidup dengan kehormatan. <em>Sekali kamu mengenakan patch kami, kamu adalah keluarga selamanya.</em>
            </p>
          </div>

          {/* Creed */}
          <div className="home-creed-card glass-panel-glow">
            <div className="home-card-header">
              <span className="home-card-eyebrow font-mono text-green">⚖ YMC CODE</span>
              <h3 className="neon-text">Kode Etik Persaudaraan</h3>
            </div>
            <ul className="creed-list">
              <li className="creed-item">
                <strong className="text-white font-mono">1. Loyalitas Mutlak</strong>
                <span>Klub adalah prioritas utama. Saudaramu adalah perisaimu.</span>
              </li>
              <li className="creed-item">
                <strong className="text-white font-mono">2. Respek Chain of Command</strong>
                <span>Patuhi President, VP, dan Road Captain saat riding & misi.</span>
              </li>
              <li className="creed-item">
                <strong className="text-white font-mono">3. No Snitching</strong>
                <span>Apa pun yang terjadi di dalam, tidak keluar. Pengkhianatan dibayar dengan darah.</span>
              </li>
              <li className="creed-item">
                <strong className="text-white font-mono">4. Jaga Brankas Bersama</strong>
                <span>Setiap ambil senjata/bahan baku wajib dicatat di Ledger!</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}

// ==========================================
// ANNOUNCEMENTS TAB COMPONENT (Kegiatan Server)
// ==========================================
function AnnouncementsTab({ announcements, setAnnouncements, saveLocal, isAdmin, addLog }) {
  const [showAddAnn, setShowAddAnn] = useState(false);
  const [filterType, setFilterType] = useState('ALL');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState('War');
  const [tag, setTag] = useState('@everyone');

  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newAnn = {
      id: Date.now().toString(),
      title,
      content,
      type,
      tag,
      date: dateStr,
      author: isAdmin ? 'President / Officer' : 'Pengurus YMC',
    };

    const updated = [newAnn, ...announcements];
    setAnnouncements(updated);
    saveLocal('ymc_announcements', updated);
    addLog(isAdmin ? 'Admin' : 'Sistem', `Membuat pengumuman kegiatan server baru: "${title}"`);

    setTitle('');
    setContent('');
    setTag('@everyone');
    setType('War');
    setShowAddAnn(false);
  };

  const handleDeleteAnnouncement = (id, annTitle) => {
    if (window.confirm(`Hapus pengumuman "${annTitle}"?`)) {
      const updated = announcements.filter(a => a.id !== id);
      setAnnouncements(updated);
      saveLocal('ymc_announcements', updated);
      addLog('Admin', `Menghapus pengumuman kegiatan server: "${annTitle}"`);
    }
  };

  const filteredAnnouncements = filterType === 'ALL' 
    ? announcements 
    : announcements.filter(a => a.type.toUpperCase() === filterType.toUpperCase());

  const getCategoryIcon = (catType) => {
    switch(catType?.toLowerCase()) {
      case 'war': return 'swords';
      case 'church': return 'crown';
      case 'ride': return 'bike';
      case 'event': return 'sparkles';
      default: return 'bell';
    }
  };

  return (
    <div className="tab-announcements animate-fade-in">
      <div className="section-header">
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="bell" size={14} /> OFFICIAL SERVER ANNOUNCEMENTS</span>
          <h2 className="neon-text">Kegiatan Server & Pengumuman Kota</h2>
        </div>
        {isAdmin && (
          <button className="btn btn-primary btn-shimmer" onClick={() => setShowAddAnn(!showAddAnn)} style={{display:'flex', alignItems:'center', gap:'8px'}}>
            <Icon name={showAddAnn ? "x" : "plus"} size={16} /> {showAddAnn ? 'Tutup Form' : 'Tulis Pengumuman Baru'}
          </button>
        )}
      </div>

      {/* Category Filter Pills Bar */}
      <div className="ann-filter-bar" style={{display:'flex', gap:'10px', marginBottom:'24px', flexWrap:'wrap'}}>
        {[
          { key: 'ALL', label: 'Semua Activities', icon: 'grid' },
          { key: 'WAR', label: 'War / Konflik', icon: 'swords' },
          { key: 'CHURCH', label: 'Church / Rapat', icon: 'crown' },
          { key: 'RIDE', label: 'Ride / Touring', icon: 'bike' },
          { key: 'EVENT', label: 'Event Kota', icon: 'sparkles' },
        ].map(cat => {
          const count = cat.key === 'ALL' ? announcements.length : announcements.filter(a => a.type.toUpperCase() === cat.key).length;
          return (
            <button
              key={cat.key}
              className={`ann-filter-chip ${filterType === cat.key ? 'active' : ''}`}
              onClick={() => setFilterType(cat.key)}
            >
              <Icon name={cat.icon} size={14} />
              <span>{cat.label}</span>
              <span className="ann-chip-count">{count}</span>
            </button>
          );
        })}
      </div>

      {showAddAnn && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" onSubmit={handleAddAnnouncement} style={{marginBottom:'28px'}}>
          <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'20px'}}>
            <Icon name="plus" size={20} className="text-cyan" /> Tulis Kegiatan / Pengumuman Baru
          </h3>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">[01] Judul Kegiatan</label>
              <input type="text" className="form-input" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Misal: PENGUMUMAN CHURCH & RAPAT BULANAN..." />
            </div>
            <div className="form-group">
              <label className="form-label">[02] Kategori Kegiatan</label>
              <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="War">War / Konflik (Bloody War)</option>
                <option value="Church">Church / Rapat Official</option>
                <option value="Ride">Ride / Touring Convoy</option>
                <option value="Event">Event / Acara Kota</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">[03] Tag Rangkatan</label>
              <select className="form-select" value={tag} onChange={(e) => setTag(e.target.value)}>
                <option value="@everyone">@everyone (Semua Anggota)</option>
                <option value="@here">@here (Anggota Online)</option>
                <option value="@MC - OFFICERS">@MC - OFFICERS (Petinggi Saja)</option>
                <option value="@MC - PROSPECT">@MC - PROSPECT (Prospect Saja)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">[04] Isi Pengumuman & Detail Agenda</label>
            <textarea className="form-input" rows="5" required value={content} onChange={(e) => setContent(e.target.value)} placeholder="Tulis rincian lokasi kumpul, waktu IC, instruksi senjata/pakaian..." />
          </div>
          
          <button type="submit" className="btn btn-primary btn-shimmer" style={{marginTop:'8px', width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px'}}>
            <Icon name="checkCircle" size={18} /> Publikasikan Pengumuman
          </button>
        </form>
      )}

      <div className="announcements-timeline">
        {filteredAnnouncements.map(ann => (
          <div key={ann.id} className={`announcement-feed-card glass-panel type-${ann.type.toLowerCase()}`}>
            <div className="ann-feed-header">
              <div className="ann-meta-left">
                <span className="ann-tag-pill" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}>
                  <Icon name={getCategoryIcon(ann.type)} size={13} /> {ann.type.toUpperCase()}
                </span>
                <span className="ann-date">📅 {ann.date}</span>
                <span className="ann-author">✍ Posted by: <strong className="text-white">{ann.author}</strong></span>
              </div>
              {isAdmin && (
                <button className="btn btn-danger btn-sm-action btn-icon-only-table" onClick={() => handleDeleteAnnouncement(ann.id, ann.title)} title="Hapus Pengumuman">
                  <Icon name="trash" size={14} />
                </button>
              )}
            </div>
            
            <div className="ann-feed-body">
              <h3 className="ann-feed-title">{ann.title}</h3>
              <p className="ann-feed-content">{ann.content}</p>
            </div>
            
            <div className="ann-feed-footer">
              <span className="ann-mention-tag">{ann.tag}</span>
            </div>
          </div>
        ))}

        {filteredAnnouncements.length === 0 && (
          <div className="glass-panel" style={{padding:'40px 20px', textAlign:'center', borderRadius:'16px'}}>
            <Icon name="bell" size={32} className="text-muted" style={{marginBottom:'12px', opacity:0.5}} />
            <p className="no-data-text" style={{margin:0}}>Belum ada pengumuman kegiatan server untuk kategori ini.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// BUSINESS & DEALS TAB COMPONENT (Bisnis & Deal)
// ==========================================
function BusinessTab({ sales, setSales, saveLocal, isAdmin, addLog }) {
  const [subTab, setSubTab] = useState('sales'); // sales, buy, sell
  const [showAddSale, setShowAddSale] = useState(false);

  // New sale form state
  const [seller, setSeller] = useState('');
  const [buyer, setBuyer] = useState('');
  const [buyerContact, setBuyerContact] = useState('');
  const [details, setDetails] = useState('');
  const [total, setTotal] = useState('');

  const handleAddSaleSubmit = (e) => {
    e.preventDefault();
    if (!seller || !buyer || !details || !total) return;

    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const newSale = {
      id: Date.now().toString(),
      date: dateStr,
      seller,
      buyer,
      buyerContact: buyerContact || '-',
      details,
      total: parseInt(total) || 0
    };

    const updated = [newSale, ...sales];
    setSales(updated);
    saveLocal('ymc_sales', updated);
    addLog(seller, `Mencatat deal penjualan selesai ke ${buyer} senilai $${parseInt(total).toLocaleString()}`);

    setSeller('');
    setBuyer('');
    setBuyerContact('');
    setDetails('');
    setTotal('');
    setShowAddSale(false);
  };

  const handleDeleteSale = (id, totalValue) => {
    if (window.confirm(`Hapus transaksi senilai $${totalValue.toLocaleString()} ini?`)) {
      const updated = sales.filter(s => s.id !== id);
      setSales(updated);
      saveLocal('ymc_sales', updated);
      addLog('Admin', `Menghapus transaksi penjualan senilai $${totalValue.toLocaleString()}`);
    }
  };

  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="tab-business animate-fade-in">
      <div className="section-header">
        <h2 className="neon-text">YMC Business & Deals Ledger</h2>
        <div className="business-subtabs-row">
          <button className={`btn ${subTab === 'sales' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSubTab('sales')}>
            📊 Jurnal Penjualan
          </button>
          <button className={`btn ${subTab === 'buy' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSubTab('buy')}>
            🛒 Katalog Harga Beli
          </button>
          <button className={`btn ${subTab === 'sell' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSubTab('sell')}>
            💰 Pricelist Jual
          </button>
        </div>
      </div>

      {subTab === 'sales' && (
        <div className="business-sales-section animate-fade-in">
          {/* Revenue Statistics Cards */}
          <div className="club-intel-dashboard">
            <div className="glass-panel intel-card border-green-left">
              <span className="intel-label">TOTAL OMSET KARTEL</span>
              <span className="intel-value text-green">${totalRevenue.toLocaleString()}</span>
            </div>
            <div className="glass-panel intel-card">
              <span className="intel-label">DEAL SELESAI</span>
              <span className="intel-value neon-text">{sales.length} TRANSAKSI</span>
            </div>
            <div className="glass-panel intel-card">
              <span className="intel-label">NEGOSIASI AKTIF</span>
              <span className="intel-value text-orange">ROXWOOD & LS</span>
            </div>
          </div>

          <div className="section-header margin-top-24">
            <h3 className="neon-text">Jurnal Order Selesai (#Order-Completed)</h3>
            <button className="btn btn-primary" onClick={() => setShowAddSale(!showAddSale)}>
              <Icon name="plus" size={16} /> {showAddSale ? 'Tutup Form' : 'Catat Transaksi Baru'}
            </button>
          </div>

          {showAddSale && (
            <form className="glass-panel-glow add-form form-premium animate-fade-in" onSubmit={handleAddSaleSubmit}>
              <h3 className="neon-text">Catat Transaksi Selesai</h3>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">[01] Nama Penjual (YMC Member)</label>
                  <input type="text" className="form-input" required value={seller} onChange={(e) => setSeller(e.target.value)} placeholder="Nama IC Anda..." />
                </div>
                <div className="form-group">
                  <label className="form-label">[02] Nama Pembeli / Kelompok Tujuan</label>
                  <input type="text" className="form-input" required value={buyer} onChange={(e) => setBuyer(e.target.value)} placeholder="Misal: TheZ / Phinix..." />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">[03] Kontak Telepon Pembeli (Opsional)</label>
                  <input type="text" className="form-input" value={buyerContact} onChange={(e) => setBuyerContact(e.target.value)} placeholder="Nomor Telepon..." />
                </div>
                <div className="form-group">
                  <label className="form-label">[04] Total Nominal Transaksi ($)</label>
                  <input type="number" className="form-input" required value={total} onChange={(e) => setTotal(e.target.value)} placeholder="Total Pembayaran..." />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">[05] Rincian Barang Jual</label>
                <textarea className="form-input" rows="3" required value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Misal: 10 Klip 12 G & 10 klip 3BLC..." />
              </div>
              <button type="submit" className="btn btn-primary btn-shimmer">Simpan Transaksi</button>
            </form>
          )}

          <div className="sales-list-timeline">
            {sales.map(s => (
              <div key={s.id} className="sales-feed-card glass-panel border-green-left">
                <div className="dossier-clip-icon font-mono">🟢 DEAL COMPLETED</div>
                <span className="sales-stamp-date">📅 {s.date}</span>
                <div className="sales-body-box">
                  <div className="sales-meta-row">
                    <div>
                      <span className="sales-meta-label">PENJUAL:</span>
                      <strong className="text-white font-mono"> {s.seller}</strong>
                    </div>
                    <div>
                      <span className="sales-meta-label">TUJUAN/PEMBELI:</span>
                      <strong className="neon-text font-mono"> {s.buyer} {s.buyerContact !== '-' && `(${s.buyerContact})`}</strong>
                    </div>
                  </div>
                  <div className="sales-details-row">
                    <p className="details-txt font-mono">"{s.details}"</p>
                    <div className="deal-price-badge font-mono">
                      <span>NILAI DEAL:</span>
                      <strong className="text-green">${s.total.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>
                {isAdmin && (
                  <button className="btn btn-danger btn-delete-meeting" onClick={() => handleDeleteSale(s.id, s.total)}>
                    <Icon name="trash" size={14} />
                  </button>
                )}
              </div>
            ))}
            {sales.length === 0 && (
              <p className="no-data-text">Belum ada transaksi penjualan yang tercatat harian.</p>
            )}
          </div>
        </div>
      )}

      {subTab === 'buy' && (
        <div className="business-buy-section animate-fade-in">
          <p className="tab-description text-center">
            Informasi harga kulakan/pembelian ilegal YMC dari kelompok supplier besar kota berdasarkan negosiasi resmi terbaru.
          </p>

          <div className="business-grid-cards">
            {/* H2 WEAPONS SUPPLY */}
            <div className="glass-panel price-catalog-card">
              <div className="catalog-header border-orange-left">
                <h3 className="neon-text">SENJATA H2</h3>
                <span className="catalog-date-stamp font-mono">Negosiasi: 12/07/2026</span>
              </div>
              <div className="catalog-table-wrapper">
                <table className="catalog-table">
                  <thead>
                    <tr>
                      <th>Nama Barang</th>
                      <th className="text-right">Harga Beli YMC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUY_CATALOG.h2.map((h, i) => (
                      <tr key={i}>
                        <td className="font-bold">{h.item}</td>
                        <td className="text-right text-orange font-mono font-bold">
                          {typeof h.price === 'number' ? `$${h.price.toLocaleString()}` : h.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* GOKUDO CONTRABAND */}
            <div className="glass-panel price-catalog-card">
              <div className="catalog-header border-danger-left">
                <h3 className="text-red">SUPPLY GOKUDO</h3>
                <span className="catalog-date-stamp font-mono">Negosiasi: 12/07/2026</span>
              </div>
              <div className="catalog-table-wrapper">
                <table className="catalog-table">
                  <thead>
                    <tr>
                      <th>Nama Barang</th>
                      <th>Limit Mingguan</th>
                      <th className="text-right">Harga Beli</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUY_CATALOG.gokudo.map((g, i) => (
                      <tr key={i}>
                        <td className="font-bold">{g.item}</td>
                        <td className="text-xs text-muted">{g.limit || '-'}</td>
                        <td className="text-right text-red font-mono font-bold">
                          {typeof g.price === 'number' ? `$${g.price.toLocaleString()}` : g.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* RAMPOK TOOLS */}
            <div className="glass-panel price-catalog-card">
              <div className="catalog-header border-accent-left">
                <h3 className="text-accent">ALAT RAMPOK LS</h3>
                <span className="catalog-date-stamp font-mono">Negosiasi: 12/07/2026</span>
              </div>
              <div className="catalog-table-wrapper">
                <table className="catalog-table">
                  <thead>
                    <tr>
                      <th>Nama Peralatan</th>
                      <th className="text-right">Harga Beli</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUY_CATALOG.rampok.map((r, i) => (
                      <tr key={i}>
                        <td className="font-bold">{r.item}</td>
                        <td className="text-right text-accent font-mono font-bold">
                          ${r.price.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ARMOR VEST SUPPLY */}
            <div className="glass-panel price-catalog-card">
              <div className="catalog-header border-green-left">
                <h3 className="text-green">ARMOR VEST SUPPLIER</h3>
                <span className="catalog-date-stamp font-mono">Negosiasi: 19/07/2026</span>
              </div>
              <div className="catalog-table-wrapper">
                <table className="catalog-table">
                  <thead>
                    <tr>
                      <th>Nama Vest</th>
                      <th>Klub Asal</th>
                      <th>Limit / Catatan</th>
                      <th className="text-right">Harga Beli</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUY_CATALOG.vest.map((v, i) => (
                      <tr key={i}>
                        <td className="font-bold">{v.item}</td>
                        <td className="text-xs text-green">{v.group}</td>
                        <td className="text-xs text-muted">{v.limit}</td>
                        <td className="text-right text-green font-mono font-bold">
                          ${v.price.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}

      {subTab === 'sell' && (
        <div className="business-sell-section animate-fade-in">
          <p className="tab-description text-center">
            Pricelist resmi penjualan amunisi YMC (.381c dan 12g) untuk kelompok aliansi maupun kelompok luar di kota.
          </p>

          <div className="glass-panel sell-pricing-table-card">
            <h3 className="neon-text padding-24">Daftar Harga Jual Amunisi YMC</h3>
            <div className="table-horizontal-scroll-container">
              <table className="ledger-table">
                <thead>
                  <tr>
                    <th>Kelompok / Faksi Kota</th>
                    <th className="text-center">Harga Jual .381c (Per Clip)</th>
                    <th className="text-center">Harga Jual 12G (Per Clip)</th>
                    <th className="text-center">Status Hubungan</th>
                  </tr>
                </thead>
                <tbody>
                  {SELL_CATALOG.map((s, i) => {
                    const isCoop = s.faction !== 'KONSUMEN LUAR (KOTA/SS/PALETO)';
                    return (
                      <tr key={i}>
                        <td className="font-bold text-left">{s.faction}</td>
                        <td className="text-center text-green font-mono font-bold">${s.c381.toLocaleString()}</td>
                        <td className="text-center text-green font-mono font-bold">${s.g12.toLocaleString()}</td>
                        <td className="text-center">
                          <span className={`badge ${isCoop ? 'badge-primary' : 'badge-danger'}`}>
                            {isCoop ? 'Kerjasama / Roxwood' : 'Tanpa Kerjasama'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// HIERARCHY TAB COMPONENT (Chain of Command)
// ==========================================
function HierarchyTab({ roster = [] }) {
  const [selectedRank, setSelectedRank] = useState('President');

  const activeRankData = HIERARCHY_DETAILS.find(h => h.rank === selectedRank) || HIERARCHY_DETAILS[0];
  
  // Filter active members in the roster that match this rank
  const activeMembersInRank = roster.filter(m => m.rank?.toLowerCase() === selectedRank?.toLowerCase());

  const getRankIcon = (rk) => {
    switch(rk) {
      case 'President': return 'crown';
      case 'Vice President': return 'shield';
      case 'Sgt. at Arms': return 'swords';
      case 'Road Captain': return 'bike';
      case 'Treasurer': return 'wallet';
      case 'Enforcer': return 'target';
      case 'Patched Member': return 'award';
      case 'Prospect': return 'userCheck';
      default: return 'shield';
    }
  };

  return (
    <div className="tab-hierarchy animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Top Header */}
      <div className="page-header margin-bottom-0" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(0,212,255,0.1) 100%)', padding: '24px', borderRadius: '20px', border: '1px solid rgba(139,92,246,0.4)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
        <div className="page-title-group">
          <span className="page-eyebrow font-mono text-cyan" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', letterSpacing: '0.12em', fontWeight: 800 }}>
            <Icon name="shield" size={16} /> OFFICIAL CHAIN OF COMMAND & STRUCTURE
          </span>
          <h2 className="page-title neon-text" style={{ fontSize: '2rem', margin: '6px 0 0', textShadow: '0 0 20px rgba(0,212,255,0.6)' }}>
            YMC Hierarchy & Structure
          </h2>
          <p style={{ color: '#ffffff', fontSize: '0.9rem', margin: '8px 0 0', opacity: 0.95, lineHeight: 1.6, fontWeight: 500 }}>
            Struktur kekuasaan dan pembagian tugas resmi di dalam Young Motorcycle Club. Pilih pangkat di sebelah kiri untuk melihat kewenangan, tanggung jawab, dan daftar anggota aktif.
          </p>
        </div>
      </div>

      <div className="hierarchy-panel-layout" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '20px' }}>
        
        {/* Left Side: Rank Selector Button Grid */}
        <div className="hierarchy-selector-sidebar glass-panel-glow" style={{ padding: '20px', borderRadius: '18px', border: '1px solid rgba(139,92,246,0.3)', height: 'fit-content' }}>
          <h3 className="selector-title font-mono text-cyan" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', margin: '0 0 14px 0', letterSpacing: '0.08em', fontWeight: 900 }}>
            <Icon name="list" size={16} /> CHAIN OF COMMAND
          </h3>
          <div className="rank-selectors-list" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {HIERARCHY_DETAILS.map(h => {
              const isActive = selectedRank === h.rank;
              return (
                <button 
                  key={h.rank}
                  type="button" 
                  onClick={() => setSelectedRank(h.rank)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    fontSize: '0.88rem',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                    background: isActive ? 'linear-gradient(135deg, rgba(139,92,246,0.4) 0%, rgba(0,212,255,0.3) 100%)' : 'rgba(255,255,255,0.03)',
                    color: '#ffffff',
                    border: isActive ? '1.5px solid var(--accent)' : '1px solid rgba(255,255,255,0.08)',
                    boxShadow: isActive ? '0 0 25px rgba(0,212,255,0.4), inset 0 1px 0 rgba(255,255,255,0.4)' : 'none',
                    transform: isActive ? 'translateX(4px)' : 'none'
                  }}
                >
                  <Icon name={getRankIcon(h.rank)} size={18} className={isActive ? 'text-cyan' : 'text-muted'} />
                  <span style={{ color: isActive ? '#ffffff' : '#d0c8ec', textShadow: isActive ? '0 0 10px rgba(0,212,255,0.5)' : 'none' }}>
                    {h.alias || h.rank}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Detailed Duties and Active Members */}
        <div className="hierarchy-content-view">
          <div className="glass-panel-glow duties-dossier-card" style={{ padding: '28px', borderRadius: '20px', border: '1.5px solid rgba(139,92,246,0.35)', background: 'linear-gradient(180deg, rgba(20,16,42,0.95) 0%, rgba(10,8,22,0.98) 100%)', boxShadow: '0 8px 32px rgba(0,0,0,0.6)' }}>
            
            {/* Header Title Banner */}
            <div className="duties-header" style={{ paddingBottom: '20px', marginBottom: '22px', borderBottom: '1px solid rgba(139,92,246,0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <span className="badge badge-accent font-mono" style={{ fontSize: '0.7rem', padding: '5px 12px', letterSpacing: '0.1em' }}>
                  OFFICIAL YMC COC
                </span>
                <span className="font-mono text-cyan" style={{ fontSize: '0.75rem', fontWeight: 800 }}>
                  EST. ROXWOOD COUNTY
                </span>
              </div>

              <h3 className="neon-text" style={{ fontSize: '1.8rem', margin: '12px 0 6px 0', display: 'flex', alignItems: 'center', gap: '12px', textShadow: '0 0 25px rgba(0,212,255,0.7)' }}>
                <Icon name={getRankIcon(selectedRank)} size={28} className="text-cyan" />
                ({selectedRank.toUpperCase()})
              </h3>
              <p style={{ color: '#e2d9ff', fontSize: '0.95rem', lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
                {activeRankData.desc}
              </p>
            </div>

            <div className="duties-body-sections" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* TUGAS & TANGGUNG JAWAB */}
              {activeRankData.tugas && (
                <div className="duties-section" style={{ background: 'rgba(0,212,255,0.06)', padding: '20px 22px', borderRadius: '16px', border: '1px solid rgba(0,212,255,0.25)', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                  <h4 style={{ color: '#00d4ff', fontSize: '1rem', fontWeight: 900, fontFamily: 'var(--font-mono)', margin: '0 0 14px 0', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="checkCircle" size={18} /> [ TUGAS & TANGGUNG JAWAB ]
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {activeRankData.tugas.map((t, idx) => (
                      <li key={idx} style={{ color: '#ffffff', fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 600, display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <span style={{ color: '#00d4ff', fontSize: '1.1rem', fontWeight: 900, lineHeight: 1, filter: 'drop-shadow(0 0 6px #00d4ff)' }}>➢</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* WEWENANG KHUSUS */}
              {activeRankData.wewenang && (
                <div className="duties-section" style={{ background: 'rgba(255,209,102,0.07)', padding: '20px 22px', borderRadius: '16px', border: '1px solid rgba(255,209,102,0.3)', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                  <h4 style={{ color: '#ffd166', fontSize: '1rem', fontWeight: 900, fontFamily: 'var(--font-mono)', margin: '0 0 14px 0', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="crown" size={18} /> [ WEWENANG KHUSUS ]
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {activeRankData.wewenang.map((w, idx) => (
                      <li key={idx} style={{ color: '#ffffff', fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 600, display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <span style={{ color: '#ffd166', fontSize: '1.1rem', fontWeight: 900, lineHeight: 1, filter: 'drop-shadow(0 0 6px #ffd166)' }}>⚡</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* HAK KHUSUS */}
              {activeRankData.hak && (
                <div className="duties-section" style={{ background: 'rgba(0,255,136,0.06)', padding: '20px 22px', borderRadius: '16px', border: '1px solid rgba(0,255,136,0.25)', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                  <h4 style={{ color: '#00ff88', fontSize: '1rem', fontWeight: 900, fontFamily: 'var(--font-mono)', margin: '0 0 14px 0', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="shield" size={18} /> [ HAK KHUSUS ]
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {activeRankData.hak.map((h, idx) => (
                      <li key={idx} style={{ color: '#ffffff', fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 600, display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <span style={{ color: '#00ff88', fontSize: '1.1rem', fontWeight: 900, lineHeight: 1, filter: 'drop-shadow(0 0 6px #00ff88)' }}>🟢</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* KEWAJIBAN */}
              {activeRankData.kewajiban && (
                <div className="duties-section" style={{ background: 'rgba(167,139,250,0.07)', padding: '20px 22px', borderRadius: '16px', border: '1px solid rgba(167,139,250,0.3)', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                  <h4 style={{ color: '#a78bfa', fontSize: '1rem', fontWeight: 900, fontFamily: 'var(--font-mono)', margin: '0 0 14px 0', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="clock" size={18} /> [ KEWAJIBAN ]
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {activeRankData.kewajiban.map((k, idx) => (
                      <li key={idx} style={{ color: '#ffffff', fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 600, display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <span style={{ color: '#a78bfa', fontSize: '1.1rem', fontWeight: 900, lineHeight: 1, filter: 'drop-shadow(0 0 6px #a78bfa)' }}>🟣</span>
                        <span>{k}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CIRI KHAS */}
              {activeRankData.ciri && (
                <div className="duties-section" style={{ background: 'rgba(255,51,102,0.08)', padding: '18px 22px', borderRadius: '16px', border: '1px solid rgba(255,51,102,0.3)' }}>
                  <strong style={{ color: '#ff4d6d', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.92rem', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>
                    <Icon name="sparkles" size={16} /> Ciri Khas & Karakter Pangkat:
                  </strong>
                  <p style={{ color: '#ffffff', fontSize: '0.92rem', margin: '8px 0 0', fontStyle: 'italic', fontWeight: 600 }}>
                    "{activeRankData.ciri}"
                  </p>
                </div>
              )}
            </div>

            {/* List Active Members in City */}
            <div className="duties-active-members-list" style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(139,92,246,0.3)' }}>
              <h4 className="section-subtitle-term text-cyan" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem', fontWeight: 900, margin: '0 0 16px 0', letterSpacing: '0.06em' }}>
                <Icon name="users" size={18} /> ANGGOTA AKTIF PANGKAT INI ({activeMembersInRank.length})
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
                {activeMembersInRank.map(member => (
                  <div 
                    key={member.id || member.name} 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 14px',
                      borderRadius: '14px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(0,212,255,0.3)',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.3)'
                    }}
                  >
                    <img 
                      src={member.avatar || '/logo_ymc.png'} 
                      alt={member.name} 
                      style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent)' }} 
                    />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <strong style={{ color: '#ffffff', fontSize: '0.92rem', fontWeight: 800 }}>{member.name}</strong>
                      <span className="font-mono text-cyan" style={{ fontSize: '0.72rem' }}>📞 {member.phone || '555-0199'}</span>
                    </div>
                  </div>
                ))}

                {activeMembersInRank.length === 0 && (
                  <div style={{ gridColumn: '1 / -1', padding: '16px', textAlign: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px dashed rgba(255,255,255,0.1)' }}>
                    <p style={{ color: 'var(--text-soft)', fontSize: '0.85rem', margin: 0, fontFamily: 'var(--font-mono)' }}>
                      Belum ada anggota aktif terdaftar pada jabatan ini di Roster Kota.
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MEMBER DOSSIER DETAILS MODAL
// ==========================================
const getBaseSalaryByRank = (rank) => {
  switch (rank) {
    case 'President': return 500000;
    case 'Vice President': return 400000;
    case 'Sgt. at Arms': return 350000;
    case 'Road Captain': return 300000;
    case 'Treasurer': return 300000;
    case 'Enforcer': return 250000;
    case 'Patched Member': return 200000;
    case 'Prospect': return 100000;
    default: return 50000;
  }
};

function MemberDossierModal({ member, onClose, logs, sales }) {
  const [dossierTab, setDossierTab] = useState('profile'); // profile, finance, contributions

  const baseSalary = getBaseSalaryByRank(member.rank);

  // Find all sales made by this member
  const memberSales = sales.filter(s => (s.seller || '').toLowerCase() === (member.name || '').toLowerCase());
  const totalSalesVal = memberSales.reduce((sum, s) => sum + (s.total || 0), 0);
  const salesCommission = totalSalesVal * 0.10; // 10% commission
  const totalPayout = baseSalary + salesCommission;

  // Find all logs related to this member
  const memberLogs = logs.filter(log => (log.user || '').toLowerCase() === (member.name || '').toLowerCase());

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel-glow member-dossier-modal animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="btn btn-secondary btn-icon-only dossier-close-btn" onClick={onClose}>✕</button>

        <div className="dossier-header-layout">
          <div className="dossier-avatar-box">
            <Icon name="skull" size={36} className="neon-text animate-pulse" />
          </div>
          <div className="dossier-title-box">
            <h3 className="dossier-name neon-text">{member.name}</h3>
            <div style={{display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap', marginTop:'4px'}}>
              <span className="dossier-rank-pill">{member.rank.toUpperCase()}</span>
              <span className="font-mono text-cyan" style={{fontSize:'0.78rem', background:'rgba(0,212,255,0.1)', padding:'2px 8px', borderRadius:'6px', border:'1px solid rgba(0,212,255,0.3)'}}>
                📞 {member.phone || '555-0199'}
              </span>
            </div>
            <div className="dossier-patches-row" style={{marginTop:'6px'}}>
              {member.patches && member.patches.map(p => (
                <span key={p} className="badge badge-muted patch-tag">{p}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="dossier-tabs-row">
          <button className={`dossier-tab-btn ${dossierTab === 'profile' ? 'active' : ''}`} onClick={() => setDossierTab('profile')}>
            📁 Profil & Bio
          </button>
          <button className={`dossier-tab-btn ${dossierTab === 'finance' ? 'active' : ''}`} onClick={() => setDossierTab('finance')}>
            💵 Gaji & Finansial
          </button>
          <button className={`dossier-tab-btn ${dossierTab === 'contributions' ? 'active' : ''}`} onClick={() => setDossierTab('contributions')}>
            📦 Aktivitas Brankas
          </button>
        </div>

        <div className="dossier-tab-content">
          {dossierTab === 'profile' && (
            <div className="dossier-profile-pane animate-fade-in">
              <h4 className="dossier-section-title">[ ROLEPLAY DOSSIER ]</h4>
              <div className="dossier-bio-text">
                <strong>Riwayat Singkat:</strong>
                <p className="margin-top-8">"{member.backstory || 'Tidak ada biodata roleplay.'}"</p>
              </div>
              <div className="dossier-status-badges margin-top-16">
                <div>
                  <span className="text-muted block text-xs">No. HP IC:</span>
                  <strong className="text-cyan font-mono">📞 {member.phone || '555-0199'}</strong>
                </div>
                <div>
                  <span className="text-muted block text-xs">Status Keanggotaan:</span>
                  <strong className="text-green font-mono">ACTIVE DUTY</strong>
                </div>
                <div>
                  <span className="text-muted block text-xs">Izin Brankas:</span>
                  <strong className="text-orange font-mono">AUTHORIZED</strong>
                </div>
              </div>
            </div>
          )}

          {dossierTab === 'finance' && (
            <div className="dossier-finance-pane animate-fade-in">
              <h4 className="dossier-section-title">[ ESTIMASI GAJI & BONUS MINGGUAN ]</h4>
              
              <div className="payroll-receipt-box font-mono">
                <div className="receipt-row">
                  <span>Gaji Pokok ({member.rank}):</span>
                  <span className="text-white">${baseSalary.toLocaleString()}</span>
                </div>
                <div className="receipt-row">
                  <span>Total Omset Penjualan:</span>
                  <span className="text-white">${totalSalesVal.toLocaleString()}</span>
                </div>
                <div className="receipt-row border-dashed-bottom pb-8">
                  <span>Komisi Penjualan (10%):</span>
                  <span className="text-green">+${salesCommission.toLocaleString()}</span>
                </div>
                <div className="receipt-row pt-8 font-extrabold text-lg text-orange">
                  <span>TOTAL ESTIMASI GAJI:</span>
                  <span>${totalPayout.toLocaleString()}</span>
                </div>
              </div>

              <div className="payroll-actions-box margin-top-16">
                <button className="btn btn-primary w-full btn-shimmer" onClick={() => alert(`Slip gaji ${member.name} berhasil dicetak! Ambil gaji IC senilai $${totalPayout.toLocaleString()} melalui Treasurer YMC.`)}>
                  Cetak Slip Gaji IC
                </button>
              </div>
            </div>
          )}

          {dossierTab === 'contributions' && (
            <div className="dossier-contributions-pane animate-fade-in">
              <h4 className="dossier-section-title">[ LOG AKTIVITAS BRANKAS DOSSIER ]</h4>
              
              <div className="dossier-logs-list custom-ledger-scrollbar">
                {memberLogs.map(log => (
                  <div key={log.id} className="dossier-log-entry font-mono">
                    <span className="log-time text-orange">[{log.timestamp}]</span>
                    <span className="log-txt"> {log.text}</span>
                  </div>
                ))}

                {memberLogs.length === 0 && (
                  <p className="no-data-text text-xs">Belum ada catatan aktivitas brankas (setor/ambil) yang terdaftar atas nama ini.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// ROSTER TAB COMPONENT
// ==========================================
const BACKSTORY_TEMPLATES = {
  'President': 'Pemimpin tertinggi YMC. Memimpin dengan visi Satu Mimpi dan mengarahkan klub menuju kejayaan jalanan Roxwood.',
  'Vice President': 'Tangan kanan Presiden YMC. Bertanggung jawab atas stabilitas internal dan mengawasi jalannya roda organisasi klub.',
  'Sgt. at Arms': 'Kepala Keamanan YMC. Menjaga hukum persaudaraan, menegakkan disiplin, dan melindungi Presiden dengan taruhan nyawa.',
  'Road Captain': 'Komandan Konvoi YMC. Memimpin setiap Ride Out, merencanakan rute perjalanan, dan memastikan keselamatan rombongan.',
  'Treasurer': 'Bendahara Utama YMC. Mengelola arus kas persaudaraan, pembukuan brankas, dan alokasi dana operasional.',
  'Enforcer': 'Garda Eksekutor YMC. Menjadi benteng terdepan dalam setiap perang wilayah dan mengatasi ancaman geng musuh.',
  'Patched Member': 'Anggota Penuh YMC yang telah teruji loyalitasnya. Memegang teguh sumpah persaudaraan dan siap tempur.',
  'Prospect': 'Calon anggota YMC dalam masa percobaan. Belajar tradisi klub dan membuktikan kesetiaan di bawah pengawasan Senior.'
};

// ==========================================
// ROSTER TAB COMPONENT
// ==========================================
function RosterTab({ roster, setRoster, saveLocal, isAdmin, addLog, logs, sales, userProfile, setUserProfile, showToast, rosterRequests = [], setRosterRequests, handleOpenEditProfile }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [rank, setRank] = useState('Prospect');
  const [backstory, setBackstory] = useState(BACKSTORY_TEMPLATES['Prospect']);
  const [selectedPatches, setSelectedPatches] = useState([]);
  const [avatarUrl, setAvatarUrl] = useState('');
  
  const [selectedDossierMember, setSelectedDossierMember] = useState(null);

  const patchesList = ['First 9', '1%', 'Life Member', 'Enforcer', 'Road Warrior'];

  const handleRankChange = (newRank) => {
    setRank(newRank);
    if (BACKSTORY_TEMPLATES[newRank]) {
      setBackstory(BACKSTORY_TEMPLATES[newRank]);
    }
    if (newRank === 'President') setSelectedPatches(['First 9', '1%', 'Life Member']);
    else if (newRank === 'Vice President' || newRank === 'Sgt. at Arms') setSelectedPatches(['1%', 'Life Member']);
    else if (newRank === 'Prospect') setSelectedPatches([]);
    else setSelectedPatches(['1%']);
  };

  const handleSetAsMyProfile = (member, e) => {
    e.stopPropagation();
    const updatedProfile = {
      name: member.name,
      phone: member.phone || '555-0199',
      avatar: member.avatar || userProfile?.avatar || '/president.png',
      rank: member.rank.toUpperCase()
    };
    setUserProfile(updatedProfile);
    localStorage.setItem('ymc_user_profile', JSON.stringify(updatedProfile));
    if (showToast) showToast(`Profil aktif web berhasil diubah ke ${member.name}!`, 'success', 'PROFIL DISINKRONKAN');
  };

  const handlePatchChange = (patch) => {
    if (selectedPatches.includes(patch)) {
      setSelectedPatches(selectedPatches.filter(p => p !== patch));
    } else {
      setSelectedPatches([...selectedPatches, patch]);
    }
  };

  const isAlreadyRegistered = !isAdmin && userProfile?.name && roster.some(m => m.name.toLowerCase() === userProfile.name.toLowerCase());
  const myPendingRequest = !isAdmin && userProfile?.name && rosterRequests.find(r => (r.applicant?.toLowerCase() === userProfile.name.toLowerCase() || r.name?.toLowerCase() === userProfile.name.toLowerCase()) && r.status === 'Pending');

  const handleAddMember = (e) => {
    e.preventDefault();
    const finalName = (!isAdmin && userProfile?.name) ? userProfile.name : name;
    const finalPhone = (!isAdmin && userProfile?.phone) ? userProfile.phone : (phone.trim() || '555-0199');
    const finalAvatar = avatarUrl || userProfile?.avatar || null;

    if (!finalName.trim()) return;

    if (!isAdmin) {
      if (isAlreadyRegistered) {
        if (showToast) showToast(`Karakter ${finalName} sudah terdaftar resmi di Roster!`, 'error', 'SUDAH TERDAFTAR');
        return;
      }
      if (myPendingRequest) {
        if (showToast) showToast(`Pengajuan pendaftaran ${finalName} sedang diproses Admin!`, 'info', 'MENUNGGU ACC');
        return;
      }
    }

    if (isAdmin) {
      // Direct Add for Admin
      const newMember = {
        id: Date.now().toString(),
        name: finalName,
        phone: finalPhone,
        avatar: finalAvatar,
        rank,
        backstory,
        patches: selectedPatches
      };

      const updated = [...roster, newMember];
      setRoster(updated);
      saveLocal('ymc_roster', updated);
      addLog('Admin', `Menambahkan member baru: ${finalName} (${rank})`);
      if (showToast) showToast(`Anggota ${finalName} (${rank}) berhasil ditambahkan ke Roster!`, 'success', 'ANGGOTA TERDAFTAR');
    } else {
      // Send Request for Non-Admin Members/Leaders
      const newRequest = {
        id: Date.now().toString(),
        name: finalName,
        phone: finalPhone,
        avatar: finalAvatar,
        rank,
        backstory,
        patches: selectedPatches,
        status: 'Pending',
        date: new Date().toLocaleDateString('id-ID'),
        applicant: userProfile?.name || finalName
      };

      const updatedReqs = [newRequest, ...rosterRequests];
      if (setRosterRequests) {
        setRosterRequests(updatedReqs);
        saveLocal('ymc_roster_requests', updatedReqs);
      }
      addLog('Member', `Mengirim pengajuan pendaftaran Roster untuk: ${finalName} (${rank})`);
      if (showToast) showToast(`Pengajuan pendaftaran ${finalName} berhasil dikirim! Menunggu ACC Admin.`, 'success', 'PENGAJUAN DIKIRIM');
    }
    
    setName('');
    setPhone('');
    setRank('Prospect');
    setBackstory(BACKSTORY_TEMPLATES['Prospect']);
    setSelectedPatches([]);
    setShowAddForm(false);
  };

  const handleApproveRequest = (req) => {
    const newMember = {
      id: Date.now().toString(),
      name: req.name,
      phone: req.phone || '555-0199',
      avatar: req.avatar || null,
      rank: req.rank,
      backstory: req.backstory,
      patches: req.patches || []
    };

    const updatedRoster = [...roster, newMember];
    setRoster(updatedRoster);
    saveLocal('ymc_roster', updatedRoster);

    const updatedReqs = rosterRequests.map(r => r.id === req.id ? { ...r, status: 'Approved' } : r);
    setRosterRequests(updatedReqs);
    saveLocal('ymc_roster_requests', updatedReqs);

    addLog('Admin', `Menyetujui pendaftaran ${req.name} (${req.rank}) ke Roster YMC.`);
    if (showToast) showToast(`Pendaftaran ${req.name} disetujui & resmi terdaftar di Roster!`, 'success', 'PENGAJUAN DIACC');
  };

  const handleRejectRequest = (reqId, reqName) => {
    const updatedReqs = rosterRequests.map(r => r.id === reqId ? { ...r, status: 'Rejected' } : r);
    setRosterRequests(updatedReqs);
    saveLocal('ymc_roster_requests', updatedReqs);
    addLog('Admin', `Menolak pengajuan pendaftaran ${reqName}.`);
    if (showToast) showToast(`Pengajuan pendaftaran ${reqName} telah ditolak.`, 'info', 'PENGAJUAN DITOLAK');
  };

  const handleDeleteMember = (id, name) => {
    if (window.confirm(`Hapus ${name} dari daftar anggota YMC?`)) {
      const updated = roster.filter(m => m.id !== id);
      setRoster(updated);
      saveLocal('ymc_roster', updated);
      addLog('Admin', `Mengeluarkan member ${name} dari klub YMC.`);
    }
  };

  const rankOrder = ['President', 'Vice President', 'Sgt. at Arms', 'Road Captain', 'Treasurer', 'Enforcer', 'Patched Member', 'Prospect'];

  const handleAutoFillFromProfile = () => {
    if (!userProfile) return;
    setName(userProfile.name || '');
    setPhone(userProfile.phone || '555-0199');
    const matchedRank = rankOrder.find(r => r.toLowerCase() === userProfile.rank?.toLowerCase()) || 'Prospect';
    setRank(matchedRank);
    setBackstory(BACKSTORY_TEMPLATES[matchedRank] || BACKSTORY_TEMPLATES['Prospect']);
    if (matchedRank === 'President') setSelectedPatches(['First 9', '1%', 'Life Member']);
    else if (matchedRank === 'Vice President' || matchedRank === 'Sgt. at Arms') setSelectedPatches(['1%', 'Life Member']);
    else if (matchedRank === 'Prospect') setSelectedPatches([]);
    else setSelectedPatches(['1%']);
    if (showToast) showToast(`Form diisi otomatis dari profil aktif (${userProfile.name})!`, 'info', 'AUTO-FILL BERHASIL');
  };

  const handleToggleForm = () => {
    const nextState = !showAddForm;
    setShowAddForm(nextState);
    if (nextState && userProfile) {
      setName(userProfile.name || '');
      setPhone(userProfile.phone || '555-0199');
      const matchedRank = rankOrder.find(r => r.toLowerCase() === userProfile.rank?.toLowerCase()) || 'Prospect';
      setRank(matchedRank);
      setBackstory(BACKSTORY_TEMPLATES[matchedRank] || BACKSTORY_TEMPLATES['Prospect']);
      if (matchedRank === 'President') setSelectedPatches(['First 9', '1%', 'Life Member']);
      else if (matchedRank === 'Vice President' || matchedRank === 'Sgt. at Arms') setSelectedPatches(['1%', 'Life Member']);
      else if (matchedRank === 'Prospect') setSelectedPatches([]);
      else setSelectedPatches(['1%']);
    }
  };

  const getRankGlowClass = (rankName) => {
    switch (rankName) {
      case 'President': return 'glow-red';
      case 'Vice President': return 'glow-gold';
      case 'Sgt. at Arms': return 'glow-crimson';
      case 'Road Captain':
      case 'Treasurer': return 'glow-orange';
      case 'Enforcer': return 'glow-slate';
      case 'Patched Member': return 'glow-slate';
      default: return 'glow-prospect';
    }
  };

  const handleResetRoster = () => {
    if (window.confirm("PERINGATAN: Tindakan ini akan meng-overwrite Roster saat ini dengan susunan resmi Chain of Command dari kota! Lanjutkan?")) {
      setRoster(INITIAL_ROSTER);
      saveLocal('ymc_roster', INITIAL_ROSTER);
      addLog('Admin', 'Mereset susunan Roster YMC ke default Chain of Command.');
      alert("Roster berhasil di-reset ke default COC!");
    }
  };

  const pendingRequests = rosterRequests.filter(r => r.status === 'Pending');

  return (
    <div className="tab-roster animate-fade-in">
      <div className="section-header">
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="users" size={14} /> CLUB OFFICERS & MEMBERS</span>
          <h2 className="neon-text">Roster & Member Master</h2>
        </div>
        <div className="action-buttons-row" style={{display:'flex', gap:'10px', alignItems:'center'}}>
          {isAdmin && (
            <button className="btn btn-secondary text-orange" onClick={handleResetRoster}>
              Reset Roster COC
            </button>
          )}
          <button className="btn btn-primary btn-shimmer" onClick={handleToggleForm} style={{display:'flex', alignItems:'center', gap:'6px'}}>
            <Icon name={showAddForm ? "x" : "plus"} size={16} /> 
            {showAddForm ? 'Tutup Form' : (isAdmin ? 'Tambah Anggota Direct' : '📩 Ajukan Pendaftaran Anggota')}
          </button>
        </div>
      </div>

      {/* ADMIN APPROVAL DASHBOARD PANEL */}
      {isAdmin && pendingRequests.length > 0 && (
        <div className="glass-panel-glow animate-fade-in" style={{marginBottom:'24px', padding:'24px', borderRadius:'18px', border:'1.5px solid var(--accent)', background:'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(12,10,26,0.95) 100%)'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px'}}>
            <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'10px', margin:0, fontSize:'1.15rem'}}>
              <Icon name="userCheck" size={20} className="text-cyan" /> 📥 Pengajuan Registrasi Anggota ({pendingRequests.length} Pending)
            </h3>
            <span className="badge badge-accent font-mono">DIBUTUHKAN ACC ADMIN</span>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px, 1fr))', gap:'16px'}}>
            {pendingRequests.map(req => (
              <div key={req.id} className="glass-panel-glow" style={{padding:'18px', borderRadius:'14px', background:'rgba(20,16,42,0.9)', border:'1px solid rgba(0,212,255,0.2)'}}>
                <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'12px'}}>
                  <img src={req.avatar || '/president.png'} alt={req.name} style={{width:'46px', height:'46px', borderRadius:'50%', objectFit:'cover', border:'2px solid var(--accent)', flexShrink:0}} />
                  <div style={{flex:1}}>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                      <h4 className="text-white" style={{fontSize:'1.05rem', fontWeight:800, margin:0}}>{req.name}</h4>
                      <span className="badge badge-primary font-mono" style={{fontSize:'0.68rem'}}>{req.rank.toUpperCase()}</span>
                    </div>
                    <span className="font-mono text-cyan" style={{fontSize:'0.78rem'}}>📞 {req.phone}</span>
                  </div>
                </div>
                
                <p style={{fontSize:'0.82rem', color:'var(--text-soft)', fontStyle:'italic', margin:'0 0 10px 0', lineHeight:1.4}}>
                  "{req.backstory}"
                </p>

                {req.patches && req.patches.length > 0 && (
                  <div style={{display:'flex', gap:'4px', flexWrap:'wrap', marginBottom:'12px'}}>
                    {req.patches.map(p => <span key={p} className="badge badge-muted font-mono" style={{fontSize:'0.6rem'}}>{p}</span>)}
                  </div>
                )}

                <div style={{display:'flex', gap:'8px', paddingTop:'10px', borderTop:'1px solid rgba(255,255,255,0.06)'}}>
                  <button className="btn btn-secondary" onClick={() => handleRejectRequest(req.id, req.name)} style={{flex:1, fontSize:'0.78rem'}}>Tolak</button>
                  <button className="btn btn-primary btn-shimmer" onClick={() => handleApproveRequest(req)} style={{flex:1, fontSize:'0.78rem', display:'flex', alignItems:'center', justifyContent:'center', gap:'4px'}}>
                    <Icon name="checkCircle" size={14} /> ACC & Tambah
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showAddForm && (
        !isAdmin && isAlreadyRegistered ? (
          <div className="glass-panel-glow animate-fade-in" style={{marginBottom:'24px', padding:'28px', borderRadius:'18px', border:'1.5px solid #00ff88', background:'linear-gradient(135deg, rgba(0,255,136,0.08) 0%, rgba(12,10,26,0.98) 100%)', textAlign:'center'}}>
            <Icon name="checkCircle" size={42} className="text-green animate-pulse" style={{marginBottom:'12px'}} />
            <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.3rem', margin:0, color:'#00ff88'}}>
              Karakter Anda Sudah Terdaftar Resmi di Roster YMC!
            </h3>
            <p style={{fontSize:'0.9rem', color:'var(--text-soft)', marginTop:'10px', maxWidth:'600px', margin:'10px auto 20px', lineHeight:1.6}}>
              Halo <strong>{userProfile?.name}</strong> (Jabatan: <span className="text-cyan font-mono">{userProfile?.rank}</span>), akun profil Anda sudah terdaftar aktif di rekapitulasi Roster Master. Anda tidak perlu mengajukan pendaftaran ulang.
            </p>
            <button 
              type="button" 
              className="btn btn-primary btn-shimmer" 
              style={{padding:'10px 20px', fontSize:'0.88rem'}}
              onClick={() => {
                setShowAddForm(false);
                const el = document.querySelector('.is-current-user-card');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            >
              👤 Lihat Kartu Anggota Saya di Roster
            </button>
          </div>
        ) : !isAdmin && myPendingRequest ? (
          <div className="glass-panel-glow animate-fade-in" style={{marginBottom:'24px', padding:'28px', borderRadius:'18px', border:'1.5px solid #00d4ff', background:'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(12,10,26,0.98) 100%)', textAlign:'center'}}>
            <Icon name="clock" size={42} className="text-cyan animate-pulse" style={{marginBottom:'12px'}} />
            <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.3rem', margin:0}}>
              Pengajuan Pendaftaran Anda Sedang Diproses Admin
            </h3>
            <p style={{fontSize:'0.9rem', color:'var(--text-soft)', marginTop:'10px', maxWidth:'600px', margin:'10px auto 16px', lineHeight:1.6}}>
              Pengajuan Roster untuk <strong>{userProfile?.name}</strong> (Jabatan diajukan: <span className="text-gold font-mono">{myPendingRequest.rank}</span>) telah dikirim pada tanggal {myPendingRequest.date} dan saat ini dalam antrean review Admin.
            </p>
            <span className="badge badge-accent font-mono" style={{fontSize:'0.8rem', padding:'6px 14px'}}>STATUS: PENDING ACC ADMIN</span>
          </div>
        ) : (
          <form className="glass-panel-glow add-form form-premium animate-fade-in" style={{marginBottom:'24px', padding:'24px', borderRadius:'18px'}} onSubmit={handleAddMember}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px', flexWrap:'wrap', gap:'10px'}}>
              <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'8px', margin:0}}>
                <Icon name="userPlus" size={20} className="text-cyan" /> 
                {isAdmin ? 'Registrasi Anggota Baru (Direct)' : 'Pengajuan Pendaftaran Anggota'}
              </h3>
              {!isAdmin && (
                <span className="badge badge-accent font-mono" style={{fontSize:'0.7rem'}}>⚡ MEMBUTUHKAN PERSETUJUAN ADMIN</span>
              )}
            </div>

            {/* ── NON-ADMIN: Profil card locked, hanya backstory yang bisa diisi ── */}
            {!isAdmin && userProfile && (
              <>
                {/* Profile preview card — semua data dari profil, tidak bisa diedit */}
                <div style={{display:'flex', alignItems:'center', gap:'16px', padding:'18px 20px', background:'rgba(139,92,246,0.06)', borderRadius:'14px', border:'1px solid rgba(139,92,246,0.25)', marginBottom:'20px'}}>
                  {/* Avatar */}
                  <div style={{width:'56px', height:'56px', borderRadius:'50%', overflow:'hidden', border:'2px solid var(--primary)', background:'rgba(139,92,246,0.15)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                    {userProfile.avatar ? (
                      <img src={userProfile.avatar} alt={userProfile.name} style={{width:'100%', height:'100%', objectFit:'cover'}} />
                    ) : (
                      <span style={{fontSize:'1.4rem', fontWeight:900, color:'var(--primary)', fontFamily:'var(--font-mono)'}}>
                        {userProfile.name?.charAt(0)?.toUpperCase() || '?'}
                      </span>
                    )}
                  </div>
                  {/* Info */}
                  <div style={{flex:1}}>
                    <div style={{fontSize:'0.62rem', color:'var(--text-faint)', fontFamily:'var(--font-mono)', letterSpacing:'0.1em', marginBottom:'4px'}}>
                      🔒 DATA OTOMATIS DARI PROFIL ANDA (TIDAK DAPAT DIEDIT)
                    </div>
                    <div style={{fontWeight:900, color:'#ffffff', fontSize:'1.05rem'}}>{userProfile.name}</div>
                    <div style={{display:'flex', gap:'12px', marginTop:'4px', flexWrap:'wrap'}}>
                      <span className="font-mono" style={{fontSize:'0.78rem', color:'var(--text-soft)'}}>📞 {userProfile.phone || '555-0199'}</span>
                      <span className="font-mono" style={{fontSize:'0.78rem', color:'var(--accent)', fontWeight:700}}>⚔️ {userProfile.rank || rank}</span>
                    </div>
                  </div>
                  {/* Edit profile shortcut */}
                  <button
                    type="button"
                    className="btn btn-secondary font-mono"
                    style={{fontSize:'0.72rem', padding:'6px 12px', display:'inline-flex', alignItems:'center', gap:'6px', flexShrink:0}}
                    onClick={handleOpenEditProfile}
                  >
                    ✏️ Edit Profil
                  </button>
                </div>

                {/* Backstory only */}
                <div className="form-group" style={{marginBottom:'16px'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'6px'}}>
                    <label className="form-label" style={{margin:0}}>[04] Roleplay Backstory (Template Otomatis Hierarki)</label>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm-action font-mono"
                      style={{fontSize:'0.7rem', padding:'2px 8px'}}
                      onClick={() => {
                        const matchedRank = rankOrder.find(r => r.toLowerCase() === userProfile.rank?.toLowerCase()) || rank;
                        setBackstory(BACKSTORY_TEMPLATES[matchedRank] || '');
                      }}
                    >
                      🪄 Reset Template
                    </button>
                  </div>
                  <textarea
                    className="form-input"
                    rows="4"
                    required
                    value={backstory}
                    onChange={(e) => setBackstory(e.target.value)}
                    placeholder="Tulis cerita roleplay atau klik Reset Template untuk menggunakan template otomatis..."
                  />
                </div>
              </>
            )}

            {/* ── ADMIN: Full form dengan semua field ── */}
            {isAdmin && (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">[01] Nama In-Character (IC)</label>
                    <input type="text" className="form-input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Misal: Jax Teller..." />
                  </div>
                  <div className="form-group">
                    <label className="form-label">[02] No. HP IC (Handphone)</label>
                    <input type="text" className="form-input font-mono" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Misal: 555-0199" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Foto Avatar (Opsional)</label>
                    <input type="file" accept="image/*" className="form-input" onChange={e => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setAvatarUrl(reader.result);
                        reader.readAsDataURL(file);
                      }
                    }} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">[03] Jabatan (Rank Hierarki)</label>
                    <select className="form-select font-mono" value={rank} onChange={(e) => handleRankChange(e.target.value)}>
                      {rankOrder.map(r => <option key={r} value={r}>{r.toUpperCase()}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'6px'}}>
                    <label className="form-label" style={{margin:0}}>[04] Roleplay Backstory (Template Otomatis Hierarki)</label>
                    <button type="button" className="btn btn-secondary btn-sm-action font-mono" style={{fontSize:'0.7rem', padding:'2px 8px'}} onClick={() => setBackstory(BACKSTORY_TEMPLATES[rank] || '')}>
                      🪄 Reset ke Template {rank}
                    </button>
                  </div>
                  <textarea className="form-input" rows="3" required value={backstory} onChange={(e) => setBackstory(e.target.value)} placeholder="Tulis cerita roleplay atau gunakan template otomatis..." />
                </div>

                <div className="form-group">
                  <label className="form-label">[05] Lencana / Patches Klub (Sesuai Jabatan)</label>
                  <div className="patches-checkboxes">
                    {patchesList.map(patch => (
                      <label key={patch} className="checkbox-label patch-checkbox-card">
                        <input type="checkbox" checked={selectedPatches.includes(patch)} onChange={() => handlePatchChange(patch)} />
                        {patch}
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary btn-shimmer" style={{width:'100%', padding:'12px', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'8px'}}>
              <Icon name="checkCircle" size={18} /> {isAdmin ? 'Simpan Anggota Baru ke Roster' : 'Kirim Pengajuan Pendaftaran ke Admin'}
            </button>
          </form>
        )

      )}

      {rankOrder.map(currentRank => {
        const rankMembers = roster.filter(m => m.rank === currentRank);
        if (rankMembers.length === 0) return null;

        return (
          <div key={currentRank} className="rank-group-section animate-fade-in">
            <h3 className={`rank-group-title title-${currentRank.toLowerCase().replace(/ /g, '-')}`}>
              // {currentRank.toUpperCase()}S //
            </h3>
            <div className="roster-grid">
              {rankMembers.map(member => {
                const isMe = userProfile && userProfile.name && member.name.toLowerCase() === userProfile.name.toLowerCase();

                return (
                  <div 
                    key={member.id} 
                    className={`member-card glass-panel clickable-card ${getRankGlowClass(member.rank)} ${isMe ? 'is-current-user-card' : ''}`}
                    onClick={() => setSelectedDossierMember(member)}
                    style={isMe ? {border:'2px solid var(--accent)', boxShadow:'0 0 16px rgba(0, 212, 255, 0.4)'} : {}}
                  >
                    <div className="card-diagonal-accent"></div>
                    <span className="rocker-patch-top font-head">YOUNG MC</span>
                    
                    <div className="member-card-content">
                      <div style={{width:'52px', height:'52px', borderRadius:'50%', flexShrink:0, overflow:'hidden', border:'2px solid rgba(139,92,246,0.4)', background:'rgba(139,92,246,0.12)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                        {member.avatar ? (
                          <img src={member.avatar} alt={member.name} style={{width:'100%', height:'100%', objectFit:'cover'}} />
                        ) : (
                          <span style={{fontSize:'1.2rem', fontWeight:900, color:'var(--primary)', fontFamily:'var(--font-mono)'}}>
                            {member.name?.charAt(0)?.toUpperCase() || '?'}
                          </span>
                        )}
                      </div>
                      <div className="member-badge-avatar" style={{display:'none'}}></div>

                      <div className="member-info">
                        <div className="member-header-row">
                          <h4 className="member-name" style={{display:'flex', alignItems:'center', gap:'6px'}}>
                            {member.name}
                          </h4>
                          <span className="member-rank-label">{member.rank}</span>
                        </div>


                        <div className="member-phone-row" style={{marginBottom:'6px', display:'flex', alignItems:'center', gap:'6px', flexWrap:'wrap'}}>
                          <span className="font-mono text-cyan" style={{fontSize:'0.75rem', background:'rgba(0,212,255,0.1)', padding:'2px 8px', borderRadius:'4px', border:'1px solid rgba(0,212,255,0.25)'}}>
                            📞 {member.phone || '555-0199'}
                          </span>
                          {!isMe && (
                            <button 
                              type="button"
                              className="btn btn-secondary btn-sm-action font-mono" 
                              style={{fontSize:'0.65rem', padding:'2px 8px'}}
                              onClick={(e) => handleSetAsMyProfile(member, e)}
                              title="Set karakter ini sebagai Profil Saya"
                            >
                              👤 Set Profil Saya
                            </button>
                          )}
                        </div>

                        <div className="backstory-quote-box">
                          <p className="member-desc">"{member.backstory || 'Tidak ada biodata roleplay.'}"</p>
                        </div>

                        {member.patches && member.patches.length > 0 && (
                          <div className="member-patches">
                            {member.patches.map(p => (
                              <span key={p} className="badge badge-muted patch-tag">{p}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="rocker-patch-bottom font-mono">ROXWOOD // 1%</span>
                    {isAdmin && (
                      <button 
                        className="btn btn-danger btn-delete-member" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteMember(member.id, member.name);
                        }}
                      >
                        <Icon name="trash" size={14} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {selectedDossierMember && (
        <MemberDossierModal 
          member={selectedDossierMember} 
          onClose={() => setSelectedDossierMember(null)}
          logs={logs}
          sales={sales}
        />
      )}
    </div>
  );
}

// ==========================================
// DASHBOARD TAB
// ==========================================
function DashboardTab({ roster, vault, financeLogs, logs, requests, wars, heists, events, sanctions, isLeaderOrAdmin }) {
  const [hidePrivateMoney, setHidePrivateMoney] = useState(!isLeaderOrAdmin);
  
  const totalAsset = vault.filter(i => i.name === 'Uang Merah' && i.safe === 'Boss Safe')[0]?.stokSistem || 0;
  const totalIncome = financeLogs.filter(f => f.type === 'Income').reduce((a, b) => a + b.amount, 0);
  const totalExpense = financeLogs.filter(f => f.type === 'Expense').reduce((a, b) => a + b.amount, 0);
  const warsWon = wars.filter(w => ['Victory','Win'].includes(w.result || w.status)).length;
  const pendingApprovals = requests.filter(r => r.status === 'Pending').length;
  const upcomingEvents = events.filter(e => new Date(e.date) >= new Date()).length;
  const unpaidSanctions = sanctions.filter(s => s.status === 'Belum Bayar').reduce((a, b) => a + (b.denda || 0), 0);

  const rankCount = {};
  roster.forEach(m => { rankCount[m.rank] = (rankCount[m.rank] || 0) + 1; });
  const rankColors = { 'President': '#ff3366', 'Vice President': '#00d4ff', 'Sgt. at Arms': '#8b5cf6', 'Road Captain': '#38bdf8', 'Treasurer': '#00ff88', 'Enforcer': '#8b5cf6', 'Patched Member': '#4a5080', 'Prospect': '#2a2d50' };

  const catCount = {};
  vault.forEach(i => { if (i.category !== 'Finance') catCount[i.category] = (catCount[i.category] || 0) + i.brankas; });
  const catEntries = Object.entries(catCount).sort((a,b) => b[1] - a[1]).slice(0, 6);
  const catMax = catEntries.length ? Math.max(...catEntries.map(c => c[1])) : 1;

  const isMoneyMasked = !isLeaderOrAdmin || hidePrivateMoney;

  return (
    <div className="animate-fade-in">
      <div className="section-header" style={{marginBottom: '20px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="chart" size={14} /> ANALYTICS</span>
          <h2 className="page-title neon-text">Dashboard Komando Utama</h2>
        </div>
        {isLeaderOrAdmin && (
          <button className="btn btn-secondary btn-sm-action" onClick={() => setHidePrivateMoney(!hidePrivateMoney)} style={{display:'flex', alignItems:'center', gap:'6px', fontSize:'0.78rem'}}>
            <Icon name={hidePrivateMoney ? "eye" : "eyeOff"} size={14} />
            {hidePrivateMoney ? 'Tampilkan Angka Kas' : 'Sembunyikan Angka Kas'}
          </button>
        )}
      </div>

      {/* Stat Cards Row */}
      <div className="dash-stat-grid">
        <div className="dash-stat-card orange">
          <span className="dash-stat-icon"><Icon name="bike" size={22} /></span>
          <span className="dash-stat-val">{roster.length}</span>
          <span className="dash-stat-lbl">TOTAL MEMBER</span>
        </div>
        <div className="dash-stat-card green">
          <span className="dash-stat-icon"><Icon name="dollar" size={22} /></span>
          <span className="dash-stat-val" style={{fontSize: isMoneyMasked ? '0.95rem' : '1.8rem', letterSpacing: isMoneyMasked ? '0.08em' : '0'}}>
            {isMoneyMasked ? '🔒 CLASSIFIED' : `$${(totalAsset/1000000).toFixed(1)}M`}
          </span>
          <span className="dash-stat-lbl">SALDO BOSS SAFE</span>
        </div>
        <div className="dash-stat-card red">
          <span className="dash-stat-icon"><Icon name="swords" size={22} /></span>
          <span className="dash-stat-val">{warsWon}</span>
          <span className="dash-stat-lbl">WARS WON</span>
        </div>
        <div className="dash-stat-card blue">
          <span className="dash-stat-icon"><Icon name="checkCircle" size={22} /></span>
          <span className="dash-stat-val">{pendingApprovals}</span>
          <span className="dash-stat-lbl">PENDING APPROVALS</span>
        </div>
        <div className="dash-stat-card gold">
          <span className="dash-stat-icon"><Icon name="calendar" size={22} /></span>
          <span className="dash-stat-val">{upcomingEvents}</span>
          <span className="dash-stat-lbl">EVENT AGENDA</span>
        </div>
        <div className="dash-stat-card red">
          <span className="dash-stat-icon"><Icon name="alertTriangle" size={22} /></span>
          <span className="dash-stat-val" style={{fontSize: isMoneyMasked ? '0.95rem' : '1.8rem'}}>
            {isMoneyMasked ? '🔒 CONFIDENTIAL' : `$${unpaidSanctions.toLocaleString()}`}
          </span>
          <span className="dash-stat-lbl">DENDA OUTSTANDING</span>
        </div>
      </div>

      <div className="dash-main-grid">
        {/* Agenda & Kegiatan Klub (Left Side) */}
        <div className="glass-panel dash-chart-card">
          <h3 className="dash-chart-title" style={{display:'flex', alignItems:'center', gap:'8px'}}><Icon name="calendar" size={18} /> Agenda & Kegiatan Klub</h3>
          {events.filter(e => new Date(e.date) >= new Date()).slice(0, 5).map(e => (
            <div key={e.id} style={{padding:'12px 16px', background:'rgba(255,255,255,0.03)', borderRadius:'10px', border:'1px solid rgba(139,92,246,0.2)', marginBottom:'10px', transition:'all 0.2s ease'}}>
              <strong className="text-white block text-sm" style={{letterSpacing:'0.02em'}}>{e.title}</strong>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'6px'}}>
                <span className="text-muted text-xs font-mono" style={{display:'flex', alignItems:'center', gap:'4px'}}>
                  <Icon name="clock" size={12} className="text-accent" /> {e.date} {e.time || ''}
                </span>
                <span className="badge badge-accent text-xs" style={{padding:'2px 8px', borderRadius:'4px'}}>{e.type || 'Event'}</span>
              </div>
            </div>
          ))}
          {events.filter(e => new Date(e.date) >= new Date()).length === 0 && (
            <p className="no-data-text" style={{textAlign:'center', padding:'20px 0'}}>Belum ada agenda mendatang.</p>
          )}
        </div>

        {/* Komposisi Member by Rank (Right Side) */}
        <div className="glass-panel dash-chart-card">
          <h3 className="dash-chart-title" style={{display:'flex', alignItems:'center', gap:'8px'}}><Icon name="crown" size={18} /> Hierarchy Chain of Command</h3>
          <div className="rank-donut-wrap">
            {Object.entries(rankCount).map(([rank, count]) => (
              <div key={rank} className="rank-bar-row">
                <span className="rank-bar-label">{rank}</span>
                <div className="rank-bar-track">
                  <div className="rank-bar-fill" style={{
                    width: `${Math.round((count / (roster.length || 1)) * 100)}%`,
                    background: rankColors[rank] || '#8b5cf6',
                    boxShadow: `0 0 10px ${rankColors[rank] || '#8b5cf6'}`
                  }}></div>
                </div>
                <span className="rank-bar-count" style={{color: rankColors[rank] || '#8b5cf6'}}>{count} Member</span>
              </div>
            ))}
            {roster.length === 0 && <p className="no-data-text">Belum ada member terdaftar.</p>}
          </div>
        </div>
        {/* Finance Summary (HANYA UNTUK LEADER / ADMIN) */}
        {isLeaderOrAdmin && (
          <div className="glass-panel dash-chart-card dash-timeline-card">
            <h3 className="dash-chart-title" style={{display:'flex', alignItems:'center', gap:'8px'}}><Icon name="dollar" size={18} /> Ringkasan Keuangan Kas Klub</h3>
            <div className="finance-summary-rows">
              <div className="fin-summary-row income">
                <span style={{display:'flex', alignItems:'center', gap:'6px'}}><Icon name="arrowUpRight" size={16} /> Total Pemasukan</span>
                <strong className="text-green font-digital" style={{fontSize:'1.2rem'}}>${totalIncome.toLocaleString()}</strong>
              </div>
              <div className="fin-summary-row expense">
                <span style={{display:'flex', alignItems:'center', gap:'6px'}}><Icon name="arrowDownRight" size={16} /> Total Pengeluaran</span>
                <strong className="text-red font-digital" style={{fontSize:'1.2rem'}}>${totalExpense.toLocaleString()}</strong>
              </div>
              <div className="fin-summary-row net" style={{borderTop:'1px solid rgba(255,255,255,0.1)', marginTop:'8px', paddingTop:'8px'}}>
                <span style={{display:'flex', alignItems:'center', gap:'6px'}}><Icon name="wallet" size={16} /> Net Balance Kas</span>
                <strong className={`font-digital ${totalIncome - totalExpense >= 0 ? 'text-green' : 'text-red'}`} style={{fontSize:'1.3rem'}}>
                  ${(totalIncome - totalExpense).toLocaleString()}
                </strong>
              </div>
            </div>
          </div>
        )}

        {/* Activity Timeline */}
        <div className="glass-panel dash-chart-card dash-timeline-card">
          <h3 className="dash-chart-title" style={{display:'flex', alignItems:'center', gap:'8px'}}><Icon name="activity" size={18} /> Live Command Audit Feed</h3>
          <div className="timeline-list">
            {logs.slice(0, 15).map((log, i) => (
              <div key={log.id || i} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-user">{log.user}</span>
                  <span className="timeline-text">{log.text}</span>
                  <span className="timeline-time">{log.timestamp}</span>
                </div>
              </div>
            ))}
            {logs.length === 0 && <p className="no-data-text">Belum ada aktivitas tercatat.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// WAR TRACKER TAB
// ==========================================
function WarTrackerTab({ wars, setWars, saveLocal, isAdmin, addLog, addNotif }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ enemy: '', status: 'Aktif', startDate: new Date().toISOString().split('T')[0], endDate: '', notes: '', result: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.enemy) return;
    const newWar = { id: Date.now().toString(), ...form };
    const updated = [newWar, ...wars];
    setWars(updated); saveLocal('ymc_wars', updated);
    addLog('Admin', `Menambahkan entri War vs ${form.enemy} (${form.status})`);
    addNotif('⚔️', `War baru ditambahkan: vs ${form.enemy}`, 'red');
    setForm({ enemy: '', status: 'Aktif', startDate: new Date().toISOString().split('T')[0], endDate: '', notes: '', result: '' });
    setShowForm(false);
  };

  const updateStatus = (id, newStatus) => {
    const updated = wars.map(w => w.id === id ? {...w, status: newStatus} : w);
    setWars(updated); saveLocal('ymc_wars', updated);
    addLog('Admin', `Update status war #${id} → ${newStatus}`);
  };

  const handleDelete = (id, enemy) => {
    if (!window.confirm(`Hapus entri war vs ${enemy}?`)) return;
    const updated = wars.filter(w => w.id !== id);
    setWars(updated); saveLocal('ymc_wars', updated);
    addLog('Admin', `Menghapus entri war vs ${enemy}`);
  };

  const statusColor = { 'Aktif': 'danger', 'Gencatan': 'accent', 'Selesai': 'success' };

  return (
    <div className="animate-fade-in">
      <div className="section-header" style={{marginBottom:'20px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="swords" size={14} /> FIVEM RP INTEL & CONFLICT LOGS</span>
          <h2 className="page-title neon-text">War Tracker & Gang Conflict</h2>
        </div>
        {isAdmin && (
          <button className="btn btn-primary btn-shimmer" onClick={() => setShowForm(!showForm)} style={{display:'flex', alignItems:'center', gap:'6px'}}>
            <Icon name={showForm ? "x" : "plus"} size={16} /> {showForm ? 'Tutup Form' : 'Tambah War Baru'}
          </button>
        )}
      </div>

      {/* War Stats Summary */}
      {(() => {
        const total = wars.length;
        const wins = wars.filter(w => w.result === 'Victory' || w.result === 'Win' || w.status === 'Victory').length;
        const losses = wars.filter(w => w.result === 'Defeat' || w.result === 'Loss' || w.status === 'Defeat').length;
        const draws = wars.filter(w => w.result === 'Draw' || w.status === 'Draw').length;
        const ongoing = wars.filter(w => w.status === 'Ongoing' || w.status === 'Active').length;
        const winRate = total > 0 ? Math.round((wins / total) * 100) : 0;
        return (
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px,1fr))', gap:'12px', marginBottom:'20px'}}>
            {[
              {label:'TOTAL WAR', val:total, color:'var(--primary)'},
              {label:'MENANG', val:wins, color:'var(--success)'},
              {label:'KALAH', val:losses, color:'var(--danger)'},
              {label:'SERI', val:draws, color:'var(--accent)'},
              {label:'WIN RATE', val:`${winRate}%`, color:'var(--primary-light)'},
            ].map(stat => (
              <div key={stat.label} className="glass-panel" style={{padding:'16px', textAlign:'center', borderRadius:'12px'}}>
                <div style={{fontSize:'0.6rem', fontWeight:900, color:'var(--text-faint)', fontFamily:'var(--font-mono)', letterSpacing:'0.1em', marginBottom:'6px'}}>{stat.label}</div>
                <div style={{fontSize:'1.6rem', fontWeight:900, color:stat.color, fontFamily:'var(--font-mono)'}}>{stat.val}</div>
              </div>
            ))}
          </div>
        );
      })()}

      {showForm && isAdmin && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" style={{marginBottom:'24px', padding:'24px', borderRadius:'16px'}} onSubmit={handleAdd}>
          <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px'}}>
            <Icon name="swords" size={18} className="text-red" /> Input Entri Konflik / War Baru
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">[01] Nama Musuh / Geng Lawan</label>
              <input className="form-input" required value={form.enemy} onChange={e=>setForm({...form,enemy:e.target.value})} placeholder="e.g. Vagos, Ballas, Marabunta..." />
            </div>
            <div className="form-group">
              <label className="form-label">[02] Status War</label>
              <select className="form-select" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
                <option value="Aktif">Aktif</option>
                <option value="Gencatan">Gencatan</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">[03] Tanggal Mulai</label>
              <input type="date" className="form-input" value={form.startDate} onChange={e=>setForm({...form,startDate:e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">[04] Tanggal Selesai</label>
              <input type="date" className="form-input" value={form.endDate} onChange={e=>setForm({...form,endDate:e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">[05] Catatan / Alasan Konflik</label>
            <textarea className="form-input" rows={2} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Penjelasan penyebab war terjadi..." />
          </div>
          <div className="form-group">
            <label className="form-label">[06] Hasil Akhir & Total Looting</label>
            <input className="form-input" value={form.result} onChange={e=>setForm({...form,result:e.target.value})} placeholder="e.g. YMC menang telak, looting 15M + 12x Heavy SMG..." />
          </div>
          <button type="submit" className="btn btn-primary btn-shimmer" style={{width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'8px'}}>
            <Icon name="checkCircle" size={16} /> Simpan Catatan War
          </button>
        </form>
      )}

      <div style={{display:'flex', flexDirection:'column', gap:'14px'}}>
        {wars.map(w => (
          <div key={w.id} className="glass-panel-glow" style={{padding:'20px 24px', borderRadius:'16px', borderLeft:`4px solid ${w.status==='Aktif'?'#ff3366':w.status==='Gencatan'?'#00d4ff':'#00ff88'}`, background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'12px'}}>
              <div>
                <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'6px'}}>
                  <div style={{width:'36px', height:'36px', borderRadius:'8px', background:'rgba(255,51,102,0.12)', border:'1px solid rgba(255,51,102,0.3)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                    <Icon name="swords" size={18} className="text-red" />
                  </div>
                  <div>
                    <h3 style={{fontFamily:'var(--font-head)', fontSize:'1.3rem', color:'#ffffff', margin:0, letterSpacing:'0.05em'}}>
                      VS {w.enemy.toUpperCase()}
                    </h3>
                    <span className={`badge ${w.status==='Aktif'?'badge-danger':w.status==='Gencatan'?'badge-accent':'badge-success'}`} style={{marginTop:'4px', display:'inline-block'}}>
                      {w.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div style={{fontSize:'0.78rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', marginTop:'8px', display:'flex', alignItems:'center', gap:'8px'}}>
                  <span>📅 Mulai: {w.startDate}</span>
                  {w.endDate && <span>• Selesai: {w.endDate}</span>}
                </div>
                {w.notes && (
                  <p style={{fontSize:'0.88rem', color:'var(--text-soft)', marginTop:'8px', margin:0, lineHeight:1.5}}>
                    "{w.notes}"
                  </p>
                )}
                {w.result && (
                  <div style={{fontSize:'0.88rem', color:'var(--success)', marginTop:'8px', fontWeight:700, display:'flex', alignItems:'center', gap:'6px', background:'rgba(0,255,136,0.08)', padding:'8px 12px', borderRadius:'8px', border:'1px solid rgba(0,255,136,0.25)'}}>
                    <Icon name="trophy" size={16} className="text-green" /> HASIL: {w.result}
                  </div>
                )}
              </div>
              <div style={{display:'flex', gap:'8px', flexWrap:'wrap', alignItems:'center'}}>
                {isAdmin && ['Aktif','Gencatan','Selesai'].filter(s=>s!==w.status).map(s => (
                  <button key={s} className="btn btn-secondary btn-sm-action" onClick={() => updateStatus(w.id, s)} style={{fontSize:'0.75rem'}}>
                    Set {s}
                  </button>
                ))}
                {isAdmin && (
                  <button className="btn btn-danger btn-icon-only-table" onClick={() => handleDelete(w.id, w.enemy)} title="Hapus Entri War">
                    <Icon name="trash" size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
        {wars.length === 0 && (
          <div className="glass-panel" style={{padding:'40px 20px', textAlign:'center', borderRadius:'16px'}}>
            <Icon name="shield" size={32} className="text-cyan" style={{marginBottom:'12px', opacity:0.6}} />
            <p className="no-data-text" style={{margin:0}}>Belum ada data war tercatat. Klik "Tambah War Baru" untuk mulai mencatat intel pertikaian.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// HEIST PLANNER TAB
// ==========================================
function HeistPlannerTab({ heists, setHeists, saveLocal, isAdmin, addLog, roster, vault, addNotif }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'Heist', status: 'Planning', date: '', members: [], items: '', reward: '', notes: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name) return;
    const newHeist = { id: Date.now().toString(), ...form };
    const updated = [newHeist, ...heists];
    setHeists(updated); saveLocal('ymc_heists', updated);
    addLog('Admin', `Menambahkan Heist Plan: ${form.name}`);
    addNotif('🎯', `Heist baru direncanakan: ${form.name}`, 'orange');
    setForm({ name: '', type: 'Heist', status: 'Planning', date: '', members: [], items: '', reward: '', notes: '' });
    setShowForm(false);
  };

  const updateStatus = (id, status) => {
    const updated = heists.map(h => h.id === id ? {...h, status} : h);
    setHeists(updated); saveLocal('ymc_heists', updated);
  };

  const handleDelete = (id, name) => {
    if (!window.confirm(`Hapus heist "${name}"?`)) return;
    const updated = heists.filter(h => h.id !== id);
    setHeists(updated); saveLocal('ymc_heists', updated);
    addLog('Admin', `Menghapus Heist Plan: ${name}`);
  };

  const statusColors = { 'Planning': 'accent', 'Active': 'primary', 'Done': 'success', 'Cancelled': 'danger' };

  return (
    <div className="animate-fade-in">
      <div className="section-header" style={{marginBottom:'20px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="target" size={14} /> TACTICAL OPERATION & HEIST PLANNING</span>
          <h2 className="page-title neon-text">Heist Planner & Misi Khusus</h2>
        </div>
        {isAdmin && (
          <button className="btn btn-primary btn-shimmer" onClick={() => setShowForm(!showForm)} style={{display:'flex', alignItems:'center', gap:'6px'}}>
            <Icon name={showForm ? "x" : "plus"} size={16} /> {showForm ? 'Tutup Form' : 'Tambah Misi Heist'}
          </button>
        )}
      </div>

      {/* Summary Stat Cards */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'14px', marginBottom:'24px'}}>
        {['Planning','Active','Done','Cancelled'].map(s => {
          const color = s==='Planning'?'var(--accent)':s==='Active'?'var(--primary-light)':s==='Done'?'var(--success)':'var(--danger)';
          return (
            <div key={s} className="glass-panel-glow" style={{padding:'18px', textAlign:'center', borderRadius:'14px', borderTop:`3px solid ${color}`, background:'linear-gradient(145deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)'}}>
              <div style={{fontSize:'1.6rem', fontWeight:900, fontFamily:'var(--font-digital)', color}}>{heists.filter(h=>h.status===s).length}</div>
              <div style={{fontSize:'0.68rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', letterSpacing:'0.06em', marginTop:'2px'}}>{s.toUpperCase()}</div>
            </div>
          );
        })}
      </div>

      {showForm && isAdmin && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" style={{marginBottom:'24px', padding:'24px', borderRadius:'16px'}} onSubmit={handleAdd}>
          <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px'}}>
            <Icon name="target" size={18} className="text-cyan" /> Perencanaan Misi / Heist Baru
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">[01] Nama Misi / Target</label>
              <input className="form-input" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Fleeca Bank, Pacific Standard, Arms Deal..." />
            </div>
            <div className="form-group">
              <label className="form-label">[02] Tipe Operasi</label>
              <select className="form-select" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                <option value="Heist">Heist</option>
                <option value="Loot">Loot Run</option>
                <option value="Drug Run">Drug Distribution</option>
                <option value="Arms Deal">Arms Deal</option>
                <option value="Patrol">Territory Patrol</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">[03] Tanggal Rencana</label>
              <input type="date" className="form-input" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">[04] Estimasi Reward / Loot</label>
              <input className="form-input" value={form.reward} onChange={e=>setForm({...form,reward:e.target.value})} placeholder="e.g. $150,000 + 4x Heavy SMG..." />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">[05] Peralatan / Perlengkapan dari Brankas</label>
            <input className="form-input" value={form.items} onChange={e=>setForm({...form,items:e.target.value})} placeholder="e.g. 5x Lockpick, 2x Thermite C4, Heavy Armor..." />
          </div>
          <div className="form-group">
            <label className="form-label">[06] Member Terlibat (pisah koma)</label>
            <input className="form-input" value={form.members.join(', ')} onChange={e=>setForm({...form, members: e.target.value.split(',').map(m=>m.trim()).filter(Boolean)})} placeholder="e.g. Young Jii, Kenzie, Shaw..." />
          </div>
          <div className="form-group">
            <label className="form-label">[07] Rincian Strategi / Catatan Misi</label>
            <textarea className="form-input" rows={2} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Penjelasan rute pelarian & pembagian peran..." />
          </div>
          <button type="submit" className="btn btn-primary btn-shimmer" style={{width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'8px'}}>
            <Icon name="checkCircle" size={16} /> Simpan Perencanaan Heist
          </button>
        </form>
      )}

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(340px, 1fr))', gap:'16px'}}>
        {heists.map(h => (
          <div key={h.id} className="glass-panel-glow" style={{padding:'22px', borderRadius:'16px', borderTop:`3px solid ${h.status==='Done'?'#00ff88':h.status==='Active'?'#8b5cf6':h.status==='Cancelled'?'#ff3366':'#00d4ff'}`, background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)', display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
            <div>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'12px'}}>
                <h3 style={{fontFamily:'var(--font-head)', fontSize:'1.15rem', color:'#ffffff', margin:0}}>{h.name}</h3>
                <span className={`badge ${h.status==='Done'?'badge-success':h.status==='Active'?'badge-primary':h.status==='Cancelled'?'badge-danger':'badge-accent'}`}>
                  {h.status.toUpperCase()}
                </span>
              </div>

              <div style={{display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'12px'}}>
                <span className="badge badge-muted font-mono" style={{fontSize:'0.68rem'}}>{h.type}</span>
                {h.date && <span className="badge badge-muted font-mono" style={{fontSize:'0.68rem', display:'inline-flex', alignItems:'center', gap:'4px'}}><Icon name="calendar" size={12} /> {h.date}</span>}
              </div>

              {h.items && (
                <div style={{fontSize:'0.82rem', color:'var(--text-soft)', marginBottom:'8px', background:'rgba(255,255,255,0.03)', padding:'8px 12px', borderRadius:'8px', border:'1px solid rgba(255,255,255,0.05)'}}>
                  <strong className="text-cyan block text-xs font-mono" style={{marginBottom:'2px'}}>📦 PERLENGKAPAN BRANKAS:</strong>
                  {h.items}
                </div>
              )}

              {h.reward && (
                <div style={{fontSize:'0.82rem', color:'var(--success)', marginBottom:'10px', background:'rgba(0,255,136,0.06)', padding:'8px 12px', borderRadius:'8px', border:'1px solid rgba(0,255,136,0.2)'}}>
                  <strong className="text-green block text-xs font-mono" style={{marginBottom:'2px'}}>🏆 ESTIMASI REWARD & LOOT:</strong>
                  {h.reward}
                </div>
              )}

              {h.members?.length > 0 && (
                <div style={{marginBottom:'10px'}}>
                  <strong className="text-muted block text-xs font-mono" style={{marginBottom:'4px'}}>👤 OPERATIF TERLIBAT:</strong>
                  <div style={{display:'flex', flexWrap:'wrap', gap:'6px'}}>
                    {h.members.map((m,i) => (
                      <span key={i} style={{background:'rgba(139,92,246,0.15)', border:'1px solid rgba(139,92,246,0.3)', borderRadius:'6px', padding:'2px 8px', fontSize:'0.72rem', color:'var(--primary-light)', fontWeight:700}}>
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {h.notes && <p style={{fontSize:'0.8rem', color:'var(--text-muted)', fontStyle:'italic', marginTop:'6px', lineHeight:1.4}}>"{h.notes}"</p>}
            </div>

            {isAdmin && (
              <div style={{display:'flex', gap:'6px', marginTop:'16px', pt:'12px', borderTop:'1px solid rgba(255,255,255,0.06)', flexWrap:'wrap'}}>
                {['Planning','Active','Done','Cancelled'].filter(s=>s!==h.status).map(s => (
                  <button key={s} className="btn btn-secondary btn-sm-action" onClick={() => updateStatus(h.id, s)} style={{fontSize:'0.72rem', padding:'4px 8px'}}>
                    {s}
                  </button>
                ))}
                <button className="btn btn-danger btn-icon-only-table" onClick={() => handleDelete(h.id, h.name)} title="Hapus Heist Plan" style={{marginLeft:'auto'}}>
                  <Icon name="trash" size={14} />
                </button>
              </div>
            )}
          </div>
        ))}
        {heists.length === 0 && (
          <div className="glass-panel" style={{padding:'40px 20px', textAlign:'center', gridColumn:'1/-1', borderRadius:'16px'}}>
            <Icon name="target" size={32} className="text-cyan" style={{marginBottom:'12px', opacity:0.6}} />
            <p className="no-data-text" style={{margin:0}}>Belum ada perencanaan heist. Klik "Tambah Misi Heist" untuk menyusun operasi taktis.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// CALENDAR TAB
// ==========================================
function CalendarTab({ events, setEvents, saveLocal, isAdmin, addLog, addNotif }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [showForm, setShowForm] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [form, setForm] = useState({ name: '', date: '', time: '', type: 'Meeting', notes: '' });

  const monthNames = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const typeColors = { 'Meeting': '#38bdf8', 'Ride Out': '#8b5cf6', 'War': '#ff3366', 'Heist': '#00d4ff', 'Lainnya': '#ffd700' };

  const getEventsOnDay = (day) => {
    const dateStr = `${viewYear}-${String(viewMonth+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    return events.filter(e => e.date === dateStr);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name || !form.date) return;
    const newEvent = { id: Date.now().toString(), ...form };
    const updated = [...events, newEvent].sort((a,b) => a.date.localeCompare(b.date));
    setEvents(updated); saveLocal('ymc_events', updated);
    addLog('Admin', `Tambah event: ${form.name} pada ${form.date}`);
    addNotif('📅', `Event baru: ${form.name} (${form.date})`, 'blue');
    setForm({ name: '', date: '', time: '', type: 'Meeting', notes: '' });
    setShowForm(false);
  };

  const handleDelete = (id, name) => {
    const updated = events.filter(e => e.id !== id);
    setEvents(updated); saveLocal('ymc_events', updated);
    addLog('Admin', `Hapus event: ${name}`);
  };

  const prevMonth = () => { if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y-1); } else setViewMonth(m => m-1); };
  const nextMonth = () => { if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y+1); } else setViewMonth(m => m+1); };

  const monthEvents = events.filter(e => {
    const d = new Date(e.date);
    return d.getFullYear() === viewYear && d.getMonth() === viewMonth;
  });

  return (
    <div className="animate-fade-in">
      <div className="section-header" style={{marginBottom:'20px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="calendar" size={14} /> FIVEM RP CLUB CALENDAR</span>
          <h2 className="page-title neon-text">Kalender Event & Agenda Operasi</h2>
        </div>
        {isAdmin && (
          <button className="btn btn-primary btn-shimmer" onClick={() => setShowForm(!showForm)} style={{display:'flex', alignItems:'center', gap:'6px'}}>
            <Icon name={showForm ? "x" : "plus"} size={16} /> {showForm ? 'Tutup Form' : 'Tambah Event Baru'}
          </button>
        )}
      </div>

      {showForm && isAdmin && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" style={{marginBottom:'24px', padding:'24px', borderRadius:'16px'}} onSubmit={handleAdd}>
          <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px'}}>
            <Icon name="calendar" size={18} className="text-cyan" /> Input Jadwal Event / Agenda Baru
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">[01] Nama Event / Agenda</label>
              <input className="form-input" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Church Meeting, City Ride Out, Heist Run..." />
            </div>
            <div className="form-group">
              <label className="form-label">[02] Tanggal Pelaksanaan</label>
              <input type="date" className="form-input" required value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
            </div>
            <div className="form-group">
              <label className="form-label">[03] Waktu (Jam WIB)</label>
              <input type="time" className="form-input" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/>
            </div>
            <div className="form-group">
              <label className="form-label">[04] Kategori Event</label>
              <select className="form-select" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                <option value="Meeting">Meeting / Church</option>
                <option value="Ride Out">Ride Out / Touring</option>
                <option value="War">War / Operation</option>
                <option value="Heist">Heist / Robbery</option>
                <option value="Lainnya">Lainnya / Special Event</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">[05] Catatan / Rincian Instruksi</label>
            <textarea className="form-input" rows={2} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Lokasi kumpul, dresscode, persediaan amunisi..." />
          </div>
          <button type="submit" className="btn btn-primary btn-shimmer" style={{width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'8px'}}>
            <Icon name="checkCircle" size={16} /> Simpan Event ke Kalender
          </button>
        </form>
      )}

      <div className="calendar-layout" style={{display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:'20px'}}>
        {/* Calendar Grid */}
        <div className="glass-panel-glow calendar-panel" style={{padding:'24px', borderRadius:'18px'}}>
          <div className="calendar-nav" style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px'}}>
            <button className="btn btn-secondary" onClick={prevMonth} style={{padding:'6px 14px', fontSize:'1.1rem'}}>‹</button>
            <h3 className="neon-text" style={{fontFamily:'var(--font-head)', letterSpacing:'0.08em', margin:0}}>
              {monthNames[viewMonth]} {viewYear}
            </h3>
            <button className="btn btn-secondary" onClick={nextMonth} style={{padding:'6px 14px', fontSize:'1.1rem'}}>›</button>
          </div>
          <div className="calendar-grid" style={{display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:'8px'}}>
            {['Min','Sen','Sel','Rab','Kam','Jum','Sab'].map(d => (
              <div key={d} className="cal-day-header font-mono text-cyan" style={{textAlign:'center', fontWeight:800, fontSize:'0.8rem', padding:'8px 0'}}>
                {d}
              </div>
            ))}
            {Array.from({length: firstDayOfMonth}).map((_,i) => <div key={`e${i}`} className="cal-day empty" style={{minHeight:'60px', opacity:0.2}}></div>)}
            {Array.from({length: daysInMonth}).map((_,i) => {
              const day = i + 1;
              const dayEvents = getEventsOnDay(day);
              const isToday = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
              return (
                <div key={day} className={`cal-day ${isToday ? 'cal-today' : ''} ${dayEvents.length ? 'cal-has-event' : ''}`} onClick={() => setSelectedDay(day)} style={{minHeight:'64px', padding:'8px', borderRadius:'10px', background: isToday ? 'rgba(0, 212, 255, 0.12)' : 'rgba(255,255,255,0.02)', border: isToday ? '1.5 solid var(--accent)' : '1px solid rgba(255,255,255,0.06)', cursor:'pointer', transition:'all 0.2s ease'}}>
                  <span className="cal-day-num font-mono" style={{fontWeight:800, fontSize:'0.85rem', color: isToday ? 'var(--accent)' : '#ffffff'}}>{day}</span>
                  <div style={{display:'flex', flexWrap:'wrap', gap:'4px', marginTop:'6px'}}>
                    {dayEvents.slice(0,3).map(ev => (
                      <div key={ev.id} className="cal-event-dot" style={{width:'8px', height:'8px', borderRadius:'50%', background: typeColors[ev.type] || '#8b5cf6', boxShadow:`0 0 6px ${typeColors[ev.type]||'#8b5cf6'}`}} title={`${ev.name} (${ev.type})`}></div>
                    ))}
                    {dayEvents.length > 3 && <span className="cal-more font-mono text-muted text-xs">+{dayEvents.length - 3}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel Events Feed */}
        <div className="glass-panel-glow calendar-events-panel" style={{padding:'24px', borderRadius:'18px'}}>
          <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.1rem', marginBottom:'18px', display:'flex', alignItems:'center', gap:'8px'}}>
            <Icon name="fileText" size={18} className="text-cyan" /> Agenda Bulan {monthNames[viewMonth]}
          </h3>
          {monthEvents.length === 0 ? (
            <div style={{padding:'30px 10px', textAlign:'center'}}>
              <Icon name="calendar" size={28} className="text-muted" style={{opacity:0.4, marginBottom:'8px'}} />
              <p className="no-data-text" style={{margin:0}}>Tidak ada agenda terjadwal bulan ini.</p>
            </div>
          ) : monthEvents.map(ev => (
            <div key={ev.id} className="event-list-item" style={{padding:'14px 16px', borderRadius:'12px', marginBottom:'12px', borderLeft:`4px solid ${typeColors[ev.type]||'#8b5cf6'}`, background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.05)'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                <div>
                  <strong className="text-white block text-sm" style={{fontSize:'0.92rem'}}>{ev.name}</strong>
                  <div style={{fontSize:'0.75rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', marginTop:'4px'}}>
                    📅 {ev.date} {ev.time && ` • ⏰ ${ev.time} WIB`}
                  </div>
                  <span className="badge badge-muted font-mono" style={{marginTop:'6px', display:'inline-block', fontSize:'0.65rem', color: typeColors[ev.type]||'var(--accent)'}}>
                    {ev.type.toUpperCase()}
                  </span>
                  {ev.notes && <p style={{fontSize:'0.8rem', color:'var(--text-soft)', marginTop:'6px', margin:0, fontStyle:'italic'}}>"{ev.notes}"</p>}
                </div>
                {isAdmin && (
                  <button className="btn btn-danger btn-icon-only-table" onClick={() => handleDelete(ev.id, ev.name)} title="Hapus Event">
                    <Icon name="trash" size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// ATTENDANCE TAB
// ==========================================
function AttendanceTab({ attendance, setAttendance, saveLocal, isAdmin, roster, addLog, userProfile, showToast, leaveRequests = [], setLeaveRequests }) {
  const [attendSearch, setAttendSearch] = useState('');
  const [attendFilter, setAttendFilter] = useState('All');

  const filteredAttendance = attendance.filter(a => {
    const matchName = a.name?.toLowerCase().includes(attendSearch.toLowerCase()) || attendSearch === '';
    const matchStatus = attendFilter === 'All' || a.status === attendFilter;
    return matchName && matchStatus;
  }).sort((a, b) => new Date(b.date || b.timestamp || 0) - new Date(a.date || a.timestamp || 0));

  const defaultTemplate = `NAMA   : ${userProfile?.name || 'AYRA'}\nWAKTU  : 1hari\nALASAN : kesibukan pribadi`;
  const [loaText, setLoaText] = useState(defaultTemplate);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (userProfile?.name && !loaText.includes(userProfile.name)) {
      setLoaText(`NAMA   : ${userProfile.name}\nWAKTU  : 1hari\nALASAN : kesibukan pribadi`);
    }
  }, [userProfile?.name]);

  const handleSubmitLoa = (e) => {
    e.preventDefault();
    if (!loaText.trim()) return;

    const nameMatch = loaText.match(/NAMA\s*:\s*(.+)/i);
    const namaParsed = nameMatch ? nameMatch[1].trim() : (userProfile?.name || 'AYRA');

    const newLoa = {
      id: 'leave-' + Date.now(),
      timestamp: Date.now(),
      nama: namaParsed,
      content: loaText,
      status: 'Approved',
      date: new Date().toLocaleDateString('id-ID'),
      approvedBy: 'MC - PRESIDENT',
      reactions: { laughing: 1, approved: 1 }
    };

    const updated = [newLoa, ...leaveRequests];
    if (setLeaveRequests) {
      setLeaveRequests(updated);
      saveLocal('ymc_leave_requests', updated);
    }
    addLog('Member', `Mengirim surat izin cuti: ${namaParsed}`);
    if (showToast) showToast(`Izin cuti ${namaParsed} berhasil dicatat & diposting!`, 'success', 'IZIN CUTI DICATAT');
    
    setLoaText(`NAMA   : ${userProfile?.name || 'AYRA'}\nWAKTU  : 1hari\nALASAN : kesibukan pribadi`);
    setShowForm(false);
  };

  const handleApproveLoa = (loaId) => {
    if (!setLeaveRequests) return;
    const updated = leaveRequests.map(item => item.id === loaId ? { ...item, status: 'Approved', approvedBy: userProfile?.name || 'Admin' } : item);
    setLeaveRequests(updated);
    saveLocal('ymc_leave_requests', updated);
    if (showToast) showToast('Surat Izin Cuti disetujui Admin!', 'success');
  };

  const handleDeleteLoa = (loaId) => {
    if (window.confirm("Hapus catatan izin cuti ini?")) {
      const updated = leaveRequests.filter(item => item.id !== loaId);
      if (setLeaveRequests) {
        setLeaveRequests(updated);
        saveLocal('ymc_leave_requests', updated);
      }
    }
  };

  // Sort & filter leave requests newest post at the very top
  const sortedLeaveRequests = [...leaveRequests]
    .filter(item => {
      if (!attendSearch.trim()) return true;
      const q = attendSearch.toLowerCase();
      return (item.nama || '').toLowerCase().includes(q) || (item.content || '').toLowerCase().includes(q);
    })
    .sort((a, b) => {
      const timeA = a.timestamp || parseInt(String(a.id).replace(/\D/g, '')) || 0;
      const timeB = b.timestamp || parseInt(String(b.id).replace(/\D/g, '')) || 0;
      return timeB - timeA;
    });

  return (
    <div className="animate-fade-in">
      <div className="section-header" style={{marginBottom:'20px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="calendarCheck" size={14} /> LEAVE OF ABSENCE</span>
          <h2 className="page-title neon-text">Surat Izin Cuti Member YMC</h2>
        </div>
        <button 
          type="button"
          className="btn btn-primary btn-shimmer"
          onClick={() => setShowForm(!showForm)}
          style={{padding:'12px 24px', fontSize:'0.9rem', fontWeight:800, borderRadius:'14px', display:'flex', alignItems:'center', gap:'8px', background:'linear-gradient(135deg, #7928ca 0%, #ff0080 100%)', border:'none', boxShadow:'0 0 18px rgba(121,40,202,0.5)', cursor:'pointer'}}
        >
          <Icon name={showForm ? "x" : "plus"} size={18} />
          {showForm ? '✕ Tutup Form' : '+ TAMBAH NOTE BARU'}
        </button>
      </div>

      {/* FORM IZIN CUTI MANUAL TEMPLATE (HIDDEN BY DEFAULT, TOGGLED VIA BUTTON) */}
      {showForm && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" style={{padding:'24px', borderRadius:'18px', marginBottom:'24px', border:'1.5px solid var(--accent)'}} onSubmit={handleSubmitLoa}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'14px'}}>
            <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'8px', margin:0, fontSize:'1.15rem'}}>
              <Icon name="fileText" size={20} className="text-cyan" /> Form Izin Cuti
            </h3>
            <button 
              type="button" 
              className="btn btn-secondary font-mono" 
              style={{fontSize:'0.72rem', padding:'4px 10px'}}
              onClick={() => setLoaText(`NAMA   : ${userProfile?.name || 'AYRA'}\nWAKTU  : 1hari\nALASAN : kesibukan pribadi`)}
            >
              🪄 Reset Template
            </button>
          </div>

          <div className="form-group">
            <label className="form-label">[01] Format Surat Izin (Silakan Edit Manual Sesuai Keperluan)</label>
            <textarea 
              className="form-input font-mono text-cyan" 
              rows={5} 
              required 
              value={loaText} 
              onChange={e => setLoaText(e.target.value)} 
              placeholder="NAMA   : AYRA&#10;WAKTU  : 1hari&#10;ALASAN : kesibukan pribadi"
              style={{background:'rgba(10,8,22,0.95)', fontSize:'0.9rem', lineHeight:1.6, padding:'14px', borderRadius:'12px', border:'1px solid rgba(0,212,255,0.3)'}}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-shimmer" style={{width:'100%', padding:'12px', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'8px'}}>
            <Icon name="send" size={18} /> 📩 Kirim Surat Izin Cuti
          </button>
        </form>
      )}

      {/* REKAP TERBUKA PENGAJUAN IZIN CUTI (SEMUA MEMBER BISA LIHAT) */}
      <div className="glass-panel-glow" style={{padding:'24px', borderRadius:'18px'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'18px', padding:'14px 18px', background:'rgba(0,212,255,0.06)', borderRadius:'14px', border:'1px solid rgba(0,212,255,0.2)', flexWrap:'wrap', gap:'12px'}}>
          <div>
            <span style={{fontSize:'0.75rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)'}}>📢 REKAP PUBLIC ANGGOTA CUTI / IZIN (TERURUT TERBARU DI ATAS):</span>
            <div style={{fontSize:'1.05rem', fontWeight:800, color:'#ffffff', marginTop:'2px'}}>
              Total Member Off-Duty / Cuti: <span className="text-cyan font-mono">{sortedLeaveRequests.length} Member</span>
            </div>
          </div>

          <div style={{display:'flex', alignItems:'center', gap:'10px', flexWrap:'wrap'}}>
            <div className="search-input-group" style={{margin:0, flex:1, minWidth:'180px', maxWidth:'260px'}}>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Cari nama member..." 
                value={attendSearch} 
                onChange={e => setAttendSearch(e.target.value)} 
              />
            </div>
            <span className="badge badge-accent font-mono" style={{fontSize:'0.75rem'}}>⏱️ TERBARU DI PALING ATAS</span>
          </div>
        </div>

        <div style={{display:'flex', flexDirection:'column', gap:'16px'}}>
          {sortedLeaveRequests.map((item, index) => (
            <div 
              key={item.id} 
              className="glass-panel-glow" 
              style={{padding:'20px', borderRadius:'14px', background:'rgba(18,14,38,0.95)', border: index === 0 ? '1.5px solid var(--accent)' : '1px solid rgba(0,212,255,0.25)'}}
            >
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'12px'}}>
                <div style={{display:'flex', alignItems:'center', gap:'10px', flexWrap:'wrap'}}>
                  <span className="font-mono text-cyan" style={{fontSize:'0.85rem', fontWeight:800}}>YMC - {item.nama || 'Member'}</span>
                  {index === 0 && (
                    <span className="badge badge-success font-mono animate-pulse" style={{fontSize:'0.68rem', padding:'2px 8px'}}>
                      🔥 PALING TERBARU
                    </span>
                  )}
                  <span className="text-muted" style={{fontSize:'0.75rem'}}>{item.date}</span>
                </div>
                <div style={{display:'flex', gap:'8px', alignItems:'center'}}>
                  <span className={`badge ${item.status === 'Approved' ? 'badge-success' : 'badge-accent'}`}>
                    {item.status === 'Approved' ? `✅ ACC BY ${item.approvedBy || 'PRESIDENT'}` : '⏳ PENDING'}
                  </span>
                  {isAdmin && (
                    <button className="btn btn-secondary font-mono text-danger" style={{padding:'2px 6px', fontSize:'0.7rem'}} onClick={() => handleDeleteLoa(item.id)}>✕</button>
                  )}
                </div>
              </div>

              {/* DISCORD CODEBLOCK STYLE */}
              <div style={{background:'rgba(10,8,22,0.98)', padding:'14px 18px', borderRadius:'10px', border:'1px solid rgba(255,255,255,0.06)', fontFamily:'var(--font-mono)', fontSize:'0.88rem', color:'#e2e8f0', lineHeight:1.6, marginBottom:'12px', whiteSpace:'pre-wrap'}}>
                {item.content || `NAMA   : ${item.nama}\nWAKTU  : ${item.waktu}\nALASAN : ${item.alasan}`}
              </div>

              {/* FOOTER DISCORD TAG & ADMIN ACTIONS */}
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'10px'}}>
                <div style={{display:'flex', gap:'6px', alignItems:'center', flexWrap:'wrap'}}>
                  <span className="badge font-mono" style={{background:'rgba(239,68,68,0.2)', color:'#ef4444', border:'1px solid rgba(239,68,68,0.4)', fontSize:'0.72rem'}}>
                    @MC - PRESIDENT
                  </span>
                  <span className="badge font-mono" style={{background:'rgba(234,179,8,0.2)', color:'#eab308', border:'1px solid rgba(234,179,8,0.4)', fontSize:'0.72rem'}}>
                    @MC - VICE PRESIDENT
                  </span>
                </div>

                {isAdmin && item.status !== 'Approved' && (
                  <button 
                    className="btn btn-primary btn-sm-action"
                    onClick={() => handleApproveLoa(item.id)}
                    style={{fontSize:'0.72rem', padding:'4px 12px'}}
                  >
                    <Icon name="checkCircle" size={14} /> ACC Izin
                  </button>
                )}
              </div>
            </div>
          ))}
          {leaveRequests.length === 0 && <p className="no-data-text">Belum ada surat izin/cuti absen terdaftar.</p>}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SANCTIONS TAB
// ==========================================
function SanctionsTab({ sanctions, setSanctions, saveLocal, isAdmin, roster, addLog, addNotif }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ member: '', violation: '', denda: '', status: 'Belum Bayar', date: new Date().toISOString().split('T')[0], notes: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.member || !form.violation) return;
    const newSanction = { id: Date.now().toString(), ...form, denda: parseInt(form.denda) || 0 };
    const updated = [newSanction, ...sanctions];
    setSanctions(updated); saveLocal('ymc_sanctions', updated);
    addLog('Admin', `Sanksi diberikan kepada ${form.member}: ${form.violation}`);
    addNotif('⚠️', `Sanksi baru: ${form.member} — ${form.violation}`, 'red');
    setForm({ member: '', violation: '', denda: '', status: 'Belum Bayar', date: new Date().toISOString().split('T')[0], notes: '' });
    setShowForm(false);
  };

  const toggleStatus = (id) => {
    const updated = sanctions.map(s => s.id === id ? {...s, status: s.status === 'Belum Bayar' ? 'Lunas' : 'Belum Bayar'} : s);
    setSanctions(updated); saveLocal('ymc_sanctions', updated);
    const item = sanctions.find(s => s.id === id);
    addLog('Admin', `Update status sanksi ${item?.member}: ${item?.status === 'Belum Bayar' ? 'Lunas' : 'Belum Bayar'}`);
  };

  const handleDelete = (id, member) => {
    if (!window.confirm(`Hapus sanksi untuk ${member}?`)) return;
    const updated = sanctions.filter(s => s.id !== id);
    setSanctions(updated); saveLocal('ymc_sanctions', updated);
    addLog('Admin', `Hapus sanksi untuk ${member}`);
  };

  const totalDenda = sanctions.filter(s => s.status === 'Belum Bayar').reduce((a, b) => a + (b.denda || 0), 0);
  const totalLunas = sanctions.filter(s => s.status === 'Lunas').reduce((a, b) => a + (b.denda || 0), 0);

  return (
    <div className="animate-fade-in">
      <div className="section-header" style={{marginBottom:'20px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="alertTriangle" size={14} /> CLUB DISCIPLINE & SANCTIONS</span>
          <h2 className="page-title neon-text">Sanksi & Denda Anggota</h2>
        </div>
        {isAdmin && (
          <button className="btn btn-primary btn-shimmer" onClick={() => setShowForm(!showForm)} style={{display:'flex', alignItems:'center', gap:'6px'}}>
            <Icon name={showForm ? "x" : "plus"} size={16} /> {showForm ? 'Tutup Form' : 'Tambah Sanksi Baru'}
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'16px', marginBottom:'24px'}}>
        <div className="glass-panel-glow" style={{padding:'20px', textAlign:'center', borderRadius:'14px', borderTop:'3px solid var(--danger)', background:'linear-gradient(145deg, rgba(255, 51, 102, 0.08) 0%, rgba(12, 10, 26, 0.95) 100%)'}}>
          <div style={{fontSize:'1.8rem', fontWeight:900, fontFamily:'var(--font-digital)', color:'var(--danger)', textShadow:'0 0 10px rgba(255,51,102,0.4)'}}>{sanctions.filter(s=>s.status==='Belum Bayar').length}</div>
          <div style={{fontSize:'0.72rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', marginTop:'4px'}}>
            <Icon name="alertTriangle" size={14} className="text-red" /> BELUM BAYAR
          </div>
        </div>

        <div className="glass-panel-glow" style={{padding:'20px', textAlign:'center', borderRadius:'14px', borderTop:'3px solid var(--success)', background:'linear-gradient(145deg, rgba(0, 255, 136, 0.08) 0%, rgba(12, 10, 26, 0.95) 100%)'}}>
          <div style={{fontSize:'1.8rem', fontWeight:900, fontFamily:'var(--font-digital)', color:'var(--success)', textShadow:'0 0 10px rgba(0,255,136,0.4)'}}>{sanctions.filter(s=>s.status==='Lunas').length}</div>
          <div style={{fontSize:'0.72rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', marginTop:'4px'}}>
            <Icon name="checkCircle" size={14} className="text-green" /> LUNAS
          </div>
        </div>

        <div className="glass-panel-glow" style={{padding:'20px', textAlign:'center', borderRadius:'14px', borderTop:'3px solid var(--accent)', background:'linear-gradient(145deg, rgba(0, 212, 255, 0.08) 0%, rgba(12, 10, 26, 0.95) 100%)'}}>
          <div style={{fontSize:'1.6rem', fontWeight:900, fontFamily:'var(--font-digital)', color:'var(--danger)', textShadow:'0 0 10px rgba(255,51,102,0.4)'}}>-${totalDenda.toLocaleString()}</div>
          <div style={{fontSize:'0.72rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', marginTop:'4px'}}>
            <Icon name="dollar" size={14} className="text-cyan" /> TOTAL DENDA OUTSTANDING
          </div>
        </div>
      </div>

      {showForm && isAdmin && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" style={{marginBottom:'24px', padding:'24px', borderRadius:'16px'}} onSubmit={handleAdd}>
          <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px'}}>
            <Icon name="plus" size={18} className="text-red" /> Input Sanksi / Denda Baru
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">[01] Member Pelanggar</label>
              <select className="form-select" value={form.member} onChange={e=>setForm({...form,member:e.target.value})} required>
                <option value="">-- Pilih Member --</option>
                {roster.map(m => <option key={m.id} value={m.name}>{m.name} ({m.rank})</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">[02] Jenis Pelanggaran</label>
              <input className="form-input" required value={form.violation} onChange={e=>setForm({...form,violation:e.target.value})} placeholder="e.g. Tidak hadir rapat, bocorkan info..." />
            </div>
            <div className="form-group">
              <label className="form-label">[03] Nominal Denda ($)</label>
              <input type="number" className="form-input font-digital" value={form.denda} onChange={e=>setForm({...form,denda:e.target.value})} placeholder="0" />
            </div>
            <div className="form-group">
              <label className="form-label">[04] Tanggal Sanksi</label>
              <input type="date" className="form-input" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">[05] Catatan / Alasan Sanksi</label>
            <textarea className="form-input" rows={2} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Penjelasan rincian pelanggaran..." />
          </div>
          <button type="submit" className="btn btn-primary btn-shimmer" style={{width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'8px'}}>
            <Icon name="checkCircle" size={16} /> Simpan Records Sanksi
          </button>
        </form>
      )}

      <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
        {sanctions.map(s => (
          <div key={s.id} className="glass-panel-glow" style={{padding:'18px 22px', borderRadius:'14px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px', borderLeft:`4px solid ${s.status==='Lunas'?'#00ff88':'#ff3366'}`, background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)'}}>
            <div>
              <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'4px'}}>
                <strong className="text-white text-base font-main">{s.member}</strong>
                <span className={`badge ${s.status==='Lunas' ? 'badge-success' : 'badge-danger'}`} style={{padding:'2px 8px'}}>{s.status.toUpperCase()}</span>
              </div>
              <div style={{fontSize:'0.9rem', color:'var(--text-soft)', marginTop:'2px'}}>{s.violation}</div>
              <div style={{fontSize:'0.75rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', marginTop:'4px'}}>📅 {s.date}</div>
              {s.notes && <div style={{fontSize:'0.78rem', color:'var(--primary-light)', fontStyle:'italic', marginTop:'4px'}}>Catatan: "{s.notes}"</div>}
            </div>
            <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
              {s.denda > 0 && (
                <span className="font-digital" style={{fontSize:'1.3rem', fontWeight:900, color: s.status==='Lunas'?'var(--success)':'var(--danger)'}}>
                  -${s.denda.toLocaleString()}
                </span>
              )}
              {isAdmin && (
                <div style={{display:'flex', gap:'8px'}}>
                  <button className={`btn ${s.status==='Lunas'?'btn-secondary':'btn-primary'} btn-sm-action`} onClick={()=>toggleStatus(s.id)} style={{display:'flex', alignItems:'center', gap:'4px', fontSize:'0.75rem'}}>
                    <Icon name="check" size={12} /> {s.status==='Lunas'?'Set Belum Bayar':'Tandai Lunas'}
                  </button>
                  <button className="btn btn-danger btn-icon-only-table" onClick={()=>handleDelete(s.id, s.member)} title="Hapus Sanksi">
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {sanctions.length === 0 && (
          <div className="glass-panel" style={{padding:'40px 20px', textAlign:'center', borderRadius:'16px'}}>
            <Icon name="shield" size={32} className="text-green" style={{marginBottom:'12px', opacity:0.6}} />
            <p className="no-data-text" style={{margin:0}}>Tidak ada catatan sanksi aktif. Seluruh anggota tertib & disiplin!</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// NOTES TAB (INTERNAL STICKY NOTES)
// ==========================================
function NotesTab({ notes, setNotes, saveLocal, isAdmin, addLog }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', color: 'orange', pinned: false });

  const noteColors = { orange: '#8b5cf6', gold: '#00d4ff', green: '#00ff88', blue: '#38bdf8', red: '#ff3366', purple: '#b066ff' };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;
    const newNote = { id: Date.now().toString(), date: new Date().toLocaleDateString('id-ID'), ...form };
    const updated = [newNote, ...notes];
    setNotes(updated); saveLocal('ymc_notes', updated);
    addLog(isAdmin ? 'Admin' : 'Officer', `Tambah internal note: "${form.title}"`);
    setForm({ title: '', content: '', color: 'orange', pinned: false });
    setShowForm(false);
  };

  const togglePin = (id) => {
    const updated = notes.map(n => n.id === id ? {...n, pinned: !n.pinned} : n);
    setNotes(updated); saveLocal('ymc_notes', updated);
  };

  const handleDelete = (id, title) => {
    if (!window.confirm(`Hapus note "${title}"?`)) return;
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated); saveLocal('ymc_notes', updated);
    addLog('Admin', `Hapus note: "${title}"`);
  };

  const sortedNotes = [...notes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <div className="animate-fade-in">
      <div className="section-header" style={{marginBottom:'20px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="edit" size={14} /> UTILITAS & INTERNAL STICKY NOTES</span>
          <h2 className="page-title neon-text">Internal Notes & Reminders</h2>
        </div>
        <button className="btn btn-primary btn-shimmer" onClick={() => setShowForm(!showForm)} style={{display:'flex', alignItems:'center', gap:'6px'}}>
          <Icon name={showForm ? "x" : "plus"} size={16} /> {showForm ? 'Tutup Form' : 'Tambah Note Baru'}
        </button>
      </div>

      {showForm && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" style={{marginBottom:'24px', padding:'24px', borderRadius:'16px'}} onSubmit={handleAdd}>
          <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px'}}>
            <Icon name="edit" size={18} className="text-cyan" /> Input Catatan Internal Baru
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">[01] Judul Catatan</label>
              <input className="form-input" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Judul instruksi atau catatan..." />
            </div>
            <div className="form-group">
              <label className="form-label">[02] Akses Warna Tema</label>
              <div style={{display:'flex', gap:'10px', padding:'8px 0', alignItems:'center'}}>
                {Object.entries(noteColors).map(([key, val]) => (
                  <button key={key} type="button" style={{width:'30px', height:'30px', borderRadius:'50%', background:val, border: form.color===key?'3px solid white':'2px solid transparent', cursor:'pointer', boxShadow: form.color===key?`0 0 10px ${val}`:'none', transition:'all 0.2s ease'}} onClick={() => setForm({...form, color:key})}></button>
                ))}
              </div>
            </div>
            <div className="form-group" style={{alignItems:'center', flexDirection:'row', gap:'8px', marginTop:'24px'}}>
              <input type="checkbox" id="pin-note" checked={form.pinned} onChange={e=>setForm({...form,pinned:e.target.checked})} style={{width:'18px', height:'18px', cursor:'pointer'}} />
              <label htmlFor="pin-note" className="form-label text-cyan" style={{margin:0, display:'flex', alignItems:'center', gap:'6px', cursor:'pointer'}}><Icon name="pin" size={14} /> Pin Note Ke Atas</label>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">[03] Isi Rincian Catatan</label>
            <textarea className="form-input" rows={4} required value={form.content} onChange={e=>setForm({...form,content:e.target.value})} placeholder="Tulis instruksi rahasia, password, atau catatan penting..." />
          </div>
          <button type="submit" className="btn btn-primary btn-shimmer" style={{width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'8px'}}>
            <Icon name="checkCircle" size={16} /> Simpan Catatan Internal
          </button>
        </form>
      )}

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:'18px'}}>
        {sortedNotes.map(note => {
          const colorHex = noteColors[note.color] || '#8b5cf6';
          return (
            <div key={note.id} className="glass-panel-glow" style={{padding:'20px', borderRadius:'16px', borderTop:`3.5px solid ${colorHex}`, background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)', display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
              <div>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'10px', gap:'10px'}}>
                  <h3 style={{fontWeight:800, fontSize:'1.05rem', color:'#ffffff', margin:0, display:'flex', alignItems:'center', gap:'8px', lineHeight:1.3}}>
                    {note.pinned && <Icon name="pin" size={14} className="text-cyan" style={{flexShrink:0}} />}
                    {note.title}
                  </h3>
                  <div style={{display:'flex', gap:'6px', flexShrink:0}}>
                    <button className="btn btn-secondary btn-icon-only-table" onClick={() => togglePin(note.id)} title={note.pinned ? 'Unpin' : 'Pin Note'}>
                      <Icon name="pin" size={14} style={{opacity: note.pinned ? 1 : 0.4}} />
                    </button>
                    {isAdmin && (
                      <button className="btn btn-danger btn-icon-only-table" onClick={() => handleDelete(note.id, note.title)} title="Hapus Note">
                        <Icon name="trash" size={14} />
                      </button>
                    )}
                  </div>
                </div>
                <p style={{fontSize:'0.88rem', color:'var(--text-soft)', lineHeight:1.6, whiteSpace:'pre-wrap', margin:0}}>
                  {note.content}
                </p>
              </div>
              <div style={{fontSize:'0.72rem', color:'var(--text-muted)', marginTop:'14px', fontFamily:'var(--font-mono)', display:'flex', alignItems:'center', justifyContent:'space-between', borderTop:'1px solid rgba(255,255,255,0.05)', paddingTop:'10px'}}>
                <span>📅 {note.date}</span>
                {note.pinned && <span className="badge badge-accent font-mono" style={{fontSize:'0.62rem'}}>PINNED</span>}
              </div>
            </div>
          );
        })}
        {notes.length === 0 && (
          <div className="glass-panel" style={{padding:'40px 20px', textAlign:'center', gridColumn:'1/-1', borderRadius:'16px'}}>
            <Icon name="edit" size={32} className="text-cyan" style={{marginBottom:'12px', opacity:0.6}} />
            <p className="no-data-text" style={{margin:0}}>Belum ada catatan internal tersimpan. Klik "Tambah Note Baru" untuk membuat catatan.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// SETTINGS TAB
// ==========================================
function SettingsTab({ appSettings, setAppSettings, saveLocal, exportBackup, importBackup, userRole, isAdmin, isLeaderOrAdmin, roster, vault, financeLogs, logs, addLog }) {
  const [newAdminPin, setNewAdminPin] = useState('');
  const [newLeaderPin, setNewLeaderPin] = useState('');
  const [pinMsg, setPinMsg] = useState('');

  const handleSavePins = () => {
    if (!isAdmin) return;
    let updated = { ...appSettings };
    let msgs = [];
    if (newAdminPin) {
      if (newAdminPin.length !== 4 || !/^\d{4}$/.test(newAdminPin)) { setPinMsg('PIN Admin harus 4 digit angka!'); return; }
      updated.adminPin = newAdminPin;
      msgs.push('PIN Admin');
    }
    if (newLeaderPin) {
      if (newLeaderPin.length !== 4 || !/^\d{4}$/.test(newLeaderPin)) { setPinMsg('PIN Leader harus 4 digit angka!'); return; }
      updated.leaderPin = newLeaderPin;
      msgs.push('PIN Leader');
    }
    if (msgs.length === 0) { setPinMsg('Masukkan PIN baru yang ingin diubah!'); return; }
    setAppSettings(updated); saveLocal('ymc_settings', updated);
    addLog('Admin', `Mengubah ${msgs.join(' dan ')}.`);
    setPinMsg(`✅ ${msgs.join(' dan ')} berhasil diubah!`);
    setNewAdminPin(''); setNewLeaderPin('');
  };

  const handleResetData = (key, label) => {
    if (!window.confirm(`BAHAYA! Hapus semua data ${label}? Ini tidak bisa diunduh!`)) return;
    localStorage.removeItem(key);
    addLog('Admin', `Reset data ${label} dari Settings.`);
    alert(`Data ${label} berhasil direset. Refresh halaman untuk melihat perubahan.`);
  };

  const totalItems = vault.length;
  const totalMembers = roster.length;
  const totalLogs = logs.length;
  const totalFinance = financeLogs.length;

  const printReport = (type) => {
    const win = window.open('', '_blank');
    let content = '';
    if (type === 'brankas') {
      content = `<h1>Laporan Brankas YMC</h1><table border="1" cellpadding="6" style="border-collapse:collapse;width:100%"><thead><tr><th>#</th><th>Barang</th><th>Kategori</th><th>Safe</th><th>Stok Sistem</th><th>Fisik</th></tr></thead><tbody>${vault.map((v,i) => `<tr><td>${i+1}</td><td>${v.name}</td><td>${v.category}</td><td>${v.safe}</td><td>${v.stokSistem.toLocaleString()}</td><td>${v.brankas.toLocaleString()}</td></tr>`).join('')}</tbody></table>`;
    } else if (type === 'finance') {
      content = `<h1>Laporan Keuangan YMC</h1><table border="1" cellpadding="6" style="border-collapse:collapse;width:100%"><thead><tr><th>Tanggal</th><th>Tipe</th><th>Deskripsi</th><th>Nominal</th></tr></thead><tbody>${financeLogs.map(f => `<tr><td>${f.date}</td><td>${f.type}</td><td>${f.desc}</td><td>${f.type==='Income'?'+':'-'}$${f.amount.toLocaleString()}</td></tr>`).join('')}</tbody></table>`;
    } else if (type === 'roster') {
      content = `<h1>Roster YMC</h1><table border="1" cellpadding="6" style="border-collapse:collapse;width:100%"><thead><tr><th>#</th><th>Nama</th><th>Rank</th></tr></thead><tbody>${roster.map((m,i) => `<tr><td>${i+1}</td><td>${m.name}</td><td>${m.rank}</td></tr>`).join('')}</tbody></table>`;
    }
    win.document.write(`<!DOCTYPE html><html><head><title>YMC Report</title><style>body{font-family:sans-serif;padding:20px}h1{color:#8b5cf6}table{width:100%}th{background:#1a1a2e;color:#fff}td,th{padding:8px;border:1px solid #ccc}</style></head><body>${content}<p style="color:gray;font-size:12px">Generated: ${new Date().toLocaleString('id-ID')} — YMC Management System</p></body></html>`);
    win.document.close(); win.print();
    addLog('Admin', `Mencetak laporan: ${type}`);
  };

  return (
    <div className="animate-fade-in">
      <div className="section-header" style={{marginBottom:'24px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="settings" size={14} /> SISTEM & PENGATURAN KLUB YMC</span>
          <h2 className="page-title neon-text">System Settings & Data Control</h2>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(340px, 1fr))', gap:'20px'}}>
        {/* App Info */}
        <div className="glass-panel-glow" style={{padding:'24px', borderRadius:'18px', background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)'}}>
          <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.15rem', marginBottom:'16px', display:'flex', alignItems:'center', gap:'8px'}}>
            <Icon name="info" size={18} className="text-cyan" /> Informasi & Audit Sistem
          </h3>
          <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
            {[
              ['Nama Klub', 'YOUNG MC (YMC)'],
              ['Versi App', 'v2.0.0 (Spek Dewa)'],
              ['Chapter / Base', 'Roxwood County, 1%'],
              ['Role Access Level', userRole.toUpperCase()],
              ['Total Member Roster', totalMembers],
              ['Total Item Brankas', totalItems],
              ['Total Log Aktivitas', totalLogs],
              ['Total Transaksi Kas', totalFinance],
            ].map(([k, v]) => (
              <div key={k} style={{display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid rgba(255,255,255,0.04)'}}>
                <span style={{fontSize:'0.82rem', color:'var(--text-muted)'}}>{k}</span>
                <span style={{fontSize:'0.85rem', fontWeight:700, color:'#ffffff', fontFamily:'var(--font-mono)'}}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Change PIN */}
        {isAdmin && (
          <div className="glass-panel-glow" style={{padding:'24px', borderRadius:'18px', borderTop:'3px solid var(--accent)', background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)'}}>
            <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.15rem', marginBottom:'16px', display:'flex', alignItems:'center', gap:'8px'}}>
              <Icon name="edit" size={18} className="text-cyan" /> Pengaturan Nama Klub
            </h3>
            <div className="form-group" style={{marginBottom:'14px'}}>
              <label className="form-label">Nama Klub</label>
              <input type="text" className="form-input" value={appSettings.clubName || 'YOUNG MC'} 
                onChange={e => {
                  const updated = {...appSettings, clubName: e.target.value};
                  setAppSettings(updated);
                  saveLocal('ymc_settings', updated);
                }}
                placeholder="YOUNG MC"
              />
            </div>
            <div className="form-group" style={{marginBottom:'14px'}}>
              <label className="form-label">Subtitle Klub</label>
              <input type="text" className="form-input" value={appSettings.clubSubtitle || 'Young Motorcycle Club'} 
                onChange={e => {
                  const updated = {...appSettings, clubSubtitle: e.target.value};
                  setAppSettings(updated);
                  saveLocal('ymc_settings', updated);
                }}
                placeholder="Young Motorcycle Club"
              />
            </div>

            <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.15rem', marginBottom:'16px', marginTop:'24px', display:'flex', alignItems:'center', gap:'8px'}}>
              <Icon name="lock" size={18} className="text-cyan" /> Kelola PIN Keamanan Access
            </h3>
            <div className="form-group" style={{marginBottom:'14px'}}>
              <label className="form-label">[01] PIN Leader Baru (4 digit)</label>
              <input type="password" className="form-input font-mono" maxLength={4} value={newLeaderPin} onChange={e=>setNewLeaderPin(e.target.value.replace(/\D/g,''))} placeholder="••••" />
            </div>
            <div className="form-group" style={{marginBottom:'14px'}}>
              <label className="form-label">[02] PIN Admin Master Baru (4 digit)</label>
              <input type="password" className="form-input font-mono" maxLength={4} value={newAdminPin} onChange={e=>setNewAdminPin(e.target.value.replace(/\D/g,''))} placeholder="••••" />
            </div>
            {pinMsg && <p style={{fontSize:'0.82rem', color: pinMsg.includes('✅') ? 'var(--success)' : 'var(--danger)', marginBottom:'12px', fontWeight:700}}>{pinMsg}</p>}
            <button className="btn btn-primary btn-shimmer w-full" onClick={handleSavePins} style={{padding:'10px', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px'}}>
              <Icon name="checkCircle" size={16} /> Simpan Perubahan PIN
            </button>
            <p style={{fontSize:'0.72rem', color:'var(--text-muted)', marginTop:'10px', textAlign:'center', margin:0}}>
              🔒 PIN Rahasia hanya dikonfigurasi oleh Presiden & Officer YMC.
            </p>
          </div>
        )}

        {/* Backup & Restore */}
        <div className="glass-panel-glow" style={{padding:'24px', borderRadius:'18px', background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)'}}>
          <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.15rem', marginBottom:'16px', display:'flex', alignItems:'center', gap:'8px'}}>
            <Icon name="database" size={18} className="text-green" /> Backup & Restore Data
          </h3>
          <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
            <button className="btn btn-primary btn-shimmer w-full" onClick={exportBackup} style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'10px'}}>
              <Icon name="download" size={16} /> Export Full Backup (.json)
            </button>
            <label className="btn btn-secondary w-full" style={{cursor:'pointer', textAlign:'center', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'10px', fontSize:'0.85rem'}}>
              <Icon name="upload" size={16} /> Import / Restore Backup
              <input type="file" accept=".json" style={{display:'none'}} onChange={importBackup} />
            </label>
          </div>
          <p style={{fontSize:'0.75rem', color:'var(--text-muted)', marginTop:'14px', lineHeight:1.4, margin:0}}>
            💾 Backup menyimpan seluruh data: roster, brankas, keuangan, war, heist, event, absensi, sanksi, dan notes.
          </p>
        </div>

        {/* Print Reports */}
        <div className="glass-panel-glow" style={{padding:'24px', borderRadius:'18px', background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)'}}>
          <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.15rem', marginBottom:'16px', display:'flex', alignItems:'center', gap:'8px'}}>
            <Icon name="printer" size={18} className="text-gold" /> Cetak Laporan PDF / Print
          </h3>
          <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
            <button className="btn btn-secondary w-full" onClick={() => printReport('roster')} style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'10px', fontSize:'0.85rem'}}>
              <Icon name="fileText" size={14} /> Cetak Laporan Roster Member
            </button>
            <button className="btn btn-secondary w-full" onClick={() => printReport('brankas')} style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'10px', fontSize:'0.85rem'}}>
              <Icon name="box" size={14} /> Cetak Laporan Brankas
            </button>
            <button className="btn btn-secondary w-full" onClick={() => printReport('finance')} style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'10px', fontSize:'0.85rem'}}>
              <Icon name="dollar" size={14} /> Cetak Laporan Keuangan
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        {isAdmin && (
          <div className="glass-panel-glow" style={{padding:'24px', borderRadius:'18px', border:'1px solid rgba(255,51,102,0.3)', background:'linear-gradient(135deg, rgba(255,51,102,0.05) 0%, rgba(12,10,26,0.98) 100%)'}}>
            <h3 style={{fontFamily:'var(--font-head)', fontSize:'1.15rem', color:'var(--danger)', marginBottom:'4px', display:'flex', alignItems:'center', gap:'8px'}}>
              <Icon name="alertTriangle" size={18} /> Danger Zone
            </h3>
            <p style={{fontSize:'0.78rem', color:'var(--text-muted)', marginBottom:'16px'}}>Aksi ini bersifat permanen. Selalu buat backup sebelum mereset data.</p>
            <div style={{display:'flex', flexDirection:'column', gap:'8px'}}>
              {[
                ['ymc_logs', 'Log Aktivitas'],
                ['ymc_attendance', 'Data Absensi'],
                ['ymc_sanctions', 'Data Sanksi'],
                ['ymc_notifications', 'Notifikasi'],
              ].map(([key, label]) => (
                <button key={key} className="btn btn-danger w-full" style={{opacity:0.8, fontSize:'0.78rem', padding:'8px'}} onClick={() => handleResetData(key, label)}>
                  Hapus Data {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// CHURCH MEETING LOGS COMPONENT
// ==========================================
function MeetingsTab({ meetings, setMeetings, saveLocal, isAdmin, addLog }) {
  const [unlocked, setUnlocked] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  
  const [showAddLogForm, setShowAddLogForm] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [content, setContent] = useState('');

  const submitPasscode = () => {
    if (passcodeInput === '1999') {
      setUnlocked(true);
      setPasscodeError('');
      setPasscodeInput('');
    } else {
      setPasscodeError('Password Salah! Church Logs hanya untuk anggota Patched YMC.');
      setPasscodeInput('');
    }
  };

  const handleAddMeeting = (e) => {
    e.preventDefault();
    if (!title || !date || !content) return;

    const newMeeting = {
      id: Date.now().toString(),
      date,
      title,
      content
    };

    const updated = [newMeeting, ...meetings];
    setMeetings(updated);
    saveLocal('ymc_meetings', updated);
    addLog(isAdmin ? 'Admin' : 'Sistem', `Menulis notulen rapat Church baru: "${title}"`);

    setTitle('');
    setDate('');
    setContent('');
    setShowAddLogForm(false);
  };

  const handleDeleteMeeting = (id, title) => {
    if (window.confirm(`Hapus notulen rapat "${title}"?`)) {
      const updated = meetings.filter(m => m.id !== id);
      setMeetings(updated);
      saveLocal('ymc_meetings', updated);
      addLog('Admin', `Menghapus notulen rapat Church: "${title}"`);
    }
  };

  if (!unlocked && !isAdmin) {
    return (
      <div className="tab-meetings-locked flex-center animate-fade-in">
        <div className="locked-container glass-panel-glow text-center premium-keypad-modal">
          <div className="safe-dial-wrapper">
            <svg className="safe-dial-svg" viewBox="0 0 100 100" width="100" height="100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255, 102, 0, 0.2)" strokeWidth="4"/>
              <circle cx="50" cy="50" r="35" fill="rgba(18, 19, 25, 0.9)" stroke="var(--primary)" strokeWidth="3" className="dial-spinning"/>
              <circle cx="50" cy="50" r="6" fill="var(--primary)"/>
              <line x1="50" y1="50" x2="50" y2="18" stroke="var(--primary)" strokeWidth="3" className="dial-hand"/>
            </svg>
            <Icon name="lock" size={24} className="locked-center-icon neon-text animate-pulse" />
          </div>
          <h3 className="neon-text">Church Logs Terkunci</h3>
          <p className="locked-description font-mono text-xs">Akses khusus anggota Patched YMC. Masukkan PIN Rapat.</p>
          
          <div className="form-group">
            <input 
              type="password" 
              className="form-input text-center locked-pass-input" 
              placeholder="••••" 
              maxLength="4"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value.replace(/\D/g, ''))}
              onKeyDown={(e) => e.key === 'Enter' && submitPasscode()}
              readOnly
            />
          </div>

          <GraphicalKeypad 
            value={passcodeInput}
            onChange={setPasscodeInput}
            onSubmit={submitPasscode}
            onClear={() => setPasscodeInput('')}
          />

          {passcodeError && <p className="error-text margin-top-8">{passcodeError}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="tab-meetings animate-fade-in">
      <div className="section-header">
        <h2 className="neon-text">Notulen Rapat Church YMC</h2>
        {isAdmin && (
          <button className="btn btn-primary animate-pulse" onClick={() => setShowAddLogForm(!showAddLogForm)}>
            <Icon name="plus" size={16} /> {showAddLogForm ? 'Tutup Form' : 'Tulis Notulen Baru'}
          </button>
        )}
      </div>

      {showAddLogForm && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" onSubmit={handleAddMeeting}>
          <h3 className="neon-text">Notulen Rapat Baru</h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">[01] Topik Rapat</label>
              <input type="text" className="form-input" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Misal: Evaluasi Bisnis Roxwood / War Vagos..." />
            </div>
            <div className="form-group">
              <label className="form-label">[02] Tanggal Rapat</label>
              <input type="date" className="form-input" required value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">[03] Detail Pembahasan & Keputusan</label>
            <textarea className="form-input" rows="5" required value={content} onChange={(e) => setContent(e.target.value)} placeholder="Tulis hasil keputusan penting secara detail..." />
          </div>
          <button type="submit" className="btn btn-primary btn-shimmer">Simpan Notulen</button>
        </form>
      )}

      <div className="meetings-list">
        {meetings.map(meeting => (
          <div key={meeting.id} className="meeting-log-card glass-panel folder-dossier-meeting">
            <div className="dossier-clip-icon">📎 CLASSIFIED BRIEFING</div>
            <div className="meeting-header">
              <div>
                <span className="meeting-date">📅 {meeting.date}</span>
                <h4 className="meeting-title">{meeting.title}</h4>
              </div>
              {isAdmin && (
                <button className="btn btn-danger btn-delete-meeting" onClick={() => handleDeleteMeeting(meeting.id, meeting.title)}>
                  <Icon name="trash" size={14} />
                </button>
              )}
            </div>
            <div className="meeting-content">
              <p>{meeting.content}</p>
            </div>
            <span className="dossier-badge-stamp">CHURCH RECORD: LEVEL 4</span>
          </div>
        ))}
        {meetings.length === 0 && (
          <p className="no-data-text">Belum ada notulen rapat Church yang tercatat.</p>
        )}
      </div>
    </div>
  );
}

// ==========================================
// RECRUITMENT TAB COMPONENT
// ==========================================
function RecruitmentTab({ applicants, setApplicants, saveLocal, isAdmin, roster, setRoster, addLog }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [discord, setDiscord] = useState('');
  const [experience, setExperience] = useState('');
  const [reason, setReason] = useState('');
  const [pledgeChecked, setPledgeChecked] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !discord) return;
    if (!pledgeChecked) {
      alert("Anda harus menyetujui sumpah setia persaudaraan YMC!");
      return;
    }

    const newApplicant = {
      id: Date.now().toString(),
      name,
      age,
      discord,
      experience,
      reason,
      status: 'Pending'
    };

    const updated = [...applicants, newApplicant];
    setApplicants(updated);
    saveLocal('ymc_applicants', updated);
    addLog('Sistem', `Pendaftaran Prospect baru diterima dari ${name} (Discord: ${discord})`);

    setName('');
    setAge('');
    setDiscord('');
    setExperience('');
    setReason('');
    setPledgeChecked(false);
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const handleApprove = (applicant) => {
    const newMember = {
      id: Date.now().toString(),
      name: applicant.name,
      phone: '555-0199',
      rank: 'Prospect',
      backstory: applicant.reason || 'Diterima melalui rekrutmen website YMC.',
      patches: []
    };

    const updatedRoster = [...roster, newMember];
    setRoster(updatedRoster);
    saveLocal('ymc_roster', updatedRoster);

    if (setRoster && roster !== undefined) {
      const alreadyInRoster = roster.some(m => m.name.toLowerCase() === applicant.name.toLowerCase());
      if (!alreadyInRoster) {
        const newProspect = {
          id: Date.now().toString(),
          name: applicant.name,
          rank: 'Prospect',
          phone: applicant.phone || applicant.contact || '000-0000',
          backstory: `Bergabung YMC sebagai Prospect. Discord: ${applicant.discord || '-'}`,
          patches: ['Prospect'],
          avatar: applicant.avatar || null,
          joinDate: new Date().toLocaleDateString('id-ID')
        };
        const updated = [...roster, newProspect];
        setRoster(updated);
        saveLocal('ymc_roster', updated);
        addLog('Admin', `Prospect baru ${applicant.name} otomatis ditambahkan ke Roster.`);
      }
    }

    const updatedApplicants = applicants.filter(a => a.id !== applicant.id);
    setApplicants(updatedApplicants);
    saveLocal('ymc_applicants', updatedApplicants);

    addLog('Admin', `Menyetujui pendaftaran ${applicant.name} sebagai Prospect YMC.`);
    alert(`${applicant.name} berhasil ditambahkan ke Roster sebagai Prospect!`);
  };

  const handleReject = (id, applicantName) => {
    if (window.confirm(`Tolak pendaftaran ${applicantName}?`)) {
      const updatedApplicants = applicants.filter(a => a.id !== id);
      setApplicants(updatedApplicants);
      saveLocal('ymc_applicants', updatedApplicants);
      addLog('Admin', `Menolak pendaftaran Prospect dari ${applicantName}.`);
    }
  };

  return (
    <div className="tab-recruitment animate-fade-in">
      <div className="section-header" style={{marginBottom:'24px'}}>
        <div>
          <span className="page-eyebrow" style={{display:'inline-flex', alignItems:'center', gap:'6px'}}><Icon name="fileText" size={14} /> REKRUTMEN ANGGOTA BARU</span>
          <h2 className="page-title neon-text">Prospect Registration & Intake</h2>
        </div>
      </div>

      {!isAdmin ? (
        <div className="recruitment-form-container glass-panel-glow" style={{maxWidth:'720px', margin:'0 auto', padding:'32px', borderRadius:'20px'}}>
          <div style={{textAlign:'center', marginBottom:'24px'}}>
            <Icon name="skull" size={42} className="text-cyan animate-pulse" style={{marginBottom:'12px'}} />
            <h3 className="neon-text" style={{fontFamily:'var(--font-head)', fontSize:'1.4rem', margin:0}}>Pendaftaran Prospect YMC</h3>
            <p className="recruitment-intro text-center" style={{marginTop:'10px', fontSize:'0.9rem', color:'var(--text-soft)', lineHeight:1.6}}>
              Punya nyali di jalanan dan loyalitas baja? YMC selalu mencari pengendara chopper tangguh untuk memperkuat persaudaraan Roxwood. Isi formulir di bawah ini. Pengurus klub akan meninjau dan menemuimu secara In-Character (IC) di kota.
            </p>
          </div>

          {submitSuccess && (
            <div className="badge badge-success success-box" style={{padding:'14px 18px', width:'100%', textAlign:'center', marginBottom:'20px', borderRadius:'10px', fontSize:'0.9rem'}}>
              ✅ Formulir Pendaftaran Berhasil Dikirim! Tunggu panggilan dari Road Captain di Discord.
            </div>
          )}

          <form onSubmit={handleSubmit} className="recruitment-form form-premium">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">[01] Nama In-Character (IC)</label>
                <input type="text" className="form-input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Misal: Jax Teller..." />
              </div>
              <div className="form-group">
                <label className="form-label">[02] Umur Karakter (IC)</label>
                <input type="number" className="form-input" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Misal: 25..." />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">[03] Username Discord (Luar Kota)</label>
              <input type="text" className="form-input font-mono" required value={discord} onChange={(e) => setDiscord(e.target.value)} placeholder="Misal: jaxteller#1234" />
            </div>
            <div className="form-group">
              <label className="form-label">[04] Pengalaman Bermotor / Faksi Sebelumnya</label>
              <textarea className="form-input" rows="3" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="Apakah pernah ikut club motor lain? Ceritakan riwayatmu..." />
            </div>
            <div className="form-group">
              <label className="form-label">[05] Alasan Ingin Bergabung dengan YMC?</label>
              <textarea className="form-input" rows="4" required value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Mengapa YMC? Apa yang bisa kamu berikan untuk kedaulatan klub?..." />
            </div>
            
            <div className="form-group agreement-checkbox-group" style={{padding:'14px', background:'rgba(255,170,0,0.06)', borderRadius:'12px', border:'1px solid rgba(255,170,0,0.2)', marginBottom:'20px'}}>
              <label className="checkbox-label text-orange font-bold font-mono" style={{display:'flex', alignItems:'flex-start', gap:'10px', fontSize:'0.82rem', margin:0, cursor:'pointer'}}>
                <input 
                  type="checkbox" 
                  checked={pledgeChecked} 
                  onChange={(e) => setPledgeChecked(e.target.checked)} 
                  required
                  style={{marginTop:'3px', width:'18px', height:'18px'}}
                />
                <span>[ SUMPAH SETIA ] DENGAN MENGIRIM FORM INI, SAYA SIAP MATI DEMI PERSAUDARAAN YMC & KEDAULATAN ROXWOOD COUNTY.</span>
              </label>
            </div>
            
            <button type="submit" className="btn btn-primary btn-submit-rec btn-shimmer" style={{width:'100%', padding:'14px', fontSize:'1rem', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px'}}>
              <Icon name="checkCircle" size={18} /> Kirim Lamaran Prospect YMC
            </button>
          </form>
        </div>
      ) : (
        <div className="admin-applicant-dashboard glass-panel-glow animate-fade-in" style={{padding:'24px', borderRadius:'18px'}}>
          <h3 className="neon-text" style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'20px'}}>
            <Icon name="userCheck" size={20} className="text-cyan" /> Review Pendaftar Prospect ({applicants.length})
          </h3>
          <div className="applicant-list" style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(340px, 1fr))', gap:'16px'}}>
            {applicants.map(app => (
              <div key={app.id} className="applicant-card glass-panel-glow" style={{padding:'20px', borderRadius:'16px', borderTop:'3px solid var(--accent)', background:'linear-gradient(135deg, rgba(20,16,42,0.95) 0%, rgba(12,10,26,0.98) 100%)', display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
                <div>
                  <div className="applicant-header" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'12px'}}>
                    <div>
                      <h4 className="applicant-name text-white" style={{fontSize:'1.1rem', fontWeight:800, margin:0}}>{app.name}</h4>
                      <span className="applicant-discord font-mono text-cyan" style={{fontSize:'0.78rem', display:'inline-block', marginTop:'2px'}}>🎮 Discord: {app.discord}</span>
                    </div>
                    <span className="badge badge-accent font-mono">{app.status.toUpperCase()}</span>
                  </div>
                  <div className="applicant-body" style={{fontSize:'0.85rem', color:'var(--text-soft)', lineHeight:1.5}}>
                    <p style={{margin:'0 0 6px 0'}}><strong>Umur IC:</strong> {app.age || 'N/A'}</p>
                    <p style={{margin:'0 0 6px 0'}}><strong>Pengalaman:</strong> {app.experience || 'Tidak ada data.'}</p>
                    <p style={{margin:0, fontStyle:'italic', color:'var(--primary-light)'}}>"{app.reason}"</p>
                  </div>
                </div>
                <div className="applicant-actions" style={{display:'flex', gap:'10px', marginTop:'16px', paddingTop:'12px', borderTop:'1px solid rgba(255,255,255,0.06)'}}>
                  <button className="btn btn-secondary" onClick={() => handleReject(app.id, app.name)} style={{flex:1, fontSize:'0.78rem'}}>Tolak</button>
                  <button className="btn btn-primary btn-shimmer" onClick={() => handleApprove(app)} style={{flex:1, fontSize:'0.78rem'}}>Setujui sebagai Prospect</button>
                </div>
              </div>
            ))}
            {applicants.length === 0 && (
              <div style={{padding:'40px 20px', textAlign:'center', gridColumn:'1/-1'}}>
                <Icon name="userCheck" size={32} className="text-muted" style={{opacity:0.4, marginBottom:'12px'}} />
                <p className="no-data-text" style={{margin:0}}>Tidak ada pelamar prospect baru yang terdaftar saat ini.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// APPROVAL TAB COMPONENT (Depo / WD Approval)
// ==========================================
function ApprovalTab({ requests, setRequests, saveLocal, isAdmin, vault, setVault, addLog, showToast, userProfile }) {
  const [filter, setFilter] = useState('Pending'); // 'Pending', 'Approved', 'Rejected', 'All'
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({
    user: userProfile?.name || '',
    type: 'Withdrawal', // 'Withdrawal' (WD / Ambil) or 'Deposit' (DP / Setor)
    safe: 'Boss Safe',
    reason: '',
    items: [
      { item: '', customItem: '', qty: 1 }
    ]
  });

  useEffect(() => {
    if (userProfile?.name && !form.user) {
      setForm(prev => ({ ...prev, user: userProfile.name }));
    }
  }, [userProfile?.name]);

  const filteredRequests = requests.filter(req => {
    if (filter === 'All') return true;
    return req.status === filter;
  });

  const pendingCount = requests.filter(r => r.status === 'Pending').length;
  const approvedCount = requests.filter(r => r.status === 'Approved').length;
  const rejectedCount = requests.filter(r => r.status === 'Rejected').length;

  const handleAddItemRow = () => {
    setForm({
      ...form,
      items: [...form.items, { item: '', customItem: '', qty: 1 }]
    });
  };

  const handleRemoveItemRow = (index) => {
    if (form.items.length <= 1) return;
    const updated = form.items.filter((_, i) => i !== index);
    setForm({ ...form, items: updated });
  };

  const handleUpdateItemRow = (index, field, value) => {
    const updated = form.items.map((row, i) => i === index ? { ...row, [field]: value } : row);
    setForm({ ...form, items: updated });
  };

  const handleAddRequestSubmit = (e) => {
    e.preventDefault();
    if (!form.user.trim()) {
      showToast('Masukkan nama pengaju (IC)!', 'error');
      return;
    }

    // Process all valid items in array
    const validItems = form.items
      .map(row => {
        const name = row.item === 'Other' ? row.customItem.trim() : row.item.trim();
        return { name, qty: parseInt(row.qty) || 1 };
      })
      .filter(row => row.name.length > 0);

    if (validItems.length === 0) {
      showToast('Pilih minimal 1 barang / amunisi / senjata yang valid!', 'error');
      return;
    }

    const now = new Date();
    const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newReq = {
      id: Date.now().toString(),
      timestamp: timeStr,
      user: form.user.trim(),
      userRank: 'Member',
      type: form.type,
      safe: form.safe,
      reason: form.reason.trim() || 'Kebutuhan Operasional IC Kota',
      status: 'Pending',
      item: validItems[0].name,
      qty: validItems[0].qty,
      itemList: validItems
    };

    const updated = [newReq, ...requests];
    setRequests(updated);
    saveLocal('ymc_requests', updated);

    const summaryStr = validItems.map(i => `${i.qty}x ${i.name}`).join(', ');
    addLog(form.user.trim(), `Mengajukan Paket ${form.type.toUpperCase()} (${summaryStr}) dari ${form.safe}`);

    showToast(`Pengajuan ${form.type==='Deposit'?'Setor (DP)':'Ambil (WD)'} Paket (${summaryStr}) berhasil dikirim! Menunggu persetujuan Leader/Admin.`, 'success', 'PENGAJUAN DIKIRIM');
    setForm({
      user: '',
      type: 'Withdrawal',
      safe: 'Boss Safe',
      reason: '',
      items: [{ item: '', customItem: '', qty: 1 }]
    });
    setShowAddForm(false);
  };

  const handleApprove = (req) => {
    const itemsToProcess = req.itemList && req.itemList.length > 0
      ? req.itemList
      : [{ name: req.item, qty: req.qty }];

    // Execute vault transactions for all items in bundle
    const updatedVault = vault.map(vItem => {
      const matched = itemsToProcess.find(it => it.name === vItem.name && (vItem.safe === req.safe || !req.safe));
      if (matched) {
        let newStok = vItem.stokSistem;
        let newBrankas = vItem.brankas;
        if (req.type === 'Deposit') {
          newStok += matched.qty;
          newBrankas += matched.qty;
        } else {
          newStok = Math.max(0, newStok - matched.qty);
          newBrankas = Math.max(0, newBrankas - matched.qty);
        }
        return { ...vItem, stokSistem: newStok, brankas: newBrankas };
      }
      return vItem;
    });

    setVault(updatedVault);
    saveLocal('ymc_vault', updatedVault);

    // Update request status
    const updatedRequests = requests.map(r => r.id === req.id ? { ...r, status: 'Approved' } : r);
    setRequests(updatedRequests);
    saveLocal('ymc_requests', updatedRequests);

    const summaryStr = itemsToProcess.map(i => `${i.qty}x ${i.name}`).join(', ');
    addLog('Admin', `[APPROVAL APPROVED] Setujui ${req.type.toUpperCase()} (${summaryStr}) diajukan oleh ${req.user}`);
    showToast(`Permintaan Paket ${req.type==='Deposit'?'Setor':'Ambil'} (${summaryStr}) dari ${req.user} berhasil disetujui! Stok brankas otomatis ter-update.`, 'success', 'APPROVAL DISETUJUI');
  };

  const handleReject = (req) => {
    const updatedRequests = requests.map(r => r.id === req.id ? { ...r, status: 'Rejected' } : r);
    setRequests(updatedRequests);
    saveLocal('ymc_requests', updatedRequests);

    addLog('Admin', `[APPROVAL REJECTED] Menolak ${req.type.toUpperCase()} diajukan oleh ${req.user}`);
  };

  const handleDeleteRequest = (id) => {
    if (window.confirm("Hapus catatan pengajuan ini dari sistem?")) {
      const updated = requests.filter(r => r.id !== id);
      setRequests(updated);
      saveLocal('ymc_requests', updated);
    }
  };

  const vaultItemNames = Array.from(new Set(vault.map(v => v.name)));

  return (
    <div className="tab-approval animate-fade-in">
      <div className="section-header">
        <div>
          <h2 className="neon-text">Depo / WD Approval Center</h2>
          <p className="page-subtitle">Pusat pengajuan & persetujuan pengeluaran (WD) / penyetoran (DP) brankas YMC</p>
        </div>
        <button className="btn btn-primary btn-shimmer" onClick={() => setShowAddForm(!showAddForm)}>
          <Icon name="plus" size={16} /> {showAddForm ? 'Tutup Form' : 'Pengajuan Depo / WD Baru'}
        </button>
      </div>

      {showAddForm && (
        <form className="glass-panel-glow add-form form-premium animate-fade-in" style={{marginBottom:'20px'}} onSubmit={handleAddRequestSubmit}>
          <h3 className="neon-text">Form Pengajuan Paket Ambil / Setor Brankas</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                Nama Pengaju (IC) {!isAdmin && <span className="text-cyan font-mono" style={{fontSize:'0.72rem'}}>(🔒 Auto-Profile)</span>}
              </label>
              <input 
                type="text" 
                className="form-input" 
                required 
                readOnly={!isAdmin}
                value={!isAdmin ? (userProfile?.name || form.user) : form.user} 
                onChange={e=>setForm({...form, user:e.target.value})} 
                placeholder="e.g. Young Jii, Jax, Miller..." 
                style={!isAdmin ? {background:'rgba(255,255,255,0.03)', cursor:'not-allowed', color:'var(--accent)', fontWeight:800} : {}}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Jenis Permintaan</label>
              <select className="form-select" value={form.type} onChange={e=>setForm({...form, type:e.target.value})}>
                <option value="Withdrawal">[-] AMBIL DARI BRANKAS (WD)</option>
                <option value="Deposit">[+] SETOR KE BRANKAS (DP)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Pilih Safe / Brankas Utuh</label>
              <select className="form-select" value={form.safe} onChange={e=>setForm({...form, safe:e.target.value})}>
                <option value="Boss Safe">Boss Safe (Senjata & Amunisi)</option>
                <option value="Brankas Depan">Brankas Depan (Bahan Baku & Crafting)</option>
                <option value="Brankas Uang">Brankas Uang (Kas Klub)</option>
              </select>
            </div>
          </div>

          <div style={{marginTop:'10px', marginBottom:'16px', padding:'16px', background:'rgba(255,255,255,0.02)', borderRadius:'10px', border:'1px solid rgba(255,255,255,0.06)'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'12px'}}>
              <label className="form-label" style={{margin:0, color:'var(--primary-light)'}}>📦 Daftar Barang / Senjata / Peluru yang Diajukan (Multi-Item)</label>
              <button type="button" className="btn btn-secondary btn-sm-action" onClick={handleAddItemRow} style={{display:'flex', alignItems:'center', gap:'4px', fontSize:'0.75rem'}}>
                <Icon name="plus" size={12} /> Tambah Barang Lain
              </button>
            </div>

            <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
              {form.items.map((row, idx) => (
                <div key={idx} style={{display:'flex', gap:'10px', alignItems:'center', flexWrap:'wrap'}}>
                  <div style={{flex:2, minWidth:'180px'}}>
                    <select className="form-select" value={row.item} onChange={e=>handleUpdateItemRow(idx, 'item', e.target.value)} required>
                      <option value="">-- Pilih Barang #{idx+1} --</option>
                      {vaultItemNames.map((name, i) => (
                        <option key={i} value={name}>{name}</option>
                      ))}
                      <option value="Other">+ Barang Lain / Custom...</option>
                    </select>
                  </div>

                  {row.item === 'Other' && (
                    <div style={{flex:2, minWidth:'160px'}}>
                      <input type="text" className="form-input" required value={row.customItem} onChange={e=>handleUpdateItemRow(idx, 'customItem', e.target.value)} placeholder="Nama barang custom..." />
                    </div>
                  )}

                  <div style={{width:'100px'}}>
                    <input type="number" min="1" className="form-input" required value={row.qty} onChange={e=>handleUpdateItemRow(idx, 'qty', e.target.value)} placeholder="Qty" />
                  </div>

                  {form.items.length > 1 && (
                    <button type="button" className="btn btn-danger btn-icon-only-table" onClick={() => handleRemoveItemRow(idx)} title="Hapus baris ini">✕</button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tujuan / Alasan Pengajuan (IC)</label>
            <input type="text" className="form-input" value={form.reason} onChange={e=>setForm({...form, reason:e.target.value})} placeholder="e.g. War lawan Vagos, Crafting amunisi 50 clip, Persiapan Heist..." />
          </div>

          <button type="submit" className="btn btn-primary btn-shimmer">Kirim Pengajuan Paket</button>
        </form>
      )}

      {/* Stats Cards */}
      <div className="club-intel-dashboard margin-bottom-16">
        <div className="glass-panel intel-card border-orange-left">
          <span className="intel-label">PENDING REQUESTS</span>
          <span className="intel-value text-orange">{pendingCount} PERMINTAAN</span>
        </div>
        <div className="glass-panel intel-card border-green-left">
          <span className="intel-label">TOTAL DISETUJUI</span>
          <span className="intel-value text-green">{approvedCount} REQUESTS</span>
        </div>
        <div className="glass-panel intel-card border-danger-left">
          <span className="intel-label">TOTAL DITOLAK</span>
          <span className="intel-value text-red">{rejectedCount} REQUESTS</span>
        </div>
      </div>

      {/* Filter Row */}
      <div className="search-filters-bar glass-panel margin-bottom-16">
        <div className="category-scroll-container">
          <button className={`category-btn ${filter === 'Pending' ? 'active' : ''}`} onClick={() => setFilter('Pending')}>
            ⏳ Pending ({pendingCount})
          </button>
          <button className={`category-btn ${filter === 'Approved' ? 'active' : ''}`} onClick={() => setFilter('Approved')}>
            ✓ Disetujui ({approvedCount})
          </button>
          <button className={`category-btn ${filter === 'Rejected' ? 'active' : ''}`} onClick={() => setFilter('Rejected')}>
            ✕ Ditolak ({rejectedCount})
          </button>
          <button className={`category-btn ${filter === 'All' ? 'active' : ''}`} onClick={() => setFilter('All')}>
            📋 Semua ({requests.length})
          </button>
        </div>
      </div>

      {/* Request Cards Grid */}
      <div className="approval-requests-grid">
        {filteredRequests.map(req => (
          <div key={req.id} className={`glass-panel approval-card type-${req.type.toLowerCase()} status-${req.status.toLowerCase()}`}>
            <div className="approval-card-header">
              <div className="approval-user-info">
                <div className="user-avatar-tiny">
                  <Icon name="skull" size={16} className="neon-text" />
                </div>
                <div>
                  <strong className="approval-username">{req.user}</strong>
                  <span className="approval-user-rank">{req.userRank || 'Member'}</span>
                </div>
              </div>
              <span className={`badge ${req.type === 'Deposit' ? 'badge-success' : 'badge-danger'}`}>
                {req.type === 'Deposit' ? '[+] SETOR (DP)' : '[-] AMBIL (WD)'}
              </span>
            </div>

            <div className="approval-card-body">
              <div style={{display:'flex', flexDirection:'column', gap:'6px', margin:'6px 0 10px'}}>
                {(req.itemList && req.itemList.length > 0 ? req.itemList : [{ name: req.item, qty: req.qty }]).map((it, idx) => (
                  <div key={idx} className="approval-item-row">
                    <span className="item-qty-badge font-mono">{it.qty.toLocaleString('id-ID')}x</span>
                    <span className="item-name-heading">{it.name}</span>
                    <span className="safe-pill font-mono">{req.safe}</span>
                  </div>
                ))}
              </div>

              {req.reason && (
                <p className="approval-reason font-mono">
                  <strong>Tujuan / Alasan:</strong> "{req.reason}"
                </p>
              )}

              <div className="approval-meta-footer">
                <span className="approval-timestamp font-mono">📅 {req.timestamp}</span>
                <span className={`badge ${req.status === 'Pending' ? 'badge-accent animate-pulse' : req.status === 'Approved' ? 'badge-success' : 'badge-danger'}`}>
                  {req.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="approval-card-actions">
              {req.status === 'Pending' ? (
                isAdmin ? (
                  <>
                    <button className="btn btn-danger btn-sm-action w-full" onClick={() => handleReject(req)}>
                      <Icon name="xCircle" size={14} /> Tolak
                    </button>
                    <button className="btn btn-primary btn-sm-action btn-shimmer w-full" onClick={() => handleApprove(req)}>
                      <Icon name="checkCircle" size={14} /> Setujui & Update Brankas
                    </button>
                  </>
                ) : (
                  <span className="text-xs text-muted font-mono" style={{margin:'auto'}}>Hanya Admin/Officer yang dapat memproses</span>
                )
              ) : (
                isAdmin && (
                  <button className="btn btn-secondary text-muted btn-icon-only-table" style={{marginLeft:'auto'}} onClick={() => handleDeleteRequest(req.id)}>
                    <Icon name="trash" size={14} />
                  </button>
                )
              )}
            </div>
          </div>
        ))}

        {filteredRequests.length === 0 && (
          <p className="no-data-text">Tidak ada data pengajuan dalam kategori ini.</p>
        )}
      </div>
    </div>
  );
}

// ==========================================
// BRANKAS LEDGER TAB COMPONENT (SAFE REFRACTOR)
// ==========================================
function BrankasTab({ vault, setVault, saveLocal, isAdmin, logs, addLog, exportBackup, importBackup, financeLogs, setFinanceLogs, requests, setRequests, showConfirm, showToast, handleExportPDF }) {
  const [activeSafe, setActiveSafe] = useState('Boss Safe'); // 'Boss Safe', 'Shared Safe', 'YMC-Finance'
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showOnlyDiscrepancies, setShowOnlyDiscrepancies] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'grid' or 'table'

  // Quick transaction logger state
  const [selectedItemName, setSelectedItemName] = useState('');
  const [transType, setTransType] = useState('Deposit');
  const [transQty, setTransQty] = useState('');
  const [transUser, setTransUser] = useState('');
  const [transMode, setTransMode] = useState('Request'); // 'Request' (Approval) or 'Direct'
  const [transReason, setTransReason] = useState('');

  // Edit stock modal state
  const [editingItem, setEditingItem] = useState(null);
  const [editStokSistem, setEditStokSistem] = useState('');
  const [editBrankasFisik, setEditBrankasFisik] = useState('');

  // Add Item State
  const [showAddItemForm, setShowAddItemForm] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemStokSistem, setNewItemStokSistem] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Crafting');

  // Finance Journal input state
  const [showFinanceForm, setShowFinanceForm] = useState(false);
  const [finType, setFinType] = useState('Income'); // Income, Expense
  const [finAmount, setFinAmount] = useState('');
  const [finDesc, setFinDesc] = useState('');
  const [finDate, setFinDate] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  });

  const getCalculatedData = (item) => {
    const selisih = item.stokSistem - item.brankas;
    return { stokAkhir: item.stokSistem, selisih };
  };
  const handleLogTransaction = (e) => {
    e.preventDefault();
    if (!selectedItemName || !transQty || parseInt(transQty) <= 0 || !transUser) {
      if (showToast) showToast("Lengkapi seluruh form transaksi.", "warning");
      else alert("Lengkapi seluruh form transaksi.");
      return;
    }

    const qty = parseInt(transQty);

    if (transMode === 'Request') {
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      const newReq = {
        id: 'req-' + Date.now(),
        user: transUser,
        userRank: 'Member',
        item: selectedItemName,
        type: transType,
        qty: qty,
        safe: activeSafe,
        reason: transReason || 'Pengajuan persediaan brankas harian',
        timestamp: dateStr,
        status: 'Pending'
      };

      const updatedRequests = [newReq, ...(requests || [])];
      setRequests(updatedRequests);
      saveLocal('ymc_requests', updatedRequests);
      addLog(transUser, `Mengajukan permintaan ${transType.toUpperCase()} ${qty.toLocaleString('id-ID')}x ${selectedItemName} pada ${activeSafe}`);

      setTransQty('');
      setTransReason('');
      alert("📩 Pengajuan DP/WD berhasil dikirim ke Approval Center! Menunggu persetujuan Admin/Officer.");
      return;
    }

    const updatedVault = vault.map(item => {
      if (item.name === selectedItemName) {
        let newStokSistem = item.stokSistem;
        let newBrankas = item.brankas;
        
        if (transType === 'Deposit') {
          newStokSistem += qty;
          newBrankas += qty;
        } else {
          newStokSistem = Math.max(0, newStokSistem - qty);
          newBrankas = Math.max(0, newBrankas - qty);
        }

        return {
          ...item,
          stokSistem: newStokSistem,
          brankas: newBrankas
        };
      }
      return item;
    });

    setVault(updatedVault);
    saveLocal('ymc_vault', updatedVault);
    
    addLog(transUser, `Melakukan ${transType.toUpperCase()} ${qty.toLocaleString('id-ID')}x ${selectedItemName} pada ${activeSafe}`);
    
    setTransQty('');
    setTransReason('');
    if (showToast) showToast("Transaksi berhasil dicatat!", "success");
    else alert("Transaksi brankas langsung berhasil dicatat ke Ledger!");
  };

  const handleEditStockSubmit = (e) => {
    e.preventDefault();
    if (!editingItem) return;
    
    if (editStokSistem === '' || editBrankasFisik === '') {
      if (showToast) showToast("Stok Sistem dan Brankas Fisik tidak boleh kosong", "warning");
      else alert("Stok Sistem dan Brankas Fisik tidak boleh kosong");
      return;
    }

    const updatedVault = vault.map(item => {
      if (item.name === editingItem.name) {
        return {
          ...item,
          stokSistem: parseInt(editStokSistem) || 0,
          brankas: parseInt(editBrankasFisik) || 0
        };
      }
      return item;
    });

    setVault(updatedVault);
    saveLocal('ymc_vault', updatedVault);
    addLog('Admin', `Mengedit stock ${editingItem.name}: Stok Sistem menjadi ${editStokSistem}, Brankas Fisik menjadi ${editBrankasFisik}`);
    setEditingItem(null);
  };

  const handleReconcileItem = (itemName) => {
    const updatedVault = vault.map(item => {
      if (item.name === itemName) {
        return {
          ...item,
          brankas: item.stokSistem
        };
      }
      return item;
    });
    setVault(updatedVault);
    saveLocal('ymc_vault', updatedVault);
    addLog('Admin', `Melakukan rekonsiliasi selisih barang: ${itemName}`);
  };

  const handleReconcileAll = () => {
    showConfirm('Reconcile All', `Samakan seluruh data Brankas (Fisik) dengan Stok Sistem untuk ${activeSafe}? Selisih akan ter-reset menjadi 0.`, () => {
      const updatedVault = vault.map(item => {
        if (item.safe === activeSafe) {
          return {
            ...item,
            brankas: item.stokSistem
          };
        }
        return item;
      });
      setVault(updatedVault);
      saveLocal('ymc_vault', updatedVault);
      addLog('Admin', `Melakukan rekonsiliasi MASSAL brankas: ${activeSafe}`);
      if (showToast) showToast("Seluruh selisih telah dikosongkan.", "info");
      else alert("Seluruh selisih telah dikosongkan.");
    }, 'info');
  };

  const handleResetSafe = () => {
    showConfirm('Reset Safe', `PERINGATAN: Tindakan ini akan mengembalikan data ${activeSafe} ke stok default kota! Semua data kustom akan terhapus. Lanjutkan?`, () => {
      const updatedVault = vault.map(item => {
        const defaultItem = INITIAL_VAULT.find(d => d.name === item.name);
        if (defaultItem && defaultItem.safe === activeSafe) {
          return defaultItem;
        }
        return item;
      });
      setVault(updatedVault);
      saveLocal('ymc_vault', updatedVault);
      addLog('Admin', `Melakukan RESET seluruh data brankas: ${activeSafe}`);
    }, 'danger');
  };

  const handleAddItemSubmit = (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    if (vault.some(item => item.name.toLowerCase() === newItemName.trim().toLowerCase())) {
      alert("Barang ini sudah ada dalam database!");
      return;
    }

    const initialQty = parseInt(newItemStokSistem) || 0;
    const newItem = {
      name: newItemName.trim(),
      category: newItemCategory,
      safe: activeSafe,
      stokSistem: initialQty,
      brankas: initialQty
    };

    const updatedVault = [...vault, newItem];
    setVault(updatedVault);
    saveLocal('ymc_vault', updatedVault);
    addLog('Admin', `Menambahkan barang baru ke ${activeSafe}: ${newItemName} (${newItemCategory})`);

    setNewItemName('');
    setNewItemStokSistem('');
    setShowAddItemForm(false);
  };

  const handleDeleteItem = (itemName) => {
    showConfirm('Hapus Barang', `Hapus barang "${itemName}" secara permanen dari brankas ${activeSafe}?`, () => {
      const updatedVault = vault.filter(item => item.name !== itemName);
      setVault(updatedVault);
      saveLocal('ymc_vault', updatedVault);
      addLog('Admin', `Menghapus barang "${itemName}" dari ${activeSafe}.`);
    }, 'danger');
  };

  const handleAddFinanceSubmit = (e) => {
    e.preventDefault();
    if (!finAmount || parseInt(finAmount) <= 0 || !finDesc) {
      if (showToast) showToast("Lengkapi seluruh form.", "warning");
      else alert("Lengkapi seluruh form.");
      return;
    }

    const amount = parseInt(finAmount);
    const newLog = {
      id: Date.now().toString(),
      date: finDate,
      amount,
      type: finType,
      desc: finDesc
    };

    const updated = [newLog, ...financeLogs];
    setFinanceLogs(updated);
    saveLocal('ymc_finance', updated);
    addLog('Treasurer', `Mencatat finansial [${finType.toUpperCase()}]: ${finDesc} senilai $${amount.toLocaleString()}`);

    setFinAmount('');
    setFinDesc('');
    setShowFinanceForm(false);
  };

  const handleDeleteFinance = (id, desc, amount) => {
    showConfirm('Hapus Transaksi', `Hapus transaksi "${desc}" senilai $${amount.toLocaleString()}?`, () => {
      const updated = financeLogs.filter(f => f.id !== id);
      setFinanceLogs(updated);
      saveLocal('ymc_finance', updated);
      addLog('Admin', `Menghapus transaksi finansial: ${desc}`);
    }, 'danger');
  };

  const handleCopyDiscord = () => {
    const safeItems = vault.filter(item => item.safe === activeSafe);
    const date = new Date();
    const dateStr = `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
    const timeStr = `${String(date.getHours()).padStart(2, '0')}.${String(date.getMinutes()).padStart(2, '0')}`;
    
    let text = `UPDATE ${dateStr} [${timeStr}]\n\n`;
    safeItems.forEach(item => {
      const formattedQty = item.brankas.toLocaleString('id-ID') + 'x';
      if (item.category === 'Finance') {
        text += `${item.name.toUpperCase()} : ${item.brankas.toLocaleString('id-ID')}\n`;
      } else {
        text += `${item.name} : ${formattedQty}\n`;
      }
    });

    navigator.clipboard.writeText(text).then(() => {
      alert(`Format laporan ${activeSafe} berhasil disalin ke clipboard! Silakan paste di Discord.`);
    }).catch(() => {
      alert("Gagal menyalin teks.");
    });
  };

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "No,Nama Barang,Kategori,Stok Akhir,Fisik Brankas,Selisih\n";

    vault.filter(i => i.safe === activeSafe).forEach((item, index) => {
      const { stokAkhir, selisih } = getCalculatedData(item);
      csvContent += `${index + 1},"${item.name}",${item.category},${stokAkhir},${item.brankas},${selisih}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", encodedUri);
    downloadAnchor.setAttribute("download", `ymc_vault_${activeSafe.replace(/\s+/g, '_')}_${Date.now()}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addLog(isAdmin ? 'Admin' : 'Sistem', 'Melakukan ekspor file laporan brankas ke format Excel/CSV.');
  };

  const getCategoryTagClass = (cat) => {
    switch (cat) {
      case 'Finance': return 'badge-success';
      case 'Weapons': return 'badge-danger';
      case 'Ammo': return 'badge-accent';
      case 'Contraband': return 'badge-primary';
      case 'Crafting': return 'badge-info';
      case 'Heist': return 'badge-danger';
      case 'Attachments': return 'badge-accent';
      default: return 'badge-muted';
    }
  };

  // Safe items filters
  const filteredVault = vault.filter(item => {
    if (item.safe !== activeSafe) return false;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    const selisih = item.stokSistem - item.brankas;
    const matchesDiscrepancy = !showOnlyDiscrepancies || selisih !== 0;
    return matchesSearch && matchesCategory && matchesDiscrepancy;
  });

  // Finance journal balances
  const initialFinanceBalance = 43795000;
  const currentFinanceBalance = financeLogs.reduce((acc, curr) => {
    return curr.type === 'Income' ? acc + curr.amount : acc - curr.amount;
  }, initialFinanceBalance);

  // Cash HUD Balances (Live calculated from vault items)
  const getMoneyItem = (name) => {
    const item = vault.find(i => i.name === name);
    return item ? { stokSistem: item.stokSistem, brankas: item.brankas } : { stokSistem: 0, brankas: 0 };
  };

  const uangMerah = getMoneyItem('Uang Merah');
  const uangHitam = getMoneyItem('Uang Hitam');
  const uangPutih = getMoneyItem('Uang Putih');

  const categories = [
    { id: 'All', label: 'Semua Barang' },
    { id: 'Crafting', label: 'Crafting / Mentah' },
    { id: 'Contraband', label: 'Drugs / Bisnis' },
    { id: 'Heist', label: 'Peralatan Heist' },
    { id: 'Attachments', label: 'Attachments' },
    { id: 'Ammo', label: 'Amunisi' },
    { id: 'Weapons', label: 'Senjata' },
    { id: 'Finance', label: 'Keuangan' }
  ];

  return (
    <div className="tab-brankas animate-fade-in">
      {/* HEADER SECTION */}
      <div className="section-header">
        <h2 className="neon-text">Secure Cartel Vault & Ledger</h2>
        <div className="action-buttons-row">
          {activeSafe !== 'YMC-Finance' && (
            <button className="btn btn-secondary text-orange" onClick={handleCopyDiscord}>
              <Icon name="fileText" size={16} /> Salin Format Discord
            </button>
          )}
          <button className="btn btn-secondary" onClick={exportBackup}>
            <Icon name="download" size={16} /> Backup JSON
          </button>
          {isAdmin && (
            <>
              <label className="btn btn-secondary cursor-pointer">
                <Icon name="upload" size={16} /> Import JSON
                <input type="file" style={{ display: 'none' }} accept=".json" onChange={importBackup} />
              </label>
              {activeSafe !== 'YMC-Finance' && (
                <>
                  <button className="btn btn-secondary text-orange" onClick={handleReconcileAll}>
                    <Icon name="sync" size={16} /> Reconcile
                  </button>
                  <button className="btn btn-danger" onClick={handleResetSafe}>
                    Reset Safe
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* SAFE SELECTION TABS ROW */}
      <div className="safe-tabs-row margin-bottom-16">
        <button className={`safe-tab-btn ${activeSafe === 'Boss Safe' ? 'active' : ''}`} onClick={() => { setActiveSafe('Boss Safe'); setCategoryFilter('All'); }}>
          👑 Boss Safe
        </button>
        <button className={`safe-tab-btn ${activeSafe === 'Shared Safe' ? 'active' : ''}`} onClick={() => { setActiveSafe('Shared Safe'); setCategoryFilter('All'); }}>
          🎒 Shared Safe
        </button>
        <button className={`safe-tab-btn ${activeSafe === 'YMC-Finance' ? 'active' : ''}`} onClick={() => { setActiveSafe('YMC-Finance'); setCategoryFilter('All'); }}>
          💵 YMC-Finance (Kas)
        </button>
      </div>

      {/* LIVE CASH VAULT HUD BALANCES */}
      {activeSafe !== 'YMC-Finance' && (
        <div className="vault-cash-hud animate-fade-in">
          <div className="glass-panel cash-card card-uang-merah">
            <div className="cash-card-header">
              <span className="cash-indicator red-glow-dot"></span>
              <span className="cash-title-hud">UANG MERAH (CLEAN)</span>
            </div>
            <div className="cash-card-body">
              <div className="cash-value-col">
                <span className="cash-label-hud">Ledger Calc:</span>
                <span className="cash-val-hud text-green">${uangMerah.stokSistem.toLocaleString()}</span>
              </div>
              <div className="cash-value-col border-dashed-left">
                <span className="cash-label-hud">Brankas Kota:</span>
                <span className="cash-val-hud text-orange">${uangMerah.brankas.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="glass-panel cash-card card-uang-hitam">
            <div className="cash-card-header">
              <span className="cash-indicator dark-glow-dot"></span>
              <span className="cash-title-hud">UANG HITAM (DIRTY)</span>
            </div>
            <div className="cash-card-body">
              <div className="cash-value-col">
                <span className="cash-label-hud">Ledger Calc:</span>
                <span className="cash-val-hud text-green">${uangHitam.stokSistem.toLocaleString()}</span>
              </div>
              <div className="cash-value-col border-dashed-left">
                <span className="cash-label-hud">Brankas Kota:</span>
                <span className="cash-val-hud text-orange">${uangHitam.brankas.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="glass-panel cash-card card-uang-putih">
            <div className="cash-card-header">
              <span className="cash-indicator light-glow-dot"></span>
              <span className="cash-title-hud">UANG PUTIH (LEGAL)</span>
            </div>
            <div className="cash-card-body">
              <div className="cash-value-col">
                <span className="cash-label-hud">Ledger Calc:</span>
                <span className="cash-val-hud text-green">${uangPutih.stokSistem.toLocaleString()}</span>
              </div>
              <div className="cash-value-col border-dashed-left">
                <span className="cash-label-hud">Brankas Kota:</span>
                <span className="cash-val-hud text-orange">${uangPutih.brankas.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CORE VIEW PORTS */}
      {activeSafe === 'YMC-Finance' ? (
        /* ======================================================== */
        /* YMC-FINANCE (CASH JOURNAL LOGS)                          */
        /* ======================================================== */
        <div className="finance-tab-wrapper animate-fade-in">
          <div className="club-intel-dashboard">
            <div className="glass-panel intel-card border-green-left">
              <span className="intel-label">TOTAL SALDO KAS YMC</span>
              <span className="intel-value text-green">${currentFinanceBalance.toLocaleString()}</span>
            </div>
            <div className="glass-panel intel-card">
              <span className="intel-label">MULAI PEMBUKUAN</span>
              <span className="intel-value font-mono text-orange">${initialFinanceBalance.toLocaleString()}</span>
            </div>
            <div className="glass-panel intel-card">
              <span className="intel-label">TOTAL TRANSAKSI</span>
              <span className="intel-value neon-text">{financeLogs.length} JURNAL</span>
            </div>
          </div>

          <div className="section-header margin-top-24">
            <h3 className="neon-text">Jurnal Transaksi Kas (#YMC-Finance)</h3>
            <button className="btn btn-primary" onClick={() => setShowFinanceForm(!showFinanceForm)}>
              <Icon name="plus" size={16} /> {showFinanceForm ? 'Tutup Form' : 'Catat Arus Kas Baru'}
            </button>
          </div>

          {showFinanceForm && (
            <form className="glass-panel-glow add-form form-premium animate-fade-in" onSubmit={handleAddFinanceSubmit}>
              <h3 className="neon-text">Input Mutasi Kas</h3>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Tipe Mutasi</label>
                  <select className="form-select" value={finType} onChange={(e) => setFinType(e.target.value)}>
                    <option value="Income">[+] Pemasukan / Penjualan</option>
                    <option value="Expense">[-] Pengeluaran / Pembelian</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Nominal Uang ($)</label>
                  <input type="number" className="form-input" required value={finAmount} onChange={(e) => setFinAmount(e.target.value)} placeholder="Masukkan nominal..." />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Tanggal Catat</label>
                  <input type="date" className="form-input" required value={finDate} onChange={(e) => setFinDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Deskripsi Transaksi</label>
                  <input type="text" className="form-input" required value={finDesc} onChange={(e) => setFinDesc(e.target.value)} placeholder="Misal: jeno cuci uang hitam ke merah..." />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-shimmer">Simpan Transaksi Kas</button>
            </form>
          )}

          <div className="brankas-finance-table-wrap">
            <table className="brankas-finance-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Jenis</th>
                  <th>Deskripsi Keterangan</th>
                  <th style={{textAlign:'right'}}>Nominal</th>
                  {isAdmin && <th style={{textAlign:'center'}}>Aksi</th>}
                </tr>
              </thead>
              <tbody>
                {financeLogs.map(item => (
                  <tr key={item.id} className={item.type === 'Income' ? 'fin-row-income' : 'fin-row-expense'}>
                    <td className="fin-cell-date">{item.date}</td>
                    <td>
                      <span className={`badge ${item.type === 'Income' ? 'badge-success' : 'badge-danger'}`}>
                        {item.type === 'Income' ? '↑ MASUK' : '↓ KELUAR'}
                      </span>
                    </td>
                    <td className="fin-cell-desc">{item.desc}</td>
                    <td className={`fin-cell-amount ${item.type === 'Income' ? 'text-green' : 'text-red'}`}>
                      {item.type === 'Income' ? '+' : '-'}${item.amount.toLocaleString()}
                    </td>
                    {isAdmin && (
                      <td style={{textAlign:'center'}}>
                        <button className="btn btn-danger btn-icon-only-table" title="Hapus" onClick={() => handleDeleteFinance(item.id, item.desc, item.amount)}>✕</button>
                      </td>
                    )}
                  </tr>
                ))}
                {financeLogs.length === 0 && (
                  <tr><td colSpan={isAdmin ? 5 : 4} className="no-data-text">Belum ada catatan transaksi kas.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* ======================================================== */
        /* ITEM INVENTORIES (BOSS SAFE & SHARED SAFE)                */
        /* ======================================================== */
        <div className="inventory-tab-wrapper animate-fade-in">
          {/* SEARCH & FILTERS ROW - Cleaned Up */}
          <div className="glass-panel animate-fade-in" style={{padding:'14px 18px', borderRadius:'14px', background:'rgba(14,15,26,0.8)', border:'1px solid rgba(255,255,255,0.06)', display:'flex', flexDirection:'column', gap:'12px'}}>
            {/* Row 1: Search + Discrepancy Toggle */}
            <div style={{display:'flex', alignItems:'center', gap:'12px', flexWrap:'wrap'}}>
              <div className="search-input-group" style={{flex:'1', minWidth:'200px', maxWidth:'380px'}}>
                <input 
                  type="text" 
                  placeholder={`Cari barang di ${activeSafe}...`} 
                  value={search} 
                  onChange={(e) => setSearch(e.target.value)} 
                  className="search-input" 
                />
              </div>
              <label style={{display:'flex', alignItems:'center', gap:'8px', cursor:'pointer', userSelect:'none', whiteSpace:'nowrap'}}>
                <input 
                  type="checkbox" 
                  checked={showOnlyDiscrepancies} 
                  onChange={(e) => setShowOnlyDiscrepancies(e.target.checked)}
                  style={{accentColor:'var(--danger)', width:'15px', height:'15px', cursor:'pointer'}}
                />
                <span style={{fontSize:'0.78rem', fontWeight:700, color:'var(--danger)', fontFamily:'var(--font-mono)'}}>⚠️ Selisih Saja</span>
              </label>
            </div>
            {/* Row 2: Category Filter Pills */}
            <div style={{display:'flex', gap:'6px', flexWrap:'wrap'}}>
              {categories.map(cat => (
                <button 
                  key={cat.id} 
                  className={`category-btn ${categoryFilter === cat.id ? 'active' : ''}`}
                  onClick={() => setCategoryFilter(cat.id)}
                  style={{fontSize:'0.7rem', padding:'5px 12px'}}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="brankas-main-layout margin-top-16">
            {/* ── INVENTORY TABLE & GRID ── */}
            <div className="glass-panel brankas-table-card">
              <div className="brankas-table-header">
                <div>
                  <span className="brankas-eyebrow">INVENTARIS AKTIF</span>
                  <h3 className="brankas-table-title">{activeSafe.toUpperCase()}</h3>
                </div>

                <div className="header-right-actions" style={{display:'flex',gap:'10px',alignItems:'center'}}>
                  <div className="view-mode-toggle">
                    <button className={`btn-view-toggle ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')}>
                      🔲 Grid
                    </button>
                    <button className={`btn-view-toggle ${viewMode === 'table' ? 'active' : ''}`} onClick={() => setViewMode('table')}>
                      📋 Tabel
                    </button>
                  </div>

                  {isAdmin && (
                    <button className="btn btn-primary" onClick={() => setShowAddItemForm(!showAddItemForm)}>
                      <Icon name="plus" size={14} /> Tambah Item
                    </button>
                  )}
                </div>
              </div>

              {showAddItemForm && (
                <form className="glass-panel add-item-inline-form animate-fade-in" onSubmit={handleAddItemSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Nama Barang</label>
                      <input type="text" className="form-input" required value={newItemName} onChange={(e) => setNewItemName(e.target.value)} placeholder="Nama barang..." />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Kategori</label>
                      <select className="form-select" value={newItemCategory} onChange={(e) => setNewItemCategory(e.target.value)}>
                        <option value="Crafting">Crafting / Mentah</option>
                        <option value="Contraband">Contraband / Drugs</option>
                        <option value="Weapons">Weapons / Senjata</option>
                        <option value="Ammo">Ammo / Amunisi</option>
                        <option value="Attachments">Attachments</option>
                        <option value="Heist">Peralatan Heist</option>
                        <option value="Finance">Keuangan</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Stok Awal</label>
                      <input type="number" className="form-input" value={newItemStokSistem} onChange={(e) => setNewItemStokSistem(e.target.value)} placeholder="0" />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-shimmer">Simpan Barang Baru</button>
                </form>
              )}

              {viewMode === 'grid' ? (
                <div className="brankas-inv-grid animate-fade-in">
                  {filteredVault.map(item => {
                    const { selisih } = getCalculatedData(item);
                    const isMoney = item.category === 'Finance';
                    const hasError = selisih !== 0;

                    return (
                      <div key={item.name} className={`glass-panel inv-tile-card ${hasError ? 'tile-has-error' : ''}`}>
                        <div className="inv-tile-header">
                          <span className={`badge ${getCategoryTagClass(item.category)}`}>{item.category}</span>
                          {hasError ? (
                            <span className="badge badge-danger font-mono font-bold animate-pulse">
                              SELISIH {selisih > 0 ? `+${selisih}` : selisih}
                            </span>
                          ) : (
                            <span className="badge badge-success font-mono">MATCH</span>
                          )}
                        </div>

                        <h4 className="inv-tile-title">{item.name}</h4>

                        <div className="inv-tile-stats-box">
                          <div className="tile-stat-col">
                            <span className="tile-stat-lbl">STOK SISTEM:</span>
                            <strong className="tile-stat-val text-green font-mono">
                              {isMoney ? `$${item.stokSistem.toLocaleString()}` : item.stokSistem.toLocaleString()}
                            </strong>
                          </div>
                          <div className="tile-stat-col border-dashed-left">
                            <span className="tile-stat-lbl">GAME BRANKAS:</span>
                            <strong className="tile-stat-val font-mono">
                              {isMoney ? `$${item.brankas.toLocaleString()}` : item.brankas.toLocaleString()}
                            </strong>
                          </div>
                        </div>

                        <div className="inv-tile-actions">
                          <button 
                            className="btn btn-secondary btn-sm-action w-full"
                            onClick={() => { setSelectedItemName(item.name); }}
                          >
                            ⚡ Pilih Item
                          </button>
                          {isAdmin && (
                            <div className="cell-actions-admin">
                              <button className="btn btn-secondary btn-icon-only-table" title="Edit" onClick={() => { setEditingItem(item); setEditStokSistem(item.stokSistem); setEditBrankasFisik(item.brankas); }}>✎</button>
                              {hasError && <button className="btn btn-secondary btn-icon-only-table text-green" title="Reconcile" onClick={() => handleReconcileItem(item.name)}>✓</button>}
                              <button className="btn btn-danger btn-icon-only-table" title="Hapus" onClick={() => handleDeleteItem(item.name)}>✕</button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {filteredVault.length === 0 && (
                    <p className="no-data-text w-full text-center">Tidak ada barang terdaftar yang sesuai kriteria filter.</p>
                  )}
                </div>
              ) : (
                <div className="brankas-inventory-scroll animate-fade-in">
                <table className="brankas-inv-table">
                  <thead>
                    <tr>
                      <th style={{width:'40px'}}>#</th>
                      <th>Nama Barang</th>
                      <th>Kategori</th>
                      <th style={{textAlign:'right'}}>Stok Sistem</th>
                      <th style={{textAlign:'right'}}>Brankas (Game)</th>
                      <th style={{textAlign:'center'}}>Selisih</th>
                      {isAdmin && <th style={{textAlign:'center'}}>Aksi</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVault.map((item, index) => {
                      const { selisih } = getCalculatedData(item);
                      const isMoney = item.category === 'Finance';
                      const hasError = selisih !== 0;
                      return (
                        <tr key={item.name} className={hasError ? 'inv-row-error' : ''}>
                          <td className="inv-cell-num">{index + 1}</td>
                          <td className="inv-cell-name">{item.name}</td>
                          <td>
                            <span className={`badge ${getCategoryTagClass(item.category)}`}>{item.category}</span>
                          </td>
                          <td className="inv-cell-num text-green">
                            {isMoney ? `$${item.stokSistem.toLocaleString()}` : item.stokSistem.toLocaleString()}
                          </td>
                          <td className="inv-cell-num">
                            {isMoney ? `$${item.brankas.toLocaleString()}` : item.brankas.toLocaleString()}
                          </td>
                          <td style={{textAlign:'center'}}>
                            {hasError ? (
                              <span className="badge badge-danger" style={{fontFamily:'var(--font-mono)',fontWeight:800}}>
                                {selisih > 0 ? `+${selisih}` : selisih}
                              </span>
                            ) : (
                              <span className="badge badge-success" style={{fontFamily:'var(--font-mono)'}}>✓ OK</span>
                            )}
                          </td>
                          {isAdmin && (
                            <td style={{textAlign:'center'}}>
                              <div className="cell-actions-admin">
                                <button className="btn btn-secondary btn-icon-only-table" title="Edit" onClick={() => { setEditingItem(item); setEditStokSistem(item.stokSistem); setEditBrankasFisik(item.brankas); }}>✎</button>
                                {hasError && <button className="btn btn-secondary btn-icon-only-table" style={{color:'var(--success)'}} title="Reconcile" onClick={() => handleReconcileItem(item.name)}>✓</button>}
                                <button className="btn btn-danger btn-icon-only-table" title="Hapus" onClick={() => handleDeleteItem(item.name)}>✕</button>
                              </div>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                    {filteredVault.length === 0 && (
                      <tr><td colSpan={isAdmin ? 7 : 6} className="no-data-text">Tidak ada barang sesuai filter.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

            {/* ── SIDEBAR: Logger + Alert ── */}
            <div className="brankas-sidebar">
              {/* Quick DP/WD Logger */}
              <div className="quick-logger-card">
                <h3>[ QUICK DP / WD ]</h3>
                <p className="quick-logger-desc">Catat setor atau ambil barang brankas.</p>
                <form onSubmit={handleLogTransaction}>
                  <div className="form-group">
                    <label className="form-label">Mode Transaksi</label>
                    <div className="radio-buttons-row">
                      <label className={`radio-btn-label ${transMode === 'Request' ? 'active-dep' : ''}`}>
                        <input type="radio" value="Request" checked={transMode === 'Request'} onChange={(e) => setTransMode(e.target.value)} />
                        📩 Ajukan Approval
                      </label>
                      <label className={`radio-btn-label ${transMode === 'Direct' ? 'active-wd' : ''}`}>
                        <input type="radio" value="Direct" checked={transMode === 'Direct'} onChange={(e) => setTransMode(e.target.value)} />
                        ⚡ Direct Catat
                      </label>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Pilih Barang ({activeSafe})</label>
                    <select 
                      className="form-select select-dark" 
                      value={selectedItemName} 
                      onChange={(e) => setSelectedItemName(e.target.value)}
                      required
                    >
                      <option value="">-- Pilih Barang --</option>
                      {vault
                        .filter(item => item.safe === activeSafe)
                        .map(item => (
                          <option key={item.name} value={item.name}>{item.name}</option>
                        ))
                      }
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Aksi</label>
                      <div className="radio-buttons-row">
                        <label className={`radio-btn-label ${transType === 'Deposit' ? 'active-dep' : ''}`}>
                          <input type="radio" value="Deposit" checked={transType === 'Deposit'} onChange={(e) => setTransType(e.target.value)} />
                          [+] Setor (DP)
                        </label>
                        <label className={`radio-btn-label ${transType === 'Withdraw' ? 'active-wd' : ''}`}>
                          <input type="radio" value="Withdraw" checked={transType === 'Withdraw'} onChange={(e) => setTransType(e.target.value)} />
                          [-] Ambil (WD)
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Jumlah / Qty</label>
                      <input 
                        type="number" 
                        className="form-input" 
                        required 
                        min="1"
                        value={transQty} 
                        placeholder="Jumlah..."
                        onChange={(e) => setTransQty(e.target.value)} 
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Nama Member (IC)</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        required 
                        value={transUser} 
                        placeholder="Nama IC..."
                        onChange={(e) => setTransUser(e.target.value)} 
                      />
                    </div>
                  </div>

                  {transMode === 'Request' && (
                    <div className="form-group">
                      <label className="form-label">Tujuan / Alasan Pengajuan</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        value={transReason} 
                        placeholder="Misal: Persiapan patroli / war..."
                        onChange={(e) => setTransReason(e.target.value)} 
                      />
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary btn-submit-trans btn-shimmer w-full">
                    {transMode === 'Request' ? 'Kirim Pengajuan Approval' : 'Catat Langsung ke Ledger'}
                  </button>
                </form>
              </div>

              {/* AUTOMATED LOSS ALERT SYSTEM */}
              <div className="glass-panel loss-alert-card border-red-top margin-top-16">
                <h3 className="neon-text text-red">[ AUTOMATED ALERT SYSTEM ]</h3>
                <span className="alert-subtitle font-mono">STATUS KEAUDITAN BRANKAS</span>
                
                <div className="alert-card-body margin-top-12">
                  {vault.filter(item => item.safe === activeSafe && item.stokSistem !== item.brankas).length > 0 ? (
                    <>
                      <div className="alert-badge badge-danger animate-pulse">
                        ⚠️ TOTAL SELISIH ASET DETECTED
                      </div>
                      <p className="alert-text margin-top-8">
                        Deteksi kehilangan atau ketidakseimbangan barang antara pembukuan website dengan isi fisik brankas di kota:
                      </p>
                      <div className="scrolling-alerts-box custom-ledger-scrollbar">
                        {vault
                          .filter(item => item.safe === activeSafe && item.stokSistem !== item.brankas)
                          .map(item => {
                            const diff = item.stokSistem - item.brankas;
                            return (
                              <div key={item.name} className="alert-item-mismatch">
                                <span>{item.name}</span>
                                <strong className="text-red font-mono">{diff > 0 ? `Kurang ${diff}x` : `Lebih ${Math.abs(diff)}x`}</strong>
                              </div>
                            );
                          })
                        }
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="alert-badge badge-success">
                        ✅ KEAUDITAN SEIMBANG (100% OK)
                      </div>
                      <p className="alert-text text-muted margin-top-8">
                        Seluruh isi fisik brankas in-game di kota cocok dengan pembukuan website. Tidak ada indikasi kehilangan barang.
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* TERMINAL AUDIT LOGS VIEW */}
              <div className="glass-panel logs-panel-terminal margin-top-16">
                <h3 className="neon-text">[ TRANSACTION LOGS TERMINAL ]</h3>
                <div className="logs-container-terminal custom-ledger-scrollbar">
                  {logs
                    .filter(log => log.text.includes(activeSafe) || log.text.includes("brankas"))
                    .map(log => (
                      <div key={log.id} className="log-entry-terminal">
                        <span className="log-time-term">[{log.timestamp}]</span>
                        <span className="log-sym-term"> &gt;&gt;</span>
                        <span className="log-user-term"> {log.user.toUpperCase()}</span>:
                        <span className="log-text-term"> {log.text}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL DIALOG */}
      {editingItem && (
        <div className="modal-overlay">
          <form className="modal-content glass-panel-glow" onSubmit={handleEditStockSubmit}>
            <h3 className="neon-text">Edit Nilai Barang: {editingItem.name}</h3>
            <div className="form-group">
              <label className="form-label">Stok Sistem (Ledger)</label>
              <input type="number" className="form-input" required value={editStokSistem} onChange={(e) => setEditStokSistem(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Brankas Aktual (Fisik Game)</label>
              <input type="number" className="form-input" required value={editBrankasFisik} onChange={(e) => setEditBrankasFisik(e.target.value)} />
            </div>
            <div className="modal-buttons">
              <button type="button" className="btn btn-secondary" onClick={() => setEditingItem(null)}>Batal</button>
              <button type="submit" className="btn btn-primary btn-shimmer">Simpan Perubahan</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
function MembersTab({ roster, logs, sales }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDossierMember, setSelectedDossierMember] = useState(null);

  const filteredMembers = roster.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.rank.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="tab-members animate-fade-in">
      <div className="section-header">
        <h2 className="neon-text">Daftar Audit Member YMC</h2>
        <div className="search-bar-wrapper" style={{ maxWidth: '300px' }}>
          <Icon name="search" size={16} className="search-icon" />
          <input 
            type="text" 
            className="form-input search-input" 
            placeholder="Cari nama member..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
          />
        </div>
      </div>

      <p className="tab-description text-center" style={{ marginBottom: '24px' }}>
        Pilih nama anggota di bawah untuk melihat rincian riwayat data IC, rekapitulasi setoran ke brankas, dan slip gaji mingguan mereka.
      </p>

      <div className="roster-grid">
        {filteredMembers.map(member => (
          <div 
            key={member.id} 
            className="member-card glass-panel clickable-card glow-slate"
            onClick={() => setSelectedDossierMember(member)}
          >
            <div className="card-diagonal-accent"></div>
            <div className="member-badge-avatar">
              <Icon name="skull" size={44} className="member-avatar-skull" />
            </div>
            <div className="member-info">
              <h4 className="member-name">{member.name}</h4>
              <span className="member-rank-label">{member.rank}</span>
              <div className="dossier-hint font-mono">[ KLIK UNTUK LIHAT DATA & GAJI ]</div>
            </div>
          </div>
        ))}
        {filteredMembers.length === 0 && (
          <p className="no-data-text">Tidak ada anggota yang ditemukan.</p>
        )}
      </div>

      {selectedDossierMember && (
        <MemberDossierModal 
          member={selectedDossierMember} 
          onClose={() => setSelectedDossierMember(null)}
          logs={logs}
          sales={sales}
        />
      )}
    </div>
  );
}
