package io.github.harissabtulibur.offlineuniverse.feature.films

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.database.FilmMetadataEntity
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

enum class PosterDownloadQuality(val label: String, val maxWidthPx: Int, val jpegQuality: Int) {
    HEMAT("Hemat (Kompresi Tinggi)", 300, 65),
    STANDAR("Standar (Seimbang)", 500, 82),
    TINGGI("Tinggi (Resolusi Besar)", 800, 92)
}

data class PosterQualitySettings(
    val quality: PosterDownloadQuality = PosterDownloadQuality.STANDAR,
    val wifiOnly: Boolean = true,
    val maxPosterSizeKb: Int = 512
)

@Composable
fun FilmLibraryScreen(
    films: List<FilmMetadataEntity>,
    onSaveMetadata: (FilmMetadataEntity) -> Unit,
    onRequestPosterSearch: (FilmMetadataEntity, PosterQualitySettings) -> Unit,
    onCleanupUnusedPosters: () -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var editingFilm by remember { mutableStateOf<FilmMetadataEntity?>(null) }
    var posterTarget by remember { mutableStateOf<FilmMetadataEntity?>(null) }
    var qualitySettings by remember { mutableStateOf(PosterQualitySettings()) }

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Katalog Film",
            subtitle = "universe://films · Films/{Action,Comedy,Drama,Horror,Animation,Other} · Poster di Films/Thumbnails/",
            onOpenGuide = onOpenGuide,
            trailingAction = {
                OutlinedButton(onClick = onCleanupUnusedPosters) { Text("Bersihkan Poster") }
            }
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            PosterDownloadQuality.entries.forEach { preset ->
                FilterChip(
                    selected = qualitySettings.quality == preset,
                    onClick = { qualitySettings = qualitySettings.copy(quality = preset) },
                    label = { Text(preset.name) }
                )
            }
            FilterChip(
                selected = qualitySettings.wifiOnly,
                onClick = { qualitySettings = qualitySettings.copy(wifiOnly = !qualitySettings.wifiOnly) },
                label = { Text("Wi-Fi Only") }
            )
        }

        LazyVerticalGrid(
            columns = GridCells.Adaptive(minSize = 240.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            modifier = Modifier.weight(1f)
        ) {
            items(films, key = { it.fileUri }) { film ->
                UniverseCard(modifier = Modifier.fillMaxWidth()) {
                    Text(film.displayTitle, fontWeight = FontWeight.Bold, color = UniverseColors.TextPrimary)
                    Text(
                        "${film.releaseYear} · ${film.genre} · ${film.durationMinutes} mnt · Rating ${film.personalRating}",
                        style = MaterialTheme.typography.bodySmall,
                        color = UniverseColors.CyanAccent
                    )
                    Spacer(Modifier.height(4.dp))
                    Text("File asli: ${film.originalFileName}", style = MaterialTheme.typography.labelSmall, color = UniverseColors.TextMuted)
                    Spacer(Modifier.height(8.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedButton(onClick = { editingFilm = film }) { Text("Edit Metadata") }
                        Button(onClick = { posterTarget = film }) { Text("Cari Poster") }
                    }
                }
            }
        }
    }

    editingFilm?.let { current ->
        var displayTitle by remember(current) { mutableStateOf(current.displayTitle) }
        var originalTitle by remember(current) { mutableStateOf(current.originalTitle) }
        var director by remember(current) { mutableStateOf(current.director) }
        var synopsis by remember(current) { mutableStateOf(current.synopsis) }

        AlertDialog(
            onDismissRequest = { editingFilm = null },
            title = { Text("Editor Metadata Film") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(value = displayTitle, onValueChange = { displayTitle = it }, label = { Text("Judul Tampilan") })
                    OutlinedTextField(value = originalTitle, onValueChange = { originalTitle = it }, label = { Text("Judul Asli") })
                    OutlinedTextField(value = director, onValueChange = { director = it }, label = { Text("Sutradara") })
                    OutlinedTextField(value = synopsis, onValueChange = { synopsis = it }, label = { Text("Sinopsis") })
                }
            },
            confirmButton = {
                Button(onClick = {
                    onSaveMetadata(
                        current.copy(
                            displayTitle = displayTitle,
                            originalTitle = originalTitle,
                            director = director,
                            synopsis = synopsis,
                            updatedAtEpochMs = System.currentTimeMillis()
                        )
                    )
                    editingFilm = null
                }) { Text("Simpan Metadata") }
            },
            dismissButton = {
                TextButton(onClick = { editingFilm = null }) { Text("Batal") }
            }
        )
    }

    posterTarget?.let { target ->
        AlertDialog(
            onDismissRequest = { posterTarget = null },
            title = { Text("Izin Koneksi Online Sementara") },
            text = {
                Text("Cari kandidat poster untuk '${target.displayTitle}'? Offline Universe tidak mengunduh poster otomatis tanpa persetujuan Anda. Poster terpilih disimpan lokal ke Films/Thumbnails/.")
            },
            confirmButton = {
                Button(onClick = {
                    onRequestPosterSearch(target, qualitySettings)
                    posterTarget = null
                }) { Text("Izinkan & Cari") }
            },
            dismissButton = {
                TextButton(onClick = { posterTarget = null }) { Text("Nanti") }
            }
        )
    }
}
