import React, { useEffect, useState } from 'react';
import { Search, HardDrive, Globe } from 'lucide-react';
import {
  AppLanguage,
  FilmItem,
  FlashcardItem,
  IndexedFileItem,
  ModuleId,
  PerformanceMode,
  VideoItem,
  WebArchiveEntry,
} from './types/universe';
import { MODULE_META } from './data/guides';
import {
  INITIAL_ARCHIVES,
  INITIAL_FILES,
  INITIAL_FILMS,
  INITIAL_FLASHCARDS,
  INITIAL_SIGNALS,
  INITIAL_TRACKS,
  INITIAL_VIDEOS,
} from './data/seedData';
import { UniverseIcon } from './components/UniverseIcon';
import { GuideModal } from './components/GuideModal';
import {
  FilmEditorModal,
  GitHubUpdateModal,
  OnlineConsentModal,
  SsdDetectionModal,
} from './components/Modals';
import { HomeModule } from './components/modules/HomeModule';
import { FileExplorerModule } from './components/modules/FileExplorerModule';
import { BrowserArchiveModule, UniversalReaderModule } from './components/modules/ReaderAndBrowserModule';
import { FilmLibraryModule, MusicLabModule, VideoTubeModule } from './components/modules/MediaModule';
import {
  ConnectivityLabModule,
  KnowledgeCenterModule,
  LanguageLabModule,
  OfflineAiModule,
  OfflineMapsModule,
  SignalLocatorModule,
} from './components/modules/IntelligenceModule';
import {
  DeviceSupportModule,
  LocalServerModule,
  RadioComingSoonModule,
  SystemAndDiagnosticsModule,
  UserGuidePageModule,
} from './components/modules/SystemAndServerModule';

function usePersistentState<T>(key: string, fallback: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [key, state]);

  return [state, setState];
}

export default function App() {
  const [lang, setLang] = usePersistentState<AppLanguage>('ou_lang_v1', 'id');
  const [activeModule, setActiveModule] = useState<ModuleId>('home');
  const [addressInput, setAddressInput] = useState('universe://home');
  const [performanceMode, setPerformanceMode] = usePersistentState<PerformanceMode>('ou_perf_v1', 'BALANCED');
  const [ssdConnected, setSsdConnected] = useState(true);
  const [ssdConfigured, setSsdConfigured] = usePersistentState<boolean>('ou_ssd_configured_v1', false);
  const [showSsdPopup, setShowSsdPopup] = useState(false);

  const [files, setFiles] = usePersistentState<IndexedFileItem[]>('ou_files_v1', INITIAL_FILES);
  const [films, setFilms] = usePersistentState<FilmItem[]>('ou_films_v1', INITIAL_FILMS);
  const [videos, setVideos] = usePersistentState<VideoItem[]>('ou_videos_v1', INITIAL_VIDEOS);
  const [archives, setArchives] = usePersistentState<WebArchiveEntry[]>('ou_archives_v1', INITIAL_ARCHIVES);
  const [flashcards, setFlashcards] = usePersistentState<FlashcardItem[]>('ou_cards_v1', INITIAL_FLASHCARDS);
  const [bookmarks] = usePersistentState<string[]>('ou_bookmarks_v1', [
    'universe://films',
    'universe://knowledge',
    'universe://browser',
  ]);

  const [guideModule, setGuideModule] = useState<ModuleId | null>(null);
  const [editingFilm, setEditingFilm] = useState<FilmItem | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState('');
  const [onlineConsent, setOnlineConsent] = useState<{ reason: string; onGranted: () => void } | null>(null);

  const navigateTo = (id: ModuleId) => {
    setActiveModule(id);
    setAddressInput(MODULE_META[id].url);
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = addressInput.trim().toLowerCase();
    const match = (Object.keys(MODULE_META) as ModuleId[]).find(
      (k) => MODULE_META[k].url === cleaned || k === cleaned
    );
    if (match) navigateTo(match);
  };

  const handleToggleSsd = () => {
    const next = !ssdConnected;
    setSsdConnected(next);
    if (next && !ssdConfigured) {
      setShowSsdPopup(true);
    }
  };

  const handleRequestOnlineConsent = (reason: string, onGranted: () => void) => {
    setOnlineConsent({ reason, onGranted });
  };

  const handleReviewFlashcard = (id: string, quality: number) => {
    setFlashcards((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextEase = Math.max(1.3, c.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
        const nextReps = quality < 3 ? 0 : c.repetitions + 1;
        const nextInterval = quality < 3 ? 1 : nextReps === 1 ? 1 : nextReps === 2 ? 6 : Math.round(c.intervalDays * nextEase);
        return { ...c, easeFactor: nextEase, repetitions: nextReps, intervalDays: nextInterval };
      })
    );
  };

  const totalArchiveMb = archives.reduce((sum, item) => sum + item.sizeMb, 0);
  const allModuleIds = Object.keys(MODULE_META) as ModuleId[];

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col">
      {/* Top 3-Zone Workspace Bar */}
      <header className="h-16 border-b border-[#1E2E4E] bg-[#0D1526] px-5 flex items-center justify-between gap-8 shrink-0">
        <button
          onClick={() => navigateTo('home')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left"
        >
          <UniverseIcon size={32} />
          <span className="font-display text-lg font-bold tracking-tight text-slate-100">
            Offline Universe
          </span>
        </button>

        <form onSubmit={handleAddressSubmit} className="hidden md:flex items-center flex-1 max-w-xl relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            aria-label="Virtual URL Address Bar"
            className="w-full rounded-lg border border-[#1E2E4E] bg-[#060B18] pl-9 pr-4 py-1.5 font-mono text-xs text-cyan-300 focus:outline-none focus:border-cyan-400"
          />
        </form>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setShowSsdPopup(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1E2E4E] text-xs font-medium text-slate-200 hover:bg-[#131F38] whitespace-nowrap shrink-0"
          >
            <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
            <span>{ssdConnected ? 'SSD Aktif' : 'SSD Offline'}</span>
          </button>
          <button
            onClick={() => setLang((l) => (l === 'id' ? 'en' : 'id'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#131F38] border border-[#1E2E4E] text-xs font-semibold text-cyan-300 hover:border-cyan-400 whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang.toUpperCase()}</span>
          </button>
        </div>
      </header>

      {/* Tablet Portrait / Mobile Module Strip */}
      <div className="lg:hidden border-b border-[#1E2E4E] bg-[#0D1526] px-4 py-2 overflow-x-auto flex items-center gap-1.5 shrink-0">
        {allModuleIds.map((id) => {
          const meta = MODULE_META[id];
          const isActive = activeModule === id;
          return (
            <button
              key={id}
              onClick={() => navigateTo(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:bg-[#131F38]'
              }`}
            >
              {lang === 'id' ? meta.titleId : meta.titleEn}
            </button>
          );
        })}
      </div>

      {/* Tablet-First Sidebar + Main Viewport */}
      <div className="flex-1 flex min-h-0">
        <aside className="w-64 border-r border-[#1E2E4E] bg-[#0D1526] p-3 overflow-y-auto hidden lg:block shrink-0">
          <nav className="space-y-1" aria-label="Navigasi Modul">
            {allModuleIds.map((id) => {
              const meta = MODULE_META[id];
              const isActive = activeModule === id;
              const isRadio = id === 'radio';
              return (
                <button
                  key={id}
                  onClick={() => navigateTo(id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between gap-2 ${
                    isActive
                      ? 'bg-[#131F38] text-cyan-300 font-semibold'
                      : isRadio
                        ? 'text-amber-300/80 hover:bg-[#131F38]'
                        : 'text-slate-300 hover:bg-[#131F38] hover:text-white'
                  }`}
                >
                  <span className="truncate">{lang === 'id' ? meta.titleId : meta.titleEn}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 overflow-y-auto p-5 md:p-7">
          <div className="max-w-6xl mx-auto">
            {activeModule === 'home' && (
              <HomeModule
                lang={lang}
                ssdConnected={ssdConnected}
                ssdConfigured={ssdConfigured}
                performanceMode={performanceMode}
                indexedCount={files.length}
                filmCount={films.length}
                archiveSizeMb={totalArchiveMb}
                bookmarks={bookmarks}
                onNavigate={navigateTo}
                onToggleSsd={handleToggleSsd}
                onOpenGuide={(id) => setGuideModule(id)}
              />
            )}

            {activeModule === 'file_explorer' && (
              <FileExplorerModule
                files={files}
                ssdConnected={ssdConnected}
                onAddLocalFile={(f) => setFiles((prev) => [f, ...prev])}
                onDeleteFile={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
                onOpenGuide={() => setGuideModule('file_explorer')}
              />
            )}

            {activeModule === 'reader' && (
              <UniversalReaderModule onOpenGuide={() => setGuideModule('reader')} />
            )}

            {activeModule === 'browser' && (
              <BrowserArchiveModule
                archives={archives}
                onAddArchive={(entry) => setArchives((prev) => [entry, ...prev])}
                onToggleArchiveStatus={(id) =>
                  setArchives((prev) =>
                    prev.map((a) => (a.id === id ? { ...a, status: a.status === 'PAUSED' ? 'READY' : 'PAUSED' } : a))
                  )
                }
                onRequestOnlineConsent={handleRequestOnlineConsent}
                onOpenGuide={() => setGuideModule('browser')}
              />
            )}

            {activeModule === 'music' && (
              <MusicLabModule tracks={INITIAL_TRACKS} onOpenGuide={() => setGuideModule('music')} />
            )}

            {activeModule === 'video' && (
              <VideoTubeModule
                videos={videos}
                onToggleWatchLater={(id) =>
                  setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, watchLater: !v.watchLater } : v)))
                }
                onUpdateProgress={(id, progressPercent) =>
                  setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, progressPercent } : v)))
                }
                onOpenGuide={() => setGuideModule('video')}
              />
            )}

            {activeModule === 'films' && (
              <FilmLibraryModule
                films={films}
                onEditFilm={(f) => setEditingFilm(f)}
                onSaveFilmPoster={(id, posterLabel) =>
                  setFilms((prev) => prev.map((f) => (f.id === id ? { ...f, localPosterLabel: posterLabel } : f)))
                }
                onCleanupUnusedPosters={() => 2}
                onRequestOnlineConsent={handleRequestOnlineConsent}
                onOpenGuide={() => setGuideModule('films')}
              />
            )}

            {activeModule === 'maps' && (
              <OfflineMapsModule
                onRequestOnlineConsent={handleRequestOnlineConsent}
                onOpenGuide={() => setGuideModule('maps')}
              />
            )}

            {activeModule === 'connectivity' && (
              <ConnectivityLabModule signals={INITIAL_SIGNALS} onOpenGuide={() => setGuideModule('connectivity')} />
            )}

            {activeModule === 'signal' && (
              <SignalLocatorModule signals={INITIAL_SIGNALS} onOpenGuide={() => setGuideModule('signal')} />
            )}

            {activeModule === 'knowledge' && (
              <KnowledgeCenterModule
                onAskAi={(topic) => {
                  setAiInitialPrompt(topic);
                  navigateTo('ai');
                }}
                onOpenGuide={() => setGuideModule('knowledge')}
              />
            )}

            {activeModule === 'ai' && (
              <OfflineAiModule
                initialPrompt={aiInitialPrompt}
                onOpenGuide={() => setGuideModule('ai')}
              />
            )}

            {activeModule === 'language' && (
              <LanguageLabModule
                flashcards={flashcards}
                onReviewCard={handleReviewFlashcard}
                onOpenGuide={() => setGuideModule('language')}
              />
            )}

            {activeModule === 'device_support' && (
              <DeviceSupportModule
                ssdConnected={ssdConnected}
                onOpenGuide={() => setGuideModule('device_support')}
              />
            )}

            {activeModule === 'system' && (
              <SystemAndDiagnosticsModule
                performanceMode={performanceMode}
                onChangeMode={setPerformanceMode}
                indexedCount={files.length}
                ssdConnected={ssdConnected}
                onOpenUpdateModal={() => setShowUpdateModal(true)}
                onOpenGuide={() => setGuideModule('system')}
              />
            )}

            {activeModule === 'local_server' && (
              <LocalServerModule onOpenGuide={() => setGuideModule('local_server')} />
            )}

            {activeModule === 'guide' && <UserGuidePageModule />}

            {activeModule === 'radio' && <RadioComingSoonModule />}
          </div>
        </main>
      </div>

      {/* Interactive Modals */}
      <GuideModal moduleId={guideModule} onClose={() => setGuideModule(null)} />

      <SsdDetectionModal
        open={showSsdPopup}
        onUseSsd={() => {
          setSsdConfigured(true);
          setShowSsdPopup(false);
        }}
        onLater={() => setShowSsdPopup(false)}
      />

      <OnlineConsentModal
        open={onlineConsent !== null}
        reason={onlineConsent?.reason ?? ''}
        onAllow={() => {
          onlineConsent?.onGranted();
          setOnlineConsent(null);
        }}
        onDeny={() => setOnlineConsent(null)}
      />

      <FilmEditorModal
        film={editingFilm}
        onSave={(updated) => {
          setFilms((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
          setEditingFilm(null);
        }}
        onClose={() => setEditingFilm(null)}
      />

      <GitHubUpdateModal open={showUpdateModal} onClose={() => setShowUpdateModal(false)} />
    </div>
  );
}
