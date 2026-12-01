package io.github.harissabtulibur.offlineuniverse.core.update

import android.content.Context
import android.content.Intent
import androidx.core.content.FileProvider
import io.github.harissabtulibur.offlineuniverse.core.network.OfflineFirstNetworkClient
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import okhttp3.Request
import java.io.File
import java.security.MessageDigest

data class SemanticVersion(val major: Int, val minor: Int, val patch: Int) : Comparable<SemanticVersion> {
    override fun compareTo(other: SemanticVersion): Int =
        compareValuesBy(this, other, { it.major }, { it.minor }, { it.patch })

    override fun toString(): String = "$major.$minor.$patch"

    companion object {
        fun parse(raw: String): SemanticVersion? {
            val cleaned = raw.trim().removePrefix("v").substringBefore("-")
            val parts = cleaned.split(".")
            if (parts.size != 3) return null
            val maj = parts[0].toIntOrNull() ?: return null
            val min = parts[1].toIntOrNull() ?: return null
            val pat = parts[2].toIntOrNull() ?: return null
            return SemanticVersion(maj, min, pat)
        }
    }
}

data class GitHubReleaseInfo(
    val version: SemanticVersion,
    val tagName: String,
    val changelog: String,
    val apkDownloadUrl: String,
    val apkSizeBytes: Long,
    val expectedSha256: String?
)

object ApkVerifier {
    fun sha256Hex(bytes: ByteArray): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(bytes)
        return digest.joinToString("") { "%02x".format(it) }
    }

    fun verifyFileSha256(file: File, expectedHex: String): Boolean {
        if (!file.exists()) return false
        val md = MessageDigest.getInstance("SHA-256")
        file.inputStream().use { input ->
            val buf = ByteArray(8192)
            while (true) {
                val read = input.read(buf)
                if (read <= 0) break
                md.update(buf, 0, read)
            }
        }
        val actual = md.digest().joinToString("") { "%02x".format(it) }
        return actual.equals(expectedHex.trim().substringBefore(" "), ignoreCase = true)
    }
}

class GitHubUpdateManager(
    private val context: Context,
    private val owner: String = "harissabtulibur",
    private val repo: String = "offline-universe"
) {
    private val json = Json { ignoreUnknownKeys = true }

    suspend fun checkLatestRelease(
        currentVersionName: String,
        userAllowedOnline: Boolean
    ): Result<GitHubReleaseInfo?> = withContext(Dispatchers.IO) {
        val current = SemanticVersion.parse(currentVersionName)
            ?: return@withContext Result.failure(IllegalArgumentException("Versi tidak valid: $currentVersionName"))

        val apiUrl = "https://api.github.com/repos/$owner/$repo/releases/latest"
        val textResult = OfflineFirstNetworkClient.fetchTextWithUserConsent(apiUrl, userAllowedOnline)
        textResult.mapCatching { body ->
            val root = json.parseToJsonElement(body).jsonObject
            val tag = root["tag_name"]?.jsonPrimitive?.content ?: return@mapCatching null
            val remote = SemanticVersion.parse(tag) ?: return@mapCatching null
            if (remote <= current) return@mapCatching null

            val assets = root["assets"]?.jsonArray.orEmpty()
            val apkAsset = assets.firstOrNull {
                val name = it.jsonObject["name"]?.jsonPrimitive?.content.orEmpty()
                name.startsWith("Offline-Universe-v") && name.endsWith(".apk")
            }?.jsonObject ?: return@mapCatching null

            val shaAsset = assets.firstOrNull {
                it.jsonObject["name"]?.jsonPrimitive?.content.orEmpty().endsWith("-sha256.txt")
            }?.jsonObject

            val expectedSha = shaAsset?.get("browser_download_url")?.jsonPrimitive?.content?.let { shaUrl ->
                OfflineFirstNetworkClient.fetchTextWithUserConsent(shaUrl, true).getOrNull()
                    ?.trim()
                    ?.substringBefore(" ")
            }

            GitHubReleaseInfo(
                version = remote,
                tagName = tag,
                changelog = root["body"]?.jsonPrimitive?.content.orEmpty(),
                apkDownloadUrl = apkAsset["browser_download_url"]?.jsonPrimitive?.content.orEmpty(),
                apkSizeBytes = apkAsset["size"]?.jsonPrimitive?.content?.toLongOrNull() ?: 0L,
                expectedSha256 = expectedSha
            )
        }
    }

    suspend fun downloadAndVerifyApk(
        release: GitHubReleaseInfo,
        userAllowedOnline: Boolean
    ): Result<File> = withContext(Dispatchers.IO) {
        if (!userAllowedOnline) {
            return@withContext Result.failure(IllegalStateException("Izin unduh online diperlukan."))
        }
        runCatching {
            val updatesDir = File(context.cacheDir, "updates").apply { mkdirs() }
            val outFile = File(updatesDir, "Offline-Universe-v${release.version}.apk")
            val request = Request.Builder().url(release.apkDownloadUrl).build()
            OfflineFirstNetworkClient.httpClient.newCall(request).execute().use { resp ->
                if (!resp.isSuccessful) error("Gagal unduh APK: HTTP ${resp.code}")
                val body = resp.body ?: error("Body kosong")
                outFile.outputStream().use { out ->
                    body.byteStream().copyTo(out)
                }
            }
            if (release.apkSizeBytes > 0 && outFile.length() != release.apkSizeBytes) {
                outFile.delete()
                error("Ukuran APK tidak cocok.")
            }
            val expectedSha = release.expectedSha256
            if (!expectedSha.isNullOrBlank() && !ApkVerifier.verifyFileSha256(outFile, expectedSha)) {
                outFile.delete()
                error("Verifikasi SHA-256 APK gagal.")
            }
            val archiveInfo = context.packageManager.getPackageArchiveInfo(outFile.absolutePath, 0)
            if (archiveInfo?.packageName != context.packageName) {
                outFile.delete()
                error("Application ID APK tidak sesuai (${archiveInfo?.packageName}).")
            }
            outFile
        }
    }

    fun launchSystemPackageInstaller(apkFile: File): Intent {
        val uri = FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", apkFile)
        return Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(uri, "application/vnd.android.package-archive")
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
        }
    }
}
