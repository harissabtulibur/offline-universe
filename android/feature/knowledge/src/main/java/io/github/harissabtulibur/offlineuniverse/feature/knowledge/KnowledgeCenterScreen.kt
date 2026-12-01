package io.github.harissabtulibur.offlineuniverse.feature.knowledge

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
fun KnowledgeCenterScreen(
    onOpenZimFile: () -> Unit,
    onExplainWithLocalAi: (String) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var query by remember { mutableStateOf("") }

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Knowledge Center (ZIM / Kiwix)",
            subtitle = "universe://knowledge · Wikipedia Offline via libkiwix / libzim (GPLv3 Compliant)",
            onOpenGuide = onOpenGuide,
            trailingAction = {
                Button(onClick = onOpenZimFile) { Text("Muat File .ZIM") }
            }
        )

        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            label = { Text("Cari artikel Wikipedia offline dalam arsip .zim") },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )

        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            Text("Integrasi ZIM Reader", fontWeight = FontWeight.SemiBold, color = UniverseColors.CyanAccent)
            Spacer(Modifier.height(6.dp))
            Text(
                "Menghubungkan berkas .zim di folder Knowledge_Center/ melalui binding libzim/libkiwix resmi tanpa parser ZIM buatan sendiri.",
                color = UniverseColors.TextPrimary
            )
            Spacer(Modifier.height(8.dp))
            OutlinedButton(onClick = { onExplainWithLocalAi(query.ifBlank { "Ringkas artikel aktif" }) }) {
                Text("Jelaskan dengan AI Lokal")
            }
        }
    }
}
