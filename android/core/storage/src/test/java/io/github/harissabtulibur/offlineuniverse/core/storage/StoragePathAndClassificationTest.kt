package io.github.harissabtulibur.offlineuniverse.core.storage

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class StoragePathAndClassificationTest {
    @Test
    fun filmAndVideoPathsStayStrictlySeparated() {
        assertEquals(
            MediaClass.FILM,
            OfflineUniverseDirectories.classifyRelativePath("Offline Universe/Films/Action/demo.mkv")
        )
        assertEquals(
            MediaClass.VIDEO,
            OfflineUniverseDirectories.classifyRelativePath("Offline Universe/Videos/Tutorial/compose.mp4")
        )
    }

    @Test
    fun requiredTopLevelFoldersAreComplete() {
        val expected = listOf(
            "AI_Models", "Knowledge_Center", "Website_Archive", "Offline_Maps",
            "Music", "Videos", "Films", "Books", "Documents", "Downloads", "Backups"
        )
        assertTrue(OfflineUniverseDirectories.topLevelFolders.containsAll(expected))
        assertTrue(OfflineUniverseDirectories.filmSubFolders.contains("Thumbnails"))
    }
}
