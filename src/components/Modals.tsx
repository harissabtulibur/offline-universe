import React, { useState } from 'react';
import { HardDrive, ShieldAlert, RefreshCw, Film } from 'lucide-react';
import { FilmItem } from '../types/universe';

interface SsdModalProps {
  open: boolean;
  onUseSsd: () => void;
  onLater: () => void;
}

export const SsdDetectionModal: React.FC<SsdModalProps> = ({ open, onUseSsd, onLater }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-lg rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6">
        <div className="flex items-center gap-3">
          <HardDrive className="w-5 h-5 text-cyan-400 shrink-0" />
          <h2 className="text-lg font-semibold text-slate-100">SSD Eksternal Terdeteksi</h2>
        </div>
        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
          Offline Universe mendeteksi penyimpanan SSD eksternal (<span className="font-mono text-cyan-300">Samsung T7 USB-C OTG</span>).
          Gunakan SSD ini untuk membuat struktur folder <span className="font-mono text-slate-200">Offline Universe/</span> (AI_Models, Knowledge_Center, Website_Archive, Offline_Maps, Films, Videos, Music, Books)?
        </p>
        <p className="mt-2 text-xs text-slate-400">
          Izin diberikan melalui Android Storage Access Framework (SAF). File asli Anda tidak dipindahkan otomatis.
        </p>
        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            onClick={onLater}
            className="px-4 py-2 rounded-lg border border-[#1E2E4E] text-sm text-slate-300 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            Nanti
          </button>
          <button
            onClick={onUseSsd}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 whitespace-nowrap shrink-0"
          >
            Gunakan SSD
          </button>
        </div>
      </div>
    </div>
  );
};

interface OnlineConsentModalProps {
  open: boolean;
  reason: string;
  onAllow: () => void;
  onDeny: () => void;
}

export const OnlineConsentModal: React.FC<OnlineConsentModalProps> = ({ open, reason, onAllow, onDeny }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-md rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
          <h2 className="text-lg font-semibold text-slate-100">Izin Koneksi Online Sementara</h2>
        </div>
        <p className="mt-3 text-sm text-slate-300">{reason}</p>
        <p className="mt-2 text-xs text-slate-400">
          Offline Universe tetap mengutamakan mode offline. Jika ditolak, tidak ada permintaan jaringan yang dikirim.
        </p>
        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onDeny}
            className="px-4 py-2 rounded-lg border border-[#1E2E4E] text-sm text-slate-300 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            Nanti
          </button>
          <button
            onClick={onAllow}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 whitespace-nowrap shrink-0"
          >
            Izinkan Sementara
          </button>
        </div>
      </div>
    </div>
  );
};

interface FilmEditorModalProps {
  film: FilmItem | null;
  onSave: (updated: FilmItem) => void;
  onClose: () => void;
}

export const FilmEditorModal: React.FC<FilmEditorModalProps> = ({ film, onSave, onClose }) => {
  const [draft, setDraft] = useState<FilmItem | null>(film);

  React.useEffect(() => {
    setDraft(film);
  }, [film]);

  if (!draft) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6">
        <div className="flex items-center justify-between border-b border-[#1E2E4E] pb-3">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-semibold text-slate-100">Editor Metadata Film</h2>
          </div>
          <span className="font-mono text-xs text-slate-400">File asli: {draft.originalFileName}</span>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <label className="block">
            <span className="text-xs text-slate-400">Judul Tampilan</span>
            <input
              value={draft.displayTitle}
              onChange={(e) => setDraft({ ...draft, displayTitle: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-400">Judul Asli</span>
            <input
              value={draft.originalTitle}
              onChange={(e) => setDraft({ ...draft, originalTitle: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-400">Judul Alternatif</span>
            <input
              value={draft.alternativeTitle}
              onChange={(e) => setDraft({ ...draft, alternativeTitle: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs text-slate-400">Tahun</span>
              <input
                type="number"
                value={draft.year}
                onChange={(e) => setDraft({ ...draft, year: Number(e.target.value) || 2024 })}
                className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100 tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs text-slate-400">Rating (0–5)</span>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={draft.personalRating}
                onChange={(e) => setDraft({ ...draft, personalRating: Math.min(5, Math.max(0, Number(e.target.value))) })}
                className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100 tabular-nums"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs text-slate-400">Sutradara</span>
            <input
              value={draft.director}
              onChange={(e) => setDraft({ ...draft, director: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-400">Pemeran</span>
            <input
              value={draft.cast}
              onChange={(e) => setDraft({ ...draft, cast: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100"
            />
          </label>
          <label className="block md:col-span-2">
            <span className="text-xs text-slate-400">Sinopsis</span>
            <textarea
              rows={3}
              value={draft.synopsis}
              onChange={(e) => setDraft({ ...draft, synopsis: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] px-3 py-2 text-slate-100"
            />
          </label>
        </div>

        <p className="mt-3 text-xs text-slate-400">
          Menyimpan metadata hanya memperbarui database Room/SQLite dan tidak mengubah nama atau isi file video asli.
        </p>

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#1E2E4E] text-sm text-slate-300 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            Batal
          </button>
          <button
            onClick={() => onSave(draft)}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 whitespace-nowrap shrink-0"
          >
            Simpan Metadata
          </button>
        </div>
      </div>
    </div>
  );
};

interface UpdateModalProps {
  open: boolean;
  onClose: () => void;
}

export const GitHubUpdateModal: React.FC<UpdateModalProps> = ({ open, onClose }) => {
  const [step, setStep] = useState<'ready' | 'verifying' | 'verified'>('ready');
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-lg rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6">
        <div className="flex items-center gap-3">
          <RefreshCw className="w-5 h-5 text-cyan-400" />
          <h2 className="text-lg font-semibold text-slate-100">Update In-Place via GitHub Releases</h2>
        </div>
        <div className="mt-3 space-y-2 text-sm text-slate-300">
          <p>Versi Terpasang: <span className="font-mono text-slate-100">1.0.0 (versionCode 1)</span></p>
          <p>Application ID: <span className="font-mono text-cyan-300">io.github.harissabtulibur.offlineuniverse</span></p>
          <p>Target Asset: <span className="font-mono text-slate-100">Offline-Universe-v1.0.1.apk</span></p>
          <p className="text-xs text-slate-400">
            Saat rilis baru tersedia di GitHub, aplikasi mengunduh APK, memverifikasi SHA-256 dan signature sertifikat, lalu memanggil Android Package Installer tanpa menghapus database Room atau folder SSD pengguna.
          </p>
        </div>

        {step === 'verifying' && (
          <div className="mt-4 rounded-lg border border-[#1E2E4E] bg-[#060B18] p-3 text-xs font-mono text-cyan-300">
            Memverifikasi endpoint api.github.com/repos/harissabtulibur/offline-universe/releases/latest...
          </div>
        )}
        {step === 'verified' && (
          <div className="mt-4 rounded-lg border border-emerald-800/60 bg-emerald-950/30 p-3 text-xs text-emerald-300">
            Versi 1.0.0 saat ini adalah rilis awal terbaru. Jalur migrasi Room MIGRATION_1_2 dan PackageInstaller siap untuk update berikutnya.
          </div>
        )}

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#1E2E4E] text-sm text-slate-300 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            Tutup
          </button>
          <button
            onClick={() => {
              setStep('verifying');
              setTimeout(() => setStep('verified'), 450);
            }}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 whitespace-nowrap shrink-0"
          >
            Simulasikan Cek Checksum
          </button>
        </div>
      </div>
    </div>
  );
};
