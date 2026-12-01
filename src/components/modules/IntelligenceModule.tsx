import React, { useState } from 'react';
import { HelpCircle, MapPin, Download, Wifi, Radio, BookOpen, Cpu, GraduationCap } from 'lucide-react';
import { FlashcardItem, SignalEntry } from '../../types/universe';
import { LOCAL_AI_MODELS } from '../../data/seedData';

export const OfflineMapsModule: React.FC<{
  onRequestOnlineConsent: (reason: string, onGranted: () => void) => void;
  onOpenGuide: () => void;
}> = ({ onRequestOnlineConsent, onOpenGuide }) => {
  const [region, setRegion] = useState('Jabodetabek & Jawa Barat');
  const [radiusKm, setRadiusKm] = useState(25);
  const [maxZoom, setMaxZoom] = useState(15);
  const [savedLocations, setSavedLocations] = useState([
    'Pelabuhan Sunda Kelapa (-6.1256, 106.8091)',
    'Observatorium Bosscha (-6.8245, 107.6159)',
  ]);
  const estimatedMb = Math.round(radiusKm * maxZoom * 1.8);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Peta Offline</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://maps · Explore Map, Unduh Wilayah/Radius/Zoom & Lokasi Tersimpan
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5">
          <div className="h-64 rounded-lg border border-[#1E2E4E] bg-[#060B18] relative overflow-hidden p-4 flex flex-col justify-between">
            <svg viewBox="0 0 600 260" className="absolute inset-0 w-full h-full opacity-40" aria-hidden="true">
              <path d="M0,180 Q150,120 300,150 T600,110" fill="none" stroke="#1E3A5F" strokeWidth="2" />
              <path d="M40,40 L560,220 M120,240 L480,30" fill="none" stroke="#16284A" strokeWidth="1.5" strokeDasharray="6 6" />
              <circle cx="300" cy="130" r={Math.min(110, radiusKm * 1.1)} fill="#22D3EE" fillOpacity="0.1" stroke="#22D3EE" strokeWidth="1.5" />
            </svg>
            <div className="relative z-10 flex items-center justify-between text-xs font-mono text-cyan-300">
              <span>Area Target: {region}</span>
              <span className="tabular-nums">Zoom 1–{maxZoom} · Radius {radiusKm} km</span>
            </div>
            <div className="relative z-10 flex items-center gap-2 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>GPS Offline Siap · © OpenStreetMap contributors (ODbL)</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <label className="block">
              <span className="text-xs text-slate-400">Nama Wilayah</span>
              <input
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100"
              />
            </label>
            <div className="flex items-end">
              <button
                onClick={() =>
                  onRequestOnlineConsent(
                    `Unduh paket tile peta "${region}" (~${estimatedMb} MB) ke folder Offline_Maps/?`,
                    () => setSavedLocations((prev) => [`Paket Offline: ${region} (${estimatedMb} MB)`, ...prev])
                  )
                }
                className="w-full px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300"
              >
                Unduh Paket Peta (~{estimatedMb} MB)
              </button>
            </div>
            <label className="block">
              <span className="text-xs text-slate-400 font-mono tabular-nums">Radius: {radiusKm} km</span>
              <input type="range" min={5} max={100} value={radiusKm} onChange={(e) => setRadiusKm(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="block">
              <span className="text-xs text-slate-400 font-mono tabular-nums">Zoom Maks: {maxZoom}</span>
              <input type="range" min={10} max={17} value={maxZoom} onChange={(e) => setMaxZoom(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
          </div>
        </div>

        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4 space-y-3">
          <h2 className="text-sm font-semibold text-cyan-300">Lokasi & Paket Tersimpan</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            {savedLocations.map((loc) => (
              <li key={loc} className="rounded-lg border border-[#1E2E4E] bg-[#060B18] p-2.5">{loc}</li>
            ))}
          </ul>
          <p className="text-xs text-slate-400">
            Routing offline aktif apabila graf rute lokal tersedia di folder Offline_Maps/.
          </p>
        </div>
      </div>
    </div>
  );
};

export const ConnectivityLabModule: React.FC<{
  signals: SignalEntry[];
  onOpenGuide: () => void;
}> = ({ signals, onOpenGuide }) => {
  const [proto, setProto] = useState<'ALL' | 'WIFI' | 'BLE'>('ALL');
  const filtered = signals.filter((s) => proto === 'ALL' || s.protocol === proto);

  const exportCsv = () => {
    const header = 'protocol,label,rssi_dbm,band_or_uuid,channel\n';
    const rows = filtered.map((s) => `${s.protocol},"${s.label}",${s.rssiDbm},"${s.bandOrUuid}",${s.channel ?? ''}`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'offline-universe-connectivity.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Connectivity Lab</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://connectivity · Wi-Fi Analyzer (2.4/5 GHz), BLE Advertisement Scanner & Ekspor CSV
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={exportCsv}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor CSV</span>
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

      <div className="flex items-center gap-1 rounded-lg bg-[#0D1526] p-1 border border-[#1E2E4E] w-fit">
        {(['ALL', 'WIFI', 'BLE'] as const).map((p) => (
          <button
            key={p}
            onClick={() => setProto(p)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
              proto === p ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            {p === 'ALL' ? 'Semua Sinyal' : p === 'WIFI' ? 'Wi-Fi (2.4 / 5 GHz)' : 'Bluetooth LE'}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#1E2E4E] text-xs text-slate-400">
            <tr>
              <th className="px-4 py-3">SSID / Perangkat</th>
              <th className="px-4 py-3">Protokol</th>
              <th className="px-4 py-3">Band / Service UUID</th>
              <th className="px-4 py-3 text-right">Channel</th>
              <th className="px-4 py-3 text-right">RSSI</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E2E4E]">
            {filtered.map((sig) => (
              <tr key={sig.id} className="hover:bg-[#131F38]">
                <td className="px-4 py-3 font-medium text-slate-100">{sig.label}</td>
                <td className="px-4 py-3 text-xs font-mono text-slate-300">{sig.protocol}</td>
                <td className="px-4 py-3 text-xs font-mono text-slate-400">{sig.bandOrUuid}</td>
                <td className="px-4 py-3 text-right font-mono text-xs text-slate-300 tabular-nums">{sig.channel ?? '—'}</td>
                <td className="px-4 py-3 text-right font-mono text-xs font-semibold text-cyan-300 tabular-nums">{sig.rssiDbm} dBm</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const SignalLocatorModule: React.FC<{
  signals: SignalEntry[];
  onOpenGuide: () => void;
}> = ({ signals, onOpenGuide }) => {
  const [radius, setRadius] = useState<10 | 25 | 50 | 100>(25);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Signal Locator</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://signal · Stationary Radius Scan (Wi-Fi & Bluetooth) · Analisis RSSI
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

      <div className="flex flex-wrap items-center gap-2">
        {([10, 25, 50, 100] as const).map((r) => (
          <button
            key={r}
            onClick={() => setRadius(r)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-mono tabular-nums ${
              radius === r ? 'border-cyan-400 bg-cyan-400 text-slate-950 font-semibold' : 'border-[#1E2E4E] text-slate-300 bg-[#0D1526]'
            }`}
          >
            Radius {r} m
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-amber-800/60 bg-amber-950/20 p-4 text-xs text-amber-200">
        Disclaimer Akurasi: Radius {radius} meter adalah batas analisis sinyal stasioner dan estimasi kedekatan relatif berdasarkan RSSI, bukan jaminan jangkauan deteksi fisik atau jarak akurat.
      </div>

      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 space-y-3">
        {signals.map((s) => {
          const strengthPct = Math.min(100, Math.max(10, (s.rssiDbm + 100) * 1.4));
          return (
            <div key={s.id} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-100">{s.label} · {s.protocol}</span>
                <span className="font-mono text-cyan-300 tabular-nums">{s.rssiDbm} dBm</span>
              </div>
              <div className="h-2 rounded-full bg-[#060B18] overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: `${strengthPct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const KnowledgeCenterModule: React.FC<{
  onAskAi: (topic: string) => void;
  onOpenGuide: () => void;
}> = ({ onAskAi, onOpenGuide }) => {
  const [query, setQuery] = useState('');
  const articles = [
    {
      title: 'Nusantara — Geografi & Sejarah Maritim',
      zim: 'wikipedia_id_all_maxi_2026.zim',
      body: 'Kepulauan Indonesia terdiri atas lebih dari 17.000 pulau yang membentang di khatulistiwa. Arsip ZIM menyimpan artikel lengkap beserta gambar terkompresi untuk pencarian instan tanpa koneksi internet melalui binding libzim/libkiwix.',
    },
    {
      title: 'Arsitektur Komputer Hemat Daya ARM64',
      zim: 'wikipedia_id_all_maxi_2026.zim',
      body: 'Prosesor ARMv8-A 64-bit (arm64-v8a) seperti MediaTek Helio G99 pada Samsung Galaxy Tab A9 memadukan core performa Cortex-A76 dengan core efisiensi Cortex-A55 untuk beban kerja lokal.',
    },
  ];
  const filtered = articles.filter((a) => !query.trim() || a.title.toLowerCase().includes(query.toLowerCase()) || a.body.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Knowledge Center (ZIM / Kiwix)</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://knowledge · Wikipedia Offline via libkiwix / libzim (Kepatuhan Lisensi GPL)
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

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari artikel dalam indeks ZIM lokal..."
        className="w-full rounded-lg border border-[#1E2E4E] bg-[#0D1526] px-3 py-2 text-sm text-slate-100"
      />

      <div className="space-y-4">
        {filtered.map((art) => (
          <div key={art.title} className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <h2 className="text-base font-semibold text-slate-100">{art.title}</h2>
              </div>
              <span className="font-mono text-xs text-slate-400">{art.zim}</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{art.body}</p>
            <div className="pt-2">
              <button
                onClick={() => onAskAi(`Jelaskan secara ringkas artikel "${art.title}": ${art.body}`)}
                className="px-3 py-1.5 rounded-lg border border-[#1E2E4E] text-xs font-medium text-cyan-300 hover:bg-[#131F38]"
              >
                Jelaskan dengan Offline AI Studio
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const OfflineAiModule: React.FC<{
  initialPrompt: string;
  onOpenGuide: () => void;
}> = ({ initialPrompt, onOpenGuide }) => {
  const [activeModelId, setActiveModelId] = useState<string>('gemma3-1b');
  const [mode, setMode] = useState('Chat Assistant');
  const [prompt, setPrompt] = useState(initialPrompt);
  const [responses, setResponses] = useState<{ role: string; text: string }[]>([]);

  const activeModel = LOCAL_AI_MODELS.find((m) => m.id === activeModelId) ?? null;

  const runLocalInferencePreview = () => {
    if (!prompt.trim() || !activeModel) return;
    const reply = `[${activeModel.name} ${activeModel.quant} · Mode ${mode}] Ringkasan lokal siap di SSD AI_Models/: "${prompt.slice(0, 140)}". Pada perangkat Android Galaxy Tab A9 (RAM 4 GB), inferensi dijalankan on-demand melalui runtime GGUF/llama.cpp lokal dengan batas 1 model aktif.`;
    setResponses((prev) => [...prev, { role: 'Anda', text: prompt }, { role: activeModel.name, text: reply }]);
    setPrompt('');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Offline AI Studio</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://ai · Model Manager di SSD (AI_Models/) · Batas 1 Model Aktif pada RAM 4 GB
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LOCAL_AI_MODELS.map((m) => {
          const isActive = activeModelId === m.id;
          return (
            <div key={m.id} className={`rounded-xl border p-4 ${isActive ? 'border-cyan-400 bg-[#131F38]' : 'border-[#1E2E4E] bg-[#0D1526]'}`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-100">{m.name}</span>
                <Cpu className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="text-xs font-mono text-slate-400 mt-1 tabular-nums">{m.quant} · {m.sizeGb} · ~{m.ramRequiredMb} MB RAM</p>
              <p className="text-xs text-slate-300 mt-2">{m.notes}</p>
              <button
                onClick={() => setActiveModelId(isActive ? '' : m.id)}
                className={`mt-3 w-full py-1.5 rounded-lg text-xs font-semibold ${
                  isActive ? 'bg-cyan-400 text-slate-950' : 'border border-[#1E2E4E] text-slate-200 hover:bg-[#060B18]'
                }`}
              >
                {isActive ? 'Aktif (Klik untuk Lepas)' : 'Muat Model Tunggal'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2">
        {['Chat Assistant', 'Document AI', 'Coding Assistant', 'Translation AI', 'Writing Assistant', 'Local RAG'].map((item) => (
          <button
            key={item}
            onClick={() => setMode(item)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
              mode === item ? 'bg-cyan-400 text-slate-950 font-semibold' : 'border border-[#1E2E4E] bg-[#0D1526] text-slate-300'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4 space-y-3">
        <div className="space-y-2 max-h-56 overflow-y-auto">
          {responses.length === 0 ? (
            <p className="text-xs text-slate-400">
              Model aktif: {activeModel ? `${activeModel.name} (${activeModel.quant})` : 'Belum ada model dimuat'}. Masukkan prompt di bawah untuk simulasi alur Local AI & RAG.
            </p>
          ) : (
            responses.map((r, i) => (
              <div key={i} className="rounded-lg border border-[#1E2E4E] bg-[#060B18] p-3 text-sm">
                <p className="text-xs font-semibold text-cyan-300">{r.role}</p>
                <p className="text-slate-200 mt-1">{r.text}</p>
              </div>
            ))
          )}
        </div>
        <div className="flex gap-2">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Tulis prompt offline (Chat, Dokumen, Kode, atau Terjemahan)..."
            className="flex-1 rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-sm text-slate-100"
          />
          <button
            disabled={!activeModel}
            onClick={runLocalInferencePreview}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            Kirim Prompt
          </button>
        </div>
      </div>
    </div>
  );
};

export const LanguageLabModule: React.FC<{
  flashcards: FlashcardItem[];
  onReviewCard: (id: string, quality: number) => void;
  onOpenGuide: () => void;
}> = ({ flashcards, onReviewCard, onOpenGuide }) => {
  const [tab, setTab] = useState<'FLASHCARDS' | 'DICTIONARY' | 'GRAMMAR'>('FLASHCARDS');
  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [dictQuery, setDictQuery] = useState('');

  const card = flashcards[cardIdx % flashcards.length];
  const filteredDict = flashcards.filter(
    (c) =>
      !dictQuery.trim() ||
      c.front.toLowerCase().includes(dictQuery.toLowerCase()) ||
      c.back.toLowerCase().includes(dictQuery.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Language & Learning Lab</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://language · Kamus Offline ID–EN, Flashcards Spaced Repetition (SM-2) & Tata Bahasa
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

      <div className="flex items-center gap-1 rounded-lg bg-[#0D1526] p-1 border border-[#1E2E4E] w-fit">
        {(['FLASHCARDS', 'DICTIONARY', 'GRAMMAR'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
              tab === t ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            {t === 'FLASHCARDS' ? 'Flashcards SM-2' : t === 'DICTIONARY' ? 'Kamus Offline' : 'Grammar & Phrasebook'}
          </button>
        ))}
      </div>

      {tab === 'FLASHCARDS' && card && (
        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6 max-w-xl space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
            <span>Kartu {(cardIdx % flashcards.length) + 1} / {flashcards.length}</span>
            <span>Interval SM-2: {card.intervalDays} hari · Ease {card.easeFactor.toFixed(2)}</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-100">{card.front}</h2>
          <p className="text-xs font-mono text-cyan-400">/{card.phonetic}/</p>
          {revealed ? (
            <div className="space-y-4 pt-2 border-t border-[#1E2E4E]">
              <p className="text-lg font-semibold text-emerald-300">{card.back}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    onReviewCard(card.id, 1);
                    setRevealed(false);
                    setCardIdx((i) => i + 1);
                  }}
                  className="px-4 py-2 rounded-lg border border-[#1E2E4E] text-sm text-slate-200 hover:bg-[#131F38]"
                >
                  Ulangi (Reset)
                </button>
                <button
                  onClick={() => {
                    onReviewCard(card.id, 4);
                    setRevealed(false);
                    setCardIdx((i) => i + 1);
                  }}
                  className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300"
                >
                  Hafal (+Interval SM-2)
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setRevealed(true)}
              className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300"
            >
              Tampilkan Arti
            </button>
          )}
        </div>
      )}

      {tab === 'DICTIONARY' && (
        <div className="space-y-3">
          <input
            value={dictQuery}
            onChange={(e) => setDictQuery(e.target.value)}
            placeholder="Cari entri kamus Indonesia – Inggris..."
            className="w-full rounded-lg border border-[#1E2E4E] bg-[#0D1526] px-3 py-2 text-sm text-slate-100"
          />
          <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] divide-y divide-[#1E2E4E]">
            {filteredDict.map((item) => (
              <div key={item.id} className="p-4 flex justify-between items-center text-sm">
                <div>
                  <p className="font-semibold text-slate-100">{item.front}</p>
                  <p className="text-xs font-mono text-slate-400">/{item.phonetic}/</p>
                </div>
                <p className="font-medium text-cyan-300">{item.back}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'GRAMMAR' && (
        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 space-y-3 text-sm">
          <div className="flex items-center gap-2 font-semibold text-cyan-300">
            <GraduationCap className="w-4 h-4" />
            <span>Frasa Teknis & Tata Bahasa Ringkas</span>
          </div>
          <p className="text-slate-300">
            Gunakan kalimat aktif untuk instruksi sistem Android (&ldquo;Hubungkan penyimpanan eksternal melalui SAF&rdquo;) dan struktur Subject-Verb-Object pada dokumen teknis berbahasa Inggris.
          </p>
        </div>
      )}
    </div>
  );
};
