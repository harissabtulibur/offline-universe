package io.github.harissabtulibur.offlineuniverse.feature.localserver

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
fun LocalServerScreen(
    serverRunning: Boolean,
    lanAddress: String,
    pinCode: String,
    onToggleServer: (readOnly: Boolean) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var readOnly by remember { mutableStateOf(true) }

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Local Area Server",
            subtitle = "universe://server · Berbagi File SSD di Jaringan Lokal (Default Read-Only + PIN Pairing)",
            onOpenGuide = onOpenGuide
        )

        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            Text(
                if (serverRunning) "Server Lokal Aktif: $lanAddress" else "Server Lokal Nonaktif",
                fontWeight = FontWeight.Bold,
                color = if (serverRunning) UniverseColors.EmeraldOk else UniverseColors.TextPrimary
            )
            Spacer(Modifier.height(6.dp))
            Text("PIN Pairing: $pinCode · Mode Akses: ${if (readOnly) "Read-Only (Aman)" else "Baca & Unggah"}", color = UniverseColors.CyanAccent)
            Spacer(Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilterChip(selected = readOnly, onClick = { readOnly = true }, label = { Text("Read-Only Default") })
                FilterChip(selected = !readOnly, onClick = { readOnly = false }, label = { Text("Izinkan Upload") })
                Button(onClick = { onToggleServer(readOnly) }) {
                    Text(if (serverRunning) "Hentikan Server" else "Jalankan Server LAN")
                }
            }
            Spacer(Modifier.height(8.dp))
            Text(
                "Catatan Android: Hotspot perangkat tidak diaktifkan diam-diam; pengguna mengaktifkan hotspot/Wi-Fi melalui pengaturan sistem Android bila diperlukan.",
                style = MaterialTheme.typography.bodySmall,
                color = UniverseColors.TextMuted
            )
        }
    }
}
