package io.github.harissabtulibur.offlineuniverse.feature.maps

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
fun OfflineMapsScreen(
    onDownloadRegion: (regionName: String, radiusKm: Int, maxZoom: Int) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var radiusKm by remember { mutableIntStateOf(25) }
    var maxZoom by remember { mutableIntStateOf(15) }
    var regionName by remember { mutableStateOf("Jakarta & Sekitarnya") }
    val estimatedMb = (radiusKm * maxZoom * 1.8).toInt()

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Peta Offline",
            subtitle = "universe://maps · Explore Map, Download Wilayah/Radius & GPS Offline",
            onOpenGuide = onOpenGuide
        )

        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            OutlinedTextField(
                value = regionName,
                onValueChange = { regionName = it },
                label = { Text("Wilayah / Lokasi Tersimpan") },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true
            )
            Spacer(Modifier.height(10.dp))
            Text("Radius: $radiusKm km · Zoom Maks: $maxZoom · Estimasi Ukuran: ~$estimatedMb MB", color = UniverseColors.CyanAccent, fontWeight = FontWeight.SemiBold)
            Slider(value = radiusKm.toFloat(), onValueChange = { radiusKm = it.toInt() }, valueRange = 5f..100f)
            Slider(value = maxZoom.toFloat(), onValueChange = { maxZoom = it.toInt() }, valueRange = 10f..17f)
            Button(onClick = { onDownloadRegion(regionName, radiusKm, maxZoom) }) {
                Text("Unduh Paket Peta ke Offline_Maps/")
            }
            Spacer(Modifier.height(8.dp))
            Text("Atribusi Data Peta: © OpenStreetMap contributors (ODbL). Routing offline aktif bila graf rute lokal tersedia.", style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
        }
    }
}
