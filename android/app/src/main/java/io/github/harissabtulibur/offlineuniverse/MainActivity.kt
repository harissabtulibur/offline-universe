package io.github.harissabtulibur.offlineuniverse

import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.lifecycleScope
import io.github.harissabtulibur.offlineuniverse.core.common.ModuleRoute
import io.github.harissabtulibur.offlineuniverse.core.common.PerformanceMode
import io.github.harissabtulibur.offlineuniverse.core.database.FilmMetadataEntity
import io.github.harissabtulibur.offlineuniverse.core.database.FlashcardEntity
import io.github.harissabtulibur.offlineuniverse.core.database.IndexedFileEntity
import io.github.harissabtulibur.offlineuniverse.core.database.VideoItemEntity
import io.github.harissabtulibur.offlineuniverse.core.database.WebArchiveEntity
import io.github.harissabtulibur.offlineuniverse.core.diagnostics.CacheManager
import io.github.harissabtulibur.offlineuniverse.core.diagnostics.DiagnosticStatusSummary
import io.github.harissabtulibur.offlineuniverse.core.diagnostics.MemoryMonitor
import io.github.harissabtulibur.offlineuniverse.core.permissions.PermissionScope
import io.github.harissabtulibur.offlineuniverse.core.storage.SsdDetectionManager
import io.github.harissabtulibur.offlineuniverse.core.ui.*
import io.github.harissabtulibur.offlineuniverse.feature.ai.OfflineAiStudioScreen
import io.github.harissabtulibur.offlineuniverse.feature.browser.BrowserArchiveScreen
import io.github.harissabtulibur.offlineuniverse.feature.connectivity.ConnectivityLabScreen
import io.github.harissabtulibur.offlineuniverse.feature.connectivity.DiscoveredSignalItem
import io.github.harissabtulibur.offlineuniverse.feature.devicesupport.DeviceSupportScreen
import io.github.harissabtulibur.offlineuniverse.feature.fileexplorer.FileExplorerScreen
import io.github.harissabtulibur.offlineuniverse.feature.films.FilmLibraryScreen
import io.github.harissabtulibur.offlineuniverse.feature.guide.GuideScreen
import io.github.harissabtulibur.offlineuniverse.feature.home.HomeScreen
import io.github.harissabtulibur.offlineuniverse.feature.knowledge.KnowledgeCenterScreen
import io.github.harissabtulibur.offlineuniverse.feature.language.LanguageLabScreen
import io.github.harissabtulibur.offlineuniverse.feature.language.Sm2Scheduler
import io.github.harissabtulibur.offlineuniverse.feature.localserver.LocalServerScreen
import io.github.harissabtulibur.offlineuniverse.feature.maps.OfflineMapsScreen
import io.github.harissabtulibur.offlineuniverse.feature.music.AudioTrackItem
import io.github.harissabtulibur.offlineuniverse.feature.music.MusicLabScreen
import io.github.harissabtulibur.offlineuniverse.feature.radio.RadioComingSoonScreen
import io.github.harissabtulibur.offlineuniverse.feature.reader.UniversalReaderScreen
import io.github.harissabtulibur.offlineuniverse.feature.signal.SignalLocatorScreen
import io.github.harissabtulibur.offlineuniverse.feature.system.SystemPerformanceScreen
import io.github.harissabtulibur.offlineuniverse.feature.video.VideoLibraryScreen
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val app = application as OfflineUniverseApp
        val db = app.database
        val ssdManager = SsdDetectionManager(this)

        setContent {
            OfflineUniverseTheme {
                var activeRoute by remember { mutableStateOf(ModuleRoute.HOME) }
                var guideTarget by remember { mutableStateOf<ModuleRoute?>(null) }
                var permissionPrompt by remember { mutableStateOf<PermissionScope?>(null) }
                var performanceMode by remember { mutableStateOf(PerformanceMode.BALANCED) }
                var activeAiModelId by remember { mutableStateOf<String?>(null) }
                var serverRunning by remember { mutableStateOf(false) }

                val detectedVolumes = remember { ssdManager.inspectRemovableVolumes() }
                var showSsdPrompt by remember { mutableStateOf(detectedVolumes.any { it.isMounted }) }

                val safLauncher = rememberLauncherForActivityResult(
                    contract = ActivityResultContracts.OpenDocumentTree()
                ) { uri ->
                    if (uri != null) {
                        ssdManager.persistSafTreePermission(uri)
                        ssdManager.initializeDirectoryStructure(uri)
                    }
                }

                val films by db.filmDao().observeAllFilms().collectAsState(initial = emptyList())
                val videos by db.videoDao().observeAllVideos().collectAsState(initial = emptyList())
                val archives by db.webArchiveDao().observeAll().collectAsState(initial = emptyList())
                val totalArchiveBytes by db.webArchiveDao().observeTotalArchiveBytes().collectAsState(initial = 0L)
                val flashcards by db.flashcardDao().observeAll().collectAsState(initial = emptyList())
                val internalFiles by db.indexedFileDao().observeByStorage("INTERNAL").collectAsState(initial = emptyList())
                val ssdFiles by db.indexedFileDao().observeByStorage("EXTERNAL_SSD").collectAsState(initial = emptyList())
                val allFiles = remember(internalFiles, ssdFiles) { internalFiles + ssdFiles }

                val ramSnapshot = remember(activeRoute) { MemoryMonitor.readRamSnapshot(this@MainActivity) }
                val diagnostics = remember(ramSnapshot, allFiles.size) {
                    DiagnosticStatusSummary(
                        buildVersion = "${BuildConfig.VERSION_NAME} (${BuildConfig.VERSION_CODE})",
                        databaseStatus = "Room SQLite Aktif · Schema v2",
                        indexedFileCount = allFiles.size,
                        ramSnapshot = ramSnapshot,
                        cacheBytes = CacheManager.calculateDirectoryBytes(cacheDir),
                        lastErrorSummary = null
                    )
                }

                Row(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(UniverseColors.DeepSpace)
                ) {
                    // Tablet Sidebar Navigation
                    Surface(
                        modifier = Modifier.width(248.dp).fillMaxHeight(),
                        color = UniverseColors.SurfaceDark
                    ) {
                        LazyColumn(
                            modifier = Modifier.padding(12.dp),
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            item {
                                Text(
                                    "Offline Universe",
                                    style = MaterialTheme.typography.titleLarge,
                                    fontWeight = FontWeight.Bold,
                                    color = UniverseColors.CyanAccent,
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 12.dp)
                                )
                            }
                            items(ModuleRoute.entries) { route ->
                                val selected = activeRoute == route && guideTarget == null
                                val isComingSoon = route == ModuleRoute.RADIO
                                Surface(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clickable(enabled = !isComingSoon) {
                                            guideTarget = null
                                            activeRoute = route
                                        },
                                    color = if (selected) UniverseColors.SurfaceElevated else UniverseColors.SurfaceDark,
                                    shape = MaterialTheme.shapes.small
                                ) {
                                    Text(
                                        text = route.titleId,
                                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp),
                                        color = when {
                                            isComingSoon -> UniverseColors.TextMuted
                                            selected -> UniverseColors.CyanAccent
                                            else -> UniverseColors.TextPrimary
                                        },
                                        style = MaterialTheme.typography.bodyMedium
                                    )
                                }
                            }
                        }
                    }

                    // Active Module Viewport
                    Box(modifier = Modifier.weight(1f).fillMaxHeight()) {
                        val currentGuide = guideTarget
                        if (currentGuide != null) {
                            GuideScreen(
                                selectedRoute = currentGuide,
                                onOpenGuide = { guideTarget = null }
                            )
                        } else {
                            when (activeRoute) {
                                ModuleRoute.HOME -> HomeScreen(
                                    ramSnapshot = ramSnapshot,
                                    ssdConnected = detectedVolumes.any { it.isMounted },
                                    indexedFileCount = allFiles.size,
                                    onNavigate = { activeRoute = it },
                                    onOpenGuide = { guideTarget = ModuleRoute.HOME }
                                )
                                ModuleRoute.FILE_EXPLORER -> FileExplorerScreen(
                                    files = allFiles,
                                    onPickSafFolder = { safLauncher.launch(null) },
                                    onIncrementalScan = {
                                        lifecycleScope.launch {
                                            db.indexedFileDao().upsertAll(
                                                listOf(
                                                    IndexedFileEntity(
                                                        uri = "content://internal/Documents/readme.txt",
                                                        name = "readme.txt",
                                                        relativePath = "Offline Universe/Documents/readme.txt",
                                                        extension = "txt",
                                                        sizeBytes = 2048L,
                                                        modifiedEpochMs = System.currentTimeMillis(),
                                                        storageType = "INTERNAL"
                                                    )
                                                )
                                            )
                                        }
                                    },
                                    onDeleteWithConfirm = { },
                                    onOpenGuide = { guideTarget = ModuleRoute.FILE_EXPLORER }
                                )
                                ModuleRoute.READER -> UniversalReaderScreen(
                                    onOpenGuide = { guideTarget = ModuleRoute.READER }
                                )
                                ModuleRoute.BROWSER -> BrowserArchiveScreen(
                                    archives = archives,
                                    totalArchiveBytes = totalArchiveBytes,
                                    onRequestGrab = { url, _, depth ->
                                        permissionPrompt = PermissionScope.ONLINE_TEMPORARY
                                        lifecycleScope.launch {
                                            db.webArchiveDao().upsert(
                                                WebArchiveEntity(
                                                    url = url,
                                                    title = url.removePrefix("https://"),
                                                    category = "Reference",
                                                    localIndexPath = "Website_Archive/index.html",
                                                    sizeBytes = 512_000L,
                                                    crawlDepth = depth,
                                                    status = "QUEUED"
                                                )
                                            )
                                        }
                                    },
                                    onOpenGuide = { guideTarget = ModuleRoute.BROWSER }
                                )
                                ModuleRoute.MUSIC -> MusicLabScreen(
                                    tracks = emptyList<AudioTrackItem>(),
                                    onPlayTrack = { },
                                    onOpenGuide = { guideTarget = ModuleRoute.MUSIC }
                                )
                                ModuleRoute.VIDEO -> VideoLibraryScreen(
                                    videos = videos,
                                    onPlayVideo = { _, _ -> },
                                    onToggleWatchLater = { item: VideoItemEntity ->
                                        lifecycleScope.launch {
                                            db.videoDao().upsert(item.copy(watchLater = !item.watchLater))
                                        }
                                    },
                                    onEnterPip = {
                                        enterPictureInPictureMode(
                                            android.app.PictureInPictureParams.Builder().build()
                                        )
                                    },
                                    onOpenGuide = { guideTarget = ModuleRoute.VIDEO }
                                )
                                ModuleRoute.FILMS -> FilmLibraryScreen(
                                    films = films,
                                    onSaveMetadata = { updated: FilmMetadataEntity ->
                                        lifecycleScope.launch { db.filmDao().upsert(updated) }
                                    },
                                    onRequestPosterSearch = { _, _ ->
                                        permissionPrompt = PermissionScope.ONLINE_TEMPORARY
                                    },
                                    onCleanupUnusedPosters = { },
                                    onOpenGuide = { guideTarget = ModuleRoute.FILMS }
                                )
                                ModuleRoute.MAPS -> OfflineMapsScreen(
                                    onDownloadRegion = { _, _, _ -> permissionPrompt = PermissionScope.ONLINE_TEMPORARY },
                                    onOpenGuide = { guideTarget = ModuleRoute.MAPS }
                                )
                                ModuleRoute.CONNECTIVITY -> ConnectivityLabScreen(
                                    signals = emptyList<DiscoveredSignalItem>(),
                                    onTriggerWifiScan = { permissionPrompt = PermissionScope.WIFI_LOCATION },
                                    onTriggerBleScan = { permissionPrompt = PermissionScope.BLUETOOTH_BLE },
                                    onExportCsv = { },
                                    onOpenGuide = { guideTarget = ModuleRoute.CONNECTIVITY }
                                )
                                ModuleRoute.SIGNAL -> SignalLocatorScreen(
                                    onStartStationaryScan = { permissionPrompt = PermissionScope.WIFI_LOCATION },
                                    onOpenGuide = { guideTarget = ModuleRoute.SIGNAL }
                                )
                                ModuleRoute.KNOWLEDGE -> KnowledgeCenterScreen(
                                    onOpenZimFile = { safLauncher.launch(null) },
                                    onExplainWithLocalAi = { activeRoute = ModuleRoute.AI },
                                    onOpenGuide = { guideTarget = ModuleRoute.KNOWLEDGE }
                                )
                                ModuleRoute.AI -> OfflineAiStudioScreen(
                                    activeModelId = activeAiModelId,
                                    onSelectSingleModel = { activeAiModelId = it.id },
                                    onUnloadModel = { activeAiModelId = null },
                                    onOpenGuide = { guideTarget = ModuleRoute.AI }
                                )
                                ModuleRoute.LANGUAGE -> LanguageLabScreen(
                                    dueCards = flashcards,
                                    onReviewCard = { card: FlashcardEntity, q: Int ->
                                        lifecycleScope.launch {
                                            db.flashcardDao().upsertAll(listOf(Sm2Scheduler.review(card, q)))
                                        }
                                    },
                                    onOpenGuide = { guideTarget = ModuleRoute.LANGUAGE }
                                )
                                ModuleRoute.DEVICE_SUPPORT -> DeviceSupportScreen(
                                    volumes = detectedVolumes,
                                    usbOtgSupported = packageManager.hasSystemFeature(PackageManager.FEATURE_USB_HOST),
                                    onRescanHardware = { },
                                    onOpenGuide = { guideTarget = ModuleRoute.DEVICE_SUPPORT }
                                )
                                ModuleRoute.SYSTEM -> SystemPerformanceScreen(
                                    diagnostics = diagnostics,
                                    performanceMode = performanceMode,
                                    onChangeMode = { performanceMode = it },
                                    onClearCache = {
                                        CacheManager.pruneOldestFilesToLimit(
                                            cacheDir,
                                            performanceMode.maxCacheMb * 1024L * 1024L
                                        )
                                    },
                                    onCheckUpdate = { permissionPrompt = PermissionScope.ONLINE_TEMPORARY },
                                    onOpenGuide = { guideTarget = ModuleRoute.SYSTEM }
                                )
                                ModuleRoute.LOCAL_SERVER -> LocalServerScreen(
                                    serverRunning = serverRunning,
                                    lanAddress = "http://192.168.43.1:8080",
                                    pinCode = "4829",
                                    onToggleServer = { serverRunning = !serverRunning },
                                    onOpenGuide = { guideTarget = ModuleRoute.LOCAL_SERVER }
                                )
                                ModuleRoute.GUIDE -> GuideScreen(
                                    selectedRoute = ModuleRoute.HOME,
                                    onOpenGuide = { guideTarget = null }
                                )
                                ModuleRoute.RADIO -> RadioComingSoonScreen()
                            }
                        }
                    }
                }

                if (showSsdPrompt) {
                    val label = detectedVolumes.firstOrNull { it.isMounted }?.label ?: "SSD Eksternal"
                    SsdDetectionDialog(
                        volumeLabel = label,
                        onUseSsd = {
                            showSsdPrompt = false
                            safLauncher.launch(null)
                        },
                        onLater = { showSsdPrompt = false }
                    )
                }

                permissionPrompt?.let { scope ->
                    PermissionRationaleDialog(
                        scope = scope,
                        onAllow = { permissionPrompt = null },
                        onLater = { permissionPrompt = null }
                    )
                }
            }
        }
    }
}
