import React from 'react';
import { HardDrive, Cpu, FolderTree, HelpCircle, Bookmark, ArrowUpRight, AlertTriangle } from 'lucide-react';
import { AppLanguage, ModuleId, PerformanceMode } from '../../types/universe';
import { MODULE_META } from '../../data/guides';
import { LauncherIconPreviewGrid } from '../UniverseIcon';

interface HomeModuleProps {
  lang: AppLanguage;
  ssdConnected: boolean;
  ssdConfigured: boolean;
  performanceMode: PerformanceMode;
  indexedCount: number;
  filmCount: number;
  archiveSizeMb: number;
  bookmarks: string[];
  onNavigate: (id: ModuleId) => void;
  onToggleSsd: () => void;
  onOpenGuide: (id: ModuleId) => void;
}

export const HomeModule: React.FC<HomeModuleProps> = ({
  lang,
  ssdConnected,
  ssdConfigured,
  performanceMode,
  indexedCount,
  filmCount,
  archiveSizeMb,
  bookmarks,
  onNavigate,
  onToggleSsd,
  onOpenGuide,
}) => {
  const modules = (Object.keys(MODULE_META) as ModuleId[]).filter((m) => m !== 'home');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 text-balance">
            {lang === 'id' ? 'Pusat Navigasi Offline Universe' : 'Offline Universe Navigation Center'}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://home · Samsung Galaxy Tab A9 (arm64-v8a · RAM 4 GB) · Mode {performanceMode}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleSsd}
            className="px-4 py-2 rounded-lg border border-[#1E2E4E] bg-[#0D1526] text-sm font-medium text-slate-200 hover:bg-[#131F38] transition-colors whitespace-nowrap shrink-0"
          >
            {ssdConnected ? 'Simulasikan Cabut SSD' : 'Hubungkan SSD Eksternal'}
          </button>
          <button
            onClick={() => onOpenGuide('home')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1E2E4E] text-sm text-cyan-300 hover:bg-[#131F38] transition-colors whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            <span>? Panduan Fitur Ini</span>
          </button>
        </div>
      </div>

      {!ssdConnected && (
        <div className="rounded-xl border border-amber-800/60 bg-amber-950/25 p-4 flex items-center gap-3 text-sm text-amber-200">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          <span>
            SSD eksternal sedang terputus. Aplikasi tetap stabil, database Room tetap dapat diakses, dan indeks file SSD ditandai offline tanpa dihapus.
          </span>
        </div>
      )}

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Target RAM Perangkat</span>
            <Cpu className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="mt-2 text-xl font-bold text-slate-100 font-mono tabular-nums">1.42 / 4.00 GB</p>
          <p className="mt-1 text-xs text-slate-400">Single-model guard aktif · {performanceMode}</p>
        </div>

        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Status Penyimpanan SSD</span>
            <HardDrive className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="mt-2 text-xl font-bold text-slate-100">
            {ssdConnected ? (ssdConfigured ? 'SAF Terpasang' : 'Menunggu Izin SAF') : 'Terputus Aman'}
          </p>
          <p className="mt-1 text-xs text-slate-400">Internal · SD Card · USB-C SSD</p>
        </div>

        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Indeks File & Film</span>
            <FolderTree className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="mt-2 text-xl font-bold text-slate-100 font-mono tabular-nums">
            {indexedCount} file · {filmCount} film
          </p>
          <p className="mt-1 text-xs text-slate-400">Room FTS4 Incremental Index</p>
        </div>

        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Website Archive</span>
            <Bookmark className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="mt-2 text-xl font-bold text-slate-100 font-mono tabular-nums">
            {archiveSizeMb} MB / 40 GB
          </p>
          <p className="mt-1 text-xs text-slate-400">{bookmarks.length} bookmark tersimpan</p>
        </div>
      </div>

      {/* Original Identity Preview */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-slate-100">Identitas Visual & Ikon Launcher Orisinal</h2>
        <LauncherIconPreviewGrid />
      </div>

      {/* Shortcut Grid */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-slate-100">
          {lang === 'id' ? 'Seluruh Modul Offline Universe (15 Aktif + Radio Coming Soon)' : 'All Offline Universe Modules'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {modules.map((id) => {
            const meta = MODULE_META[id];
            const isRadio = id === 'radio';
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`text-left rounded-xl border p-4 transition-colors ${
                  isRadio
                    ? 'border-amber-900/50 bg-[#0A1020] text-slate-400 hover:border-amber-700/60'
                    : 'border-[#1E2E4E] bg-[#0D1526] hover:bg-[#131F38] hover:border-cyan-500/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-slate-100">
                    {lang === 'id' ? meta.titleId : meta.titleEn}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 shrink-0" />
                </div>
                <p className="mt-1 text-xs font-mono text-cyan-400/90">
                  {isRadio ? 'Coming Soon · Ditunda v1.0.0' : meta.url}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
