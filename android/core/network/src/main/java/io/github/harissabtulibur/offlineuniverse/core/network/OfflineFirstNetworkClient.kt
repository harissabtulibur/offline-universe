package io.github.harissabtulibur.offlineuniverse.core.network

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.OkHttpClient
import okhttp3.Request
import java.util.concurrent.TimeUnit

object OfflineFirstNetworkClient {
    val httpClient: OkHttpClient by lazy {
        OkHttpClient.Builder()
            .connectTimeout(12, TimeUnit.SECONDS)
            .readTimeout(25, TimeUnit.SECONDS)
            .build()
    }

    suspend fun fetchTextWithUserConsent(url: String, userAllowedOnline: Boolean): Result<String> =
        withContext(Dispatchers.IO) {
            if (!userAllowedOnline) {
                return@withContext Result.failure(IllegalStateException("Mode offline aktif: izin online diperlukan."))
            }
            runCatching {
                val request = Request.Builder()
                    .url(url)
                    .header("User-Agent", "OfflineUniverse/1.0.0 (Android; harissabtulibur)")
                    .build()
                httpClient.newCall(request).execute().use { response ->
                    if (!response.isSuccessful) error("HTTP ${response.code}")
                    response.body?.string().orEmpty()
                }
            }
        }
}
