package io.github.harissabtulibur.offlineuniverse.feature.language

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.database.FlashcardEntity
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors
import kotlin.math.roundToInt

object Sm2Scheduler {
    fun review(card: FlashcardEntity, quality: Int, nowEpochMs: Long = System.currentTimeMillis()): FlashcardEntity {
        val q = quality.coerceIn(0, 5)
        val newEase = (card.easeFactor + (0.1f - (5 - q) * (0.08f + (5 - q) * 0.02f))).coerceAtLeast(1.3f)
        val (reps, interval) = if (q < 3) {
            0 to 1
        } else {
            val nextReps = card.repetitions + 1
            val nextInterval = when (nextReps) {
                1 -> 1
                2 -> 6
                else -> (card.intervalDays * newEase).roundToInt().coerceAtLeast(1)
            }
            nextReps to nextInterval
        }
        return card.copy(
            repetitions = reps,
            intervalDays = interval,
            easeFactor = newEase,
            nextReviewEpochMs = nowEpochMs + interval * 86_400_000L
        )
    }
}

@Composable
fun LanguageLabScreen(
    dueCards: List<FlashcardEntity>,
    onReviewCard: (FlashcardEntity, Int) -> Unit,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var revealed by remember { mutableStateOf(false) }
    val current = dueCards.firstOrNull()

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Language & Learning Lab",
            subtitle = "universe://language · Kamus Offline, Flashcards SM-2, Quiz, Grammar & Phrasebook",
            onOpenGuide = onOpenGuide
        )

        UniverseCard(modifier = Modifier.fillMaxWidth()) {
            if (current == null) {
                Text("Semua kartu hari ini sudah selesai ditinjau!", fontWeight = FontWeight.SemiBold, color = UniverseColors.EmeraldOk)
            } else {
                Text(current.frontText, style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold, color = UniverseColors.TextPrimary)
                if (current.phonetic.isNotBlank()) {
                    Text("/${current.phonetic}/", style = MaterialTheme.typography.bodySmall, color = UniverseColors.CyanAccent)
                }
                Spacer(Modifier.height(10.dp))
                if (revealed) {
                    Text(current.backText, style = MaterialTheme.typography.titleMedium, color = UniverseColors.EmeraldOk)
                    Spacer(Modifier.height(10.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedButton(onClick = { onReviewCard(current, 1); revealed = false }) { Text("Ulangi") }
                        Button(onClick = { onReviewCard(current, 4); revealed = false }) { Text("Mudah (${current.intervalDays}h)") }
                    }
                } else {
                    Button(onClick = { revealed = true }) { Text("Tampilkan Arti") }
                }
            }
        }
    }
}
