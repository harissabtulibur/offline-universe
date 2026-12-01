package io.github.harissabtulibur.offlineuniverse.core.database

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.migration.Migration
import androidx.sqlite.db.SupportSQLiteDatabase

object DatabaseMigrations {
    // Non-destructive migration pattern preserving user metadata, bookmarks, films, and indexes
    val MIGRATION_1_2 = object : Migration(1, 2) {
        override fun migrate(db: SupportSQLiteDatabase) {
            db.execSQL(
                "ALTER TABLE film_metadata ADD COLUMN isOfflineAvailable INTEGER NOT NULL DEFAULT 1"
            )
            db.execSQL(
                "ALTER TABLE video_items ADD COLUMN isOfflineAvailable INTEGER NOT NULL DEFAULT 1"
            )
        }
    }
}

@Database(
    entities = [
        IndexedFileEntity::class,
        IndexedFileFtsEntity::class,
        FilmMetadataEntity::class,
        VideoItemEntity::class,
        BookmarkEntity::class,
        WebArchiveEntity::class,
        FlashcardEntity::class,
        StorageConfigEntity::class,
        DiagnosticEventEntity::class
    ],
    version = 2,
    exportSchema = true
)
abstract class OfflineUniverseDatabase : RoomDatabase() {
    abstract fun indexedFileDao(): IndexedFileDao
    abstract fun filmDao(): FilmDao
    abstract fun videoDao(): VideoDao
    abstract fun webArchiveDao(): WebArchiveDao
    abstract fun bookmarkDao(): BookmarkDao
    abstract fun flashcardDao(): FlashcardDao
    abstract fun storageConfigDao(): StorageConfigDao
    abstract fun diagnosticDao(): DiagnosticDao

    companion object {
        @Volatile
        private var INSTANCE: OfflineUniverseDatabase? = null

        fun getInstance(context: Context): OfflineUniverseDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    OfflineUniverseDatabase::class.java,
                    "offline_universe.db"
                )
                    .addMigrations(DatabaseMigrations.MIGRATION_1_2)
                    .build()
                    .also { INSTANCE = it }
            }
        }
    }
}
