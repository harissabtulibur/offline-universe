package io.github.harissabtulibur.offlineuniverse.core.common

import java.util.Locale

enum class ModuleRoute(
    val route: String,
    val virtualUrl: String,
    val titleId: String,
    val titleEn: String
) {
    HOME("home", "universe://home", "Beranda", "Home"),
    FILE_EXPLORER("file_explorer", "universe://files", "Penjelajah File", "File Explorer"),
    READER("reader", "universe://reader", "Pembaca Universal", "Universal Reader"),
    BROWSER("browser", "universe://browser", "Browser & Arsip Web", "Browser & Web Archive"),
    MUSIC("music", "universe://music", "Music Lab", "Music Lab"),
    VIDEO("video", "universe://videos", "Offline Tube", "Offline Tube"),
    FILMS("films", "universe://films", "Katalog Film", "Film Library"),
    MAPS("maps", "universe://maps", "Peta Offline", "Offline Maps"),
    CONNECTIVITY("connectivity", "universe://connectivity", "Connectivity Lab", "Connectivity Lab"),
    SIGNAL("signal", "universe://signal", "Signal Locator", "Signal Locator"),
    KNOWLEDGE("knowledge", "universe://knowledge", "Pusat Pengetahuan", "Knowledge Center"),
    AI("ai", "universe://ai", "Offline AI Studio", "Offline AI Studio"),
    LANGUAGE("language", "universe://language", "Lab Bahasa", "Language Lab"),
    DEVICE_SUPPORT("device_support", "universe://devices", "Dukungan Perangkat", "Device Support"),
    SYSTEM("system", "universe://system", "Sistem & Diagnostik", "System & Diagnostics"),
    LOCAL_SERVER("local_server", "universe://server", "Server Lokal", "Local Area Server"),
    GUIDE("guide", "universe://guide", "Panduan Pengguna", "User Guide"),
    RADIO("radio", "universe://radio", "Radio Lab (Segera Hadir)", "Radio Lab (Coming Soon)")
}

enum class PerformanceMode(val maxActiveHeavyJobs: Int, val maxCacheMb: Int) {
    ECO(maxActiveHeavyJobs = 1, maxCacheMb = 128),
    BALANCED(maxActiveHeavyJobs = 1, maxCacheMb = 256),
    PERFORMANCE(maxActiveHeavyJobs = 2, maxCacheMb = 512)
}

sealed interface AppResult<out T> {
    data class Success<T>(val data: T) : AppResult<T>
    data class Error(val message: String, val cause: Throwable? = null) : AppResult<Nothing>
}

object RamBudgetGuard {
    const val TARGET_MIN_RAM_MB = 4096L
    const val SAFE_FREE_RAM_THRESHOLD_MB = 512L
    const val WEB_ARCHIVE_MAX_BYTES = 40L * 1024L * 1024L * 1024L // 40 GB

    fun canStartHeavyTask(availableMemoryMb: Long, activeHeavyTasks: Int, mode: PerformanceMode): Boolean {
        if (availableMemoryMb < SAFE_FREE_RAM_THRESHOLD_MB) return false
        return activeHeavyTasks < mode.maxActiveHeavyJobs
    }
}

object Formatters {
    fun formatBytes(bytes: Long): String {
        if (bytes < 1024L) return "$bytes B"
        val kb = bytes / 1024.0
        if (kb < 1024.0) return String.format(Locale.US, "%.1f KB", kb)
        val mb = kb / 1024.0
        if (mb < 1024.0) return String.format(Locale.US, "%.1f MB", mb)
        val gb = mb / 1024.0
        return String.format(Locale.US, "%.2f GB", gb)
    }
}
