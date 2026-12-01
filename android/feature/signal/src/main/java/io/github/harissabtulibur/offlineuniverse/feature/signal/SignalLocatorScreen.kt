package io.github.harissabtulibur.offlineuniverse.feature.signal

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

@Composable
fun SignalLocatorScreen(
    onStartStationaryScan: (radiusMeters: Int) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var radiusMeters by remember { mutableIntStateOf(25) }
    val radii = listOf(10, 25, 50, 100)

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Signal Locator",
            subtitle = "universe://signal · Stationary Radius Scan (Wi-Fi & Bluetooth)",
            onOpenGuide = onOpenGuide
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            radii.forEach { r ->
                FilterChip(
                    selected = radiusMeters == r,
                    onClick = { radiusMeters = r },
                    label = { Text("Radius ${r}m") }
                )
            }
            Button(onClick = { onStartStationaryScan(radiusMeters) }) { Text("Mulai Scan Stasioner") }
        }

        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            Text("Analisis Kedekatan Relatif (${radiusMeters}m)", fontWeight = FontWeight.SemiBold, color = UniverseColors.CyanAccent)
            Spacer(Modifier.height(6.dp))
            Text(
                "Catatan Akurasi: Radius $radiusMeters meter adalah parameter analisis RSSI stasioner, bukan jaminan jangkauan deteksi fisik atau jarak akurat karena redaman dinding/interferensi.",
                style = MaterialTheme.typography.bodySmall,
                color = UniverseColors.AmberWarn
            )
        }
    }
}
