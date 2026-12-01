package io.github.harissabtulibur.offlineuniverse.core.storage

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.storage.StorageManager
import android.os.storage.StorageVolume
import androidx.documentfile.provider.DocumentFile
import io.github.harissabtulibur.offlineuniverse.core.database.OfflineUniverseDatabase

enum class StorageTargetType {
    INTERNAL,
    SD_CARD,
    EXTERNAL_SSD
}

enum class MediaClass {
    FILM,
    VIDEO,
    MUSIC,
    DOCUMENT,
    ARCHIVE,
    GENERAL
}

data class DetectedStorageVolume(
    val uuid: String,
    val label: String,
    val type: StorageTargetType,
    val state: String,
    val isMounted: Boolean
)

object OfflineUniverseDirectories {
    const val ROOT = "Offline Universe"

    val topLevelFolders = listOf(
        "AI_Models",
        "Knowledge_Center",
        "Website_Archive",
        "Offline_Maps",
        "Music",
        "Videos",
        "Films",
        "Books",
        "Documents",
        "Downloads",
        "Backups"
    )

    val filmSubFolders = listOf(
        "Action", "Comedy", "Drama", "Horror", "Animation", "Other", "Thumbnails"
    )

    val videoSubFolders = listOf(
        "Tutorial", "Documentary", "Entertainment", "Recordings", "Other"
    )

    fun classifyRelativePath(relativePath: String): MediaClass {
        val normalized = relativePath.replace("\\", "/").lowercase()
        return when {
            normalized.contains("/films/") || normalized.startsWith("films/") -> MediaClass.FILM
            normalized.contains("/videos/") || normalized.startsWith("videos/") -> MediaClass.VIDEO
            normalized.contains("/music/") || normalized.startsWith("music/") -> MediaClass.MUSIC
            normalized.contains("/books/") || normalized.contains("/documents/") -> MediaClass.DOCUMENT
            normalized.contains("/website_archive/") -> MediaClass.ARCHIVE
            else -> MediaClass.GENERAL
        }
    }
}

class SsdDetectionManager(private val context: Context) {

    fun inspectRemovableVolumes(): List<DetectedStorageVolume> {
        val storageManager = context.getSystemService(Context.STORAGE_SERVICE) as? StorageManager
            ?: return emptyList()
        return storageManager.storageVolumes
            .filter { it.isRemovable && !it.isPrimary }
            .map { volume ->
                val label = volume.getDescription(context) ?: "External Storage"
                val isSsdLike = label.contains("SSD", ignoreCase = true) ||
                    label.contains("USB", ignoreCase = true) ||
                    label.contains("NVMe", ignoreCase = true)
                DetectedStorageVolume(
                    uuid = volume.uuid ?: label,
                    label = label,
                    type = if (isSsdLike) StorageTargetType.EXTERNAL_SSD else StorageTargetType.SD_CARD,
                    state = volume.state,
                    isMounted = volume.state == android.os.Environment.MEDIA_MOUNTED
                )
            }
    }

    fun persistSafTreePermission(treeUri: Uri) {
        val flags = Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION
        runCatching {
            context.contentResolver.takePersistableUriPermission(treeUri, flags)
        }
    }

    fun initializeDirectoryStructure(rootTreeUri: Uri): Boolean {
        val rootDoc = DocumentFile.fromTreeUri(context, rootTreeUri) ?: return false
        val appRoot = rootDoc.findFile(OfflineUniverseDirectories.ROOT)
            ?: rootDoc.createDirectory(OfflineUniverseDirectories.ROOT)
            ?: return false

        OfflineUniverseDirectories.topLevelFolders.forEach { folder ->
            val dir = appRoot.findFile(folder) ?: appRoot.createDirectory(folder)
            if (folder == "Films" && dir != null) {
                OfflineUniverseDirectories.filmSubFolders.forEach { sub ->
                    if (dir.findFile(sub) == null) dir.createDirectory(sub)
                }
            }
            if (folder == "Videos" && dir != null) {
                OfflineUniverseDirectories.videoSubFolders.forEach { sub ->
                    if (dir.findFile(sub) == null) dir.createDirectory(sub)
                }
            }
        }
        return true
    }

    suspend fun handleStorageDisconnected(storageType: StorageTargetType) {
        // Safe disconnect: never delete DB indexes; mark entries unavailable offline
        val db = OfflineUniverseDatabase.getInstance(context)
        db.indexedFileDao().markAvailabilityByStorage(storageType.name, available = false)
    }

    suspend fun reconcileStorageReconnected(storageType: StorageTargetType) {
        val db = OfflineUniverseDatabase.getInstance(context)
        db.indexedFileDao().markAvailabilityByStorage(storageType.name, available = true)
    }
}
