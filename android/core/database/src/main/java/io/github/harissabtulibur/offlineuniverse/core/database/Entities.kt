package io.github.harissabtulibur.offlineuniverse.core.database

import androidx.room.Entity
import androidx.room.Fts4
import androidx.room.PrimaryKey

@Entity(tableName = "indexed_files")
data class IndexedFileEntity(
    @PrimaryKey val uri: String,
    val name: String,
    val relativePath: String,
    val extension: String,
    val sizeBytes: Long,
    val modifiedEpochMs: Long,
    val storageType: String, // INTERNAL, SD_CARD, EXTERNAL_SSD
    val isAvailableOffline: Boolean = true,
    val mediaCategory: String = "GENERAL" // FILM, VIDEO, MUSIC, DOCUMENT, ARCHIVE, GENERAL
)

@Fts4(contentEntity = IndexedFileEntity::class)
@Entity(tableName = "indexed_files_fts")
data class IndexedFileFtsEntity(
    val name: String,
    val relativePath: String,
    val extension: String
)

@Entity(tableName = "film_metadata")
data class FilmMetadataEntity(
    @PrimaryKey val fileUri: String,
    val originalFileName: String,
    val displayTitle: String,
    val originalTitle: String = "",
    val alternativeTitle: String = "",
    val releaseYear: Int = 2024,
    val genre: String = "Other",
    val synopsis: String = "",
    val director: String = "",
    val castMembers: String = "",
    val durationMinutes: Int = 0,
    val localPosterPath: String? = null,
    val personalRating: Float = 0f,
    val isOfflineAvailable: Boolean = true,
    val updatedAtEpochMs: Long = System.currentTimeMillis()
)

@Entity(tableName = "video_items")
data class VideoItemEntity(
    @PrimaryKey val fileUri: String,
    val title: String,
    val channelOrFolder: String,
    val category: String, // Tutorial, Documentary, Entertainment, Recordings, Other
    val durationMs: Long,
    val lastPositionMs: Long = 0L,
    val watchLater: Boolean = false,
    val subtitleUri: String? = null,
    val isOfflineAvailable: Boolean = true,
    val addedAtEpochMs: Long = System.currentTimeMillis()
)

@Entity(tableName = "bookmarks")
data class BookmarkEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val moduleRoute: String,
    val title: String,
    val targetUri: String,
    val createdAtEpochMs: Long = System.currentTimeMillis()
)

@Entity(tableName = "web_archive_entries")
data class WebArchiveEntity(
    @PrimaryKey val url: String,
    val title: String,
    val category: String,
    val countryPriority: String = "ID",
    val localIndexPath: String,
    val sizeBytes: Long,
    val crawlDepth: Int,
    val requiresLogin: Boolean = false,
    val status: String = "READY", // QUEUED, DOWNLOADING, PAUSED, READY, ERROR
    val savedAtEpochMs: Long = System.currentTimeMillis()
)

@Entity(tableName = "flashcards")
data class FlashcardEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val languagePair: String = "ID-EN",
    val frontText: String,
    val backText: String,
    val phonetic: String = "",
    val intervalDays: Int = 1,
    val easeFactor: Float = 2.5f,
    val repetitions: Int = 0,
    val nextReviewEpochMs: Long = System.currentTimeMillis()
)

@Entity(tableName = "storage_configs")
data class StorageConfigEntity(
    @PrimaryKey val moduleKey: String,
    val rootTreeUri: String,
    val storageType: String,
    val label: String,
    val updatedAtEpochMs: Long = System.currentTimeMillis()
)

@Entity(tableName = "diagnostic_events")
data class DiagnosticEventEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val severity: String, // INFO, WARN, ERROR
    val sourceFile: String,
    val lineHint: Int,
    val cause: String,
    val resolution: String,
    val createdAtEpochMs: Long = System.currentTimeMillis()
)
