import React from 'react';
import { X, BookOpen } from 'lucide-react';
import { getGuideForModule } from '../data/guides';
import { ModuleId } from '../types/universe';

interface GuideModalProps {
  moduleId: ModuleId | null;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ moduleId, onClose }) => {
  if (!moduleId) return null;
  const guide = getGuideForModule(moduleId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6 text-slate-100">
        <div className="flex items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-cyan-400 shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-slate-100">Panduan Fitur — {guide.title}</h2>
              <p className="text-xs text-slate-400">Dokumentasi Offline 8 Bagian · Offline Universe v1.0.0</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-[#1E2E4E] p-2 text-slate-300 hover:bg-[#131F38] hover:text-white transition-colors"
            aria-label="Tutup panduan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm">
          <section>
            <h3 className="font-semibold text-cyan-300">1. Apa Itu Fitur Ini</h3>
            <p className="text-slate-300 mt-1">{guide.whatIsIt}</p>
          </section>
          <section>
            <h3 className="font-semibold text-cyan-300">2. Fungsi dan Kegunaan</h3>
            <p className="text-slate-300 mt-1">{guide.purpose}</p>
          </section>
          <section>
            <h3 className="font-semibold text-cyan-300">3. Cara Kerja</h3>
            <p className="text-slate-300 mt-1">{guide.howItWorks}</p>
          </section>
          <section>
            <h3 className="font-semibold text-cyan-300">4. Persiapan</h3>
            <p className="text-slate-300 mt-1">{guide.preparation}</p>
          </section>
          <section>
            <h3 className="font-semibold text-cyan-300">5. Izin yang Diperlukan</h3>
            <p className="text-slate-300 mt-1">{guide.permissions}</p>
          </section>
          <section>
            <h3 className="font-semibold text-cyan-300">6. Langkah Penggunaan</h3>
            <ol className="list-decimal list-inside text-slate-300 mt-1 space-y-1">
              {guide.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </section>
          <section>
            <h3 className="font-semibold text-cyan-300">7. Tips</h3>
            <ul className="list-disc list-inside text-slate-300 mt-1 space-y-1">
              {guide.tips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className="font-semibold text-cyan-300">8. Pemecahan Masalah</h3>
            <ul className="list-disc list-inside text-slate-300 mt-1 space-y-1">
              {guide.troubleshooting.map((tr, i) => (
                <li key={i}>{tr}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#1E2E4E] pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0"
          >
            Tutup Panduan
          </button>
        </div>
      </div>
    </div>
  );
};
