package io.github.harissabtulibur.offlineuniverse.feature.fileexplorer

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.common.Formatters
import io.github.harissabtulibur.offlineuniverse.core.database.IndexedFileEntity
import io.github.harissabtulibur.offlineuniverse.core.storage.StorageTargetType
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

@Composable
fun FileExplorerScreen(
    files: List<IndexedFileEntity>,
    onPickSafFolder: () -> Unit,
    onIncrementalScan: () -> Unit,
    onDeleteWithConfirm: (IndexedFileEntity) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var query by remember { mutableStateOf("") }
    var selectedStorage by remember { mutableStateOf<StorageTargetType?>(null) }
    var pendingDelete by remember { mutableStateOf<IndexedFileEntity?>(null) }

    val filtered = remember(files, query, selectedStorage) {
        files.filter { item ->
            val matchQuery = query.isBlank() ||
                item.name.contains(query, ignoreCase = true) ||
                item.relativePath.contains(query, ignoreCase = true) ||
                item.extension.contains(query, ignoreCase = true)
            val matchStorage = selectedStorage == null || item.storageType == selectedStorage?.name
            matchQuery && matchStorage
        }
    }

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Universal File Explorer",
            subtitle = "universe://files · Internal, SD Card & SSD (SAF + FTS4 Incremental Indexing)",
            onOpenGuide = onOpenGuide,
            trailingAction = {
                Button(onClick = onPickSafFolder) { Text("Pilih Folder SAF") }
            }
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                label = { Text("Quick & Deep Search (nama, path, ekstensi)") },
                modifier = Modifier.weight(1f),
                singleLine = true
            )
            OutlinedButton(onClick = onIncrementalScan) { Text("Scan Bertahap") }
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            FilterChip(selected = selectedStorage == null, onClick = { selectedStorage = null }, label = { Text("Semua") })
            StorageTargetType.entries.forEach { target ->
                FilterChip(
                    selected = selectedStorage == target,
                    onClick = { selectedStorage = target },
                    label = { Text(target.name) }
                )
            }
        }

        if (filtered.isEmpty()) {
            UniverseCard(modifier = Modifier.fillMaxWidth()) {
                Text("Belum ada berkas terindeks untuk filter ini.", color = UniverseColors.TextMuted)
                Spacer(Modifier.height(6.dp))
                Text("Pilih folder SAF atau hubungkan SSD eksternal untuk memulai indeks bertahap.", style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
            }
        } else {
            LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.weight(1f)) {
                items(filtered, key = { it.uri }) { file ->
                    UniverseCard(modifier = Modifier.fillMaxWidth()) {
                        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(file.name, fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)
                                Text(
                                    "${file.relativePath} · ${Formatters.formatBytes(file.sizeBytes)} · ${file.storageType}",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = UniverseColors.TextMuted
                                )
                            }
                            TextButton(onClick = { pendingDelete = file }) {
                                Text("Hapus", color = UniverseColors.CrimsonErr)
                            }
                        }
                    }
                }
            }
        }
    }

    pendingDelete?.let { target ->
        AlertDialog(
            onDismissRequest = { pendingDelete = null },
            title = { Text("Konfirmasi Hapus") },
            text = { Text("Hapus '${target.name}'? File asli tidak dipindahkan otomatis tanpa konfirmasi Anda.") },
            confirmButton = {
                Button(onClick = {
                    onDeleteWithConfirm(target)
                    pendingDelete = null
                }) { Text("Hapus") }
            },
            dismissButton = {
                TextButton(onClick = { pendingDelete = null }) { Text("Batal") }
            }
        )
    }
}
