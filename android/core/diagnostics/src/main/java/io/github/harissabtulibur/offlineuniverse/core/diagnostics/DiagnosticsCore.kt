package io.github.harissabtulibur.offlineuniverse.core.diagnostics

import android.app.ActivityManager
import android.content.Context
import java.io.File

data class RamSnapshot(
    val totalMb: Long,
    val availableMb: Long,
    val lowMemory: Boolean
)

data class DiagnosticStatusSummary(
    val buildVersion: String,
    val databaseStatus: String,
    val indexedFileCount: Int,
    val ramSnapshot: RamSnapshot,
    val cacheBytes: Long,
    val lastErrorSummary: String?
)

object MemoryMonitor {
    fun readRamSnapshot(context: Context): RamSnapshot {
        val am = context.getSystemService(Context.ACTIVITY_SERVICE) as? ActivityManager
            ?: return RamSnapshot(4096L, 2048L, false)
        val info = ActivityManager.MemoryInfo()
        am.getMemoryInfo(info)
        return RamSnapshot(
            totalMb = info.totalMem / (1024L * 1024L),
            availableMb = info.availMem / (1024L * 1024L),
            lowMemory = info.lowMemory
        )
    }
}

object CacheManager {
    fun calculateDirectoryBytes(dir: File): Long {
        if (!dir.exists()) return 0L
        return dir.walkTopDown().filter { it.isFile }.sumOf { it.length() }
    }

    fun pruneOldestFilesToLimit(dir: File, maxBytes: Long): Int {
        if (!dir.exists()) return 0
        var total = calculateDirectoryBytes(dir)
        if (total <= maxBytes) return 0
        var removed = 0
        val files = dir.walkTopDown().filter { it.isFile }.sortedBy { it.lastModified() }.toList()
        for (file in files) {
            if (total <= maxBytes) break
            val len = file.length()
            if (file.delete()) {
                total -= len
                removed++
            }
        }
        return removed
    }
}
