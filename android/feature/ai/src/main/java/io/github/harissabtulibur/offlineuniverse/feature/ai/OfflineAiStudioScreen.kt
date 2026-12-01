package io.github.harissabtulibur.offlineuniverse.feature.ai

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

data class LocalAiModelCandidate(
    val id: String,
    val name: String,
    val quant: String,
    val sizeGb: String,
    val minRamGb: Int
)

object LocalAiModelCatalog {
    val candidates = listOf(
        LocalAiModelCandidate("qwen25-1.5b", "Qwen2.5 1.5B", "Q4_K_M", "1.05 GB", 4),
        LocalAiModelCandidate("qwen3-1.7b", "Qwen3 1.7B", "Q4_K_M", "1.18 GB", 4),
        LocalAiModelCandidate("gemma3-1b", "Gemma 3 1B", "Q4_K_M", "0.78 GB", 4),
        LocalAiModelCandidate("smollm2-1.7b", "SmolLM2 1.7B", "Q4_K_M", "1.10 GB", 4)
    )
}

@Composable
fun OfflineAiStudioScreen(
    activeModelId: String?,
    onSelectSingleModel: (LocalAiModelCandidate) -> Unit,
    onUnloadModel: () -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var mode by remember { mutableStateOf("Chat") }
    var prompt by remember { mutableStateOf("") }
    val modes = listOf("Chat", "Document AI", "Coding", "Translation", "Writing", "Local RAG")

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Offline AI Studio",
            subtitle = "universe://ai · Model Terpisah di SSD (AI_Models/) · Maks 1 Model Aktif untuk RAM 4 GB",
            onOpenGuide = onOpenGuide,
            trailingAction = {
                if (activeModelId != null) {
                    OutlinedButton(onClick = onUnloadModel) { Text("Lepas Model") }
                }
            }
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            modes.forEach { m ->
                FilterChip(selected = mode == m, onClick = { mode = m }, label = { Text(m) })
            }
        }

        Text("Model Manager (Simpan di SSD AI_Models/ — Hanya 1 Aktif)", fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)

        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.weight(1f)) {
            items(LocalAiModelCatalog.candidates, key = { it.id }) { model ->
                val isActive = model.id == activeModelId
                UniverseCard(modifier = Modifier.fillMaxWidth()) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Column {
                            Text("${model.name} (${model.quant})", fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)
                            Text("Ukuran: ${model.sizeGb} · Min RAM ${model.minRamGb} GB", style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
                        }
                        Button(onClick = { onSelectSingleModel(model) }) {
                            Text(if (isActive) "Aktif" else "Muat Model")
                        }
                    }
                }
            }
        }

        OutlinedTextField(
            value = prompt,
            onValueChange = { prompt = it },
            label = { Text("Prompt $mode (On-Demand)") },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )
    }
}
