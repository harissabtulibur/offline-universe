package io.github.harissabtulibur.offlineuniverse.core.permissions

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.content.ContextCompat

enum class PermissionScope(
    val titleId: String,
    val rationaleId: String,
    val deniedGuidanceId: String
) {
    STORAGE_SAF(
        titleId = "Izin Penyimpanan SSD / SD Card",
        rationaleId = "Digunakan agar Offline Universe dapat membaca dan menulis folder secara aman melalui Android Storage Access Framework tanpa memindahkan file asli Anda.",
        deniedGuidanceId = "Jika ditolak, buka Pengaturan > Aplikasi > Offline Universe > Izin atau pilih ulang folder saat siap."
    ),
    BLUETOOTH_BLE(
        titleId = "Izin Bluetooth & BLE Scanner",
        rationaleId = "Digunakan oleh Connectivity Lab dan Signal Locator untuk memindai perangkat Bluetooth & beacon BLE di sekitar secara pasif.",
        deniedGuidanceId = "Aktifkan izin Perangkat Terdekat (Nearby Devices) di Pengaturan Aplikasi Android."
    ),
    WIFI_LOCATION(
        titleId = "Izin Pemindaian Wi-Fi & Lokasi",
        rationaleId = "Android mewajibkan izin Lokasi/Perangkat Wi-Fi Terdekat agar Wi-Fi Analyzer, Offline Maps GPS, dan Signal Locator dapat membaca SSID dan RSSI.",
        deniedGuidanceId = "Buka Pengaturan > Lokasi & Izin Aplikasi untuk mengaktifkan akses lokasi saat menggunakan fitur ini."
    ),
    USB_OTG(
        titleId = "Izin Perangkat USB OTG",
        rationaleId = "Digunakan untuk memeriksa SSD eksternal dan perangkat USB OTG melalui halaman Device Support.",
        deniedGuidanceId = "Cabut dan pasang ulang hub USB-C OTG, lalu ketuk Izinkan pada dialog sistem Android."
    ),
    ONLINE_TEMPORARY(
        titleId = "Izin Koneksi Online Sementara",
        rationaleId = "Offline Universe bekerja offline secara default. Izinkan akses jaringan sementara hanya untuk tugas yang Anda pilih (poster film, peta, atau cek update GitHub)?",
        deniedGuidanceId = "Mode tetap 100% offline. Anda dapat mengizinkannya kapan saja saat membutuhkan unduhan."
    ),
    INSTALL_PACKAGES(
        titleId = "Izin Pemasangan Update APK",
        rationaleId = "Diperlukan agar Anda dapat memasang versi baru Offline Universe langsung di atas versi lama tanpa menghapus data dan database.",
        deniedGuidanceId = "Buka Pengaturan > Instal Aplikasi Tidak Dikenal dan aktifkan untuk Offline Universe."
    )
}

object PermissionResolver {
    fun requiredAndroidPermissions(scope: PermissionScope): List<String> = when (scope) {
        PermissionScope.BLUETOOTH_BLE -> if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            listOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT)
        } else {
            listOf(Manifest.permission.ACCESS_FINE_LOCATION)
        }
        PermissionScope.WIFI_LOCATION -> if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            listOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.NEARBY_WIFI_DEVICES)
        } else {
            listOf(Manifest.permission.ACCESS_FINE_LOCATION)
        }
        PermissionScope.STORAGE_SAF,
        PermissionScope.USB_OTG,
        PermissionScope.ONLINE_TEMPORARY,
        PermissionScope.INSTALL_PACKAGES -> emptyList()
    }

    fun isGranted(context: Context, scope: PermissionScope): Boolean {
        val perms = requiredAndroidPermissions(scope)
        if (perms.isEmpty()) return true
        return perms.all {
            ContextCompat.checkSelfPermission(context, it) == PackageManager.PERMISSION_GRANTED
        }
    }
}
