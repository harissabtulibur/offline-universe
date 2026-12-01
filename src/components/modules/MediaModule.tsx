import React, { useEffect, useRef, useState } from 'react';
import { HelpCircle, Play, Pause, Edit3, Image as ImageIcon, Trash2, Bookmark, Sliders } from 'lucide-react';
import { FilmItem, MusicTrack, PosterQuality, VideoItem } from '../../types/universe';

interface MusicLabModuleProps {
  tracks: MusicTrack[];
  onOpenGuide: () => void;
}

export const MusicLabModule: React.FC<MusicLabModuleProps> = ({ tracks, onOpenGuide }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState('ALL');
  const [eqBands, setEqBands] = useState<number[]>([0, 2, 1, 0, 2]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);

  const stopSynth = () => {
    try {
      oscRef.current?.stop();
      oscRef.current?.disconnect();
    } catch {
      // ignore if already stopped
    }
    oscRef.current = null;
  };

  useEffect(() => () => stopSynth(), []);

  const togglePlay = (track: MusicTrack) => {
    if (activeId === track.id) {
      stopSynth();
      setActiveId(null);
      return;
    }
    stopSynth();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      const ctx = audioCtxRef.current ?? new AudioCtx();
      audioCtxRef.current = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = track.freqBaseHz;
      gain.gain.value = 0.04;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      oscRef.current = osc;
    }
    setActiveId(track.id);
  };

  const genres = ['ALL', ...Array.from(new Set(tracks.map((t) => t.genre)))];
  const filtered = tracks.filter(
    (t) =>
      (genreFilter === 'ALL' || t.genre === genreFilter) &&
      (!search.trim() || t.title.toLowerCase().includes(search.toLowerCase()) || t.artist.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Music Lab</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://music · Media3 Background Playback, Playlist, Equalizer & Riwayat Putar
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

      <div className="flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari judul lagu atau artis..."
          className="flex-1 min-w-[220px] rounded-lg border border-[#1E2E4E] bg-[#0D1526] px-3 py-2 text-sm text-slate-100"
        />
        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
          className="rounded-lg border border-[#1E2E4E] bg-[#0D1526] px-3 py-2 text-sm text-slate-200"
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g === 'ALL' ? 'Semua Genre' : g}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl border border-[#1E2E4E] bg-[#0D1526] divide-y divide-[#1E2E4E]">
          {filtered.map((track) => {
            const playing = activeId === track.id;
            const mins = Math.floor(track.durationSeconds / 60);
            const secs = String(track.durationSeconds % 60).padStart(2, '0');
            return (
              <div key={track.id} className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-100">{track.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {track.artist} · {track.album} · {track.genre}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono text-xs text-slate-400 tabular-nums">{mins}:{secs}</span>
                  <button
                    onClick={() => togglePlay(track)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-xs hover:bg-cyan-300"
                  >
                    {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{playing ? 'Jeda' : 'Putar'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
            <Sliders className="w-4 h-4" />
            <span>Equalizer 5-Band</span>
          </div>
          {['60 Hz', '230 Hz', '910 Hz', '3.6 kHz', '14 kHz'].map((band, i) => (
            <label key={band} className="block text-xs text-slate-300">
              <div className="flex justify-between font-mono tabular-nums mb-1">
                <span>{band}</span>
                <span>{eqBands[i] > 0 ? `+${eqBands[i]}` : eqBands[i]} dB</span>
              </div>
              <input
                type="range"
                min={-6}
                max={6}
                value={eqBands[i]}
                onChange={(e) => {
                  const next = [...eqBands];
                  next[i] = Number(e.target.value);
                  setEqBands(next);
                }}
                className="w-full accent-cyan-400"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

interface VideoTubeModuleProps {
  videos: VideoItem[];
  onToggleWatchLater: (id: string) => void;
  onUpdateProgress: (id: string, progress: number) => void;
  onOpenGuide: () => void;
}

export const VideoTubeModule: React.FC<VideoTubeModuleProps> = ({
  videos,
  onToggleWatchLater,
  onUpdateProgress,
  onOpenGuide,
}) => {
  const [catFilter, setCatFilter] = useState('ALL');
  const [speed, setSpeed] = useState(1.0);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(videos[0] ?? null);
  const categories = ['ALL', 'Tutorial', 'Documentary', 'Entertainment', 'Recordings', 'Other'];

  const filtered = videos.filter((v) => catFilter === 'ALL' || v.category === catFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Video Library — Offline Tube</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://videos · Khusus folder Videos/ (Terpisah ketat dari Katalog Film) · Media3 Playback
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
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#0D1526] p-1 border border-[#1E2E4E]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
                catFilter === cat ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
              }`}
            >
              {cat === 'ALL' ? 'Semua' : cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span>Kecepatan:</span>
          {[1.0, 1.25, 1.5, 2.0].map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-2.5 py-1 rounded border font-mono tabular-nums ${
                speed === s ? 'border-cyan-400 text-cyan-300 bg-cyan-950/30' : 'border-[#1E2E4E] text-slate-400'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-cyan-400">Sedang Diputar ({speed}x) · Subtitle: {activeVideo.subtitleTrack}</p>
            <h2 className="text-lg font-semibold text-slate-100">{activeVideo.title}</h2>
            <p className="text-xs text-slate-400">{activeVideo.channelOrFolder} · Durasi {activeVideo.durationLabel}</p>
          </div>
          <button
            onClick={() => onUpdateProgress(activeVideo.id, Math.min(100, activeVideo.progressPercent + 15))}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 whitespace-nowrap shrink-0"
          >
            Lanjutkan (+15% Progress)
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((vid) => (
          <div key={vid.id} className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4 flex flex-col justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-100">{vid.title}</h3>
              <p className="text-xs text-slate-400 mt-1">
                {vid.channelOrFolder} · {vid.category} · {vid.durationLabel}
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-[#060B18] overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: `${vid.progressPercent}%` }} />
              </div>
              <p className="mt-1 text-xs font-mono text-slate-400 tabular-nums">Progress: {vid.progressPercent}%</p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#1E2E4E]">
              <button
                onClick={() => onToggleWatchLater(vid.id)}
                className={`inline-flex items-center gap-1 text-xs ${
                  vid.watchLater ? 'text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{vid.watchLater ? 'Watch Later' : 'Tonton Nanti'}</span>
              </button>
              <button
                onClick={() => setActiveVideo(vid)}
                className="px-3 py-1.5 rounded-lg bg-[#131F38] text-xs font-semibold text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 transition-colors"
              >
                Putar Video
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface FilmLibraryModuleProps {
  films: FilmItem[];
  onEditFilm: (film: FilmItem) => void;
  onSaveFilmPoster: (id: string, posterLabel: string) => void;
  onCleanupUnusedPosters: () => number;
  onRequestOnlineConsent: (reason: string, onGranted: () => void) => void;
  onOpenGuide: () => void;
}

export const FilmLibraryModule: React.FC<FilmLibraryModuleProps> = ({
  films,
  onEditFilm,
  onSaveFilmPoster,
  onCleanupUnusedPosters,
  onRequestOnlineConsent,
  onOpenGuide,
}) => {
  const [genreFilter, setGenreFilter] = useState('ALL');
  const [quality, setQuality] = useState<PosterQuality>('STANDAR');
  const [wifiOnly, setWifiOnly] = useState(true);
  const [posterPickerFilm, setPosterPickerFilm] = useState<FilmItem | null>(null);
  const [cleanupNotice, setCleanupNotice] = useState<string | null>(null);

  const genres = ['ALL', 'Action', 'Comedy', 'Drama', 'Horror', 'Animation', 'Other'];
  const filtered = films.filter((f) => genreFilter === 'ALL' || f.genre === genreFilter);

  const handleSearchPoster = (film: FilmItem) => {
    onRequestOnlineConsent(
      `Izinkan koneksi online sementara untuk mencari kandidat poster "${film.displayTitle}" (Kualitas ${quality}${wifiOnly ? ', Wi-Fi Only' : ''})? Poster terpilih akan disimpan lokal di Films/Thumbnails/.`,
      () => setPosterPickerFilm(film)
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Katalog Film</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://films · Terpisah dari Video Biasa · Editor Metadata & Auto Poster Downloader (Films/Thumbnails/)
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              const removed = onCleanupUnusedPosters();
              setCleanupNotice(`${removed} poster tidak terpakai dibersihkan dari Films/Thumbnails/.`);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#1E2E4E] bg-[#0D1526] text-sm text-slate-200 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-4 h-4 text-slate-400" />
            <span>Hapus Poster Tidak Dipakai</span>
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

      {cleanupNotice && (
        <div className="rounded-lg border border-cyan-800/60 bg-cyan-950/30 px-4 py-2 text-xs text-cyan-200">
          {cleanupNotice}
        </div>
      )}

      {/* Download Quality Settings & Genre Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#0D1526] p-1 border border-[#1E2E4E]">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setGenreFilter(g)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
                genreFilter === g ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
              }`}
            >
              {g === 'ALL' ? 'Semua Genre' : g}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400">Kualitas Poster:</span>
          {(['HEMAT', 'STANDAR', 'TINGGI'] as PosterQuality[]).map((q) => (
            <button
              key={q}
              onClick={() => setQuality(q)}
              className={`px-2.5 py-1 rounded border ${
                quality === q ? 'border-cyan-400 text-cyan-300 bg-cyan-950/30' : 'border-[#1E2E4E] text-slate-400'
              }`}
            >
              {q}
            </button>
          ))}
          <button
            onClick={() => setWifiOnly((v) => !v)}
            className={`px-2.5 py-1 rounded border ${
              wifiOnly ? 'border-emerald-500/60 text-emerald-300 bg-emerald-950/25' : 'border-[#1E2E4E] text-slate-400'
            }`}
          >
            {wifiOnly ? 'Wi-Fi Only: Aktif' : 'Wi-Fi Only: Nonaktif'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((film) => (
          <div key={film.id} className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] overflow-hidden flex flex-col">
            <div className={`h-44 bg-gradient-to-br ${film.posterTheme} p-4 flex flex-col justify-between border-b border-[#1E2E4E]`}>
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>{film.genre} · {film.year}</span>
                <span className="font-mono tabular-nums">{film.personalRating.toFixed(1)} / 5.0</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{film.displayTitle}</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  {film.localPosterLabel ? `Poster Offline: ${film.localPosterLabel}` : 'Belum ada poster lokal'}
                </p>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3 text-sm">
              <div className="space-y-1.5">
                <p className="text-xs text-slate-300 line-clamp-3">{film.synopsis}</p>
                <p className="text-xs text-slate-400">Sutradara: {film.director} · {film.durationMinutes} mnt</p>
                <p className="text-xs font-mono text-slate-500 truncate">File asli: {film.originalFileName}</p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-[#1E2E4E]">
                <button
                  onClick={() => onEditFilm(film)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#1E2E4E] text-xs font-medium text-slate-200 hover:bg-[#131F38]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Metadata</span>
                </button>
                <button
                  onClick={() => handleSearchPoster(film)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-400 text-slate-950 text-xs font-semibold hover:bg-cyan-300"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Cari Poster</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {posterPickerFilm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6">
            <h3 className="text-base font-semibold text-slate-100">
              Pilih Kandidat Poster — {posterPickerFilm.displayTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Preset: {quality} · Akan diunduh dan disimpan lokal ke <span className="font-mono">Films/Thumbnails/</span>
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: `${posterPickerFilm.id}_official_v1.webp`, title: 'Poster Teater Utama' },
                { label: `${posterPickerFilm.id}_alt_keyart.webp`, title: 'Key Art Minimalis' },
                { label: `${posterPickerFilm.id}_wide_edition.webp`, title: 'Edisi Kolektor' },
              ].map((cand) => (
                <button
                  key={cand.label}
                  onClick={() => {
                    onSaveFilmPoster(posterPickerFilm.id, `Films/Thumbnails/${cand.label}`);
                    setPosterPickerFilm(null);
                  }}
                  className="rounded-lg border border-[#1E2E4E] bg-[#060B18] p-3 text-left hover:border-cyan-400 transition-colors"
                >
                  <div className="h-24 rounded bg-gradient-to-br from-cyan-900/60 to-indigo-900/60 mb-2 flex items-end p-2">
                    <span className="text-[11px] font-semibold text-white">{cand.title}</span>
                  </div>
                  <p className="text-[11px] font-mono text-cyan-300 truncate">{cand.label}</p>
                </button>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setPosterPickerFilm(null)}
                className="px-4 py-2 rounded-lg border border-[#1E2E4E] text-sm text-slate-300 hover:bg-[#131F38]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
