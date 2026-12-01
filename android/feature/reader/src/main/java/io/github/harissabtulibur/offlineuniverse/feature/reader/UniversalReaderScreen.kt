package io.github.harissabtulibur.offlineuniverse.feature.reader

import android.graphics.Bitmap
import android.graphics.pdf.PdfRenderer
import android.os.ParcelFileDescriptor
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.ui.ModuleHeaderBar
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseCard
import io.github.harissabtulibur.offlineuniverse.core.ui.UniverseColors

enum class ReaderViewMode(val label: String) {
    ORIGINAL("Original View"),
    REFLOW("Reflow / Article"),
    MAGAZINE("Magazine View")
}

// Lazy single-page PDF bitmap renderer avoiding full document RAM loading on 4 GB devices
class LazyPdfPageLoader(private val descriptor: ParcelFileDescriptor) : AutoCloseable {
    private val renderer = PdfRenderer(descriptor)
    val pageCount: Int get() = renderer.pageCount

    fun renderPageBounded(pageIndex: Int, targetWidthPx: Int = 1080): Bitmap? {
        if (pageIndex !in 0 until renderer.pageCount) return null
        return renderer.openPage(pageIndex).use { page ->
            val scale = targetWidthPx.toFloat() / page.width.coerceAtLeast(1)
            val height = (page.height * scale).toInt().coerceAtLeast(1)
            Bitmap.createBitmap(targetWidthPx, height, Bitmap.Config.ARGB_8888).also { bmp ->
                page.render(bmp, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
            }
        }
    }

    override fun close() {
        renderer.close()
        descriptor.close()
    }
}

@Composable
fun UniversalReaderScreen(
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier
) {
    var mode by remember { mutableStateOf(ReaderViewMode.REFLOW) }
    var searchText by remember { mutableStateOf("") }
    var pageIndex by remember { mutableIntStateOf(1) }

    Column(modifier = modifier.fillMaxSize().padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        ModuleHeaderBar(
            title = "Universal Reader",
            subtitle = "universe://reader · PDF, EPUB, DOCX, PPTX, XLSX, TXT, HTML & Gambar",
            onOpenGuide = onOpenGuide
        )

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            ReaderViewMode.entries.forEach { item ->
                FilterChip(
                    selected = mode == item,
                    onClick = { mode = item },
                    label = { Text(item.label) }
                )
            }
        }

        OutlinedTextField(
            value = searchText,
            onValueChange = { searchText = it },
            label = { Text("Cari di dalam dokumen / TOC") },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )

        UniverseCard(modifier = Modifier.weight(1f).fillMaxWidth()) {
            Column(modifier = Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("Mode Aktif: ${mode.label} · Halaman $pageIndex", fontWeight = FontWeight.SemiBold, color = UniverseColors.CyanAccent)
                Text(
                    "Pembaca PDF besar menggunakan LazyPdfPageLoader berbasis PdfRenderer agar hanya 1 halaman aktif yang dimuat ke memori (aman untuk RAM 4 GB Samsung Galaxy Tab A9).",
                    color = UniverseColors.TextPrimary
                )
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedButton(onClick = { if (pageIndex > 1) pageIndex-- }) { Text("Halaman Sebelumnya") }
                    Button(onClick = { pageIndex++ }) { Text("Halaman Berikutnya") }
                }
            }
        }
    }
}
