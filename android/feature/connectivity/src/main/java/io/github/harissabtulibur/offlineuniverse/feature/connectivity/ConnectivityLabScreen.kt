package io.github.harissabtulibur.offlineuniverse.feature.connectivity

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

data class DiscoveredSignalItem(
    val id: String,
    val protocol: String, // WIFI, BLE
    val label: String,
    val rssiDbm: Int,
    val bandOrUuid: String,
    val channel: Int?
)

@Composable
fun ConnectivityLabScreen(
    signals: List<DiscoveredSignalItem>,
    onTriggerWifiScan: () -> Unit,
    onTriggerBleScan: () -> Unit,
    onExportCsv: (String) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var tab by remember { mutableStateOf("ALL") }
    val filtered = remember(signals, tab) {
        signals.filter { tab == "ALL" || it.protocol == tab }
    }

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Connectivity Lab",
            subtitle = "universe://connectivity · Wi-Fi Analyzer (2.4/5 GHz) & BLE Scanner",
            onOpenGuide = onOpenGuide,
            trailingAction = {
                OutlinedButton(onClick = {
                    val csv = buildString {
                        appendLine("protocol,label,rssi_dbm,band_or_uuid,channel")
                        filtered.forEach { appendLine("${it.protocol},${it.label},${it.rssiDbm},${it.bandOrUuid},${it.channel ?: ""}") }
                    }
                    onExportCsv(csv)
                }) { Text("Ekspor CSV") }
            }
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = onTriggerWifiScan) { Text("Pindai Wi-Fi") }
            Button(onClick = onTriggerBleScan) { Text("Pindai BLE") }
            FilterChip(selected = tab == "ALL", onClick = { tab = "ALL" }, label = { Text("Semua") })
            FilterChip(selected = tab == "WIFI", onClick = { tab = "WIFI" }, label = { Text("Wi-Fi") })
            FilterChip(selected = tab == "BLE", onClick = { tab = "BLE" }, label = { Text("Bluetooth LE") })
        }

        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.weight(1f)) {
            items(filtered, key = { it.id }) { item ->
                UniverseCard(modifier = Modifier.fillMaxWidth()) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(item.label, fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)
                            Text("${item.protocol} · ${item.bandOrUuid} · Ch ${item.channel ?: "-"}", style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
                        }
                        Text("${item.rssiDbm} dBm", fontWeight = FontWeight.Bold, color = UniverseColors.CyanAccent)
                    }
                }
            }
        }
    }
}
