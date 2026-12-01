package io.github.harissabtulibur.offlineuniverse.feature.radio

import androidx.compose.foundation.layout.*
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

// Radio Lab is intentionally excluded in v1.0.0 per project scope. Zero SDR logic included.
@Composable
fun RadioComingSoonScreen(modifier: Modifier = Modifier) {
    Column(modifier = modifier.fillMaxSize().padding(20.dp)) {
        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            Text("Radio Lab — Coming Soon", style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold, color = UniverseColors.AmberWarn)
            Spacer(Modifier.height(8.dp))
            Text(
                "Modul Radio Lab (penerima SDR pasif RTL-SDR Blog V4) ditunda dan tidak diimplementasikan pada rilis 1.0.0 sesuai ruang lingkup.",
                color = UniverseColors.TextMuted
            )
        }
    }
}
