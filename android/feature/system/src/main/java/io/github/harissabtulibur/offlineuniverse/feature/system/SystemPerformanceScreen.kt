package io.github.harissabtulibur.offlineuniverse.feature.system

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.common.Formatters
import io.github.harissabtulibur.offlineuniverse.core.common.PerformanceMode
import io.github.harissabtulibur.offlineuniverse.core.diagnostics.DiagnosticStatusSummary
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

@Composable
fun SystemPerformanceScreen(
    diagnostics: DiagnosticStatusSummary,
    performanceMode: PerformanceMode,
    onChangeMode: (PerformanceMode) -> Unit,
    onClearCache: () -> Unit,
    onCheckUpdate: () -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        ModuleHeaderBar(
            title = "Sistem, Performa & Diagnostic Center",
            subtitle = "universe://system · Optimasi RAM 4 GB, Cache Manager & Update Manager",
            onOpenGuide = onOpenGuide,
            trailingAction = { Button(onClick = onCheckUpdate) { Text("Periksa Update GitHub") } }
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            PerformanceMode.entries.forEach { mode ->
                FilterChip(
                    selected = performanceMode == mode,
                    onClick = { onChangeMode(mode) },
                    label = { Text("${mode.name} (Cache ${mode.maxCacheMb} MB)") }
                )
            }
        }

        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            Text("Diagnostic Center", fontWeight = FontWeight.Bold, color = UniverseColors.CyanAccent)
            Spacer(Modifier.height(6.dp))
            Text("Versi Aplikasi: ${diagnostics.buildVersion}", color = UniverseColors.TextPrimary)
            Text("Status Database Room: ${diagnostics.databaseStatus}", color = UniverseColors.TextPrimary)
            Text("Total File Terindeks: ${diagnostics.indexedFileCount}", color = UniverseColors.TextPrimary)
            Text("RAM Tersedia: ${diagnostics.ramSnapshot.availableMb} MB / ${diagnostics.ramSnapshot.totalMb} MB", color = UniverseColors.TextPrimary)
            Text("Ukuran Cache: ${Formatters.formatBytes(diagnostics.cacheBytes)}", color = UniverseColors.TextPrimary)
            Text("Error Terakhir: ${diagnostics.lastErrorSummary ?: "Tidak ada error tercatat"}", color = UniverseColors.TextMuted)
            Spacer(Modifier.height(10.dp))
            OutlinedButton(onClick = onClearCache) { Text("Pangkas Cache Sesuai Batas") }
        }
    }
}
