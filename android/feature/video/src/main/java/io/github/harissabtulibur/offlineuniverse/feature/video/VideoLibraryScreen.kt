package io.github.harissabtulibur.offlineuniverse.feature.video

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.database.VideoItemEntity
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

@Composable
fun VideoLibraryScreen(
    videos: List<VideoItemEntity>,
    onPlayVideo: (VideoItemEntity, Float) -> Unit,
    onToggleWatchLater: (VideoItemEntity) -> Unit,
    onEnterPip: () -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var category by remember { mutableStateOf("Semua") }
    var speed by remember { mutableFloatStateOf(1.0f) }
    val categories = listOf("Semua", "Tutorial", "Documentary", "Entertainment", "Recordings", "Other")

    val filtered = remember(videos, category) {
        videos.filter { category == "Semua" || it.category.equals(category, ignoreCase = true) }
    }

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Video Library — Offline Tube",
            subtitle = "universe://videos · Hanya folder Videos/ (Terpisah dari Katalog Film)",
            onOpenGuide = onOpenGuide,
            trailingAction = {
                OutlinedButton(onClick = onEnterPip) { Text("Mode PiP") }
            }
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            categories.forEach { cat ->
                FilterChip(selected = category == cat, onClick = { category = cat }, label = { Text(cat) })
            }
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf(1.0f, 1.25f, 1.5f, 2.0f).forEach { spd ->
                FilterChip(selected = speed == spd, onClick = { speed = spd }, label = { Text("${spd}x") })
            }
        }

        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.weight(1f)) {
            items(filtered, key = { it.fileUri }) { video ->
                UniverseCard(modifier = Modifier.fillMaxWidth()) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(video.title, fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)
                            Text("${video.channelOrFolder} · ${video.category}", style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
                        }
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            TextButton(onClick = { onToggleWatchLater(video) }) {
                                Text(if (video.watchLater) "Tersimpan" else "Tonton Nanti")
                            }
                            Button(onClick = { onPlayVideo(video, speed) }) { Text("Putar") }
                        }
                    }
                }
            }
        }
    }
}
