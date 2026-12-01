package io.github.harissabtulibur.offlineuniverse.core.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.HelpOutline
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import io.github.harissabtulibur.offlineuniverse.core.permissions.PermissionScope

object UniverseColors {
    val DeepSpace = Color(0xFF060B18)
    val SurfaceDark = Color(0xFF0D1526)
    val SurfaceElevated = Color(0xFF131F38)
    val BorderHairline = Color(0xFF1E2E4E)
    val CyanAccent = Color(0xFF22D3EE)
    val IndigoAccent = Color(0xFF6366F1)
    val EmeraldOk = Color(0xFF10B981)
    val AmberWarn = Color(0xFFF59E0B)
    val CrimsonErr = Color(0xFFEF4444)
    val TextPrimary = Color(0xFFF1F5F9)
    val TextMuted = Color(0xFF94A3B8)
}

private val OfflineUniverseDarkScheme = darkColorScheme(
    primary = UniverseColors.CyanAccent,
    secondary = UniverseColors.IndigoAccent,
    background = UniverseColors.DeepSpace,
    surface = UniverseColors.SurfaceDark,
    surfaceVariant = UniverseColors.SurfaceElevated,
    onPrimary = UniverseColors.DeepSpace,
    onBackground = UniverseColors.TextPrimary,
    onSurface = UniverseColors.TextPrimary,
    outline = UniverseColors.BorderHairline
)

@Composable
fun OfflineUniverseTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = OfflineUniverseDarkScheme,
        content = content
    )
}

@Composable
fun ModuleHeaderBar(
    title: String,
    subtitle: String,
    onOpenGuide: () -> Unit,
    modifier: Modifier = Modifier,
    trailingAction: @Composable (() -> Unit)? = null
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .padding(bottom = 16.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = title,
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.Bold,
                color = UniverseColors.TextPrimary
            )
            Text(
                text = subtitle,
                style = MaterialTheme.typography.bodySmall,
                color = UniverseColors.TextMuted
            )
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            trailingAction?.invoke()
            OutlinedButton(
                onClick = onOpenGuide,
                border = BorderStroke(1.dp, UniverseColors.BorderHairline),
                shape = RoundedCornerShape(10.dp)
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Outlined.HelpOutline,
                    contentDescription = null,
                    modifier = Modifier.size(16.dp),
                    tint = UniverseColors.CyanAccent
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text("? Panduan Fitur Ini", color = UniverseColors.TextPrimary)
            }
        }
    }
}

@Composable
fun UniverseCard(
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit
) {
    Surface(
        modifier = modifier,
        color = UniverseColors.SurfaceDark,
        shape = RoundedCornerShape(14.dp),
        border = BorderStroke(1.dp, UniverseColors.BorderHairline)
    ) {
        Column(modifier = Modifier.padding(16.dp), content = content)
    }
}

@Composable
fun SsdDetectionDialog(
    volumeLabel: String,
    onUseSsd: () -> Unit,
    onLater: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onLater,
        containerColor = UniverseColors.SurfaceElevated,
        title = { Text("Penyimpanan SSD Terdeteksi", color = UniverseColors.TextPrimary) },
        text = {
            Text(
                "Offline Universe mendeteksi '$volumeLabel'. Gunakan SSD untuk menyimpan Film, Video, Peta Offline, ZIM, dan Model AI lokal melalui Android SAF?",
                color = UniverseColors.TextMuted
            )
        },
        confirmButton = {
            Button(onClick = onUseSsd) { Text("Gunakan SSD") }
        },
        dismissButton = {
            TextButton(onClick = onLater) { Text("Nanti") }
        }
    )
}

@Composable
fun PermissionRationaleDialog(
    scope: PermissionScope,
    onAllow: () -> Unit,
    onLater: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onLater,
        containerColor = UniverseColors.SurfaceElevated,
        title = { Text(scope.titleId, color = UniverseColors.TextPrimary) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(scope.rationaleId, color = UniverseColors.TextPrimary)
                Text(scope.deniedGuidanceId, style = MaterialTheme.typography.bodySmall, color = UniverseColors.TextMuted)
            }
        },
        confirmButton = {
            Button(onClick = onAllow) { Text("Izinkan") }
        },
        dismissButton = {
            TextButton(onClick = onLater) { Text("Nanti") }
        }
    )
}
