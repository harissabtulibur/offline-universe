package io.github.harissabtulibur.offlineuniverse.feature.home

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.common.ModuleRoute
import io.github.harissabtulibur.offlineuniverse.core.diagnostics.RamSnapshot
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

@Composable
fun HomeScreen(
    ramSnapshot: RamSnapshot,
    ssdConnected: Boolean,
    indexedFileCount: Int,
    onNavigate: (ModuleRoute) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    val activeShortcuts = ModuleRoute.entries.filter { it != ModuleRoute.HOME }

    Column(
        modifier = modifier
            .fillMaxSize()
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        ModuleHeaderBar(
            title = "Offline Universe",
            subtitle = "universe://home · Samsung Galaxy Tab A9 · Offline-First Workspace",
            onOpenGuide = onOpenGuide
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            UniverseCard(modifier = Modifier.weight(1f)) {
                Text("RAM Tersedia", style = MaterialTheme.typography.labelMedium, color = UniverseColors.TextMuted)
                Spacer(Modifier.height(4.dp))
                Text("${ramSnapshot.availableMb} / ${ramSnapshot.totalMb} MB", fontWeight = FontWeight.Bold, color = UniverseColors.CyanAccent)
            }
            UniverseCard(modifier = Modifier.weight(1f)) {
                Text("Status SSD Eksternal", style = MaterialTheme.typography.labelMedium, color = UniverseColors.TextMuted)
                Spacer(Modifier.height(4.dp))
                Text(
                    if (ssdConnected) "Terhubung (SAF Siap)" else "Mode Internal",
                    fontWeight = FontWeight.Bold,
                    color = if (ssdConnected) UniverseColors.EmeraldOk else UniverseColors.AmberWarn
                )
            }
            UniverseCard(modifier = Modifier.weight(1f)) {
                Text("Indeks File FTS4", style = MaterialTheme.typography.labelMedium, color = UniverseColors.TextMuted)
                Spacer(Modifier.height(4.dp))
                Text("$indexedFileCount berkas", fontWeight = FontWeight.Bold, color = UniverseColors.TextPrimary)
            }
        }

        Text("Akses Cepat Modul", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)

        LazyVerticalGrid(
            columns = GridCells.Adaptive(minSize = 210.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            modifier = Modifier.weight(1f)
        ) {
            items(activeShortcuts) { route ->
                val isComingSoon = route == ModuleRoute.RADIO
                UniverseCard(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable(enabled = !isComingSoon) { onNavigate(route) }
                ) {
                    Text(
                        text = route.titleId,
                        fontWeight = FontWeight.SemiBold,
                        color = if (isComingSoon) UniverseColors.TextMuted else UniverseColors.TextPrimary
                    )
                    Spacer(Modifier.height(4.dp))
                    Text(
                        text = if (isComingSoon) "Coming Soon · Ditunda di rilis 1.0.0" else route.virtualUrl,
                        style = MaterialTheme.typography.bodySmall,
                        color = if (isComingSoon) UniverseColors.AmberWarn else UniverseColors.CyanAccent
                    )
                }
            }
        }
    }
}
