package io.github.harissabtulibur.offlineuniverse.feature.films

import io.github.harissabtulibur.offlineuniverse.core.database.FilmMetadataEntity
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Test

class FilmMetadataTest {
    @Test
    fun displayTitleCanDifferFromOriginalFilename() {
        val edited = FilmMetadataEntity(
            fileUri = "content://ssd/Films/Drama/f_0912.mp4",
            originalFileName = "f_0912.mp4",
            displayTitle = "Laskar Pelangi (Director's Cut)",
            genre = "Drama",
            releaseYear = 2008
        )
        assertNotEquals(edited.originalFileName, edited.displayTitle)
        assertEquals("f_0912.mp4", edited.originalFileName)
    }
}
