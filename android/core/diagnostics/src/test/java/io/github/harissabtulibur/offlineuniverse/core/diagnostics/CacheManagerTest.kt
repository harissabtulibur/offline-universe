package io.github.harissabtulibur.offlineuniverse.core.diagnostics

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File
import kotlin.io.path.createTempDirectory

class CacheManagerTest {
    @Test
    fun pruneOldestFilesEnforcesConfiguredLimit() {
        val tempDir = createTempDirectory("ou_cache_test").toFile()
        try {
            val f1 = File(tempDir, "old.tmp").apply { writeBytes(ByteArray(600)); setLastModified(1000L) }
            val f2 = File(tempDir, "new.tmp").apply { writeBytes(ByteArray(600)); setLastModified(2000L) }
            val removed = CacheManager.pruneOldestFilesToLimit(tempDir, 700L)
            assertEquals(1, removed)
            assertTrue(!f1.exists())
            assertTrue(f2.exists())
        } finally {
            tempDir.deleteRecursively()
        }
    }
}
