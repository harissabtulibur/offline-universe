# Offline Universe

**Developer:** `harissabtulibur`  
**Initial Release:** `1.0.0` (Version Code `1`)  
**Application ID:** `io.github.harissabtulibur.offlineuniverse`  
**Target Device:** Samsung Galaxy Tab A9 (`arm64-v8a`, RAM >= 4 GB)  
**Primary Stack:** Kotlin · Jetpack Compose · Material 3 · Room/SQLite · Android SAF · Media3

## Arsitektur & Target SDK
- **minSdk = 26 (Android 8.0 Oreo):** Memberikan dukungan penuh untuk Adaptive Icons (`mipmap-anydpi-v26`), `NotificationChannel`, Storage Access Framework modern, `PackageInstaller` session API, dan BLE scanning modern tanpa bloat legacy pre-Oreo.
- **targetSdk = 35 / compileSdk = 35 (Android 15):** Memenuhi kebijakan Google Play & Android modern terkait scoped storage, granular media permissions, foreground service types (`mediaPlayback`, `dataSync`, `connectedDevice`), dan themed monochrome launcher icon.
- **ABI Target (`arm64-v8a`):** Samsung Galaxy Tab A9 (MediaTek Helio G99, Cortex-A76/A55) menggunakan arsitektur 64-bit ARM (`arm64-v8a`). Menghasilkan APK tunggal `arm64-v8a` mengurangi ukuran APK dan kompleksitas varian yang tidak perlu.

## Modul Implementasi
- `core/*`: `common`, `database` (Room + FTS4 + Migrations), `storage` (SSD Auto-Detection, SAF Tree, Disconnect Reconciliation), `network`, `permissions`, `update` (GitHub Releases + SHA-256 + PackageInstaller), `diagnostics`, `ui`.
- `feature/*`: `home`, `fileexplorer`, `reader`, `browser`, `music`, `video`, `films`, `maps`, `connectivity`, `signal`, `knowledge`, `ai`, `language`, `devicesupport`, `system`, `localserver`, `guide`, dan `radio` (**Coming Soon — tidak diimplementasikan pada rilis 1.0.0**).

## Build & Release via GitHub Actions
Tambahkan GitHub Secrets berikut sebelum memicu tag release (`git tag v1.0.0 && git push origin v1.0.0`):
- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Hasil release otomatis:
- `Offline-Universe-v1.0.0.apk`
- `Offline-Universe-v1.0.0-sha256.txt`
- `CHANGELOG-v1.0.0.md`

## Web Workspace Companion (AI Studio Preview)
Repository ini juga menyertakan aplikasi web interaktif berbasis React + TypeScript + Vite di root (`src/`) untuk pratinjau UI/UX, simulasi modul, verifikasi ikon orisinal pada wallpaper light/dark, serta inspeksi arsitektur dan workflow rilis.
