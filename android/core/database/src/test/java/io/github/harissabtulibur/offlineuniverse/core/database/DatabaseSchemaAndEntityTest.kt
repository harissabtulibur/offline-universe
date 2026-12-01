package io.github.harissabtulibur.offlineuniverse.core.database

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Test

class DatabaseSchemaAndEntityTest {
    @Test
    fun filmMetadataDefaultsPreserveOriginalFilename() {
        val film = FilmMetadataEntity(
            fileUri = "content://ssd/Films/Action/movie_01.mkv",
            originalFileName = "movie_01.mkv",
            displayTitle = "Sang Penjelajah Nusantara"
        )
        assertEquals("movie_01.mkv", film.originalFileName)
        assertEquals("Sang Penjelajah Nusantara", film.displayTitle)
        assertEquals(true, film.isOfflineAvailable)
    }

    @Test
    fun migration1To2IsDefined() {
        assertNotNull(DatabaseMigrations.MIGRATION_1_2)
        assertEquals(1, DatabaseMigrations.MIGRATION_1_2.startVersion)
        assertEquals(2, DatabaseMigrations.MIGRATION_1_2.endVersion)
    }
}
