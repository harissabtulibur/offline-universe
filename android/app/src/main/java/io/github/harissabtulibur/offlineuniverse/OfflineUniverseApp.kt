package io.github.harissabtulibur.offlineuniverse

import android.app.Application
import io.github.harissabtulibur.offlineuniverse.core.database.OfflineUniverseDatabase

class OfflineUniverseApp : Application() {
    val database: OfflineUniverseDatabase by lazy {
        OfflineUniverseDatabase.getInstance(this)
    }
}
