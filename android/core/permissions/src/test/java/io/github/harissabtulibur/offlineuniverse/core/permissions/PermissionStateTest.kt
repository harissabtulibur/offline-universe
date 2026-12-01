package io.github.harissabtulibur.offlineuniverse.core.permissions

import org.junit.Assert.assertTrue
import org.junit.Test

class PermissionStateTest {
    @Test
    fun everyPermissionScopeHasRationaleAndDeniedGuidance() {
        PermissionScope.entries.forEach { scope ->
            assertTrue(scope.titleId.isNotBlank())
            assertTrue(scope.rationaleId.isNotBlank())
            assertTrue(scope.deniedGuidanceId.isNotBlank())
        }
    }
}
