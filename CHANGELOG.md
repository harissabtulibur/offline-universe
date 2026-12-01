# Changelog — Offline Universe

## [1.0.0] - 2026-12-01
### Added
- Identitas visual orisinal Offline Universe (adaptive icon foreground, background, monochrome layer, dan aset sumber SVG di `design/` dan `assets/`).
- Core platform: Room Database dengan FTS4 search index dan non-destructive migration (`MIGRATION_1_2`), SAF SSD Auto-Detection & folder structure initializer (`Offline Universe/`), Disconnect Reconciler, Popup Permission System, Diagnostic Center, dan GitHub Releases In-Place Update Manager (SHA-256 verification + PackageInstaller).
- 15 modul aktif: Home & Navigation Center (`universe://home`), Universal File Explorer, Universal Reader, Browser & Offline Web Archive (batas 40 GB + katalog prioritas Indonesia), Music Lab (Media3), Video Library / Offline Tube (`Videos/`), Film Library (`Films/` terpisah, Metadata Editor, Auto Poster Downloader dengan persetujuan online), Offline Maps, Connectivity Lab, Signal Locator, Knowledge Center (Kiwix/ZIM), Offline AI Studio (single-model guard untuk Qwen2.5/Qwen3/Gemma3/SmolLM2), Language & Learning Lab (SM-2 Flashcards, Quiz, Grammar), Connectivity & Device Support (Galaxy Tab A9 OTG checker), System & Performance Center (RAM 4 GB budget + Eco/Balanced/Performance), Local Area Server, serta User Guide lengkap dengan tombol `? Panduan Fitur Ini`.
- GitHub Actions workflows untuk Pull Request (`pr-check.yml`), Main CI (`main-ci.yml`), dan Signed Tag Release (`release.yml`) dengan penamaan artefak `Offline-Universe-v1.0.0.apk`.

### Deferred
- **Radio Lab (SDR):** Ditandai *Coming Soon* (menu nonaktif, tanpa logika SDR).
