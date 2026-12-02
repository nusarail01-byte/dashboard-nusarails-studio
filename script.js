const STORAGE_KEY = 'SIMKOM_DATA_V1';
const GOOGLE_SHEET_API_URL = 'https://script.google.com/macros/s/AKfycbxvROkx2fbDRFQH5AiECDBMmZZW0bWljlIxz1MXz-YusHKerV5xvoG6pwzbTBM2GhDp/exec';

// Data awal final sesuai konfigurasi terakhir
function getDefaultData() {
  const defaultSettings = {
    name: 'NUSANTARA RAILWAYS STUDIO',
    subtitle: 'NOTA DINAS INTERNAL',
    address: 'Jl. Bekasi Timur II No. 4 8, RT 2/RW 4, Rw. Bunga, Kec. Jatinegara, Kota Jakarta Timur, DKI Jakarta, 13350',
    email: 'nusarail.studio@gmail.com',
    phone: '0858-1026-5020',
    city: 'Jakarta',
    logoMode: 'default', // 'default' | 'custom' | 'none'
    logoDataUrl: '',
    logoSize: 64,
    sig1Prefix: 'Mengetahui',
    sig1Role: 'Direktur Utama',
    ketua: 'wowpanji',
    sig2Prefix: 'Dibuat oleh,',
    sig2Role: 'Head Division',
    sekretaris: 'dmy3003',
    letterFont: "'Times New Roman', Times, serif",
    letterFontSize: '9.0',
    code: 'NR',
    year: '2026',
  };

  // Contoh 1 surat yang sudah diterbitkan + 9 slot nomor surat belum digunakan (001 - 010)
  const sampleSurat1 = {
    slotUrut: '001',
    nomorLengkap: '001/SKET/NR/XI/2026',
    type: 'SKET',
    typeLabel: 'Surat Keterangan',
    city: 'Jakarta',
    date: '2026-11-30',
    recipientSummary: 'DmyGanz — Keterangan Keaktifan Anggota',
    fields: {
      nama: 'DmyGanz05 / dmy3003',
      nip: '5211',
      jabatan: 'Head Division',
      keperluan: 'Reformasi',
    },
  };

  const suratSlots = [
    {
      urut: '001',
      status: 'Sudah Digunakan',
      nomorLengkap: sampleSurat1.nomorLengkap,
      jenis: sampleSurat1.typeLabel,
      perihal: sampleSurat1.recipientSummary,
      tanggal: sampleSurat1.date,
      letterData: sampleSurat1,
    },
  ];

  // Tambah slot 002 sampai 010 berstatus Belum Digunakan
  for (let i = 2; i <= 10; i++) {
    suratSlots.push({
      urut: String(i).padStart(3, '0'),
      status: 'Belum Digunakan',
      nomorLengkap: '',
      jenis: '',
      perihal: '',
      tanggal: '',
      letterData: null,
    });
  }

  return {
    settings: defaultSettings,
    keuangan: [
      { id: 'fin-1', date: '2026-11-01', type: 'Pemasukan', category: 'Donasi/Sponsor', desc: 'Sponsor keraton project', amount: 3500000 },
    ],
    kinerja: [
      { id: 'perf-1', name: 'Faris', role: 'Divisi Sdm', period: 'November 2026', disiplin: 92, kontribusi: 90, kerjasama: 88, avg: 90.0, predikat: 'Sangat Baik', notes: 'Sangat inisiatif mengelola administrasi sdm' },
    ],
    kehadiran: [
      { id: 'att-1', date: '2026-11-14', event: 'Rapat Koordinasi Akhir Tahun', name: 'Panji', status: 'Hadir', notes: 'Pimpinan rapat' },
    ],
    cuti: [
      { id: 'lv-1', name: 'Edgarpospcibatu', divisi: 'Divisi Humas', type: 'Izin Acara Keluarga', start: '2026-11-20', end: '2026-11-22', reason: 'Jadi monyet di cibatu', status: 'Menunggu' },
    ],
    pegawai: getDefaultPegawaiList(),
    suratSlots: suratSlots,
    verTembusan: [
      { id: 'cc-1', jabatan: 'OWNER & FOUNDER', nama: 'anehaneh / stormspirit0306' },
      { id: 'cc-2', jabatan: 'DIREKTUR', nama: 'faris / ontaterbang' },
    ],
  };
}

function getDefaultPegawaiList() {
  return [
    { id: 'emp-1', nama: 'anehaneh / stormspirit0306', nip: '5203', divisi: 'Executive Board', jabatan: 'OWNER & FOUNDER', grade: 16, statusKinerja: '' },
    { id: 'emp-2', nama: 'Laquinz. / dwi411', nip: '5204', divisi: 'Board of Directors', jabatan: 'DIREKTUR', grade: 14, statusKinerja: '' },
    { id: 'emp-3', nama: 'oban_oban / caguryahayu', nip: '5205', divisi: 'Board of Directors', jabatan: 'DIREKTUR', grade: 14, statusKinerja: '' },
    { id: 'emp-4', nama: 'hzidab / zaidBabi16789', nip: '5206', divisi: 'Board of Directors', jabatan: 'DIREKTUR', grade: 14, statusKinerja: '' },
    { id: 'emp-5', nama: 'm_formii / mii_coner', nip: '5207', divisi: 'Board of Directors', jabatan: 'DIREKTUR', grade: 14, statusKinerja: '' },
    { id: 'emp-6', nama: 'farizzzs_. / onta_tobang', nip: '5208', divisi: 'Board of Directors', jabatan: 'DIREKTUR', grade: 14, statusKinerja: '' },
    { id: 'emp-7', nama: 'utsansxdiesel / SORB_NOEL', nip: '5209', divisi: 'Board of Directors', jabatan: 'DIREKTUR', grade: 14, statusKinerja: '' },
    { id: 'emp-8', nama: 'dmy3003 / DmyGanz05', nip: '5210', divisi: 'Division of Administration & Operation', jabatan: 'HEAD DIVISION', grade: 13, statusKinerja: '' },
    { id: 'emp-9', nama: 'arlechionne243 / KaptenSundigePC2008', nip: '5211', divisi: 'Division of Public Relations', jabatan: 'HEAD DIVISION', grade: 13, statusKinerja: '' },
    { id: 'emp-10', nama: 'lutfiramd / Ltufira', nip: '5212', divisi: 'Division of Media & Content Creator', jabatan: 'HEAD DIVISION', grade: 13, statusKinerja: '' },
    { id: 'emp-11', nama: 'dinnn.rill / raptors_890', nip: '5213', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-12', nama: 'arzunayoikosen / juntemanmu', nip: '5214', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-13', nama: 'claireesthy', nip: '5215', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-14', nama: 'aahashi / AaHaShi', nip: '5216', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-15', nama: 'arc55ww / arc55ww', nip: '5217', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-16', nama: 'ladiexx / creziwow', nip: '5218', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-17', nama: 'freddy_fur35 / Freddy_furstaph', nip: '5219', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-18', nama: 'leonardocompany / LeonardoCompany', nip: '5220', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-19', nama: 'onlydhann._fy / Dhann', nip: '5221', divisi: 'Division of Engineering', jabatan: 'DEVELOPER', grade: 11, statusKinerja: '' },
    { id: 'emp-20', nama: 'justkelepon / Spookz_VTR', nip: '5222', divisi: 'Division of Operations', jabatan: 'STAFF', grade: 8, statusKinerja: '' },
    { id: 'emp-21', nama: 'arpan_21 / TeknisiPi', nip: '5223', divisi: 'Division of Operations', jabatan: 'STAFF', grade: 8, statusKinerja: '' },
    { id: 'emp-22', nama: 'aseppgaming. / mallyya5476', nip: '5224', divisi: 'Division of Operations', jabatan: 'STAFF', grade: 8, statusKinerja: '' },
    { id: 'emp-23', nama: 'ini_bras / Nemurenai25ji', nip: '5225', divisi: 'Division of Operations', jabatan: 'STAFF', grade: 8, statusKinerja: '' },
    { id: 'emp-24', nama: 'baraaaloverblx / barzz_project', nip: '5226', divisi: 'Division of Operations', jabatan: 'STAFF', grade: 7, statusKinerja: 'SP 2' },
    { id: 'emp-25', nama: 'hasan_gaming123 / T1pen_123', nip: '5227', divisi: 'Division of Operations', jabatan: 'STAFF', grade: 7, statusKinerja: '' },
    { id: 'emp-26', nama: 'kaaaaaayyyyyy / Auraa1312', nip: '5229', divisi: 'Division of Operations', jabatan: 'STAFF', grade: 7, statusKinerja: '' },
    { id: 'emp-27', nama: 'edgarnanda / labberi', nip: '5231', divisi: 'Division of Operations', jabatan: 'STAFF', grade: 7, statusKinerja: '' },
    { id: 'emp-28', nama: 'PADLY14 / dliiwell', nip: '5232', divisi: 'General Internship', jabatan: 'MAGANG', grade: 6, statusKinerja: '' },
    { id: 'emp-29', nama: 'dippttt / dypss.', nip: '5233', divisi: 'General Internship', jabatan: 'MAGANG', grade: 6, statusKinerja: '' },
    { id: 'emp-30', nama: 'palap_2001 / dugonglepasd9', nip: '5234', divisi: 'General Internship', jabatan: 'MAGANG', grade: 6, statusKinerja: '' },
    { id: 'emp-31', nama: 'AkuOrang2131 / risyadavicennn22', nip: '5235', divisi: 'General Internship', jabatan: 'MAGANG', grade: 6, statusKinerja: '' },
  ];
}

// State Global Aplikasi
let appState = loadAppState();
let currentNomorFilter = 'Semua';
let activeModalLetter = null;
let tempLogoState = {
  mode: appState.settings.logoMode || 'default',
  dataUrl: appState.settings.logoDataUrl || '',
  size: Number(appState.settings.logoSize) || 64,
};
let recentlyMovedEmpId = null;
let selectedPegawaiIdForLetter = '';
let verTembusanList = Array.isArray(appState.verTembusan) ? appState.verTembusan : [];

const JABATAN_HIERARCHY = {
  'OWNER & FOUNDER': { rank: 6, defaultGrade: 16 },
  'DIREKTUR': { rank: 5, defaultGrade: 14 },
  'HEAD DIVISION': { rank: 4, defaultGrade: 13 },
  'DEVELOPER': { rank: 3, defaultGrade: 11 },
  'STAFF': { rank: 2, defaultGrade: 8 },
  'MAGANG': { rank: 1, defaultGrade: 6 },
};

function normalizeJabatanLabel(raw) {
  const up = String(raw || '').trim().toUpperCase();
  if (up === 'OWNER & FOUNDER') return 'OWNER & FOUNDER';
  if (up === 'DIREKTUR') return 'DIREKTUR';
  if (up === 'HEAD STAFF' || up === 'HEAD DIVISION') return 'HEAD DIVISION';
  if (up === 'DEVELOPER') return 'DEVELOPER';
  if (up === 'STAFF PELAKSANA' || up === 'STAFF') return 'STAFF';
  if (up === 'STAFF MAGANG' || up === 'MAGANG') return 'MAGANG';
  return up || 'STAFF';
}

function sortPegawaiList() {
  if (!Array.isArray(appState.pegawai)) return;
  appState.pegawai.sort((a, b) => {
    const gradeDiff = (Number(b.grade) || 0) - (Number(a.grade) || 0);
    if (gradeDiff !== 0) return gradeDiff;

    const rankA = JABATAN_HIERARCHY[normalizeJabatanLabel(a.jabatan)]?.rank || 0;
    const rankB = JABATAN_HIERARCHY[normalizeJabatanLabel(b.jabatan)]?.rank || 0;
    if (rankB !== rankA) return rankB - rankA;

    return String(a.nip).localeCompare(String(b.nip), undefined, { numeric: true });
  });
}

function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const def = getDefaultData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(def));
      return def;
    }
    const parsed = JSON.parse(raw);
    const def = getDefaultData();
    if (!parsed.settings) parsed.settings = def.settings;
    if (!parsed.settings.logoSize) parsed.settings.logoSize = 64;
    if (!Array.isArray(parsed.keuangan)) parsed.keuangan = [];
    if (!Array.isArray(parsed.kinerja)) parsed.kinerja = [];
    if (!Array.isArray(parsed.kehadiran)) parsed.kehadiran = [];
    if (!Array.isArray(parsed.cuti)) parsed.cuti = [];
    if (!Array.isArray(parsed.suratSlots) || parsed.suratSlots.length === 0) {
      parsed.suratSlots = def.suratSlots;
    }
    if (!Array.isArray(parsed.verTembusan)) {
      parsed.verTembusan = def.verTembusan;
    }
    if (!Array.isArray(parsed.pegawai) || parsed.pegawai.length === 0) {
      parsed.pegawai = getDefaultPegawaiList();
    } else {
      parsed.pegawai = parsed.pegawai.map((p) => ({
        ...p,
        divisi: p.divisi !== undefined ? p.divisi : 'General Division',
        jabatan: normalizeJabatanLabel(p.jabatan),
      }));
    }
    return parsed;
  } catch (e) {
    return getDefaultData();
  }
}

function saveAppState() {
  try {
    appState.verTembusan = verTembusanList;
    const jsonString = JSON.stringify(appState);
    
    // 1. Simpan ke lokal agar cepat
    localStorage.setItem(STORAGE_KEY, jsonString);

    // 2. Kirim ke Google Sheets di latar belakang
    if (GOOGLE_SHEET_API_URL && GOOGLE_SHEET_API_URL.startsWith('http')) {
      fetch(GOOGLE_SHEET_API_URL, {
        method: 'POST',
        mode: 'no-cors', // Menghindari blokir CORS browser
        headers: { 'Content-Type': 'text/plain' },
        body: jsonString,
      }).catch((err) => console.error('Gagal sinkronisasi ke Google Sheets:', err));
    }
  } catch (e) {
    showToast('Gagal menyimpan data.', 'error');
  }
}

// =========================================================
// UTILITY & FORMATTER
// =========================================================
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRupiah(num) {
  return 'Rp ' + (Number(num) || 0).toLocaleString('id-ID');
}

function formatTanggalIndo(dateStr) {
  if (!dateStr) return '-';
  const bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const y = parts[0];
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  return `${d} ${bulan[m] || ''} ${y}`;
}

function getRomanMonth(dateStr) {
  const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  if (!dateStr) return 'XII';
  const parts = dateStr.split('-');
  const m = parseInt(parts[1], 10) - 1;
  return romans[m] || 'XII';
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  const bgClass = type === 'error'
    ? 'bg-rose-600 text-white'
    : type === 'warning'
    ? 'bg-amber-600 text-white'
    : 'bg-slate-900 text-white';
  toast.className = `pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-xs font-medium flex items-center gap-2.5 transition-all duration-300 ${bgClass}`;
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full ${type === 'error' ? 'bg-rose-200' : 'bg-emerald-400'}"></span>
    <span>${escapeHTML(message)}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

let confirmCallback = null;
function openConfirmModal(title, message, onConfirm) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = message;
  confirmCallback = onConfirm;
  const modal = document.getElementById('confirm-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeConfirmModal() {
  const modal = document.getElementById('confirm-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  confirmCallback = null;
}

document.getElementById('confirm-ok-btn')?.addEventListener('click', () => {
  if (typeof confirmCallback === 'function') confirmCallback();
  closeConfirmModal();
});

// =========================================================
// NAVIGASI & RESPONSIVE SIDEBAR
// =========================================================
const PAGE_META = {
  dashboard: {
    title: 'Dashboard Utama',
    subtitle: 'Ringkasan operasional, administrasi, dan pemantauan nomor surat komunitas',
  },
  pegawai: {
    title: 'Data & Struktur Pegawai',
    subtitle: 'Kelola direktori anggota, jabatan, grade otomatis naik, serta status kinerja',
  },
  keuangan: {
    title: 'Data Keuangan Komunitas',
    subtitle: 'Pencatatan pemasukan, pengeluaran, saldo kas, dan ekspor laporan CSV',
  },
  kinerja: {
    title: 'Penilaian Kinerja Anggota',
    subtitle: 'Evaluasi disiplin, kontribusi, dan kerjasama anggota komunitas',
  },
  kehadiran: {
    title: 'Rekap Kehadiran Kegiatan',
    subtitle: 'Log absensi rapat, workshop, dan kegiatan komunitas',
  },
  cuti: {
    title: 'Pengajuan Izin & Cuti',
    subtitle: 'Kelola permohonan izin tidak hadir dan persetujuan pengurus',
  },
  surat: {
    title: 'Surat & Monitoring Nomor Surat',
    subtitle: 'Pantau ketersediaan nomor surat dan terbitkan dokumen resmi berformat A4',
  },
  verifikasi: {
    title: 'Verifikasi Dokumen & Tanda Tangan QR',
    subtitle: 'Bubuhkan tanda tangan QR berlogo komunitas, watermark kop surat, footer, dan tembusan',
  },
  pengaturan: {
    title: 'Pengaturan Komunitas & Kop Surat',
    subtitle: 'Sesuaikan identitas organisasi, logo kop surat, dan pejabat penandatangan',
  },
};

function toggleSidebar(open) {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (open) {
    sidebar.classList.add('is-open');
    backdrop.classList.remove('hidden');
  } else {
    sidebar.classList.remove('is-open');
    backdrop.classList.add('hidden');
  }
}

function navigateTo(viewName) {
  document.querySelectorAll('.view-section').forEach((el) => el.classList.add('hidden'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-nav') === viewName;
    if (isActive) {
      btn.classList.remove('text-slate-300', 'hover:bg-slate-800/80', 'border-transparent');
      btn.classList.add('bg-sky-600/20', 'text-white', 'border-sky-500/40', 'font-semibold');
    } else {
      btn.classList.add('text-slate-300', 'hover:bg-slate-800/80', 'border-transparent');
      btn.classList.remove('bg-sky-600/20', 'text-white', 'border-sky-500/40', 'font-semibold');
    }
  });

  const meta = PAGE_META[viewName] || PAGE_META.dashboard;
  document.getElementById('page-title').textContent = meta.title;
  document.getElementById('page-subtitle').textContent = meta.subtitle;

  const mainEl = document.getElementById('main-content');
  if (mainEl) mainEl.scrollTop = 0;
  toggleSidebar(false);

  if (viewName === 'dashboard') renderDashboard();
  if (viewName === 'pegawai') renderPegawai();
  if (viewName === 'keuangan') renderKeuangan();
  if (viewName === 'kinerja') renderKinerja();
  if (viewName === 'kehadiran') renderKehadiran();
  if (viewName === 'cuti') renderCuti();
  if (viewName === 'surat') renderSuratModule();
  if (viewName === 'verifikasi') renderVerifikasiModule();
  if (viewName === 'pengaturan') renderPengaturan();
}

function syncGlobalBrandUI() {
  const s = appState.settings;
  const orgNameEl = document.getElementById('sidebar-org-name');
  const orgCodeEl = document.getElementById('sidebar-org-code');
  const orgYearEl = document.getElementById('sidebar-org-year');

  if (orgNameEl) orgNameEl.textContent = s.name || 'NUSANTARA RAILWAYS STUDIO';
  if (orgCodeEl) orgCodeEl.textContent = s.code || 'NR';
  if (orgYearEl) orgYearEl.textContent = `Tahun ${s.year || '2026'}`;

  const availCount = appState.suratSlots.filter((x) => x.status === 'Belum Digunakan').length;
  const suratBadge = document.getElementById('nav-badge-surat');
  if (suratBadge) suratBadge.textContent = `${availCount} Slot`;

  const pendingCuti = appState.cuti.filter((c) => c.status === 'Menunggu').length;
  const cutiBadge = document.getElementById('nav-badge-cuti');
  if (cutiBadge) {
    if (pendingCuti > 0) {
      cutiBadge.textContent = pendingCuti;
      cutiBadge.classList.remove('hidden');
    } else {
      cutiBadge.classList.add('hidden');
    }
  }

  const empCount = appState.pegawai.length;
  const empBadge = document.getElementById('nav-badge-pegawai');
  if (empBadge) empBadge.textContent = empCount;
  const dashEmpSub = document.getElementById('dash-pegawai-sub');
  if (dashEmpSub) dashEmpSub.textContent = `${empCount} pegawai terdaftar`;
}

// =========================================================
// 1. RENDER DASHBOARD UTAMA
// =========================================================
function renderDashboard() {
  syncGlobalBrandUI();

  const totalIn = appState.keuangan.filter((k) => k.type === 'Pemasukan').reduce((acc, k) => acc + Number(k.amount), 0);
  const totalOut = appState.keuangan.filter((k) => k.type === 'Pengeluaran').reduce((acc, k) => acc + Number(k.amount), 0);
  const saldo = totalIn - totalOut;
  document.getElementById('dash-saldo').textContent = formatRupiah(saldo);
  document.getElementById('dash-saldo-sub').textContent = `Masuk ${formatRupiah(totalIn)} • Keluar ${formatRupiah(totalOut)}`;

  const perfCount = appState.kinerja.length;
  const perfAvg = perfCount > 0
    ? (appState.kinerja.reduce((acc, p) => acc + Number(p.avg), 0) / perfCount).toFixed(1)
    : '0.0';
  document.getElementById('dash-kinerja').textContent = `${perfAvg} / 100`;
  document.getElementById('dash-kinerja-sub').textContent = `Dari ${perfCount} evaluasi anggota`;

  const attTotal = appState.kehadiran.length;
  const attHadir = appState.kehadiran.filter((a) => a.status === 'Hadir').length;
  const attPct = attTotal > 0 ? Math.round((attHadir / attTotal) * 100) : 0;
  document.getElementById('dash-hadir').textContent = `${attPct}%`;
  document.getElementById('dash-hadir-sub').textContent = `${attHadir} hadir dari ${attTotal} catatan`;

  const cutiPending = appState.cuti.filter((c) => c.status === 'Menunggu').length;
  document.getElementById('dash-cuti').textContent = `${cutiPending} Pengajuan`;

  const usedSlots = appState.suratSlots.filter((s) => s.status === 'Sudah Digunakan');
  const availSlots = appState.suratSlots.filter((s) => s.status === 'Belum Digunakan');
  document.getElementById('dash-surat-used').textContent = `${usedSlots.length} Terpakai`;
  document.getElementById('dash-surat-avail').textContent = `${availSlots.length} Tersedia`;
  document.getElementById('dash-avail-pill').textContent = `${availSlots.length} Slot`;

  const recentBody = document.getElementById('dash-recent-letters');
  if (usedSlots.length === 0) {
    recentBody.innerHTML = `<tr><td colspan="5" class="py-6 px-4 text-center text-xs text-slate-400">Belum ada surat yang diterbitkan.</td></tr>`;
  } else {
    recentBody.innerHTML = usedSlots.slice().reverse().slice(0, 5).map((slot) => `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 font-mono text-xs font-semibold text-indigo-700 whitespace-nowrap">${escapeHTML(slot.nomorLengkap)}</td>
        <td class="py-3 px-4 text-xs font-medium text-slate-700 whitespace-nowrap">${escapeHTML(slot.jenis)}</td>
        <td class="py-3 px-4 text-xs text-slate-600 max-w-xs truncate">${escapeHTML(slot.perihal)}</td>
        <td class="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">${formatTanggalIndo(slot.tanggal)}</td>
        <td class="py-3 px-4 text-right whitespace-nowrap">
          <button onclick="viewIssuedLetter('${slot.urut}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-semibold transition">Lihat</button>
        </td>
      </tr>
    `).join('');
  }

  const availList = document.getElementById('dash-avail-list');
  if (availSlots.length === 0) {
    availList.innerHTML = `<p class="text-xs text-amber-700 bg-amber-50 p-3 rounded-xl">Semua slot nomor telah digunakan. Tambahkan slot baru di menu Surat.</p>`;
  } else {
    availList.innerHTML = availSlots.slice(0, 6).map((slot) => `
      <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
        <div>
          <span class="font-mono text-xs font-bold text-emerald-900">No. Urut ${escapeHTML(slot.urut)}</span>
          <span class="text-[11px] text-emerald-700 block">Siap digunakan</span>
        </div>
        <button onclick="useSpecificSlot('${slot.urut}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition">Pakai</button>
      </div>
    `).join('');
  }
}

// =========================================================
// 1B. RENDER & KELOLA DATA PEGAWAI
// =========================================================
function getJabatanBadgeClass(jabatan) {
  const norm = normalizeJabatanLabel(jabatan);
  switch (norm) {
    case 'OWNER & FOUNDER':
      return 'border-amber-300 bg-amber-50 text-amber-900';
    case 'DIREKTUR':
      return 'border-purple-300 bg-purple-50 text-purple-900';
    case 'HEAD DIVISION':
      return 'border-indigo-300 bg-indigo-50 text-indigo-900';
    case 'DEVELOPER':
      return 'border-sky-300 bg-sky-50 text-sky-900';
    case 'STAFF':
      return 'border-emerald-300 bg-emerald-50 text-emerald-800';
    default:
      return 'border-slate-300 bg-slate-50 text-slate-700';
  }
}

function renderPegawai() {
  sortPegawaiList();
  const total = appState.pegawai.length;
  const leadCount = appState.pegawai.filter((p) => Number(p.grade) >= 13).length;
  const staffCount = appState.pegawai.filter((p) => Number(p.grade) < 13).length;
  const spCount = appState.pegawai.filter((p) => (p.statusKinerja || '').trim() !== '').length;

  document.getElementById('emp-stat-total').textContent = `${total} Orang`;
  document.getElementById('emp-stat-lead').textContent = `${leadCount} Orang`;
  document.getElementById('emp-stat-staff').textContent = `${staffCount} Orang`;
  document.getElementById('emp-stat-sp').textContent = `${spCount} Orang`;

  const searchQ = (document.getElementById('emp-search')?.value || '').toLowerCase().trim();
  const filterJab = document.getElementById('emp-filter-jabatan')?.value || 'Semua';
  const filterSt = document.getElementById('emp-filter-status')?.value || 'Semua';

  const indexed = appState.pegawai.map((emp, idx) => ({
    ...emp,
    jabatan: normalizeJabatanLabel(emp.jabatan),
    originalNo: idx + 1,
  }));

  const filtered = indexed.filter((emp) => {
    const matchSearch =
      emp.nama.toLowerCase().includes(searchQ) ||
      String(emp.nip).toLowerCase().includes(searchQ) ||
      (emp.divisi || '').toLowerCase().includes(searchQ) ||
      emp.jabatan.toLowerCase().includes(searchQ);
    const matchJab = filterJab === 'Semua' || emp.jabatan === filterJab;
    const hasSP = (emp.statusKinerja || '').trim() !== '';
    const matchSt =
      filterSt === 'Semua' ||
      (filterSt === 'Normal' && !hasSP) ||
      (filterSt === 'SP' && hasSP);
    return matchSearch && matchJab && matchSt;
  });

  const tbody = document.getElementById('emp-table-body');
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="py-8 px-4 text-center text-xs text-slate-400">Tidak ada data pegawai yang sesuai filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((emp) => {
    const statusVal = (emp.statusKinerja || '').trim();
    const isSP = statusVal !== '';
    const isMoved = emp.id === recentlyMovedEmpId;
    const jabatanOptions = [
      'OWNER & FOUNDER',
      'DIREKTUR',
      'HEAD DIVISION',
      'DEVELOPER',
      'STAFF',
      'MAGANG'
    ];
    if (!jabatanOptions.includes(emp.jabatan)) {
      jabatanOptions.push(emp.jabatan);
    }

    const rowClass = isMoved
      ? 'bg-indigo-50/80 transition-all duration-300'
      : (isSP ? 'bg-rose-50/30 hover:bg-rose-50/60 transition' : 'hover:bg-slate-50/80 transition');

    return `
      <tr id="emp-row-${emp.id}" class="${rowClass}">
        <td class="py-2.5 px-3 font-mono text-xs text-slate-500">${emp.originalNo}</td>
        <td class="py-2.5 px-3 font-semibold text-xs text-slate-900 whitespace-nowrap">
          <div class="flex items-center gap-1.5">
            <span>${escapeHTML(emp.nama)}</span>
            ${isMoved ? '<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-900 text-white">Naik</span>' : ''}
          </div>
        </td>
        <td class="py-2.5 px-3 font-mono text-xs font-semibold text-slate-700">${escapeHTML(emp.nip)}</td>
        <td class="py-2.5 px-3">
          <input type="text" value="${escapeHTML(emp.divisi || '')}" onchange="updatePegawaiDivisi('${emp.id}', this.value)" placeholder="Isi Divisi..." class="w-44 rounded-lg border border-transparent hover:border-slate-200 focus:border-slate-400 bg-transparent focus:bg-white px-2 py-1 text-xs text-slate-700 focus:outline-none" title="Klik untuk ubah Divisi" />
        </td>
        <td class="py-2.5 px-3 whitespace-nowrap">
          <select onchange="updatePegawaiJabatan('${emp.id}', this.value)" class="rounded-lg border px-2 py-1 text-[11px] font-semibold focus:outline-none cursor-pointer ${getJabatanBadgeClass(emp.jabatan)}">
            ${jabatanOptions.map((jab) => `<option value="${escapeHTML(jab)}" ${emp.jabatan === jab ? 'selected' : ''}>${escapeHTML(jab)}</option>`).join('')}
          </select>
        </td>
        <td class="py-2.5 px-3 text-center whitespace-nowrap">
          <input type="number" min="1" max="20" value="${escapeHTML(emp.grade)}" onchange="updatePegawaiGrade('${emp.id}', this.value)" class="w-12 text-center rounded-lg border border-slate-200 bg-slate-50 hover:bg-white focus:bg-white py-1 font-mono text-xs font-bold text-slate-800 focus:outline-none" title="Ubah Grade" />
        </td>
        <td class="py-2.5 px-3 whitespace-nowrap">
          <select onchange="updatePegawaiStatus('${emp.id}', this.value)" class="rounded-lg border px-2 py-1 text-xs font-semibold focus:outline-none ${isSP ? 'border-rose-300 bg-rose-50 text-rose-800' : 'border-slate-200 bg-white text-slate-600'}">
            <option value="" ${statusVal === '' ? 'selected' : ''}>Normal</option>
            <option value="SP 1" ${statusVal === 'SP 1' ? 'selected' : ''}>SP 1</option>
            <option value="SP 2" ${statusVal === 'SP 2' ? 'selected' : ''}>SP 2</option>
            <option value="SP 3" ${statusVal === 'SP 3' ? 'selected' : ''}>SP 3</option>
          </select>
        </td>
        <td class="py-2.5 px-3 text-center whitespace-nowrap">
          <button onclick="createLetterForPegawai('${emp.id}')" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-medium transition" title="Masukkan nama pegawai ke surat">
            Masukkan ke Surat
          </button>
        </td>
        <td class="py-2.5 px-3 text-right whitespace-nowrap">
          <button onclick="deletePegawai('${emp.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Hapus Pegawai">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function handleAddPegawai(e) {
  e.preventDefault();
  const nama = document.getElementById('emp-name').value.trim();
  const nip = document.getElementById('emp-nip').value.trim();
  const divisi = document.getElementById('emp-divisi').value.trim();
  const jabatan = normalizeJabatanLabel(document.getElementById('emp-jabatan').value);
  const grade = Number(document.getElementById('emp-grade').value);

  if (!nama || !nip) return;

  appState.pegawai.push({
    id: 'emp-' + Date.now(),
    nama,
    nip,
    divisi: divisi || 'General Division',
    jabatan,
    grade,
    statusKinerja: '',
  });

  sortPegawaiList();
  saveAppState();
  syncGlobalBrandUI();
  renderPegawai();
  document.getElementById('emp-name').value = '';
  document.getElementById('emp-nip').value = '';
  document.getElementById('emp-divisi').value = '';
  showToast(`Pegawai ${nama} (NIP: ${nip}) berhasil ditambahkan.`);
}

function updatePegawaiDivisi(id, newDivisi) {
  const emp = appState.pegawai.find((p) => p.id === id);
  if (!emp) return;
  emp.divisi = newDivisi.trim();
  saveAppState();
  showToast(`Divisi ${emp.nama} diperbarui.`);
}

function highlightAndScrollPegawai(id) {
  recentlyMovedEmpId = id;
  renderPegawai();
  const rowEl = document.getElementById(`emp-row-${id}`);
  if (rowEl) {
    rowEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  setTimeout(() => {
    if (recentlyMovedEmpId === id) {
      recentlyMovedEmpId = null;
      renderPegawai();
    }
  }, 2400);
}

function updatePegawaiJabatan(id, newJabatan) {
  const emp = appState.pegawai.find((p) => p.id === id);
  if (!emp) return;
  const prevRank = JABATAN_HIERARCHY[emp.jabatan]?.rank || 0;
  const newMeta = JABATAN_HIERARCHY[newJabatan];

  emp.jabatan = newJabatan;
  if (newMeta) {
    emp.grade = newMeta.defaultGrade;
  }

  sortPegawaiList();
  saveAppState();
  highlightAndScrollPegawai(id);
  const isPromoted = (newMeta?.rank || 0) > prevRank;
  showToast(
    isPromoted
      ? `${emp.nama} naik jabatan menjadi ${newJabatan} (Grade ${emp.grade}) — posisi otomatis naik.`
      : `Jabatan ${emp.nama} diperbarui menjadi ${newJabatan} (Grade ${emp.grade}).`
  );
}

function updatePegawaiGrade(id, newGrade) {
  const emp = appState.pegawai.find((p) => p.id === id);
  if (!emp) return;
  const prevGrade = Number(emp.grade) || 0;
  const parsedGrade = Math.min(20, Math.max(1, Number(newGrade) || emp.grade));
  emp.grade = parsedGrade;

  sortPegawaiList();
  saveAppState();
  highlightAndScrollPegawai(id);
  showToast(
    parsedGrade > prevGrade
      ? `Grade ${emp.nama} naik ke Grade ${parsedGrade} — posisi otomatis disesuaikan.`
      : `Grade ${emp.nama} diperbarui menjadi Grade ${parsedGrade}.`
  );
}

function updatePegawaiStatus(id, newStatus) {
  const emp = appState.pegawai.find((p) => p.id === id);
  if (!emp) return;
  emp.statusKinerja = newStatus;
  saveAppState();
  renderPegawai();
  showToast(`Status kinerja ${emp.nama} diperbarui (${newStatus || 'Normal'}).`);
}

function deletePegawai(id) {
  const emp = appState.pegawai.find((p) => p.id === id);
  if (!emp) return;
  openConfirmModal(
    'Hapus Data Pegawai',
    `Apakah Anda yakin ingin menghapus data pegawai "${emp.nama}" (NIP: ${emp.nip})?`,
    () => {
      appState.pegawai = appState.pegawai.filter((p) => p.id !== id);
      saveAppState();
      syncGlobalBrandUI();
      renderPegawai();
      showToast('Data pegawai berhasil dihapus.');
    }
  );
}

function createLetterForPegawai(id) {
  const emp = appState.pegawai.find((p) => p.id === id);
  if (!emp) return;
  selectedPegawaiIdForLetter = emp.id;
  navigateTo('surat');
  const hasSP = (emp.statusKinerja || '').trim() !== '';
  const typeSelect = document.getElementById('ltr-type');
  typeSelect.value = hasSP ? 'SP' : 'SKET';
  onLetterTypeChange();

  const spLevelInput = document.getElementById('fld-spLevel');
  if (spLevelInput && hasSP) {
    if (emp.statusKinerja === 'SP 1') spLevelInput.value = 'Surat Peringatan Pertama (SP-1)';
    if (emp.statusKinerja === 'SP 2') spLevelInput.value = 'Surat Peringatan Kedua (SP-2)';
    if (emp.statusKinerja === 'SP 3') spLevelInput.value = 'Surat Peringatan Ketiga / Terakhir (SP-3)';
  }
  renderLiveLetterPreview();
  const genEl = document.getElementById('generator-section');
  if (genEl) genEl.scrollIntoView({ behavior: 'smooth' });
  showToast(`Data ${emp.nama} (${emp.nip}) diisi otomatis ke formulir surat.`);
}

function populatePegawaiLetterSelect() {
  const sel = document.getElementById('ltr-pegawai-select');
  if (!sel) return;
  sel.innerHTML = `<option value="">-- Input Manual / Pilih Pegawai --</option>` +
    appState.pegawai.map((p) => {
      const divisiLabel = (p.divisi || '').trim() || p.jabatan;
      return `<option value="${escapeHTML(p.id)}">${escapeHTML(p.nama)} — NIP: ${escapeHTML(p.nip)} (${escapeHTML(divisiLabel)})</option>`;
    }).join('');
  sel.value = selectedPegawaiIdForLetter || '';
}

function selectPegawaiForLetter(empId) {
  selectedPegawaiIdForLetter = empId || '';
  const sel = document.getElementById('ltr-pegawai-select');
  if (sel) sel.value = selectedPegawaiIdForLetter;
  applySelectedPegawaiToFields();
  renderLiveLetterPreview();
}

function applySelectedPegawaiToFields() {
  if (!selectedPegawaiIdForLetter) return;
  const emp = appState.pegawai.find((p) => p.id === selectedPegawaiIdForLetter);
  if (!emp) return;

  const divisiName = (emp.divisi || '').trim() || emp.jabatan;
  const namaInput = document.getElementById('fld-nama');
  const kepadaInput = document.getElementById('fld-kepada');
  const nikInput = document.getElementById('fld-nik');
  const jabInput = document.getElementById('fld-jabatan');
  const jabLamaInput = document.getElementById('fld-jabatanLama');

  if (namaInput) namaInput.value = emp.nama;
  if (kepadaInput) kepadaInput.value = `${emp.nama} (${divisiName})`;
  if (nikInput) nikInput.value = emp.nip;
  if (jabInput) jabInput.value = divisiName;
  if (jabLamaInput) jabLamaInput.value = divisiName;
}

// =========================================================
// 2. DATA KEUANGAN
// =========================================================
function renderKeuangan() {
  const totalIn = appState.keuangan.filter((k) => k.type === 'Pemasukan').reduce((acc, k) => acc + Number(k.amount), 0);
  const totalOut = appState.keuangan.filter((k) => k.type === 'Pengeluaran').reduce((acc, k) => acc + Number(k.amount), 0);
  const balance = totalIn - totalOut;

  document.getElementById('fin-total-in').textContent = formatRupiah(totalIn);
  document.getElementById('fin-total-out').textContent = formatRupiah(totalOut);
  document.getElementById('fin-balance').textContent = formatRupiah(balance);

  const filterType = document.getElementById('fin-filter-type')?.value || 'Semua';
  const list = appState.keuangan
    .filter((k) => filterType === 'Semua' || k.type === filterType)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById('fin-table-body');
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="py-8 px-4 text-center text-xs text-slate-400">Belum ada data transaksi keuangan.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map((item) => {
    const isIn = item.type === 'Pemasukan';
    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">${formatTanggalIndo(item.date)}</td>
        <td class="py-3 px-4">
          <span class="text-[11px] font-semibold text-indigo-600 block">${escapeHTML(item.category)}</span>
          <span class="text-xs text-slate-800">${escapeHTML(item.desc)}</span>
        </td>
        <td class="py-3 px-4 whitespace-nowrap">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${isIn ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}">
            ${escapeHTML(item.type)}
          </span>
        </td>
        <td class="py-3 px-4 text-right font-mono text-xs font-bold whitespace-nowrap ${isIn ? 'text-emerald-600' : 'text-rose-600'}">
          ${isIn ? '+' : '-'} ${formatRupiah(item.amount)}
        </td>
        <td class="py-3 px-4 text-center">
          <button onclick="deleteKeuangan('${item.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Hapus">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function handleAddKeuangan(e) {
  e.preventDefault();
  const date = document.getElementById('fin-date').value;
  const type = document.getElementById('fin-type').value;
  const category = document.getElementById('fin-category').value;
  const desc = document.getElementById('fin-desc').value.trim();
  const amount = Number(document.getElementById('fin-amount').value);

  if (!date || !desc || amount <= 0) return;
  appState.keuangan.push({
    id: 'fin-' + Date.now(),
    date,
    type,
    category,
    desc,
    amount,
  });
  saveAppState();
  renderKeuangan();
  document.getElementById('fin-desc').value = '';
  document.getElementById('fin-amount').value = '';
  showToast('Transaksi keuangan berhasil dicatat.');
}

function deleteKeuangan(id) {
  appState.keuangan = appState.keuangan.filter((k) => k.id !== id);
  saveAppState();
  renderKeuangan();
  showToast('Transaksi dihapus.');
}

function exportKeuanganCSV() {
  if (appState.keuangan.length === 0) {
    showToast('Tidak ada data keuangan untuk diekspor.', 'warning');
    return;
  }
  const headers = ['Tanggal', 'Jenis', 'Kategori', 'Keterangan', 'Nominal'];
  const rows = appState.keuangan.map((k) => [
    k.date,
    k.type,
    `"${k.category.replace(/"/g, '""')}"`,
    `"${k.desc.replace(/"/g, '""')}"`,
    k.amount,
  ]);
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Laporan_Keuangan_${appState.settings.code || 'SIMKOM'}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Laporan keuangan berhasil diunduh (CSV).');
}

// =========================================================
// 3. PENILAIAN KINERJA
// =========================================================
function getPredikatKinerja(avg) {
  if (avg >= 85) return { label: 'Sangat Baik', badge: 'bg-emerald-100 text-emerald-700', bar: 'bg-emerald-500' };
  if (avg >= 70) return { label: 'Baik', badge: 'bg-sky-100 text-sky-700', bar: 'bg-sky-500' };
  if (avg >= 55) return { label: 'Cukup', badge: 'bg-amber-100 text-amber-700', bar: 'bg-amber-500' };
  return { label: 'Perlu Pembinaan', badge: 'bg-rose-100 text-rose-700', bar: 'bg-rose-500' };
}

function updateKinerjaPreview() {
  const d = Number(document.getElementById('perf-disiplin')?.value) || 0;
  const k = Number(document.getElementById('perf-kontribusi')?.value) || 0;
  const s = Number(document.getElementById('perf-kerjasama')?.value) || 0;
  const avg = ((d + k + s) / 3).toFixed(1);
  const pred = getPredikatKinerja(Number(avg));
  document.getElementById('perf-preview-avg').textContent = avg;
  const badge = document.getElementById('perf-preview-badge');
  badge.textContent = pred.label;
  badge.className = `text-xs font-semibold px-2.5 py-1 rounded-full ${pred.badge}`;
}

function renderKinerja() {
  const tbody = document.getElementById('perf-table-body');
  if (appState.kinerja.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-8 px-4 text-center text-xs text-slate-400">Belum ada data penilaian kinerja.</td></tr>`;
    return;
  }

  tbody.innerHTML = appState.kinerja.slice().reverse().map((item) => {
    const pred = getPredikatKinerja(Number(item.avg));
    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4">
          <p class="font-semibold text-xs text-slate-900">${escapeHTML(item.name)}</p>
          <p class="text-[11px] text-slate-500">${escapeHTML(item.role)}</p>
        </td>
        <td class="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">${escapeHTML(item.period)}</td>
        <td class="py-3 px-4 text-[11px] font-mono text-slate-600 whitespace-nowrap">
          D:${item.disiplin} • K:${item.kontribusi} • S:${item.kerjasama}
        </td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-2">
            <span class="font-bold text-xs text-slate-900 w-8">${Number(item.avg).toFixed(1)}</span>
            <div class="w-20 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full ${pred.bar}" style="width: ${Math.min(100, item.avg)}%"></div>
            </div>
          </div>
          ${item.notes ? `<p class="text-[11px] text-slate-400 mt-1 max-w-xs truncate">${escapeHTML(item.notes)}</p>` : ''}
        </td>
        <td class="py-3 px-4 whitespace-nowrap">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${pred.badge}">${pred.label}</span>
        </td>
        <td class="py-3 px-4 text-center">
          <button onclick="deleteKinerja('${item.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Hapus">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function handleAddKinerja(e) {
  e.preventDefault();
  const name = document.getElementById('perf-name').value.trim();
  const role = document.getElementById('perf-role').value.trim();
  const period = document.getElementById('perf-period').value.trim();
  const disiplin = Number(document.getElementById('perf-disiplin').value);
  const kontribusi = Number(document.getElementById('perf-kontribusi').value);
  const kerjasama = Number(document.getElementById('perf-kerjasama').value);
  const notes = document.getElementById('perf-notes').value.trim();
  const avg = Number(((disiplin + kontribusi + kerjasama) / 3).toFixed(1));
  const predikat = getPredikatKinerja(avg).label;

  appState.kinerja.push({
    id: 'perf-' + Date.now(),
    name,
    role,
    period,
    disiplin,
    kontribusi,
    kerjasama,
    avg,
    predikat,
    notes,
  });
  saveAppState();
  renderKinerja();
  document.getElementById('perf-name').value = '';
  document.getElementById('perf-notes').value = '';
  showToast(`Penilaian kinerja untuk ${name} berhasil disimpan.`);
}

function deleteKinerja(id) {
  appState.kinerja = appState.kinerja.filter((p) => p.id !== id);
  saveAppState();
  renderKinerja();
  showToast('Data penilaian dihapus.');
}

// =========================================================
// 4. REKAP KEHADIRAN
// =========================================================
function renderKehadiran() {
  document.getElementById('att-count-hadir').textContent = appState.kehadiran.filter((a) => a.status === 'Hadir').length;
  document.getElementById('att-count-izin').textContent = appState.kehadiran.filter((a) => a.status === 'Izin').length;
  document.getElementById('att-count-sakit').textContent = appState.kehadiran.filter((a) => a.status === 'Sakit').length;
  document.getElementById('att-count-alpha').textContent = appState.kehadiran.filter((a) => a.status === 'Alpha').length;

  const search = (document.getElementById('att-search')?.value || '').toLowerCase().trim();
  const statusFilter = document.getElementById('att-filter')?.value || 'Semua';

  const list = appState.kehadiran
    .filter((a) => {
      const matchStatus = statusFilter === 'Semua' || a.status === statusFilter;
      const matchSearch = a.name.toLowerCase().includes(search) || a.event.toLowerCase().includes(search);
      return matchStatus && matchSearch;
    })
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById('att-table-body');
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-8 px-4 text-center text-xs text-slate-400">Tidak ada log kehadiran yang sesuai.</td></tr>`;
    return;
  }

  const statusStyles = {
    Hadir: 'bg-emerald-50 text-emerald-700',
    Izin: 'bg-sky-50 text-sky-700',
    Sakit: 'bg-amber-50 text-amber-700',
    Alpha: 'bg-rose-50 text-rose-700',
  };

  tbody.innerHTML = list.map((item) => `
    <tr class="hover:bg-slate-50/80 transition">
      <td class="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">${formatTanggalIndo(item.date)}</td>
      <td class="py-3 px-4 text-xs font-medium text-slate-800">${escapeHTML(item.event)}</td>
      <td class="py-3 px-4 text-xs font-semibold text-slate-900">${escapeHTML(item.name)}</td>
      <td class="py-3 px-4 whitespace-nowrap">
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusStyles[item.status] || 'bg-slate-100 text-slate-700'}">
          ${escapeHTML(item.status)}
        </span>
      </td>
      <td class="py-3 px-4 text-xs text-slate-500">${escapeHTML(item.notes || '-')}</td>
      <td class="py-3 px-4 text-center">
        <button onclick="deleteKehadiran('${item.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Hapus">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </td>
    </tr>
  `).join('');
}

function handleAddKehadiran(e) {
  e.preventDefault();
  const date = document.getElementById('att-date').value;
  const event = document.getElementById('att-event').value.trim();
  const name = document.getElementById('att-name').value.trim();
  const status = document.getElementById('att-status').value;
  const notes = document.getElementById('att-notes').value.trim();

  appState.kehadiran.push({
    id: 'att-' + Date.now(),
    date,
    event,
    name,
    status,
    notes,
  });
  saveAppState();
  renderKehadiran();
  document.getElementById('att-name').value = '';
  document.getElementById('att-notes').value = '';
  showToast(`Kehadiran ${name} (${status}) tercatat.`);
}

function deleteKehadiran(id) {
  appState.kehadiran = appState.kehadiran.filter((a) => a.id !== id);
  saveAppState();
  renderKehadiran();
  showToast('Log kehadiran dihapus.');
}

// =========================================================
// 5. IZIN CUTI
// =========================================================
function renderCuti() {
  syncGlobalBrandUI();
  const tbody = document.getElementById('leave-table-body');
  if (appState.cuti.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="py-8 px-4 text-center text-xs text-slate-400">Belum ada pengajuan izin atau cuti.</td></tr>`;
    return;
  }

  const badgeMap = {
    Menunggu: 'bg-amber-50 text-amber-700 border border-amber-200',
    Disetujui: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    Ditolak: 'bg-rose-50 text-rose-700 border border-rose-200',
  };

  tbody.innerHTML = appState.cuti.slice().reverse().map((item) => `
    <tr class="hover:bg-slate-50/80 transition">
      <td class="py-3 px-4">
        <p class="font-semibold text-xs text-slate-900">${escapeHTML(item.name)}</p>
        <p class="text-[11px] text-slate-500">${escapeHTML(item.divisi)}</p>
      </td>
      <td class="py-3 px-4">
        <span class="text-[11px] font-semibold text-indigo-600 block">${escapeHTML(item.type)}</span>
        <p class="text-xs text-slate-600 max-w-xs">${escapeHTML(item.reason)}</p>
      </td>
      <td class="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
        ${formatTanggalIndo(item.start)}<br/>
        <span class="text-[11px] text-slate-400">s/d ${formatTanggalIndo(item.end)}</span>
      </td>
      <td class="py-3 px-4 whitespace-nowrap">
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${badgeMap[item.status] || 'bg-slate-100 text-slate-700'}">
          ${escapeHTML(item.status)}
        </span>
      </td>
      <td class="py-3 px-4 text-right whitespace-nowrap">
        <div class="inline-flex items-center gap-1">
          ${item.status === 'Menunggu' ? `
            <button onclick="updateCutiStatus('${item.id}', 'Disetujui')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition">Setujui</button>
            <button onclick="updateCutiStatus('${item.id}', 'Ditolak')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-semibold transition">Tolak</button>
          ` : ''}
          <button onclick="deleteCuti('${item.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Hapus">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function handleAddCuti(e) {
  e.preventDefault();
  const name = document.getElementById('leave-name').value.trim();
  const divisi = document.getElementById('leave-divisi').value.trim();
  const type = document.getElementById('leave-type').value;
  const start = document.getElementById('leave-start').value;
  const end = document.getElementById('leave-end').value;
  const reason = document.getElementById('leave-reason').value.trim();

  appState.cuti.push({
    id: 'lv-' + Date.now(),
    name,
    divisi,
    type,
    start,
    end,
    reason,
    status: 'Menunggu',
  });
  saveAppState();
  renderCuti();
  document.getElementById('leave-name').value = '';
  document.getElementById('leave-reason').value = '';
  showToast('Pengajuan izin cuti berhasil dikirim.');
}

function updateCutiStatus(id, status) {
  const item = appState.cuti.find((c) => c.id === id);
  if (!item) return;
  item.status = status;
  saveAppState();
  renderCuti();
  showToast(`Pengajuan cuti ${item.name} ${status.toLowerCase()}.`);
}

function deleteCuti(id) {
  appState.cuti = appState.cuti.filter((c) => c.id !== id);
  saveAppState();
  renderCuti();
  showToast('Data pengajuan cuti dihapus.');
}

// =========================================================
// 6. SURAT & DASHBOARD NOMOR SURAT + LIVE PREVIEW A4
// =========================================================
const LETTER_TYPE_NAMES = {
  SKET: 'Surat Keterangan',
  SP: 'Surat Peringatan',
  UND: 'Surat Undangan',
  MUT: 'Surat Mutasi',
  PHK: 'Surat Pemecatan',
};

function renderSuratModule() {
  renderNomorTable();
  populateSlotSelect();
  populatePegawaiLetterSelect();
  const cityInput = document.getElementById('ltr-city');
  const dateInput = document.getElementById('ltr-date');
  if (cityInput && !cityInput.value) cityInput.value = appState.settings.city || 'Jakarta';
  if (dateInput && !dateInput.value) dateInput.value = getTodayISO();
  if (!document.getElementById('dynamic-letter-fields')?.innerHTML.trim()) {
    onLetterTypeChange();
  }
  resetLetterSignersToDefault();
}

function setNomorFilter(filter) {
  currentNomorFilter = filter;
  document.querySelectorAll('.nfilter-btn').forEach((btn) => {
    const active = btn.getAttribute('data-nfilter') === filter;
    if (active) {
      btn.className = 'nfilter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white transition';
    } else {
      btn.className = 'nfilter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 transition';
    }
  });
  renderNomorTable();
}

function addNumberSlots(count) {
  let maxNum = 0;
  appState.suratSlots.forEach((s) => {
    const n = parseInt(s.urut, 10);
    if (!isNaN(n) && n > maxNum) maxNum = n;
  });
  for (let i = 1; i <= count; i++) {
    appState.suratSlots.push({
      urut: String(maxNum + i).padStart(3, '0'),
      status: 'Belum Digunakan',
      nomorLengkap: '',
      jenis: '',
      perihal: '',
      tanggal: '',
      letterData: null,
    });
  }
  saveAppState();
  syncGlobalBrandUI();
  renderSuratModule();
  showToast(`${count} slot nomor surat baru ditambahkan.`);
}

function renderNomorTable() {
  const total = appState.suratSlots.length;
  const used = appState.suratSlots.filter((s) => s.status === 'Sudah Digunakan').length;
  const avail = appState.suratSlots.filter((s) => s.status === 'Belum Digunakan').length;

  document.getElementById('stat-num-total').textContent = total;
  document.getElementById('stat-num-used').textContent = used;
  document.getElementById('stat-num-avail').textContent = avail;

  const filtered = appState.suratSlots.filter((s) => {
    if (currentNomorFilter === 'Semua') return true;
    return s.status === currentNomorFilter;
  });

  const tbody = document.getElementById('nomor-table-body');
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-8 px-4 text-center text-xs text-slate-400">Tidak ada slot nomor dengan status tersebut.</td></tr>`;
    return;
  }

  const s = appState.settings;
  const curRoman = getRomanMonth(document.getElementById('ltr-date')?.value || getTodayISO());

  tbody.innerHTML = filtered.map((slot) => {
    const isUsed = slot.status === 'Sudah Digunakan';
    const previewFormat = isUsed
      ? slot.nomorLengkap
      : `${slot.urut}/[KODE]/${s.code || 'NR'}/${curRoman}/${s.year || '2026'}`;

    return `
      <tr class="${isUsed ? 'hover:bg-slate-50/80' : 'bg-emerald-50/25 hover:bg-emerald-50/60'} transition">
        <td class="py-3 px-4 font-mono text-xs font-bold text-slate-800">${escapeHTML(slot.urut)}</td>
        <td class="py-3 px-4 font-mono text-xs ${isUsed ? 'font-bold text-indigo-700' : 'text-slate-500'} whitespace-nowrap">
          ${escapeHTML(previewFormat)}
        </td>
        <td class="py-3 px-4 whitespace-nowrap">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${isUsed ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'}">
            ${escapeHTML(slot.status)}
          </span>
        </td>
        <td class="py-3 px-4 text-xs">
          ${isUsed
            ? `<span class="font-semibold text-slate-800">${escapeHTML(slot.jenis)}</span> — <span class="text-slate-600">${escapeHTML(slot.perihal)}</span>`
            : `<span class="text-slate-400 italic">Slot kosong siap dipakai</span>`
          }
        </td>
        <td class="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">${isUsed ? formatTanggalIndo(slot.tanggal) : '-'}</td>
        <td class="py-3 px-4 text-right whitespace-nowrap">
          <div class="inline-flex items-center justify-end gap-1.5">
            ${isUsed ? `
              <button onclick="viewIssuedLetter('${slot.urut}')" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-semibold transition">Lihat & Cetak</button>
              <button onclick="resetNomorSlot('${slot.urut}')" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/80 text-[11px] font-semibold transition" title="Hapus isi surat dan kembalikan nomor menjadi Belum Digunakan">Reset</button>
            ` : `
              <button onclick="useSpecificSlot('${slot.urut}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition">Pakai Nomor Ini</button>
            `}
            <button onclick="deleteNomorSlot('${slot.urut}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Hapus Slot Nomor Surat">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function resetNomorSlot(urut) {
  const slot = appState.suratSlots.find((s) => s.urut === urut);
  if (!slot) return;
  openConfirmModal(
    'Reset Nomor Dokumen',
    `Hapus dokumen "${slot.nomorLengkap}" dan kembalikan nomor urut ${urut} menjadi berstatus Belum Digunakan?`,
    () => {
      slot.status = 'Belum Digunakan';
      slot.nomorLengkap = '';
      slot.jenis = '';
      slot.perihal = '';
      slot.tanggal = '';
      slot.letterData = null;

      saveAppState();
      syncGlobalBrandUI();
      renderSuratModule();
      showToast(`Nomor urut ${urut} berhasil direset dan siap digunakan kembali.`);
    }
  );
}

function deleteNomorSlot(urut) {
  const slot = appState.suratSlots.find((s) => s.urut === urut);
  if (!slot) return;
  const desc = slot.status === 'Sudah Digunakan'
    ? `slot nomor urut ${urut} beserta arsip dokumen "${slot.nomorLengkap}"`
    : `slot nomor urut ${urut} yang belum digunakan`;

  openConfirmModal(
    'Hapus Nomor Dokumen',
    `Apakah Anda yakin ingin menghapus permanen ${desc}?`,
    () => {
      appState.suratSlots = appState.suratSlots.filter((s) => s.urut !== urut);
      saveAppState();
      syncGlobalBrandUI();
      renderSuratModule();
      showToast(`Nomor urut ${urut} berhasil dihapus.`);
    }
  );
}

function resetModalLetterSlot() {
  if (!activeModalLetter || !activeModalLetter.slotUrut) return;
  const targetUrut = activeModalLetter.slotUrut;
  closeLetterModal();
  resetNomorSlot(targetUrut);
}

function populateSlotSelect(preferredUrut = null) {
  const select = document.getElementById('ltr-slot');
  if (!select) return;
  const availSlots = appState.suratSlots.filter((s) => s.status === 'Belum Digunakan');
  if (availSlots.length === 0) {
    select.innerHTML = `<option value="">-- Slot Habis (Klik + Tambah Slot) --</option>`;
    return;
  }
  select.innerHTML = availSlots
    .map((s) => `<option value="${s.urut}">No. Urut ${s.urut} (Tersedia)</option>`)
    .join('');
  if (preferredUrut && availSlots.some((s) => s.urut === preferredUrut)) {
    select.value = preferredUrut;
  }
}

function useSpecificSlot(urut) {
  navigateTo('surat');
  populateSlotSelect(urut);
  renderLiveLetterPreview();
  const genEl = document.getElementById('generator-section');
  if (genEl) genEl.scrollIntoView({ behavior: 'smooth' });
  showToast(`Slot nomor urut ${urut} dipilih.`);
}

function resetLetterSignersToDefault() {
  const s = appState.settings;
  const hasSecondSigner = Boolean((s.sekretaris || '').trim());
  const sigModeEl = document.getElementById('ltr-sig-mode');
  if (sigModeEl) sigModeEl.value = hasSecondSigner ? 'double' : 'single';
  const sig1PrefixEl = document.getElementById('ltr-sig1-prefix');
  if (sig1PrefixEl) sig1PrefixEl.value = s.sig1Prefix || 'Mengetahui';
  const sig1RoleEl = document.getElementById('ltr-sig1-role');
  if (sig1RoleEl) sig1RoleEl.value = s.sig1Role || 'Direktur Utama';
  const sig1NameEl = document.getElementById('ltr-sig1-name');
  if (sig1NameEl) sig1NameEl.value = s.ketua || '';
  const sig2PrefixEl = document.getElementById('ltr-sig2-prefix');
  if (sig2PrefixEl) sig2PrefixEl.value = s.sig2Prefix || 'Dibuat oleh,';
  const sig2RoleEl = document.getElementById('ltr-sig2-role');
  if (sig2RoleEl) sig2RoleEl.value = s.sig2Role || 'Head Division';
  const sig2NameEl = document.getElementById('ltr-sig2-name');
  if (sig2NameEl) sig2NameEl.value = s.sekretaris || '';
  const fontFamilyEl = document.getElementById('ltr-font-family');
  if (fontFamilyEl) fontFamilyEl.value = s.letterFont || "'Times New Roman', Times, serif";
  const fontSizeEl = document.getElementById('ltr-font-size');
  if (fontSizeEl) fontSizeEl.value = String(s.letterFontSize || '9.0');
  toggleSecondSignerInput();
  renderLiveLetterPreview();
}

function toggleSecondSignerInput() {
  const mode = document.getElementById('ltr-sig-mode')?.value || 'double';
  const box2 = document.getElementById('ltr-sig2-box');
  const head1 = document.getElementById('ltr-sig1-heading');
  if (mode === 'single') {
    if (box2) box2.classList.add('hidden');
    if (head1) head1.textContent = 'Penandatangan Tunggal (Kanan)';
  } else {
    if (box2) box2.classList.remove('hidden');
    if (head1) head1.textContent = 'Penandatangan 1 (Kiri)';
  }
}

function onLetterTypeChange() {
  const typeEl = document.getElementById('ltr-type');
  const container = document.getElementById('dynamic-letter-fields');
  if (!typeEl || !container) return;
  const type = typeEl.value;
  if (type === 'SKET') {
    container.innerHTML = `
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Nama Lengkap Anggota</label>
        <input type="text" id="fld-nama" value="DmyGanz05 / dmy3003" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Nomor Anggota / NIP</label>
          <input type="text" id="fld-nik" value="5210" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Jabatan / Divisi</label>
          <input type="text" id="fld-jabatan" value="Division of Administration & Operation" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Keperluan Surat Keterangan</label>
        <textarea id="fld-keperluan" rows="2" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500">Menerangkan bahwa yang bersangkutan benar merupakan anggota aktif dan berpartisipasi dalam kegiatan komunitas.</textarea>
      </div>
    `;
  } else if (type === 'SP') {
    container.innerHTML = `
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Tingkat Peringatan</label>
          <select id="fld-spLevel" onchange="renderLiveLetterPreview()" class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500">
            <option value="Surat Peringatan Pertama (SP-1)">Surat Peringatan Pertama (SP-1)</option>
            <option value="Surat Peringatan Kedua (SP-2)">Surat Peringatan Kedua (SP-2)</option>
            <option value="Surat Peringatan Ketiga / Terakhir (SP-3)">Surat Peringatan Ketiga / Terakhir (SP-3)</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Nomor Anggota / NIP</label>
          <input type="text" id="fld-nik" value="5226" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Nama Penerima SP</label>
          <input type="text" id="fld-nama" value="baraaaloverblx / barzz_project" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Jabatan / Divisi</label>
          <input type="text" id="fld-jabatan" value="Division of Operations" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Uraian Pelanggaran / Ketidaksesuaian</label>
        <textarea id="fld-pelanggaran" rows="2" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500">Tidak menghadiri rapat koordinasi wajib sebanyak 3 (tiga) kali berturut-turut tanpa keterangan resmi kepada pengurus.</textarea>
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Tindak Lanjut / Harapan Perbaikan</label>
        <input type="text" id="fld-tindakLanjut" value="Diharapkan segera melakukan konfirmasi kepada pengurus maksimal 3x24 jam dan memperbaiki kedisiplinan." oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
      </div>
    `;
  } else if (type === 'UND') {
    container.innerHTML = `
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Kepada Yth. (Tujuan Undangan)</label>
        <input type="text" id="fld-kepada" value="Seluruh Pengurus dan Anggota Aktif Komunitas" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Nama Acara / Kegiatan</label>
        <input type="text" id="fld-acara" value="Musyawarah Kerja & Evaluasi Program Komunitas" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Hari, Tanggal Acara</label>
          <input type="text" id="fld-hariTanggal" value="Sabtu, 5 Desember 2026" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Waktu / Pukul</label>
          <input type="text" id="fld-waktu" value="13.00 WIB - Selesai" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Tempat / Lokasi</label>
        <input type="text" id="fld-tempat" value="Aula Sekretariat Komunitas" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Agenda Pembahasan</label>
        <textarea id="fld-agenda" rows="2" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500">1. Evaluasi capaian program kerja bulan berjalan\n2. Perencanaan kegiatan kolaborasi bulan depan</textarea>
      </div>
    `;
  } else if (type === 'MUT') {
    container.innerHTML = `
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Nama Anggota Dimutasi</label>
          <input type="text" id="fld-nama" value="arzunayoikosen / juntemanmu" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Nomor Anggota / NIP</label>
          <input type="text" id="fld-nik" value="5214" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Jabatan / Divisi Lama</label>
          <input type="text" id="fld-jabatanLama" value="Staff" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Jabatan / Divisi Baru</label>
          <input type="text" id="fld-jabatanBaru" value="Developer" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Tanggal Efektif Berlaku</label>
        <input type="date" id="fld-tanggalEfektif" value="${getTodayISO()}" onchange="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Pertimbangan / Alasan Mutasi</label>
        <textarea id="fld-alasan" rows="2" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500">Penyesuaian struktur organisasi dan optimalisasi kompetensi anggota pada posisi baru.</textarea>
      </div>
    `;
  } else if (type === 'PHK') {
    container.innerHTML = `
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Nama Anggota Diberhentikan</label>
          <input type="text" id="fld-nama" value="baraaaloverblx / barzz_project" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Nomor Anggota / NIP</label>
          <input type="text" id="fld-nik" value="5226" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Jabatan Terakhir</label>
          <input type="text" id="fld-jabatan" value="Staff" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Tanggal Efektif Pemberhentian</label>
          <input type="date" id="fld-tanggalEfektif" value="${getTodayISO()}" onchange="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Dasar Keputusan / Alasan Pemberhentian</label>
        <textarea id="fld-alasan" rows="2" oninput="renderLiveLetterPreview()" required class="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-indigo-500">Pelanggaran berat terhadap kode etik dan tata tertib komunitas setelah diberikan surat peringatan sebelumnya.</textarea>
      </div>
    `;
  }
  applySelectedPegawaiToFields();
  renderLiveLetterPreview();
}

function collectCurrentLetterPayload() {
  const s = appState.settings;
  const slotUrut = document.getElementById('ltr-slot')?.value || '002';
  const type = document.getElementById('ltr-type')?.value || 'SKET';
  const city = document.getElementById('ltr-city')?.value.trim() || s.city || 'Jakarta';
  const date = document.getElementById('ltr-date')?.value || getTodayISO();
  const roman = getRomanMonth(date);
  const year = date ? date.split('-')[0] : (s.year || '2026');
  const nomorLengkap = `${slotUrut}/${type}/${s.code || 'NR'}/${roman}/${year}`;

  const sigMode = document.getElementById('ltr-sig-mode')?.value || 'double';
  const fontFamily = document.getElementById('ltr-font-family')?.value || s.letterFont || "'Times New Roman', Times, serif";
  const fontSize = parseFloat(document.getElementById('ltr-font-size')?.value || s.letterFontSize || '9.0') || 9.0;
  const signers = {
    mode: sigMode,
    sig1Prefix: document.getElementById('ltr-sig1-prefix')?.value.trim() || s.sig1Prefix || 'Mengetahui',
    sig1Role: document.getElementById('ltr-sig1-role')?.value.trim() || s.sig1Role || 'Direktur Utama',
    sig1Name: document.getElementById('ltr-sig1-name')?.value.trim() || s.ketua || '',
    sig2Prefix: document.getElementById('ltr-sig2-prefix')?.value.trim() || '',
    sig2Role: document.getElementById('ltr-sig2-role')?.value.trim() || '',
    sig2Name: document.getElementById('ltr-sig2-name')?.value.trim() || '',
  };

  const fields = {};
  let recipientSummary = '';

  if (type === 'SKET') {
    fields.nama = document.getElementById('fld-nama')?.value || '';
    fields.nik = document.getElementById('fld-nik')?.value || '';
    fields.jabatan = document.getElementById('fld-jabatan')?.value || '';
    fields.keperluan = document.getElementById('fld-keperluan')?.value || '';
    recipientSummary = `${fields.nama} — Surat Keterangan`;
  } else if (type === 'SP') {
    fields.spLevel = document.getElementById('fld-spLevel')?.value || 'Surat Peringatan Pertama (SP-1)';
    fields.nama = document.getElementById('fld-nama')?.value || '';
    fields.nik = document.getElementById('fld-nik')?.value || '';
    fields.jabatan = document.getElementById('fld-jabatan')?.value || '';
    fields.pelanggaran = document.getElementById('fld-pelanggaran')?.value || '';
    fields.tindakLanjut = document.getElementById('fld-tindakLanjut')?.value || '';
    recipientSummary = `${fields.nama} — ${fields.spLevel}`;
  } else if (type === 'UND') {
    fields.kepada = document.getElementById('fld-kepada')?.value || '';
    fields.acara = document.getElementById('fld-acara')?.value || '';
    fields.hariTanggal = document.getElementById('fld-hariTanggal')?.value || '';
    fields.waktu = document.getElementById('fld-waktu')?.value || '';
    fields.tempat = document.getElementById('fld-tempat')?.value || '';
    fields.agenda = document.getElementById('fld-agenda')?.value || '';
    recipientSummary = `${fields.kepada} — ${fields.acara}`;
  } else if (type === 'MUT') {
    fields.nama = document.getElementById('fld-nama')?.value || '';
    fields.nik = document.getElementById('fld-nik')?.value || '';
    fields.jabatanLama = document.getElementById('fld-jabatanLama')?.value || '';
    fields.jabatanBaru = document.getElementById('fld-jabatanBaru')?.value || '';
    fields.tanggalEfektif = document.getElementById('fld-tanggalEfektif')?.value || '';
    fields.alasan = document.getElementById('fld-alasan')?.value || '';
    recipientSummary = `${fields.nama} — Mutasi ke ${fields.jabatanBaru}`;
  } else if (type === 'PHK') {
    fields.nama = document.getElementById('fld-nama')?.value || '';
    fields.nik = document.getElementById('fld-nik')?.value || '';
    fields.jabatan = document.getElementById('fld-jabatan')?.value || '';
    fields.tanggalEfektif = document.getElementById('fld-tanggalEfektif')?.value || '';
    fields.alasan = document.getElementById('fld-alasan')?.value || '';
    recipientSummary = `${fields.nama} — Pemberhentian Keanggotaan`;
  }

  return {
    slotUrut,
    nomorLengkap,
    type,
    typeLabel: LETTER_TYPE_NAMES[type] || 'Surat Resmi',
    city,
    date,
    recipientSummary,
    fields,
    signers,
    fontFamily,
    fontSize,
  };
}

function buildLetterDocumentHTML(letter) {
  const s = appState.settings;
  const f = letter.fields || {};
  const fontFamily = letter.fontFamily || s.letterFont || "'Times New Roman', Times, serif";
  const basePt = parseFloat(letter.fontSize || s.letterFontSize || '9.0') || 9.0;
  const titlePt = (basePt + 2.5).toFixed(1);
  const logoPx = Number(s.logoSize) || 64;
  const sig = letter.signers || {
    mode: (s.sekretaris || '').trim() ? 'double' : 'single',
    sig1Prefix: s.sig1Prefix || 'Mengetahui',
    sig1Role: s.sig1Role || 'Direktur Utama',
    sig1Name: s.ketua || '',
    sig2Prefix: s.sig2Prefix || 'Dibuat oleh,',
    sig2Role: s.sig2Role || 'Head Division',
    sig2Name: s.sekretaris || '',
  };

  let logoHTML = '';
  if (s.logoMode === 'custom' && s.logoDataUrl) {
    logoHTML = `<img src="${s.logoDataUrl}" alt="Logo" style="width:${logoPx}px;height:${logoPx}px;object-fit:contain;flex-shrink:0;" />`;
  } else if (s.logoMode !== 'none') {
    logoHTML = `
      <div style="width:${logoPx}px;height:${logoPx}px;flex-shrink:0;border:2px solid #0f172a;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:sans-serif;font-weight:800;font-size:${Math.max(11, Math.round(logoPx * 0.23))}px;color:#0f172a;">
        ${escapeHTML((s.code || 'NR').slice(0, 4))}
      </div>
    `;
  }

  let bodyHTML = '';
  if (letter.type === 'SKET') {
    bodyHTML = `
      <div style="text-align:center;margin:18px 0 14px;">
        <div style="font-size:${titlePt}pt;font-weight:bold;text-decoration:underline;letter-spacing:0.5px;">SURAT KETERANGAN</div>
        <div style="font-size:${basePt}pt;margin-top:2px;">Nomor: ${escapeHTML(letter.nomorLengkap)}</div>
      </div>
      <p style="text-align:justify;margin-bottom:10px;">Yang bertanda tangan di bawah ini, Pengurus <strong>${escapeHTML(s.name)}</strong>, dengan ini menerangkan bahwa:</p>
      <table style="width:100%;margin:10px 0 14px 14px;border-collapse:collapse;font-size:${basePt}pt;">
        <tr><td style="width:170px;padding:3px 0;">Nama Lengkap</td><td style="width:14px;">:</td><td><strong>${escapeHTML(f.nama)}</strong></td></tr>
        <tr><td style="padding:3px 0;">Nomor Anggota / NIP</td><td>:</td><td>${escapeHTML(f.nik || '-')}</td></tr>
        <tr><td style="padding:3px 0;">Jabatan / Divisi</td><td>:</td><td>${escapeHTML(f.jabatan)}</td></tr>
      </table>
      <p style="text-align:justify;margin-bottom:10px;">${escapeHTML(f.keperluan)}</p>
      <p style="text-align:justify;">Demikian surat keterangan ini dibuat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.</p>
    `;
  } else if (letter.type === 'SP') {
    bodyHTML = `
      <div style="text-align:center;margin:18px 0 14px;">
        <div style="font-size:${titlePt}pt;font-weight:bold;text-decoration:underline;letter-spacing:0.5px;">SURAT PERINGATAN</div>
        <div style="font-size:${basePt}pt;margin-top:2px;">Nomor: ${escapeHTML(letter.nomorLengkap)}</div>
      </div>
      <p style="margin-bottom:8px;">Ditujukan kepada:</p>
      <table style="width:100%;margin:6px 0 12px 14px;border-collapse:collapse;font-size:${basePt}pt;">
        <tr><td style="width:170px;padding:3px 0;">Nama Lengkap</td><td style="width:14px;">:</td><td><strong>${escapeHTML(f.nama)}</strong></td></tr>
        <tr><td style="padding:3px 0;">Nomor Anggota / NIP</td><td>:</td><td>${escapeHTML(f.nik || '-')}</td></tr>
        <tr><td style="padding:3px 0;">Jabatan / Divisi</td><td>:</td><td>${escapeHTML(f.jabatan)}</td></tr>
      </table>
      <p style="text-align:justify;margin-bottom:8px;">Berdasarkan hasil evaluasi kedisiplinan dan tata tertib organisasi, Pengurus <strong>${escapeHTML(s.name)}</strong> menerbitkan <strong>${escapeHTML(f.spLevel)}</strong> kepada Saudara/i dikarenakan:</p>
      <div style="padding:8px 12px;border-left:3px solid #0f172a;background:#f8fafc;margin:8px 0 12px;text-align:justify;">
        ${escapeHTML(f.pelanggaran)}
      </div>
      <p style="text-align:justify;margin-bottom:8px;">${escapeHTML(f.tindakLanjut)}</p>
      <p style="text-align:justify;">Demikian surat peringatan ini disampaikan untuk menjadi perhatian dan dilaksanakan dengan penuh tanggung jawab.</p>
    `;
  } else if (letter.type === 'UND') {
    const agendaLines = (f.agenda || '').split('\n').map((l) => `<div>${escapeHTML(l)}</div>`).join('');
    bodyHTML = `
      <table style="width:100%;margin-top:16px;font-size:${basePt}pt;">
        <tr><td style="width:85px;">Nomor</td><td style="width:14px;">:</td><td>${escapeHTML(letter.nomorLengkap)}</td></tr>
        <tr><td>Lampiran</td><td>:</td><td>-</td></tr>
        <tr><td>Perihal</td><td>:</td><td><strong>Undangan ${escapeHTML(f.acara)}</strong></td></tr>
      </table>
      <div style="margin:14px 0;">
        <div>Kepada Yth.</div>
        <div><strong>${escapeHTML(f.kepada)}</strong></div>
        <div>di Tempat</div>
      </div>
      <p style="text-align:justify;margin-bottom:8px;">Dengan hormat,</p>
      <p style="text-align:justify;margin-bottom:10px;">Sehubungan dengan akan dilaksanakannya kegiatan <strong>${escapeHTML(f.acara)}</strong>, kami mengundang Saudara/i untuk hadir pada:</p>
      <table style="width:100%;margin:8px 0 12px 14px;border-collapse:collapse;font-size:${basePt}pt;">
        <tr><td style="width:140px;padding:3px 0;">Hari, Tanggal</td><td style="width:14px;">:</td><td><strong>${escapeHTML(f.hariTanggal)}</strong></td></tr>
        <tr><td style="padding:3px 0;">Waktu</td><td>:</td><td>${escapeHTML(f.waktu)}</td></tr>
        <tr><td style="padding:3px 0;">Tempat</td><td>:</td><td>${escapeHTML(f.tempat)}</td></tr>
        <tr><td style="padding:3px 0;vertical-align:top;">Agenda</td><td style="vertical-align:top;">:</td><td>${agendaLines}</td></tr>
      </table>
      <p style="text-align:justify;">Mengingat pentingnya acara tersebut, dimohon kehadiran Saudara/i tepat pada waktunya. Atas perhatian dan kehadirannya kami ucapkan terima kasih.</p>
    `;
  } else if (letter.type === 'MUT') {
    bodyHTML = `
      <div style="text-align:center;margin:18px 0 14px;">
        <div style="font-size:${titlePt}pt;font-weight:bold;text-decoration:underline;letter-spacing:0.5px;">SURAT KEPUTUSAN MUTASI</div>
        <div style="font-size:${basePt}pt;margin-top:2px;">Nomor: ${escapeHTML(letter.nomorLengkap)}</div>
      </div>
      <p style="text-align:justify;margin-bottom:10px;">Berdasarkan pertimbangan kebutuhan organisasi dan pengembangan sumber daya anggota di lingkungan <strong>${escapeHTML(s.name)}</strong>, dengan ini memutuskan melakukan mutasi jabatan/divisi terhadap:</p>
      <table style="width:100%;margin:8px 0 12px 14px;border-collapse:collapse;font-size:${basePt}pt;">
        <tr><td style="width:180px;padding:3px 0;">Nama Lengkap</td><td style="width:14px;">:</td><td><strong>${escapeHTML(f.nama)}</strong></td></tr>
        <tr><td style="padding:3px 0;">Nomor Anggota / NIP</td><td>:</td><td>${escapeHTML(f.nik || '-')}</td></tr>
        <tr><td style="padding:3px 0;">Jabatan / Divisi Lama</td><td>:</td><td>${escapeHTML(f.jabatanLama)}</td></tr>
        <tr><td style="padding:3px 0;">Jabatan / Divisi Baru</td><td>:</td><td><strong>${escapeHTML(f.jabatanBaru)}</strong></td></tr>
        <tr><td style="padding:3px 0;">Terhitung Mulai Tanggal</td><td>:</td><td>${formatTanggalIndo(f.tanggalEfektif)}</td></tr>
      </table>
      <p style="text-align:justify;margin-bottom:8px;"><strong>Pertimbangan Mutasi:</strong> ${escapeHTML(f.alasan)}</p>
      <p style="text-align:justify;">Demikian surat mutasi ini ditetapkan untuk dilaksanakan dengan penuh tanggung jawab dan dedikasi.</p>
    `;
  } else if (letter.type === 'PHK') {
    bodyHTML = `
      <div style="text-align:center;margin:18px 0 14px;">
        <div style="font-size:${titlePt}pt;font-weight:bold;text-decoration:underline;letter-spacing:0.5px;">SURAT KEPUTUSAN PEMBERHENTIAN</div>
        <div style="font-size:${basePt}pt;margin-top:2px;">Nomor: ${escapeHTML(letter.nomorLengkap)}</div>
      </div>
      <p style="text-align:justify;margin-bottom:10px;">Berdasarkan hasil rapat pleno pengurus <strong>${escapeHTML(s.name)}</strong> serta evaluasi menyeluruh terhadap kepatuhan tata tertib organisasi, dengan ini memutuskan memberhentikan keanggotaan / kepengurusan:</p>
      <table style="width:100%;margin:8px 0 12px 14px;border-collapse:collapse;font-size:${basePt}pt;">
        <tr><td style="width:180px;padding:3px 0;">Nama Lengkap</td><td style="width:14px;">:</td><td><strong>${escapeHTML(f.nama)}</strong></td></tr>
        <tr><td style="padding:3px 0;">Nomor Anggota / NIP</td><td>:</td><td>${escapeHTML(f.nik || '-')}</td></tr>
        <tr><td style="padding:3px 0;">Jabatan Terakhir</td><td>:</td><td>${escapeHTML(f.jabatan)}</td></tr>
        <tr><td style="padding:3px 0;">Tanggal Efektif</td><td>:</td><td>${formatTanggalIndo(f.tanggalEfektif)}</td></tr>
      </table>
      <p style="text-align:justify;margin-bottom:8px;"><strong>Dasar Pemberhentian:</strong> ${escapeHTML(f.alasan)}</p>
      <p style="text-align:justify;">Terhitung sejak tanggal efektif tersebut, segala hak, wewenang, dan atribut yang melekat pada jabatan yang bersangkutan dinyatakan dicabut dan tidak berlaku lagi.</p>
    `;
  }

  const showSecondCol = sig.mode === 'double' && Boolean((sig.sig2Name || '').trim() || (sig.sig2Role || '').trim());
  const signatureHTML = showSecondCol
    ? `
      <div style="margin-top:32px;display:flex;justify-content:space-between;align-items:flex-start;font-size:${basePt}pt;">
        <div style="width:45%;text-align:center;">
          <div style="margin-top:18px;">${escapeHTML(sig.sig1Prefix)}</div>
          <div>${escapeHTML(sig.sig1Role)}</div>
          <div style="height:56px;"></div>
          <div style="font-weight:bold;text-decoration:underline;">${escapeHTML(sig.sig1Name)}</div>
        </div>
        <div style="width:45%;text-align:center;">
          <div>${escapeHTML(letter.city)}, ${formatTanggalIndo(letter.date)}</div>
          <div>${escapeHTML(sig.sig2Prefix)}</div>
          <div>${escapeHTML(sig.sig2Role)}</div>
          <div style="height:56px;"></div>
          <div style="font-weight:bold;text-decoration:underline;">${escapeHTML(sig.sig2Name)}</div>
        </div>
      </div>
    `
    : `
      <div style="margin-top:32px;display:flex;justify-content:flex-end;font-size:${basePt}pt;">
        <div style="width:48%;text-align:center;">
          <div>${escapeHTML(letter.city)}, ${formatTanggalIndo(letter.date)}</div>
          <div>${escapeHTML(sig.sig1Prefix)}</div>
          <div>${escapeHTML(sig.sig1Role)}</div>
          <div style="height:56px;"></div>
          <div style="font-weight:bold;text-decoration:underline;">${escapeHTML(sig.sig1Name)}</div>
        </div>
      </div>
    `;

  return `
    <div style="font-family:${fontFamily};font-size:${basePt}pt;line-height:1.5;color:#0f172a;">
      <div style="display:flex;align-items:center;gap:14px;padding-bottom:10px;border-bottom:3px double #0f172a;">
        ${logoHTML}
        <div style="flex:1;text-align:center;">
          <div style="font-size:20px;font-weight:bold;letter-spacing:0.4px;text-transform:uppercase;line-height:1.25;">${escapeHTML(s.name)}</div>
          <div style="font-size:18px;font-weight:bold;color:#1e293b;margin-top:2px;line-height:1.25;">${escapeHTML(s.subtitle)}</div>
          <div style="font-size:11px;color:#334155;margin-top:3px;line-height:1.35;">${escapeHTML(s.address)}</div>
          <div style="font-size:10px;color:#475569;margin-top:1px;line-height:1.3;">Email: ${escapeHTML(s.email)} | Telp/WA: ${escapeHTML(s.phone)}</div>
        </div>
      </div>
      <div style="font-size:${basePt}pt;">
        ${bodyHTML}
      </div>
      ${signatureHTML}
    </div>
  `;
}

function renderLiveLetterPreview() {
  const payload = collectCurrentLetterPayload();
  const badge = document.getElementById('preview-nomor-badge');
  if (badge) badge.textContent = payload.nomorLengkap;
  const previewEl = document.getElementById('live-a4-preview');
  if (previewEl) previewEl.innerHTML = buildLetterDocumentHTML(payload);
}

function handleSaveSurat(e) {
  e.preventDefault();
  const payload = collectCurrentLetterPayload();
  const slot = appState.suratSlots.find((s) => s.urut === payload.slotUrut && s.status === 'Belum Digunakan');
  if (!slot) {
    showToast('Pilih slot nomor surat yang masih tersedia terlebih dahulu.', 'error');
    return;
  }

  slot.status = 'Sudah Digunakan';
  slot.nomorLengkap = payload.nomorLengkap;
  slot.jenis = payload.typeLabel;
  slot.perihal = payload.recipientSummary;
  slot.tanggal = payload.date;
  slot.letterData = payload;

  saveAppState();
  syncGlobalBrandUI();
  renderSuratModule();
  showToast(`Surat ${payload.nomorLengkap} berhasil disimpan & nomor ditandai terpakai.`);
}

function printCurrentDraft() {
  const payload = collectCurrentLetterPayload();
  const printArea = document.getElementById('print-area');
  printArea.innerHTML = buildLetterDocumentHTML(payload);
  window.print();
}

function viewIssuedLetter(urut) {
  const slot = appState.suratSlots.find((s) => s.urut === urut);
  if (!slot || !slot.letterData) return;
  activeModalLetter = slot.letterData;
  document.getElementById('modal-letter-title').textContent = slot.jenis || 'Arsip Surat Resmi';
  document.getElementById('modal-letter-subtitle').textContent = slot.nomorLengkap;
  document.getElementById('modal-a4-content').innerHTML = buildLetterDocumentHTML(slot.letterData);
  const modal = document.getElementById('letter-view-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeLetterModal() {
  const modal = document.getElementById('letter-view-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  activeModalLetter = null;
}

function printModalLetter() {
  if (!activeModalLetter) return;
  const printArea = document.getElementById('print-area');
  printArea.innerHTML = buildLetterDocumentHTML(activeModalLetter);
  window.print();
}

// =========================================================
// 6B. MODUL VERIFIKASI DOKUMEN, TTE QR, WATERMARK & TEMBUSAN
// =========================================================
function generateVerificationHash(text) {
  let hash = 5381;
  const str = String(text || 'SIMKOM');
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
  }
  return 'TTE-' + Math.abs(hash).toString(16).toUpperCase().padStart(8, '0');
}

function renderVerifikasiModule() {
  const sourceSel = document.getElementById('ver-source-select');
  const prevVal = sourceSel?.value || 'manual';
  const usedSlots = appState.suratSlots.filter((s) => s.status === 'Sudah Digunakan' && s.letterData);

  if (sourceSel) {
    sourceSel.innerHTML =
      `<option value="manual">-- Buat Lembar Pengesahan / Dokumen Mandiri --</option>` +
      usedSlots.map((slot) => `<option value="${escapeHTML(slot.urut)}">Surat Terbit: ${escapeHTML(slot.nomorLengkap)} (${escapeHTML(slot.jenis)})</option>`).join('');
    if (prevVal === 'manual' || usedSlots.some((s) => s.urut === prevVal)) {
      sourceSel.value = prevVal;
    }
  }

  const empPicker = document.getElementById('ver-emp-picker');
  const ccEmpSelect = document.getElementById('ver-cc-emp-select');
  const empOptions = appState.pegawai
    .map((p) => {
      const divisiLabel = (p.divisi || '').trim() || p.jabatan;
      return `<option value="${escapeHTML(p.id)}">${escapeHTML(divisiLabel)} - ${escapeHTML(p.nama)}</option>`;
    })
    .join('');

  if (empPicker) {
    empPicker.innerHTML = `<option value="">-- Pilih Pegawai Penandatangan --</option>` + empOptions;
  }
  if (ccEmpSelect) {
    ccEmpSelect.innerHTML = `<option value="">+ Pilih Pegawai untuk Tembusan...</option>` + empOptions;
  }

  const dateInput = document.getElementById('ver-doc-date');
  if (dateInput && !dateInput.value) dateInput.value = getTodayISO();

  const roleInput = document.getElementById('ver-sig-role');
  const nameInput = document.getElementById('ver-sig-name');
  if (roleInput && !roleInput.value) roleInput.value = appState.settings.sig1Role || 'Direktur Utama';
  if (nameInput && !nameInput.value) nameInput.value = appState.settings.ketua || '';

  onVerSourceChange();
  renderVerTembusanList();
}

function syncVerSignersFromSettings() {
  document.getElementById('ver-sig-prefix').value = 'Disahkan secara elektronik oleh,';
  document.getElementById('ver-sig-role').value = appState.settings.sig1Role || 'Direktur Utama';
  document.getElementById('ver-sig-name').value = appState.settings.ketua || '';
  renderVerifikasiPreview();
  showToast('Data pejabat penandatangan diisi dari Pengaturan Komunitas.');
}

function applyVerEmployee(empId) {
  if (!empId) return;
  const emp = appState.pegawai.find((p) => p.id === empId);
  if (!emp) return;
  document.getElementById('ver-sig-role').value = emp.divisi ? `${emp.divisi}` : emp.jabatan;
  document.getElementById('ver-sig-name').value = emp.nama;
  renderVerifikasiPreview();
}

function onVerSourceChange() {
  const val = document.getElementById('ver-source-select')?.value || 'manual';
  const manualBox = document.getElementById('ver-manual-fields');
  if (manualBox) {
    if (val === 'manual') {
      manualBox.classList.remove('hidden');
    } else {
      manualBox.classList.add('hidden');
    }
  }
  renderVerifikasiPreview();
}

function renderVerTembusanList() {
  const container = document.getElementById('ver-cc-list');
  if (!container) return;
  if (verTembusanList.length === 0) {
    container.innerHTML = `<p class="text-[11px] text-slate-400 italic py-1">Belum ada daftar tembusan.</p>`;
    return;
  }
  container.innerHTML = verTembusanList.map((item, idx) => `
    <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200/80 text-xs">
      <div class="truncate">
        <span class="font-mono text-[11px] text-slate-400 mr-1">${idx + 1}.</span>
        <span class="font-semibold text-slate-800">${escapeHTML(item.jabatan)}</span>
        <span class="text-slate-400 mx-1">-</span>
        <span class="text-slate-700">${escapeHTML(item.nama)}</span>
      </div>
      <button type="button" onclick="removeVerTembusan('${item.id}')" class="text-slate-400 hover:text-rose-600 font-bold text-sm leading-none px-1" title="Hapus Tembusan">&times;</button>
    </div>
  `).join('');
}

function addVerTembusanFromEmp() {
  const sel = document.getElementById('ver-cc-emp-select');
  const empId = sel?.value;
  if (!empId) {
    showToast('Pilih pegawai dari daftar terlebih dahulu.', 'warning');
    return;
  }
  const emp = appState.pegawai.find((p) => p.id === empId);
  if (!emp) return;
  const divisiLabel = (emp.divisi || '').trim() || emp.jabatan;
  verTembusanList.push({
    id: 'cc-' + Date.now(),
    jabatan: divisiLabel,
    nama: emp.nama,
  });
  sel.value = '';
  saveAppState();
  renderVerTembusanList();
  renderVerifikasiPreview();
}

function addVerTembusanManual() {
  const roleEl = document.getElementById('ver-cc-role');
  const nameEl = document.getElementById('ver-cc-name');
  const jabatan = roleEl?.value.trim() || '';
  const nama = nameEl?.value.trim() || '';
  if (!jabatan || !nama) {
    showToast('Isi Jabatan dan Nama untuk menambahkan tembusan.', 'warning');
    return;
  }
  verTembusanList.push({
    id: 'cc-' + Date.now(),
    jabatan,
    nama,
  });
  roleEl.value = '';
  nameEl.value = '';
  saveAppState();
  renderVerTembusanList();
  renderVerifikasiPreview();
}

function removeVerTembusan(id) {
  verTembusanList = verTembusanList.filter((item) => item.id !== id);
  saveAppState();
  renderVerTembusanList();
  renderVerifikasiPreview();
}

function buildVerifikasiDocumentHTML(qrContainerId = 'ver-qr-live') {
  const s = appState.settings;
  const sourceVal = document.getElementById('ver-source-select')?.value || 'manual';
  const showWatermark = document.getElementById('ver-wm-toggle')?.checked ?? true;
  const showFooter = document.getElementById('ver-footer-toggle')?.checked ?? true;
  const footerText = document.getElementById('ver-footer-text')?.value.trim() || 'Dokumen ini telah ditandatangani secara elektronik menggunakan TTE QR Resmi.';

  const sigPrefix = document.getElementById('ver-sig-prefix')?.value.trim() || 'Disahkan secara elektronik oleh,';
  const sigRole = document.getElementById('ver-sig-role')?.value.trim() || s.sig1Role || 'Direktur Utama';
  const sigName = document.getElementById('ver-sig-name')?.value.trim() || s.ketua || '';

  let docNomor = document.getElementById('ver-doc-nomor')?.value.trim() || '001/VER/NR/XII/2026';
  let docDate = document.getElementById('ver-doc-date')?.value || getTodayISO();
  let docTitle = document.getElementById('ver-doc-title')?.value.trim() || 'LEMBAR PENGESAHAN & VERIFIKASI DOKUMEN RESMI';
  let docDesc = document.getElementById('ver-doc-desc')?.value.trim() || '';

  let coreContentHTML = '';
  if (sourceVal !== 'manual') {
    const slot = appState.suratSlots.find((item) => item.urut === sourceVal && item.letterData);
    if (slot && slot.letterData) {
      docNomor = slot.nomorLengkap;
      docDate = slot.tanggal || docDate;
      docTitle = `${slot.jenis.toUpperCase()} — ${slot.perihal}`;
      const baseHTML = buildLetterDocumentHTML(slot.letterData);
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = baseHTML;
      const rootDiv = tempDiv.firstElementChild;
      if (rootDiv && rootDiv.children.length >= 2) {
        coreContentHTML = rootDiv.children[1].outerHTML;
      }
    }
  }

  if (!coreContentHTML) {
    coreContentHTML = `
      <div style="text-align:center;margin:18px 0 14px;">
        <div style="font-size:13pt;font-weight:bold;text-decoration:underline;letter-spacing:0.5px;">${escapeHTML(docTitle)}</div>
        <div style="font-size:10.5pt;margin-top:2px;">Nomor: ${escapeHTML(docNomor)}</div>
      </div>
      <p style="text-align:justify;margin-bottom:12px;">${escapeHTML(docDesc)}</p>
      <table style="width:100%;margin:10px 0 14px 10px;border-collapse:collapse;font-size:10.5pt;">
        <tr><td style="width:175px;padding:3px 0;">Instansi / Organisasi</td><td style="width:14px;">:</td><td><strong>${escapeHTML(s.name)}</strong></td></tr>
        <tr><td style="padding:3px 0;">Nomor Registrasi</td><td>:</td><td style="font-family:monospace;">${escapeHTML(docNomor)}</td></tr>
        <tr><td style="padding:3px 0;">Tanggal Pengesahan</td><td>:</td><td>${escapeHTML(s.city || 'Jakarta')}, ${formatTanggalIndo(docDate)}</td></tr>
        <tr><td style="padding:3px 0;">Status Keabsahan</td><td>:</td><td><strong style="color:#047857;">SAH & TERVERIFIKASI ELEKTRONIK</strong></td></tr>
      </table>
    `;
  }

  const verifyHash = generateVerificationHash(`${docNomor}|${sigName}|${docDate}`);
  const hashBadge = document.getElementById('ver-hash-badge');
  if (hashBadge) hashBadge.textContent = `ID-VER: #${verifyHash}`;

  const logoPx = Number(s.logoSize) || 64;
  let logoHTML = '';
  let watermarkLogoHTML = '';
  if (s.logoMode === 'custom' && s.logoDataUrl) {
    logoHTML = `<img src="${s.logoDataUrl}" alt="Logo" style="width:${logoPx}px;height:${logoPx}px;object-fit:contain;flex-shrink:0;" />`;
    watermarkLogoHTML = `<img src="${s.logoDataUrl}" alt="Watermark" style="width:190px;height:190px;object-fit:contain;margin:0 auto 10px;" />`;
  } else if (s.logoMode !== 'none') {
    logoHTML = `
      <div style="width:${logoPx}px;height:${logoPx}px;flex-shrink:0;border:2px solid #0f172a;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:sans-serif;font-weight:800;font-size:${Math.max(11, Math.round(logoPx * 0.23))}px;color:#0f172a;">
        ${escapeHTML((s.code || 'NR').slice(0, 4))}
      </div>
    `;
    watermarkLogoHTML = `
      <div style="width:150px;height:150px;margin:0 auto 10px;border:5px solid #0f172a;border-radius:26px;display:flex;align-items:center;justify-content:center;font-family:sans-serif;font-weight:900;font-size:34px;color:#0f172a;">
        ${escapeHTML((s.code || 'NR').slice(0, 4))}
      </div>
    `;
  }

  const watermarkHTML = showWatermark
    ? `
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:0;overflow:hidden;">
        <div style="transform:rotate(-24deg);opacity:0.065;text-align:center;max-width:85%;">
          ${watermarkLogoHTML}
          <div style="font-size:24pt;font-weight:900;text-transform:uppercase;letter-spacing:2px;color:#0f172a;line-height:1.15;">${escapeHTML(s.name)}</div>
          <div style="font-size:11pt;font-weight:700;letter-spacing:1.5px;color:#1e293b;margin-top:4px;">${escapeHTML(s.subtitle)}</div>
        </div>
      </div>
    `
    : '';

  const tembusanHTML = verTembusanList.length > 0
    ? `
      <div style="margin-top:24px;font-size:10pt;color:#0f172a;">
        <div style="font-weight:bold;text-decoration:underline;margin-bottom:4px;">Tembusan:</div>
        <ol style="margin:0;padding-left:18px;line-height:1.5;">
          ${verTembusanList.map((cc) => `<li>Yth. ${escapeHTML(cc.jabatan)} - ${escapeHTML(cc.nama)}</li>`).join('')}
        </ol>
      </div>
    `
    : '';

  const footerHTML = showFooter
    ? `
      <div style="margin-top:32px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:8.5pt;color:#1e293b;">
        <div style="line-height:1.4;max-width:440px;margin:0 auto;">
          ${escapeHTML(footerText)}
        </div>
        <div style="font-weight:bold;margin-top:4px;color:#0f172a;">Hlm. 1 I 1</div>
      </div>
    `
    : '';

  const basePt = parseFloat(s.letterFontSize || '9.0') || 9.0;
  const fontFamily = s.letterFont || "'Times New Roman', Times, serif";

  return `
    <div style="position:relative;font-family:${fontFamily};font-size:${basePt}pt;line-height:1.5;color:#0f172a;display:flex;flex-direction:column;min-height:245mm;justify-content:space-between;">
      ${watermarkHTML}
      <div style="position:relative;z-index:1;">
        <div style="display:flex;align-items:center;gap:14px;padding-bottom:10px;border-bottom:3px double #0f172a;">
          ${logoHTML}
          <div style="flex:1;text-align:center;">
            <div style="font-size:20px;font-weight:bold;letter-spacing:0.4px;text-transform:uppercase;line-height:1.25;">${escapeHTML(s.name)}</div>
            <div style="font-size:18px;font-weight:bold;color:#1e293b;margin-top:2px;line-height:1.25;">${escapeHTML(s.subtitle)}</div>
            <div style="font-size:11px;color:#334155;margin-top:3px;line-height:1.35;">${escapeHTML(s.address)}</div>
            <div style="font-size:10px;color:#475569;margin-top:1px;line-height:1.3;">Email: ${escapeHTML(s.email)} | Telp/WA: ${escapeHTML(s.phone)}</div>
          </div>
        </div>

        <div style="margin-top:8px;">
          ${coreContentHTML}
        </div>

        <div style="margin-top:26px;display:flex;justify-content:flex-start;align-items:flex-start;font-size:${basePt}pt;">
          <div style="width:55%;text-align:left;">
            <div>${escapeHTML(s.city || 'Batu')}, ${formatTanggalIndo(docDate)}</div>
            <div style="margin-top:2px;">${escapeHTML(sigPrefix)}</div>
            <div>${escapeHTML(sigRole)}</div>

            <div style="margin:10px 0 8px;display:inline-flex;align-items:center;justify-content:center;background:#ffffff;">
              <div id="${qrContainerId}" style="width:84px;height:84px;display:flex;align-items:center;justify-content:center;position:relative;"></div>
            </div>

            <div style="text-decoration:underline;margin-top:2px;">${escapeHTML(sigName)}</div>
          </div>
        </div>

        ${tembusanHTML}
      </div>

      <div style="position:relative;z-index:1;">
        ${footerHTML}
      </div>
    </div>
  `;
}

function renderBrandedQRCode(containerId, payloadText) {
  const target = document.getElementById(containerId);
  if (!target) return;
  target.innerHTML = '';

  const s = appState.settings;
  if (typeof window.QRCode === 'function') {
    new window.QRCode(target, {
      text: payloadText,
      width: 82,
      height: 82,
      colorDark: '#0f172a',
      colorLight: '#ffffff',
      correctLevel: window.QRCode.CorrectLevel.H,
    });
  } else {
    target.innerHTML = `<div style="width:82px;height:82px;border:1px solid #0f172a;font-size:7px;display:flex;align-items:center;justify-content:center;text-align:center;">QR TTE<br/>VERIFIED</div>`;
  }

  const badge = document.createElement('div');
  badge.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:22px;height:22px;background:#ffffff;border:1.5px solid #0f172a;border-radius:5px;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,0.15);';
  if (s.logoMode === 'custom' && s.logoDataUrl) {
    badge.innerHTML = `<img src="${s.logoDataUrl}" alt="Logo" style="width:18px;height:18px;object-fit:contain;" />`;
  } else {
    badge.innerHTML = `<span style="font-family:sans-serif;font-weight:900;font-size:7px;color:#0f172a;">${escapeHTML((s.code || 'NR').slice(0, 3))}</span>`;
  }
  target.appendChild(badge);
}

function renderVerifikasiPreview() {
  const previewEl = document.getElementById('live-verifikasi-preview');
  if (!previewEl) return;
  previewEl.innerHTML = buildVerifikasiDocumentHTML('ver-qr-live');

  const s = appState.settings;
  const sourceVal = document.getElementById('ver-source-select')?.value || 'manual';
  let docNomor = document.getElementById('ver-doc-nomor')?.value.trim() || '001/VER/NR/XII/2026';
  if (sourceVal !== 'manual') {
    const slot = appState.suratSlots.find((item) => item.urut === sourceVal);
    if (slot) docNomor = slot.nomorLengkap;
  }
  const sigName = document.getElementById('ver-sig-name')?.value.trim() || s.ketua || '';
  const sigRole = document.getElementById('ver-sig-role')?.value.trim() || s.sig1Role || '';
  const qrPayload = `VERIFIKASI RESMI ${s.name} | NO: ${docNomor} | OLEH: ${sigName} (${sigRole})`;

  renderBrandedQRCode('ver-qr-live', qrPayload);
}

function saveVerifiedDocumentState() {
  saveAppState();
  showToast('Dokumen verifikasi & konfigurasi TTE QR berhasil disahkan.');
}

function printVerifikasiDocument() 
{
  
  const printArea = document.getElementById('print-area');
  printArea.innerHTML = buildVerifikasiDocumentHTML('ver-qr-print');

  const s = appState.settings;
  const sourceVal = document.getElementById('ver-source-select')?.value || 'manual';
  let docNomor = document.getElementById('ver-doc-nomor')?.value.trim() || '001/VER/NR/XII/2026';
  if (sourceVal !== 'manual') {
    const slot = appState.suratSlots.find((item) => item.urut === sourceVal);
    if (slot) docNomor = slot.nomorLengkap;
  }
  const sigName = document.getElementById('ver-sig-name')?.value.trim() || s.ketua || '';
  const sigRole = document.getElementById('ver-sig-role')?.value.trim() || s.sig1Role || '';
  const qrPayload = `VERIFIKASI RESMI ${s.name} | NO: ${docNomor} | OLEH: ${sigName} (${sigRole})`;

  renderBrandedQRCode('ver-qr-print', qrPayload);
  setTimeout(() => {
    window.print();
  }, 150);
}
async function exportVerifikasiJPG() {
  const previewEl = document.getElementById('live-verifikasi-preview');
  if (!previewEl) return;

  if (typeof window.html2canvas !== 'function') {
    showToast('Library html2canvas belum siap. Periksa koneksi internet Anda.', 'error');
    return;
  }

  // Ambil nomor dokumen untuk penamaan file
  const sourceVal = document.getElementById('ver-source-select')?.value || 'manual';
  let docNomor = document.getElementById('ver-doc-nomor')?.value.trim() || '001-VER-NR';
  if (sourceVal !== 'manual') {
    const slot = appState.suratSlots.find((item) => item.urut === sourceVal);
    if (slot) docNomor = slot.nomorLengkap;
  }
  const safeFileName = `Dokumen_Terverifikasi_${docNomor.replace(/[\/\\:*?"<>|]/g, '-')}.jpg`;

  showToast('Sedang memproses gambar JPG resolusi tinggi...', 'warning');

  try {
    // Render elemen A4 menjadi canvas dengan skala 2x agar teks & QR tajam
    const canvas = await window.html2canvas(previewEl, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
    });

    // Konversi canvas ke format JPEG kualitas 95% dan picu unduhan
    const imgDataUrl = canvas.toDataURL('image/jpeg', 0.95);
    const link = document.createElement('a');
    link.href = imgDataUrl;
    link.download = safeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Berhasil diekspor: ${safeFileName}`);
  } catch (err) {
    console.error('Gagal mengekspor ke JPG:', err);
    showToast('Terjadi kesalahan saat mengekspor dokumen ke JPG.', 'error');
  }
}

// =========================================================
// 7. PENGATURAN KOMUNITAS & LOGO KOP SURAT
// =========================================================
function renderPengaturan() {
  const s = appState.settings;
  document.getElementById('set-name').value = s.name || '';
  document.getElementById('set-subtitle').value = s.subtitle || '';
  document.getElementById('set-address').value = s.address || '';
  document.getElementById('set-email').value = s.email || '';
  document.getElementById('set-phone').value = s.phone || '';
  document.getElementById('set-city').value = s.city || '';
  document.getElementById('set-code').value = s.code || '';
  document.getElementById('set-year').value = s.year || '';
  document.getElementById('set-letter-font').value = s.letterFont || "'Times New Roman', Times, serif";
  document.getElementById('set-letter-size').value = String(s.letterFontSize || '9.0');
  document.getElementById('set-sig1-prefix').value = s.sig1Prefix || 'Mengetahui';
  document.getElementById('set-sig1-role').value = s.sig1Role || 'Direktur Utama';
  document.getElementById('set-ketua').value = s.ketua || '';
  document.getElementById('set-sig2-prefix').value = s.sig2Prefix || '';
  document.getElementById('set-sig2-role').value = s.sig2Role || '';
  document.getElementById('set-sekretaris').value = s.sekretaris || '';

  tempLogoState = {
    mode: s.logoMode || 'default',
    dataUrl: s.logoDataUrl || '',
    size: Number(s.logoSize) || 64,
  };
  const sizeSlider = document.getElementById('set-logo-size');
  const sizeLabel = document.getElementById('set-logo-size-label');
  if (sizeSlider) sizeSlider.value = tempLogoState.size;
  if (sizeLabel) sizeLabel.textContent = `${tempLogoState.size}px`;
  renderLogoPreviewBox();
}

function handleLogoSizeChange(val) {
  const size = Number(val) || 64;
  tempLogoState.size = size;
  appState.settings.logoSize = size;
  const label = document.getElementById('set-logo-size-label');
  if (label) label.textContent = `${size}px`;
  renderLogoPreviewBox();
  saveAppState();
  renderLiveLetterPreview();
  renderVerifikasiPreview();
}

function renderLogoPreviewBox() {
  const box = document.getElementById('set-logo-preview-box');
  if (!box) return;
  const s = appState.settings;
  const previewScale = Math.min(72, Math.max(28, Math.round((tempLogoState.size || 64) * 0.72)));
  if (tempLogoState.mode === 'custom' && tempLogoState.dataUrl) {
    box.innerHTML = `<img src="${tempLogoState.dataUrl}" alt="Preview Logo" style="width:${previewScale}px;height:${previewScale}px;object-fit:contain;" />`;
  } else if (tempLogoState.mode === 'none') {
    box.innerHTML = `<span class="text-[11px] text-slate-400 font-medium text-center px-2">Tanpa Logo</span>`;
  } else {
    box.innerHTML = `
      <div style="width:${previewScale}px;height:${previewScale}px;" class="rounded-xl border-2 border-slate-900 flex items-center justify-center font-extrabold text-sm text-slate-900">
        ${escapeHTML((s.code || 'NR').slice(0, 4))}
      </div>
    `;
  }
}

function setLogoMode(mode) {
  tempLogoState.mode = mode;
  renderLogoPreviewBox();
}

function handleLogoUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 1024 * 1024) {
    showToast('Ukuran gambar maksimal 1MB.', 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = function (e) {
    tempLogoState.mode = 'custom';
    tempLogoState.dataUrl = e.target.result;
    renderLogoPreviewBox();
    showToast('Logo berhasil dimuat. Klik Simpan Pengaturan untuk menerapkan.');
  };
  reader.readAsDataURL(file);
}

function handleSaveSettings(e) {
  e.preventDefault();
  appState.settings = {
    name: document.getElementById('set-name').value.trim(),
    subtitle: document.getElementById('set-subtitle').value.trim(),
    address: document.getElementById('set-address').value.trim(),
    email: document.getElementById('set-email').value.trim(),
    phone: document.getElementById('set-phone').value.trim(),
    city: document.getElementById('set-city').value.trim(),
    code: document.getElementById('set-code').value.trim().toUpperCase(),
    year: document.getElementById('set-year').value.trim(),
    logoMode: tempLogoState.mode,
    logoDataUrl: tempLogoState.dataUrl,
    logoSize: tempLogoState.size,
    letterFont: document.getElementById('set-letter-font').value,
    letterFontSize: document.getElementById('set-letter-size').value,
    sig1Prefix: document.getElementById('set-sig1-prefix').value.trim(),
    sig1Role: document.getElementById('set-sig1-role').value.trim(),
    ketua: document.getElementById('set-ketua').value.trim(),
    sig2Prefix: document.getElementById('set-sig2-prefix').value.trim(),
    sig2Role: document.getElementById('set-sig2-role').value.trim(),
    sekretaris: document.getElementById('set-sekretaris').value.trim(),
  };

  saveAppState();
  syncGlobalBrandUI();
  resetLetterSignersToDefault();
  renderLiveLetterPreview();
  showToast('Pengaturan komunitas & kop surat berhasil disimpan.');
}

function confirmResetAllData() {
  openConfirmModal(
    'Reset Data ke Awal',
    'Semua data yang telah Anda tambahkan akan dihapus dan dikembalikan ke data awal. Lanjutkan?',
    () => {
      localStorage.removeItem(STORAGE_KEY);
      appState = getDefaultData();
      verTembusanList = appState.verTembusan;
      saveAppState();
      syncGlobalBrandUI();
      renderPengaturan();
      renderDashboard();
      showToast('Data berhasil dikembalikan ke pengaturan awal.');
    }
  );
}

// =========================================================
// INISIALISASI SAAT HALAMAN DIMUAT
// =========================================================
window.addEventListener('DOMContentLoaded', () => {
  const today = getTodayISO();
  const dateInputs = ['fin-date', 'att-date', 'leave-start', 'leave-end', 'ltr-date', 'ver-doc-date'];
  dateInputs.forEach((id) => {
    const el = document.getElementById(id);
    if (el && !el.value) el.value = today;
  });

  document.getElementById('header-date').textContent = formatTanggalIndo(today);
  onLetterTypeChange();
  resetLetterSignersToDefault();
  navigateTo('dashboard');
});

async function syncFromGoogleSheets() {
  if (!GOOGLE_SHEET_API_URL || !GOOGLE_SHEET_API_URL.startsWith('http')) return;
  try {
    const response = await fetch(GOOGLE_SHEET_API_URL);
    const cloudData = await response.json();

    // Jika Google Sheets masih kosong, unggah data awal dari kode ke Google Sheets
    if (cloudData && cloudData.empty) {
      saveAppState();
      return;
    }

    // Jika ada data di Google Sheets, timpa data lokal dan perbarui tampilan
    if (cloudData && cloudData.settings) {
      appState = cloudData;
      verTembusanList = Array.isArray(appState.verTembusan) ? appState.verTembusan : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));

      syncGlobalBrandUI();
      renderDashboard();
      if (!document.getElementById('view-pegawai')?.classList.contains('hidden')) renderPegawai();
      if (!document.getElementById('view-keuangan')?.classList.contains('hidden')) renderKeuangan();
      if (!document.getElementById('view-kinerja')?.classList.contains('hidden')) renderKinerja();
      if (!document.getElementById('view-kehadiran')?.classList.contains('hidden')) renderKehadiran();
      if (!document.getElementById('view-cuti')?.classList.contains('hidden')) renderCuti();
      if (!document.getElementById('view-surat')?.classList.contains('hidden')) renderSuratModule();
      if (!document.getElementById('view-verifikasi')?.classList.contains('hidden')) renderVerifikasiModule();
      if (!document.getElementById('view-pengaturan')?.classList.contains('hidden')) renderPengaturan();
    }
  } catch (error) {
    console.warn('Mode offline / gagal memuat dari Google Sheets:', error);
  }
}

// Ganti blok DOMContentLoaded di bagian paling bawah script.js dengan ini:
window.addEventListener('DOMContentLoaded', () => {
  const today = getTodayISO();
  const dateInputs = ['fin-date', 'att-date', 'leave-start', 'leave-end', 'ltr-date', 'ver-doc-date'];
  dateInputs.forEach((id) => {
    const el = document.getElementById(id);
    if (el && !el.value) el.value = today;
  });

  document.getElementById('header-date').textContent = formatTanggalIndo(today);
  onLetterTypeChange();
  resetLetterSignersToDefault();
  navigateTo('dashboard');

  // Tarik data terbaru dari Google Sheets setiap kali halaman dibuka
  syncFromGoogleSheets();
});
