import React, { useState } from 'react';
import { HelpCircle, Search, Trash2, Upload, Eye, FolderOpen } from 'lucide-react';
import { IndexedFileItem, StorageType } from '../../types/universe';
import { DIRECTORY_TREE_FOLDERS } from '../../data/seedData';

interface FileExplorerModuleProps {
  files: IndexedFileItem[];
  ssdConnected: boolean;
  onAddLocalFile: (file: IndexedFileItem) => void;
  onDeleteFile: (id: string) => void;
  onOpenGuide: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

export const FileExplorerModule: React.FC<FileExplorerModuleProps> = ({
  files,
  ssdConnected,
  onAddLocalFile,
  onDeleteFile,
  onOpenGuide,
}) => {
  const [query, setQuery] = useState('');
  const [storageFilter, setStorageFilter] = useState<'ALL' | StorageType>('ALL');
  const [extFilter, setExtFilter] = useState('ALL');
  const [selectedFile, setSelectedFile] = useState<IndexedFileItem | null>(files[0] ?? null);
  const [confirmDelete, setConfirmDelete] = useState<IndexedFileItem | null>(null);
  const [showFolderTree, setShowFolderTree] = useState(false);

  const extensions = ['ALL', ...Array.from(new Set(files.map((f) => f.extension)))];

  const filtered = files.filter((item) => {
    const matchQ =
      !query.trim() ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.relativePath.toLowerCase().includes(query.toLowerCase());
    const matchStorage = storageFilter === 'ALL' || item.storageType === storageFilter;
    const matchExt = extFilter === 'ALL' || item.extension === extFilter;
    return matchQ && matchStorage && matchExt;
  });

  const handleLocalUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    const ext = picked.name.split('.').pop()?.toLowerCase() ?? 'bin';
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result.slice(0, 4000) : undefined;
      const newItem: IndexedFileItem = {
        id: `local-${Date.now()}`,
        name: picked.name,
        relativePath: `Offline Universe/Downloads/${picked.name}`,
        extension: ext,
        sizeBytes: picked.size,
        modifiedDate: new Date().toISOString().slice(0, 10),
        storageType: 'INTERNAL',
        mediaCategory: ext === 'mp3' ? 'MUSIC' : ext === 'mp4' || ext === 'mkv' ? 'VIDEO' : 'DOCUMENT',
        availableOffline: true,
        previewContent: content || `Berkas biner (${picked.type || ext}) siap diproses di perangkat.`,
      };
      onAddLocalFile(newItem);
      setSelectedFile(newItem);
    };
    if (picked.type.startsWith('text/') || ['md', 'txt', 'json', 'csv', 'html'].includes(ext)) {
      reader.readAsText(picked);
    } else {
      reader.readAsArrayBuffer(picked);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E2E4E] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Universal File Explorer</h1>
          <p className="mt-1 text-sm text-slate-400">
            universe://files · Internal, SD Card & External SSD (SAF + Room FTS4 Incremental Index)
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setShowFolderTree((v) => !v)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1E2E4E] bg-[#0D1526] text-sm text-slate-200 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            <FolderOpen className="w-4 h-4 text-cyan-400" />
            <span>{showFolderTree ? 'Sembunyikan Struktur SSD' : 'Struktur Folder SSD'}</span>
          </button>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 cursor-pointer whitespace-nowrap shrink-0">
            <Upload className="w-4 h-4" />
            <span>Indeks Berkas Lokal</span>
            <input type="file" className="hidden" onChange={handleLocalUpload} />
          </label>
          <button
            onClick={onOpenGuide}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1E2E4E] text-sm text-cyan-300 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            <span>? Panduan Fitur Ini</span>
          </button>
        </div>
      </div>

      {showFolderTree && (
        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4">
          <p className="text-xs font-semibold text-cyan-300 mb-2">
            Struktur Direktori SAF Offline Universe (Films/ & Videos/ Terpisah Ketat)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 font-mono text-xs text-slate-300">
            {DIRECTORY_TREE_FOLDERS.map((dir) => (
              <div key={dir} className="truncate py-0.5">{dir}/</div>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Quick & Deep Search (nama file, folder, ekstensi)..."
            className="w-full rounded-lg border border-[#1E2E4E] bg-[#0D1526] pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
          />
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#0D1526] p-1 border border-[#1E2E4E]">
          {(['ALL', 'INTERNAL', 'SD_CARD', 'EXTERNAL_SSD'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStorageFilter(st)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                storageFilter === st ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
              }`}
            >
              {st === 'ALL' ? 'Semua' : st}
            </button>
          ))}
        </div>

        <select
          value={extFilter}
          onChange={(e) => setExtFilter(e.target.value)}
          className="rounded-lg border border-[#1E2E4E] bg-[#0D1526] px-3 py-2 text-sm text-slate-200"
        >
          {extensions.map((ext) => (
            <option key={ext} value={ext}>
              {ext === 'ALL' ? 'Semua Ekstensi' : `.${ext}`}
            </option>
          ))}
        </select>
      </div>

      {/* Main Split: File Table + Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <div className="lg:col-span-2 rounded-xl border border-[#1E2E4E] bg-[#0D1526] overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              Tidak ada berkas yang cocok dengan pencarian atau filter Anda.
            </div>
          ) : (
            <div className="divide-y divide-[#1E2E4E]">
              {filtered.map((file) => {
                const isOfflineSsd = file.storageType === 'EXTERNAL_SSD' && !ssdConnected;
                return (
                  <div
                    key={file.id}
                    className={`flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#131F38] transition-colors ${
                      selectedFile?.id === file.id ? 'bg-[#131F38]' : ''
                    }`}
                  >
                    <button
                      onClick={() => setSelectedFile(file)}
                      className="text-left flex-1 min-w-0"
                    >
                      <p className="text-sm font-medium text-slate-100 truncate">{file.name}</p>
                      <p className="text-xs text-slate-400 truncate mt-0.5">
                        {file.relativePath} · {file.storageType} · {file.modifiedDate}
                        {isOfflineSsd ? ' · SSD Offline (Indeks Tersimpan)' : ''}
                      </p>
                    </button>
                    <span className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
                      {formatBytes(file.sizeBytes)}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => setSelectedFile(file)}
                        className="p-2 rounded-lg text-slate-300 hover:text-cyan-300 hover:bg-[#060B18]"
                        title="Pratinjau"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(file)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-[#060B18]"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-4 flex flex-col">
          <h2 className="text-sm font-semibold text-cyan-300">Pratinjau Berkas</h2>
          {selectedFile ? (
            <div className="mt-3 space-y-3 text-sm flex-1">
              <p className="font-semibold text-slate-100 break-all">{selectedFile.name}</p>
              <p className="text-xs font-mono text-slate-400 break-all">{selectedFile.relativePath}</p>
              <p className="text-xs text-slate-400 tabular-nums">
                Ukuran: {formatBytes(selectedFile.sizeBytes)} · Kategori: {selectedFile.mediaCategory}
              </p>
              <div className="rounded-lg border border-[#1E2E4E] bg-[#060B18] p-3 text-xs text-slate-300 whitespace-pre-wrap max-h-60 overflow-y-auto">
                {selectedFile.previewContent ||
                  'Berkas media/arsip terindeks melalui Android SAF. Ketuk modul terkait (Reader, Film, Offline Tube, atau Knowledge Center) untuk membuka.'}
              </div>
            </div>
          ) : (
            <p className="mt-4 text-xs text-slate-400">Pilih berkas dari daftar untuk melihat metadata dan pratinjau.</p>
          )}
        </div>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-xl border border-[#1E2E4E] bg-[#0D1526] p-6">
            <h3 className="text-base font-semibold text-slate-100">Konfirmasi Hapus Berkas</h3>
            <p className="mt-2 text-sm text-slate-300">
              Hapus <span className="font-mono text-cyan-300">{confirmDelete.name}</span> dari indeks dan penyimpanan?
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-lg border border-[#1E2E4E] text-sm text-slate-300 hover:bg-[#131F38]"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  onDeleteFile(confirmDelete.id);
                  if (selectedFile?.id === confirmDelete.id) setSelectedFile(null);
                  setConfirmDelete(null);
                }}
                className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-semibold hover:bg-rose-500"
              >
                Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
