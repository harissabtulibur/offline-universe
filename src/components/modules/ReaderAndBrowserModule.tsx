import React, { useState } from 'react';
import { HelpCircle, Bookmark, Globe, Pause, Play, Plus } from 'lucide-react';
import { WebArchiveEntry } from '../../types/universe';

interface ReaderModuleProps {
  onOpenGuide: () => void;
}

const SAMPLE_CHAPTERS = [
  {
    title: 'Bab 1 · Prinsip Offline-First',
    body: 'Offline Universe dirancang agar seluruh dokumen PDF, EPUB, DOCX, PPTX, XLSX, TXT, dan HTML tetap terbaca tanpa koneksi internet. Pada tablet Samsung Galaxy Tab A9 dengan RAM 4 GB, dokumen PDF berukuran besar dirender per halaman menggunakan PdfRenderer sehingga konsumsi memori tetap terkendali.',
  },
  {
    title: 'Bab 2 · Manajemen SSD & SAF',
    body: 'Melalui Storage Access Framework (SAF), pengguna memegang kendali penuh atas lokasi penyimpanan. Ketika SSD dilepas sementara, indeks SQLite FTS4 tidak dihapus; berkas ditandai offline dan direkonsiliasi otomatis saat SSD terhubung kembali.',
  },
  {
    title: 'Bab 3 · Pemisahan Film dan Video',
    body: 'Folder Films/ hanya masuk ke Katalog Film dengan Editor Metadata dan Poster Downloader, sedangkan folder Videos/ masuk ke Offline Tube sehingga video tutorial atau rekaman pribadi tidak bercampur dengan koleksi film.',
  },
];

export const UniversalReaderModule: React.FC<ReaderModuleProps> = ({ onOpenGuide }) => {
  const [viewMode, setViewMode] = useState<'ORIGINAL' | 'REFLOW' | 'MAGAZINE'>('REFLOW');
  const [chapterIdx, setChapterIdx] = useState(0);
  const [fontSize, setFontSize] = useState(16);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedChapters, setBookmarkedChapters] = useState<number[]>([0]);

  const current = SAMPLE_CHAPTERS[chapterIdx];
  const isBookmarked = bookmarkedChapters.includes(chapterIdx);

  const toggleBookmark = () => {
    setBookmarkedChapters((prev) =>
      prev.includes(chapterIdx) ? prev.filter((i) => i !== chapterIdx) : [...prev, chapterIdx]
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Universal Reader</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://reader · PDF, EPUB, DOCX, PPTX, XLSX, TXT, HTML & Gambar · Lazy Page Rendering
          </p>
        </div>
        <button
          onClick={onOpenGuide}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1E2E4E] text-sm text-cyan-300 hover:bg-[#131F38] whitespace-nowrap shrink-0"
        >
          <HelpCircle className="w-4 h-4" />
          <span>? Panduan Fitur Ini</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-[#0D1526] p-1 border border-[#1E2E4E]">
          {(['ORIGINAL', 'REFLOW', 'MAGAZINE'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setViewMode(m)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
                viewMode === m ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
              }`}
            >
              {m === 'ORIGINAL' ? 'Original View' : m === 'REFLOW' ? 'Reflow / Article' : 'Magazine View'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari dalam teks..."
            className="rounded-lg border border-[#1E2E4E] bg-[#0D1526] px-3 py-1.5 text-sm text-slate-100"
          />
          <button
            onClick={() => setFontSize((s) => Math.max(13, s - 1))}
            className="px-2.5 py-1.5 rounded-lg border border-[#1E2E4E] text-xs text-slate-200 hover:bg-[#131F38]"
          >
            A-
          </button>
          <button
            onClick={() => setFontSize((s) => Math.min(22, s + 1))}
            className="px-2.5 py-1.5 rounded-lg border border-[#1E2E4E] text-xs text-slate-200 hover:bg-[#131F38]"
          >
            A+
          </button>
          <button
            onClick={toggleBookmark}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${
              isBookmarked
                ? 'border-cyan-500/50 bg-cyan-950/40 text-cyan-300'
                : 'border-[#1E2E4E] text-slate-300 hover:bg-[#131F38]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isBookmarked ? 'Ditandai' : 'Bookmark'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4 space-y-2">
          <h2 className="text-xs font-semibold text-slate-400">Daftar Isi (TOC)</h2>
          {SAMPLE_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.title}
              onClick={() => setChapterIdx(idx)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                chapterIdx === idx ? 'bg-[#131F38] text-cyan-300 font-semibold' : 'text-slate-300 hover:bg-[#131F38]'
              }`}
            >
              {ch.title}
            </button>
          ))}
        </div>

        <div
          className={`lg:col-span-3 rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6 ${
            viewMode === 'MAGAZINE' ? 'columns-1 md:columns-2 gap-8' : ''
          }`}
        >
          <p className="text-xs font-mono text-cyan-400 mb-2">
            Mode: {viewMode} · Halaman {chapterIdx + 1} dari {SAMPLE_CHAPTERS.length}
          </p>
          <h2 className="text-xl font-bold text-slate-100 mb-3">{current.title}</h2>
          <p className="text-slate-200 leading-relaxed" style={{ fontSize: `${fontSize}px` }}>
            {searchQuery.trim() && current.body.toLowerCase().includes(searchQuery.toLowerCase())
              ? `${current.body} [Cocok dengan pencarian: "${searchQuery}"]`
              : current.body}
          </p>
        </div>
      </div>
    </div>
  );
};

interface BrowserArchiveModuleProps {
  archives: WebArchiveEntry[];
  onAddArchive: (entry: WebArchiveEntry) => void;
  onToggleArchiveStatus: (id: string) => void;
  onRequestOnlineConsent: (reason: string, onGranted: () => void) => void;
  onOpenGuide: () => void;
}

export const BrowserArchiveModule: React.FC<BrowserArchiveModuleProps> = ({
  archives,
  onAddArchive,
  onToggleArchiveStatus,
  onRequestOnlineConsent,
  onOpenGuide,
}) => {
  const [urlInput, setUrlInput] = useState('https://id.wikibooks.org/wiki/Pemrograman_Kotlin');
  const [grabMode, setGrabMode] = useState<'SINGLE' | 'SELECTED' | 'FULL_LIMITED'>('SINGLE');
  const [crawlDepth, setCrawlDepth] = useState(1);
  const [countryFilter, setCountryFilter] = useState<'ALL' | 'ID' | 'GLOBAL'>('ALL');

  const totalMb = archives.reduce((acc, a) => acc + a.sizeMb, 0);
  const maxMb = 40 * 1024;
  const pct = Math.min(100, (totalMb / maxMb) * 100);

  const visible = archives.filter((a) => countryFilter === 'ALL' || a.countryPriority === countryFilter);

  const handleGrab = () => {
    if (!urlInput.trim()) return;
    onRequestOnlineConsent(
      `Izinkan akses online sementara untuk mengarsipkan "${urlInput}" (${grabMode}, kedalaman ${crawlDepth})? Offline Universe menghormati robots.txt dan tidak melewati login atau paywall.`,
      () => {
        onAddArchive({
          id: `wa-${Date.now()}`,
          url: urlInput.trim(),
          title: urlInput.replace(/^https?:\/\//, '').slice(0, 48),
          category: 'Arsip Baru',
          countryPriority: urlInput.includes('.id') || urlInput.includes('id.') ? 'ID' : 'GLOBAL',
          sizeMb: grabMode === 'SINGLE' ? 14 : grabMode === 'SELECTED' ? 68 : 240,
          crawlDepth,
          requiresLogin: false,
          status: 'READY',
        });
      }
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Browser & Offline Web Archive</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://browser · Website Grabber, Katalog Target 1.000 Situs (Prioritas Indonesia) & Batas 40 GB
          </p>
        </div>
        <button
          onClick={onOpenGuide}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1E2E4E] text-sm text-cyan-300 hover:bg-[#131F38] whitespace-nowrap shrink-0"
        >
          <HelpCircle className="w-4 h-4" />
          <span>? Panduan Fitur Ini</span>
        </button>
      </div>

      {/* Quota bar */}
      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-100">Kuota Website Archive (Termasuk Indeks & Temp)</span>
          <span className="font-mono text-cyan-300 tabular-nums">{totalMb} MB / 40.960 MB (40 GB)</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-[#060B18] overflow-hidden">
          <div className="h-full bg-cyan-400" style={{ width: `${Math.max(2, pct)}%` }} />
        </div>
        <p className="mt-2 text-xs text-slate-400">
          Kepatuhan: Hanya mengarsipkan halaman publik tanpa login, menerapkan link rewriting lokal, serta menghormati robots.txt dan rate limit.
        </p>
      </div>

      {/* Grabber Form */}
      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4 space-y-3">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[260px]">
            <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] pl-9 pr-3 py-2 text-sm text-slate-100 font-mono"
            />
          </div>
          <select
            value={grabMode}
            onChange={(e) => setGrabMode(e.target.value as 'SINGLE' | 'SELECTED' | 'FULL_LIMITED')}
            className="rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-sm text-slate-200"
          >
            <option value="SINGLE">Single Page</option>
            <option value="SELECTED">Selected Pages</option>
            <option value="FULL_LIMITED">Full Website (Batas Crawl)</option>
          </select>
          <select
            value={crawlDepth}
            onChange={(e) => setCrawlDepth(Number(e.target.value))}
            className="rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-sm text-slate-200 tabular-nums"
          >
            <option value={1}>Kedalaman: 1</option>
            <option value={2}>Kedalaman: 2</option>
            <option value={3}>Kedalaman: 3</option>
          </select>
          <button
            onClick={handleGrab}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Arsipkan Situs</span>
          </button>
        </div>
      </div>

      {/* Catalog Filter */}
      <div className="flex items-center gap-1 rounded-lg bg-[#0D1526] p-1 border border-[#1E2E4E] w-fit">
        {(['ALL', 'ID', 'GLOBAL'] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCountryFilter(c)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
              countryFilter === c ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            {c === 'ALL' ? 'Semua Katalog' : c === 'ID' ? 'Prioritas Indonesia' : 'Global'}
          </button>
        ))}
      </div>

      {/* Catalog List */}
      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] divide-y divide-[#1E2E4E]">
        {visible.map((entry) => (
          <div key={entry.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-100 truncate">{entry.title}</p>
              <p className="text-xs font-mono text-slate-400 truncate mt-0.5">
                {entry.url} · {entry.countryPriority} · {entry.category} · Bebas Login
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="font-mono text-xs text-slate-300 tabular-nums">{entry.sizeMb} MB</span>
              <span className="text-xs text-cyan-300 font-medium">{entry.status}</span>
              <button
                onClick={() => onToggleArchiveStatus(entry.id)}
                className="p-2 rounded-lg border border-[#1E2E4E] text-slate-200 hover:bg-[#131F38]"
                title={entry.status === 'PAUSED' ? 'Lanjutkan' : 'Jeda'}
              >
                {entry.status === 'PAUSED' ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
