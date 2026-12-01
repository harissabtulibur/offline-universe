package io.github.harissabtulibur.offlineuniverse.feature.guide

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.common.ModuleRoute
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

data class ModuleGuideContent(
    val route: ModuleRoute,
    val whatIsIt: String,
    val purpose: String,
    val howItWorks: String,
    val preparation: String,
    val permissions: String,
    val steps: List<String>,
    val tips: List<String>,
    val troubleshooting: List<String>
)

object UserGuideRepository {
    fun getGuide(route: ModuleRoute): ModuleGuideContent = when (route) {
        ModuleRoute.FILMS -> ModuleGuideContent(
            route = route,
            whatIsIt = "Katalog Film terpisah dari Video biasa, lengkap dengan Editor Metadata dan Auto Poster Downloader.",
            purpose = "Mengelola koleksi film pribadi di folder Films/ tanpa mengubah nama atau isi file video asli.",
            howItWorks = "Scanner membaca folder Films/{Action,Comedy,Drama,Horror,Animation,Other}, menyimpan metadata ke Room SQLite, dan poster lokal ke Films/Thumbnails/.",
            preparation = "Siapkan folder Offline Universe/Films/ pada SSD atau penyimpanan internal.",
            permissions = "Izin Android SAF untuk folder film, serta izin online sementara hanya saat mencari poster.",
            steps = listOf(
                "Buka Katalog Film dan pilih film yang ingin diedit.",
                "Ubah judul tampilan, tahun, sinopsis, sutradara, dan rating pribadi.",
                "Ketuk Cari Poster jika ingin mengunduh poster dengan izin online sementara.",
                "Pilih kandidat poster untuk disimpan lokal ke Films/Thumbnails/."
            ),
            tips = listOf("Aktifkan opsi Wi-Fi Only pada Pengaturan Kualitas Unduhan.", "Gunakan tombol Bersihkan Poster Tidak Terpakai secara berkala."),
            troubleshooting = listOf("Jika film tidak muncul, pastikan file berada di dalam folder Films/, bukan Videos/.")
        )
        else -> ModuleGuideContent(
            route = route,
            whatIsIt = "${route.titleId} adalah modul terintegrasi dalam ekosistem Offline Universe (${route.virtualUrl}).",
            purpose = "Menyediakan alur kerja offline-first yang hemat RAM untuk tablet Galaxy Tab A9 (4 GB RAM).",
            howItWorks = "Data disimpan dan diindeks secara lokal menggunakan Room/SQLite dan Android SAF tanpa memindahkan file asli Anda.",
            preparation = "Pastikan ruang penyimpanan memadai atau hubungkan SSD eksternal melalui USB-C OTG.",
            permissions = "Izin diminta hanya saat fitur dijalankan melalui dialog penjelasan Offline Universe.",
            steps = listOf(
                "Buka modul dari sidebar tablet atau address bar ${route.virtualUrl}.",
                "Pilih sumber penyimpanan (Internal, SD Card, atau External SSD).",
                "Gunakan pencarian dan filter untuk mengakses aset offline secara instan."
            ),
            tips = listOf("Gunakan mode Eco atau Balanced saat menjalankan tugas berat di perangkat RAM 4 GB."),
            troubleshooting = listOf("Periksa halaman Sistem & Diagnostik jika indeks atau izin belum aktif.")
        )
    }
}

@Composable
fun GuideScreen(
    selectedRoute: ModuleRoute,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    val guide = UserGuideRepository.getGuide(selectedRoute)
    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        ModuleHeaderBar(
            title = "Panduan Pengguna — ${guide.route.titleId}",
            subtitle = "Dokumentasi offline 8 bagian untuk seluruh modul Offline Universe",
            onOpenGuide = onOpenGuide
        )
        GuideSection("1. Apa Itu Fitur Ini", guide.whatIsIt)
        GuideSection("2. Fungsi & Kegunaan", guide.purpose)
        GuideSection("3. Cara Kerja", guide.howItWorks)
        GuideSection("4. Persiapan", guide.preparation)
        GuideSection("5. Izin yang Diperlukan", guide.permissions)
        GuideSection("6. Langkah Penggunaan", guide.steps.joinToString("\n") { "• $it" })
        GuideSection("7. Tips", guide.tips.joinToString("\n") { "• $it" })
        GuideSection("8. Pemecahan Masalah", guide.troubleshooting.joinToString("\n") { "• $it" })
    }
}

@Composable
private fun GuideSection(heading: String, body: String) {
    UniverseCard(modifier = Modifier.fillMaxWidth()) {
        Text(heading, fontWeight = FontWeight.SemiBold, color = UniverseColors.CyanAccent)
        Spacer(modifier = Modifier.height(6.dp))
        Text(body, color = UniverseColors.TextPrimary, style = MaterialTheme.typography.bodyMedium)
    }
}
