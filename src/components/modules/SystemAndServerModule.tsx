import React, { useState } from 'react';
import { HelpCircle, Usb, ShieldCheck, Server, RefreshCw, Radio, BookOpen } from 'lucide-react';
import { ModuleId, PerformanceMode } from '../../types/universe';
import { getGuideForModule, MODULE_META } from '../../data/guides';
import { LauncherIconPreviewGrid } from '../UniverseIcon';

export const DeviceSupportModule: React.FC<{
  ssdConnected: boolean;
  onOpenGuide: () => void;
}> = ({ ssdConnected, onOpenGuide }) => (
  <div className="space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Connectivity & Device Support</h1>
        <p className="mt-1 text-sm text-slate-400">
          universe://devices · Samsung Galaxy Tab A9, USB OTG, Penyimpanan Eksternal & Matriks Izin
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

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 space-y-2">
        <div className="flex items-center gap-2 font-semibold text-cyan-300">
          <Usb className="w-4 h-4" />
          <span>Profil Perangkat Target</span>
        </div>
        <p className="text-slate-200">Samsung Galaxy Tab A9 (SM-X110 / SM-X115)</p>
        <p className="text-xs font-mono text-slate-400">SoC: MediaTek Helio G99 · ABI: arm64-v8a · RAM Min: 4 GB</p>
        <p className="text-xs text-slate-300">minSdk: 26 (Android 8.0) · targetSdk: 35 (Android 15)</p>
        <p className="text-xs text-emerald-300">
          USB Host / OTG: Didukung · External SSD: {ssdConnected ? 'Terpasang via SAF' : 'Terputus Aman'}
        </p>
      </div>

      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 space-y-2">
        <div className="flex items-center gap-2 font-semibold text-cyan-300">
          <ShieldCheck className="w-4 h-4" />
          <span>Status Izin Kontekstual</span>
        </div>
        <ul className="space-y-1.5 text-xs text-slate-300">
          <li>Storage Access Framework (SSD/SD Card): Diminta saat memilih folder root</li>
          <li>Bluetooth & Wi-Fi Nearby: Diminta saat membuka Connectivity Lab / Signal Locator</li>
          <li>Internet Sementara: Offline by default; popup konfirmasi tiap unduhan</li>
          <li>Install Unknown Packages: Diminta hanya saat update APK GitHub Releases</li>
        </ul>
      </div>
    </div>
  </div>
);

export const SystemAndDiagnosticsModule: React.FC<{
  performanceMode: PerformanceMode;
  onChangeMode: (mode: PerformanceMode) => void;
  indexedCount: number;
  ssdConnected: boolean;
  onOpenUpdateModal: () => void;
  onOpenGuide: () => void;
}> = ({ performanceMode, onChangeMode, indexedCount, ssdConnected, onOpenUpdateModal, onOpenGuide }) => {
  const [cacheMb, setCacheMb] = useState(148);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Sistem, Diagnostic Center & Build Android</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://system · Optimasi RAM 4 GB, Diagnostic Center, GitHub Releases & Rilis APK
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenUpdateModal}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Periksa Update GitHub</span>
          </button>
          <button
            onClick={onOpenGuide}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1E2E4E] text-sm text-cyan-300 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            <span>? Panduan Fitur Ini</span>
          </button>
        </div>
      </div>

      {/* Mode Switch */}
      <div className="flex flex-wrap items-center gap-2">
        {(['ECO', 'BALANCED', 'PERFORMANCE'] as PerformanceMode[]).map((mode) => (
          <button
            key={mode}
            onClick={() => onChangeMode(mode)}
            className={`px-4 py-2 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${
              performanceMode === mode
                ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                : 'border-[#1E2E4E] bg-[#0D1526] text-slate-300 hover:bg-[#131F38]'
            }`}
          >
            Mode {mode}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm">
        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 space-y-2.5">
          <h2 className="font-semibold text-cyan-300">Diagnostic Center</h2>
          <div className="space-y-1.5 text-xs text-slate-300 font-mono tabular-nums">
            <p>Application ID: io.github.harissabtulibur.offlineuniverse</p>
            <p>Versi Rilis Awal: 1.0.0 (versionCode 1)</p>
            <p>Target ABI: arm64-v8a (Samsung Galaxy Tab A9)</p>
            <p>Database Room: Schema v2 · Non-Destructive MIGRATION_1_2</p>
            <p>Total Indeks FTS4: {indexedCount} berkas · SSD: {ssdConnected ? 'Mounted' : 'Offline Safe'}</p>
            <p>Cache Aktif: {cacheMb} MB (Batas Mode {performanceMode})</p>
            <p>Last Error: Tidak ada error runtime tercatat</p>
          </div>
          <button
            onClick={() => setCacheMb(32)}
            className="mt-2 px-3 py-1.5 rounded-lg border border-[#1E2E4E] text-xs text-slate-200 hover:bg-[#131F38]"
          >
            Pangkas Cache Sekarang
          </button>
        </div>

        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 space-y-2.5">
          <h2 className="font-semibold text-cyan-300">GitHub Actions & Release Asset Naming</h2>
          <div className="space-y-1.5 text-xs text-slate-300">
            <p>Workflows: <span className="font-mono text-slate-100">.github/workflows/pr-check.yml · main-ci.yml · release.yml</span></p>
            <p>Output Release APK: <span className="font-mono text-cyan-300">Offline-Universe-v1.0.0.apk</span></p>
            <p>Checksum & Changelog: <span className="font-mono text-slate-200">Offline-Universe-v1.0.0-sha256.txt · CHANGELOG-v1.0.0.md</span></p>
            <p className="text-amber-300">
              Catatan Lingkungan Sandbox: Runtime ini berbasis Node.js 22 tanpa JDK/Android SDK, sehingga proyek Android Kotlin/Gradle di folder <span className="font-mono">android/</span> dikompilasi melalui GitHub Actions atau Android Studio lokal.
            </p>
          </div>
        </div>
      </div>

      <LauncherIconPreviewGrid />
    </div>
  );
};

export const LocalServerModule: React.FC<{ onOpenGuide: () => void }> = ({ onOpenGuide }) => {
  const [running, setRunning] = useState(false);
  const [readOnly, setReadOnly] = useState(true);
  const [pin, setPin] = useState('4829');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Local Area Server</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://server · Berbagi File SSD di LAN/Hotspot Lokal (Read-Only Default + PIN Pairing)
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

      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 space-y-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-cyan-400" />
            <span className="font-semibold text-slate-100">
              {running ? 'Server LAN Aktif: http://192.168.43.1:8080' : 'Server LAN Tidak Aktif'}
            </span>
          </div>
          <button
            onClick={() => setRunning((v) => !v)}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300"
          >
            {running ? 'Hentikan Server' : 'Jalankan Server Lokal'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span>PIN Pairing: <strong className="font-mono text-cyan-300 text-sm">{pin}</strong></span>
          <button
            onClick={() => setPin(String(Math.floor(1000 + Math.random() * 9000)))}
            className="px-2.5 py-1 rounded border border-[#1E2E4E] text-slate-300 hover:bg-[#131F38]"
          >
            Acak PIN Baru
          </button>
          <button
            onClick={() => setReadOnly((v) => !v)}
            className={`px-2.5 py-1 rounded border ${
              readOnly ? 'border-emerald-500/50 text-emerald-300' : 'border-amber-500/50 text-amber-300'
            }`}
          >
            Mode: {readOnly ? 'Read-Only Default (Aman)' : 'Baca & Upload Diizinkan'}
          </button>
        </div>

        <p className="text-xs text-slate-400">
          Hotspot Android diaktifkan secara sah oleh pengguna melalui pengaturan sistem; server lokal mematuhi batas izin folder SAF yang dipilih.
        </p>
      </div>
    </div>
  );
};

export const UserGuidePageModule: React.FC = () => {
  const [selected, setSelected] = useState<ModuleId>('films');
  const guide = getGuideForModule(selected);
  const modules = (Object.keys(MODULE_META) as ModuleId[]).filter((m) => m !== 'radio' && m !== 'guide');

  return (
    <div className="space-y-5">
      <div className="border-b border-[#1E2E4E] pb-4">
        <h1 className="text-2xl font-bold text-slate-100">Panduan Pengguna Offline Universe</h1>
        <p className="mt-1 text-sm text-slate-400">
          universe://guide · Dokumentasi lengkap 8 bagian untuk seluruh modul aktif
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-3 space-y-1">
          {modules.map((id) => (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs ${
                selected === id ? 'bg-[#131F38] text-cyan-300 font-semibold' : 'text-slate-300 hover:bg-[#131F38]'
              }`}
            >
              {MODULE_META[id].titleId}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6 space-y-4 text-sm">
          <div className="flex items-center gap-2 text-cyan-300 font-semibold">
            <BookOpen className="w-4 h-4" />
            <span>{guide.title}</span>
          </div>
          <p><strong className="text-slate-100">1. Apa Itu Fitur:</strong> <span className="text-slate-300">{guide.whatIsIt}</span></p>
          <p><strong className="text-slate-100">2. Fungsi & Kegunaan:</strong> <span className="text-slate-300">{guide.purpose}</span></p>
          <p><strong className="text-slate-100">3. Cara Kerja:</strong> <span className="text-slate-300">{guide.howItWorks}</span></p>
          <p><strong className="text-slate-100">4. Persiapan:</strong> <span className="text-slate-300">{guide.preparation}</span></p>
          <p><strong className="text-slate-100">5. Izin:</strong> <span className="text-slate-300">{guide.permissions}</span></p>
          <div>
            <strong className="text-slate-100">6. Step-by-Step:</strong>
            <ol className="list-decimal list-inside text-slate-300 mt-1 space-y-1">
              {guide.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>
          <div>
            <strong className="text-slate-100">7. Tips:</strong>
            <ul className="list-disc list-inside text-slate-300 mt-1 space-y-1">
              {guide.tips.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
          <div>
            <strong className="text-slate-100">8. Troubleshooting:</strong>
            <ul className="list-disc list-inside text-slate-300 mt-1 space-y-1">
              {guide.troubleshooting.map((tr, i) => <li key={i}>{tr}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RadioComingSoonModule: React.FC = () => (
  <div className="rounded-xl border border-amber-800/60 bg-[#0D1526] p-8 max-w-2xl space-y-3">
    <div className="flex items-center gap-3">
      <Radio className="w-6 h-6 text-amber-400" />
      <h1 className="text-xl font-bold text-slate-100">Radio Lab — Coming Soon</h1>
    </div>
    <p className="text-sm text-slate-300 leading-relaxed">
      Sesuai ruang lingkup rilis awal v1.0.0, modul Radio Lab (penerima SDR pasif USB-C OTG RTL-SDR Blog V4, spectrum analyzer, dan waterfall) ditunda dan sengaja tidak diimplementasikan pada tahap ini.
    </p>
    <p className="text-xs font-mono text-amber-300">Status: COMING SOON · Menu Nonaktif · Tanpa Logika SDR</p>
  </div>
);
