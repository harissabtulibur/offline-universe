package io.github.harissabtulibur.offlineuniverse.feature.devicesupport

import android.os.Build
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.storage.DetectedStorageVolume
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

@Composable
fun DeviceSupportScreen(
    volumes: List<DetectedStorageVolume>,
    usbOtgSupported: Boolean,
    onRescanHardware: () -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Connectivity & Device Support",
            subtitle = "universe://devices · Kompatibilitas Samsung Galaxy Tab A9, USB OTG & Penyimpanan",
            onOpenGuide = onOpenGuide,
            trailingAction = { Button(onClick = onRescanHardware) { Text("Periksa Ulang") } }
        )

        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            Text("Perangkat: ${Build.MANUFACTURER} ${Build.MODEL}", fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)
            Text("Android SDK: ${Build.VERSION.SDK_INT} · ABI: ${Build.SUPPORTED_ABIS.joinToString()}", style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
            Text("USB Host / OTG: ${if (usbOtgSupported) "Didukung" else "Tidak Terdeteksi"}", color = if (usbOtgSupported) UniverseColors.EmeraldOk else UniverseColors.AmberWarn)
        }

        volumes.forEach { vol ->
            UniverseCard(modifier = Modifier.fillMaxWidth()) {
                Text("${vol.label} (${vol.type.name})", fontWeight = FontWeight.SemiBold, color = UniverseColors.CyanAccent)
                Text("State: ${vol.state} · Mounted: ${vol.isMounted}", style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
            }
        }
    }
}
