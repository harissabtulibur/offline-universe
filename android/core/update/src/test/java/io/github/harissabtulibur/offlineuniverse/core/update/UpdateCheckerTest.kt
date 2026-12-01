package io.github.harissabtulibur.offlineuniverse.core.update

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class UpdateCheckerTest {
    @Test
    fun semanticVersionComparisonOrdersCorrectly() {
        val v100 = SemanticVersion.parse("1.0.0")!!
        val v101 = SemanticVersion.parse("v1.0.1")!!
        val v110 = SemanticVersion.parse("1.1.0")!!
        assertTrue(v101 > v100)
        assertTrue(v110 > v101)
    }

    @Test
    fun sha256HexIsDeterministic() {
        val hash = ApkVerifier.sha256Hex("OfflineUniverse".toByteArray())
        assertEquals(64, hash.length)
        assertEquals(hash, ApkVerifier.sha256Hex("OfflineUniverse".toByteArray()))
    }
}
