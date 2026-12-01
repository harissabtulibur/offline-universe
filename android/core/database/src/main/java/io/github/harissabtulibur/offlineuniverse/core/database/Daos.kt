package io.github.harissabtulibur.offlineuniverse.core.database

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface IndexedFileDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertAll(items: List<IndexedFileEntity>)

    @Query("SELECT * FROM indexed_files WHERE storageType = :storageType ORDER BY name ASC")
    fun observeByStorage(storageType: String): Flow<List<IndexedFileEntity>>

    @Query(
        """
        SELECT indexed_files.* FROM indexed_files
        JOIN indexed_files_fts ON indexed_files.rowid = indexed_files_fts.rowid
        WHERE indexed_files_fts MATCH :query
        ORDER BY indexed_files.modifiedEpochMs DESC
        LIMIT 200
        """
    )
    suspend fun searchFts(query: String): List<IndexedFileEntity>

    @Query("UPDATE indexed_files SET isAvailableOffline = :available WHERE storageType = :storageType")
    suspend fun markAvailabilityByStorage(storageType: String, available: Boolean)

    @Query("SELECT COUNT(*) FROM indexed_files")
    suspend fun countAll(): Int
}

@Dao
interface FilmDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsert(film: FilmMetadataEntity)

    @Query("SELECT * FROM film_metadata ORDER BY displayTitle ASC")
    fun observeAllFilms(): Flow<List<FilmMetadataEntity>>

    @Query("SELECT * FROM film_metadata WHERE genre = :genre ORDER BY displayTitle ASC")
    fun observeByGenre(genre: String): Flow<List<FilmMetadataEntity>>

    @Query("UPDATE film_metadata SET localPosterPath = :posterPath, updatedAtEpochMs = :updatedAt WHERE fileUri = :fileUri")
    suspend fun updatePoster(fileUri: String, posterPath: String?, updatedAt: Long)
}

@Dao
interface VideoDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsert(video: VideoItemEntity)

    @Query("SELECT * FROM video_items ORDER BY addedAtEpochMs DESC")
    fun observeAllVideos(): Flow<List<VideoItemEntity>>

    @Query("SELECT * FROM video_items WHERE lastPositionMs > 0 ORDER BY addedAtEpochMs DESC")
    fun observeContinueWatching(): Flow<List<VideoItemEntity>>

    @Query("UPDATE video_items SET lastPositionMs = :positionMs WHERE fileUri = :fileUri")
    suspend fun updatePlaybackPosition(fileUri: String, positionMs: Long)
}

@Dao
interface WebArchiveDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsert(entry: WebArchiveEntity)

    @Query("SELECT * FROM web_archive_entries ORDER BY savedAtEpochMs DESC")
    fun observeAll(): Flow<List<WebArchiveEntity>>

    @Query("SELECT COALESCE(SUM(sizeBytes), 0) FROM web_archive_entries")
    fun observeTotalArchiveBytes(): Flow<Long>
}

@Dao
interface BookmarkDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(bookmark: BookmarkEntity)

    @Query("SELECT * FROM bookmarks ORDER BY createdAtEpochMs DESC")
    fun observeAll(): Flow<List<BookmarkEntity>>
}

@Dao
interface FlashcardDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertAll(cards: List<FlashcardEntity>)

    @Query("SELECT * FROM flashcards WHERE nextReviewEpochMs <= :nowEpochMs ORDER BY nextReviewEpochMs ASC")
    suspend fun getDueCards(nowEpochMs: Long): List<FlashcardEntity>

    @Query("SELECT * FROM flashcards ORDER BY id ASC")
    fun observeAll(): Flow<List<FlashcardEntity>>
}

@Dao
interface StorageConfigDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsert(config: StorageConfigEntity)

    @Query("SELECT * FROM storage_configs")
    fun observeAll(): Flow<List<StorageConfigEntity>>
}

@Dao
interface DiagnosticDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun logEvent(event: DiagnosticEventEntity)

    @Query("SELECT * FROM diagnostic_events ORDER BY createdAtEpochMs DESC LIMIT 100")
    fun observeLatest(): Flow<List<DiagnosticEventEntity>>
}
