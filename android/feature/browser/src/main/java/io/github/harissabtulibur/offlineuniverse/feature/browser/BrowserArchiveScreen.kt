package io.github.harissabtulibur.offlineuniverse.feature.browser

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.common.Formatters
import io.github.harissabtulibur.offlineuniverse.core.common.RamBudgetGuard
import io.github.harissabtulibur.offlineuniverse.core.database.WebArchiveEntity
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

enum class GrabMode(val label: String) {
    SINGLE_PAGE("Single Page"),
    SELECTED_PAGES("Selected Pages"),
    FULL_LIMITED("Full Website (Batas Crawl)")
}

@Composable
fun BrowserArchiveScreen(
    archives: List<WebArchiveEntity>,
    totalArchiveBytes: Long,
    onRequestGrab: (url: String, mode: GrabMode, depth: Int) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var targetUrl by remember { mutableStateOf("https://id.wikipedia.org/wiki/Indonesia") }
    var grabMode by remember { mutableStateOf(GrabMode.SINGLE_PAGE) }
    var crawlDepth by remember { mutableIntStateOf(1) }

    val quotaRatio = (totalArchiveBytes.toFloat() / RamBudgetGuard.WEB_ARCHIVE_MAX_BYTES.toFloat()).coerceIn(0f, 1f)

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Browser & Offline Web Archive",
            subtitle = "universe://browser · Website Grabber, Katalog 1.000 Situs (Prioritas Indonesia) & Batas 40 GB",
            onOpenGuide = onOpenGuide
        )

        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            Text(
                "Kuota Website Archive: ${Formatters.formatBytes(totalArchiveBytes)} / 40.00 GB",
                fontWeight = FontWeight.SemiBold,
                color = UniverseColors.TextPrimary
            )
            Spacer(Modifier.height(6.dp))
            LinearProgressIndicator(progress = { quotaRatio }, modifier = Modifier.fillMaxWidth())
            Spacer(Modifier.height(6.dp))
            Text(
                "Kepatuhan: Hanya mengarsipkan halaman publik tanpa login. Menghormati robots.txt, rate limit, dan tidak melewati paywall/CAPTCHA.",
                style = MaterialTheme.typography.bodySmall,
                color = UniverseColors.TextMuted
            )
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedTextField(
                value = targetUrl,
                onValueChange = { targetUrl = it },
                label = { Text("URL Website Target") },
                modifier = Modifier.weight(1f),
                singleLine = true
            )
            Button(
                enabled = totalArchiveBytes < RamBudgetGuard.WEB_ARCHIVE_MAX_BYTES,
                onClick = { onRequestGrab(targetUrl, grabMode, crawlDepth) }
            ) {
                Text("Arsipkan")
            }
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            GrabMode.entries.forEach { mode ->
                FilterChip(
                    selected = grabMode == mode,
                    onClick = { grabMode = mode },
                    label = { Text(mode.label) }
                )
            }
        }

        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.weight(1f)) {
            items(archives, key = { it.url }) { item ->
                UniverseCard(modifier = Modifier.fillMaxWidth()) {
                    Text(item.title, fontWeight = FontWeight.SemiBold, color = UniverseColors.TextPrimary)
                    Text(
                        "${item.url} · ${item.countryPriority} · ${Formatters.formatBytes(item.sizeBytes)} · ${item.status}",
                        style = MaterialTheme.typography.bodySmall,
                        color = UniverseColors.TextMuted
                    )
                }
            }
        }
    }
}
