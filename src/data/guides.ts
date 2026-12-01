import { ModuleGuide, ModuleId } from '../types/universe';

export const MODULE_META: Record<
  ModuleId,
  { url: string; titleId: string; titleEn: string; group: 'core' | 'media' | 'intel' | 'system' }
> = {
  home: { url: 'universe://home', titleId: 'Beranda', titleEn: 'Home', group: 'core' },
  file_explorer: { url: 'universe://files', titleId: 'File Explorer', titleEn: 'File Explorer', group: 'core' },
  reader: { url: 'universe://reader', titleId: 'Universal Reader', titleEn: 'Universal Reader', group: 'core' },
  browser: { url: 'universe://browser', titleId: 'Browser & Arsip Web', titleEn: 'Browser & Web Archive', group: 'core' },
  music: { url: 'universe://music', titleId: 'Music Lab', titleEn: 'Music Lab', group: 'media' },
  video: { url: 'universe://videos', titleId: 'Offline Tube (Video)', titleEn: 'Offline Tube (Videos)', group: 'media' },
  films: { url: 'universe://films', titleId: 'Katalog Film', titleEn: 'Film Library', group: 'media' },
  maps: { url: 'universe://maps', titleId: 'Peta Offline', titleEn: 'Offline Maps', group: 'intel' },
  connectivity: { url: 'universe://connectivity', titleId: 'Connectivity Lab', titleEn: 'Connectivity Lab', group: 'intel' },
  signal: { url: 'universe://signal', titleId: 'Signal Locator', titleEn: 'Signal Locator', group: 'intel' },
  knowledge: { url: 'universe://knowledge', titleId: 'Knowledge Center (ZIM)', titleEn: 'Knowledge Center (ZIM)', group: 'intel' },
  ai: { url: 'universe://ai', titleId: 'Offline AI Studio', titleEn: 'Offline AI Studio', group: 'intel' },
  language: { url: 'universe://language', titleId: 'Lab Bahasa', titleEn: 'Language Lab', group: 'intel' },
  device_support: { url: 'universe://devices', titleId: 'Dukungan Perangkat', titleEn: 'Device Support', group: 'system' },
  system: { url: 'universe://system', titleId: 'Sistem, Diagnostik & APK', titleEn: 'System, Diagnostics & APK', group: 'system' },
  local_server: { url: 'universe://server', titleId: 'Server Area Lokal', titleEn: 'Local Area Server', group: 'system' },
  guide: { url: 'universe://guide', titleId: 'Panduan Pengguna', titleEn: 'User Guide', group: 'system' },
  radio: { url: 'universe://radio', titleId: 'Radio Lab (Segera Hadir)', titleEn: 'Radio Lab (Coming Soon)', group: 'system' },
};

const BASE_GUIDES: Partial<Record<ModuleId, Omit<ModuleGuide, 'id' | 'title'>>> = {
  films: {
    whatIsIt: 'Katalog Film khusus yang terpisah dari daftar Video biasa, dilengkapi Editor Metadata dan Auto Poster Downloader.',
    purpose: 'Menjaga koleksi film di folder Films/ tetap rapi dengan poster, sinopsis, dan rating tanpa menyentuh file video asli.',
    howItWorks: 'Aplikasi memindai folder Films/{Action,Comedy,Drama,Horror,Animation,Other}, menyimpan metadata di database Room, dan menyimpan poster lokal di Films/Thumbnails/.',
    preparation: 'Siapkan file film di folder Offline Universe/Films/ pada Internal atau SSD eksternal.',
    permissions: 'Izin folder Android SAF untuk SSD/SD Card, serta izin koneksi online sementara hanya saat Anda menekan Cari Poster.',
    steps: [
      'Pilih kartu film lalu buka Editor Metadata untuk mengubah judul tampilan, sutradara, tahun, atau sinopsis.',
      'Ketuk Cari Poster jika ingin mencari gambar poster secara online.',
      'Setujui popup izin online sementara, lalu pilih kandidat poster yang tepat.',
      'Poster disimpan ke Films/Thumbnails/ agar selalu tampil offline.',
    ],
    tips: [
      'Gunakan preset Hemat dan Wi-Fi Only untuk menghemat kuota dan penyimpanan.',
      'Nama file asli tetap aman kecuali Anda memilih tindakan Rename terpisah.',
    ],
    troubleshooting: [
      'Jika film muncul di Offline Tube, pindahkan file dari Videos/ ke folder Films/.',
      'Gunakan tombol Bersihkan Poster jika ada thumbnail yang tidak lagi terpakai.',
    ],
  },
  file_explorer: {
    whatIsIt: 'Penjelajah file terpadu untuk penyimpanan Internal, SD Card, dan External SSD melalui Android SAF.',
    purpose: 'Mencari, mempratinjau, menyalin, memindahkan, mengganti nama, dan mengindeks berkas tanpa memindahkan file asli secara otomatis.',
    howItWorks: 'Menggunakan Room + FTS4 untuk pencarian cepat dan pemindaian bertahap (incremental indexing) agar aman pada perangkat RAM 4 GB.',
    preparation: 'Hubungkan SSD atau pilih folder root melalui dialog Android SAF.',
    permissions: 'Persistable URI permission melalui Storage Access Framework.',
    steps: [
      'Pilih sumber penyimpanan (Internal, SD Card, atau SSD).',
      'Ketik kata kunci pada Quick & Deep Search atau filter berdasarkan ekstensi/kategori.',
      'Klik berkas untuk pratinjau atau lakukan aksi dengan konfirmasi eksplisit.',
    ],
    tips: [
      'Jika SSD dicabut, indeks tetap aman dan file ditandai offline hingga SSD dipasang kembali.',
    ],
    troubleshooting: [
      'Jika folder SSD belum terbaca, tekan Pilih Folder SAF dan berikan akses ke folder Offline Universe/.',
    ],
  },
  browser: {
    whatIsIt: 'Browser internal dan Website Grabber offline dengan katalog target hingga 1.000 situs (prioritas sumber Indonesia).',
    purpose: 'Mengarsipkan halaman publik HTML/CSS/JS/gambar ke SSD hingga batas aman 40 GB agar dapat dibaca tanpa internet.',
    howItWorks: 'Mengunduh halaman publik tanpa login, menulis ulang tautan lokal (link rewriting), dan menghormati robots.txt serta rate limit.',
    preparation: 'Siapkan ruang di folder Website_Archive/ dan aktifkan koneksi internet sementara saat grab berlangsung.',
    permissions: 'Izin koneksi online sementara saat memulai arsip halaman.',
    steps: [
      'Pilih situs dari Katalog Indonesia/Global atau masukkan URL target.',
      'Pilih mode Single Page, Selected Pages, atau Full Website dengan batas kedalaman crawl.',
      'Pantau estimasi ukuran terhadap kuota 40 GB dan jeda/lanjutkan kapan saja.',
    ],
    tips: [
      'Situs yang membutuhkan login, paywall, atau CAPTCHA ditandai otomatis dan tidak dilewati paksa.',
    ],
    troubleshooting: [
      'Jika arsip dijeda otomatis, cek Monitor RAM di Sistem & Diagnostik (batas aman 4 GB RAM).',
    ],
  },
  ai: {
    whatIsIt: 'Studio AI Lokal untuk Chat, Document AI, Coding, Terjemahan, Penulisan, dan Local RAG sepenuhnya offline.',
    purpose: 'Menjalankan model bahasa ringan terkuantisasi (Qwen2.5 1.5B, Qwen3 1.7B, Gemma 3 1B, SmolLM2 1.7B) dari SSD.',
    howItWorks: 'Model disimpan terpisah di AI_Models/ pada SSD. Sistem membatasi hanya 1 model aktif pada satu waktu agar RAM 4 GB Galaxy Tab A9 tidak kehabisan memori.',
    preparation: 'Unduh berkas model GGUF ke Offline Universe/AI_Models/ di SSD.',
    permissions: 'Izin baca folder SSD melalui Android SAF; izin online hanya jika mengunduh paket model.',
    steps: [
      'Buka Model Manager dan muat satu model pilihan Anda.',
      'Pilih mode kerja (Chat, Document AI, Coding, Translation, atau Local RAG).',
      'Lepas model dari memori saat berpindah ke modul berat lain seperti pemutar video 4K atau crawler.',
    ],
    tips: [
      'Gemma 3 1B dan Qwen2.5 1.5B Q4 paling hemat memori untuk RAM 4 GB.',
    ],
    troubleshooting: [
      'Jika respons lambat, aktifkan Mode Performance atau tutup tugas latar belakang di Sistem & Diagnostik.',
    ],
  },
  system: {
    whatIsIt: 'Pusat pemantauan RAM, penyimpanan, Cache Manager, Diagnostic Center, dan Update APK GitHub Releases.',
    purpose: 'Menjaga stabilitas Galaxy Tab A9 (RAM 4 GB) dan memperbarui aplikasi tanpa menghapus database atau folder pengguna.',
    howItWorks: 'Memeriksa GitHub Releases dengan izin Anda, memverifikasi ukuran, SHA-256, dan Application ID sebelum memanggil Android Package Installer.',
    preparation: 'Pastikan APK update ditandatangani dengan signing key release yang konsisten.',
    permissions: 'Izin koneksi online sementara saat memeriksa rilis dan izin sumber pemasangan Android.',
    steps: [
      'Pilih mode Eco, Balanced, atau Performance sesuai beban kerja.',
      'Gunakan Diagnostic Center untuk memeriksa status Room DB, indeks, dan log error terakhir.',
      'Tekan Periksa Update GitHub untuk memverifikasi rilis baru beserta checksum SHA-256.',
    ],
    tips: [
      'Seluruh migrasi database Room bersifat non-destruktif sehingga bookmark dan metadata film tetap aman.',
    ],
    troubleshooting: [
      'Jika update ditolak Android, pastikan signing certificate APK baru sama dengan APK terpasang.',
    ],
  },
};

export function getGuideForModule(id: ModuleId): ModuleGuide {
  const meta = MODULE_META[id];
  const custom = BASE_GUIDES[id];
  if (custom) {
    return { id, title: meta.titleId, ...custom };
  }
  return {
    id,
    title: meta.titleId,
    whatIsIt: `${meta.titleId} adalah bagian terintegrasi dari ekosistem Offline Universe (${meta.url}).`,
    purpose: 'Memungkinkan pengelolaan aktivitas digital, referensi, atau utilitas perangkat keras secara offline-first.',
    howItWorks: 'Seluruh state, bookmark, dan indeks disimpan lokal dalam SQLite/Room dengan akses SAF ke SSD atau penyimpanan internal.',
    preparation: 'Pastikan penyimpanan target tersedia dan izin modul terkait telah diberikan.',
    permissions: 'Izin hanya diminta secara kontekstual melalui dialog penjelasan Offline Universe saat fitur dijalankan.',
    steps: [
      `Buka modul ${meta.titleId} dari navigasi samping atau address bar ${meta.url}.`,
      'Gunakan kontrol pencarian, filter, atau aksi utama pada area kerja.',
      'Pantau indikator penyimpanan dan RAM agar tetap optimal pada tablet RAM 4 GB.',
    ],
    tips: [
      'Gunakan SSD eksternal untuk menyimpan aset berukuran besar agar penyimpanan internal tablet tetap lega.',
    ],
    troubleshooting: [
      'Buka Sistem & Diagnostik apabila izin atau koneksi penyimpanan eksternal perlu diperiksa ulang.',
    ],
  };
}
