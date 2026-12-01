export type AppLanguage = 'id' | 'en';

export type ModuleId =
  | 'home'
  | 'file_explorer'
  | 'reader'
  | 'browser'
  | 'music'
  | 'video'
  | 'films'
  | 'maps'
  | 'connectivity'
  | 'signal'
  | 'knowledge'
  | 'ai'
  | 'language'
  | 'device_support'
  | 'system'
  | 'local_server'
  | 'guide'
  | 'radio';

export type PerformanceMode = 'ECO' | 'BALANCED' | 'PERFORMANCE';
export type StorageType = 'INTERNAL' | 'SD_CARD' | 'EXTERNAL_SSD';
export type PosterQuality = 'HEMAT' | 'STANDAR' | 'TINGGI';

export interface IndexedFileItem {
  id: string;
  name: string;
  relativePath: string;
  extension: string;
  sizeBytes: number;
  modifiedDate: string;
  storageType: StorageType;
  mediaCategory: 'FILM' | 'VIDEO' | 'MUSIC' | 'DOCUMENT' | 'ARCHIVE' | 'GENERAL';
  availableOffline: boolean;
  previewContent?: string;
}

export interface FilmItem {
  id: string;
  originalFileName: string;
  relativePath: string;
  displayTitle: string;
  originalTitle: string;
  alternativeTitle: string;
  year: number;
  genre: 'Action' | 'Comedy' | 'Drama' | 'Horror' | 'Animation' | 'Other';
  synopsis: string;
  director: string;
  cast: string;
  durationMinutes: number;
  personalRating: number;
  posterTheme: string;
  localPosterLabel: string | null;
  availableOffline: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  channelOrFolder: string;
  category: 'Tutorial' | 'Documentary' | 'Entertainment' | 'Recordings' | 'Other';
  durationLabel: string;
  progressPercent: number;
  watchLater: boolean;
  subtitleTrack: string;
  availableOffline: boolean;
}

export interface WebArchiveEntry {
  id: string;
  url: string;
  title: string;
  category: string;
  countryPriority: 'ID' | 'GLOBAL';
  sizeMb: number;
  crawlDepth: number;
  requiresLogin: boolean;
  status: 'READY' | 'PAUSED' | 'QUEUED';
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  durationSeconds: number;
  freqBaseHz: number;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  phonetic: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
}

export interface SignalEntry {
  id: string;
  protocol: 'WIFI' | 'BLE';
  label: string;
  rssiDbm: number;
  bandOrUuid: string;
  channel: number | null;
}

export interface ModuleGuide {
  id: ModuleId;
  title: string;
  whatIsIt: string;
  purpose: string;
  howItWorks: string;
  preparation: string;
  permissions: string;
  steps: string[];
  tips: string[];
  troubleshooting: string[];
}
