package io.github.harissabtulibur.offlineuniverse.feature.music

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

data class AudioTrackItem(
    val uri: String,
    val title: String,
    val artist: String,
    val album: String,
    val genre: String,
    val durationLabel: String
)

@Composable
fun MusicLabScreen(
    tracks: List<AudioTrackItem>,
    onPlayTrack: (AudioTrackItem) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var search by remember { mutableStateOf("") }
    var selectedEq by remember { mutableStateOf("Balanced") }
    val presets = listOf("Balanced", "Bass Boost", "Vocal", "Acoustic")

    val filtered = remember(tracks, search) {
        tracks.filter {
            search.isBlank() || it.title.contains(search, true) || it.artist.contains(search, true)
        }
    }

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Music Lab",
            subtitle = "universe://music · Media3 Background Playback, Playlist & Equalizer",
            onOpenGuide = onOpenGuide
        )

        OutlinedTextField(
            value = search,
            onValueChange = { search = it },
            label = { Text("Cari lagu, artis, album, atau genre") },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            presets.forEach { eq ->
                FilterChip(selected = selectedEq == eq, onClick = { selectedEq = eq }, label = { Text("EQ: $eq") })
            }
        }

        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.weight(1f)) {
            items(filtered, key = { it.uri }) { track ->
                UniverseCard(modifier = Modifier.fillMaxWidth()) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(track.title, fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)
                            Text("${track.artist} · ${track.album} · ${track.durationLabel}", style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
                        }
                        Button(onClick = { onPlayTrack(track) }) { Text("Putar") }
                    }
                }
            }
        }
    }
}
