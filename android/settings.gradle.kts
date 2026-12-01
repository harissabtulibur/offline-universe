pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "OfflineUniverse"

include(":app")
include(":core:common")
include(":core:database")
include(":core:storage")
include(":core:network")
include(":core:permissions")
include(":core:update")
include(":core:diagnostics")
include(":core:ui")

include(":feature:home")
include(":feature:fileexplorer")
include(":feature:reader")
include(":feature:browser")
include(":feature:music")
include(":feature:video")
include(":feature:films")
include(":feature:maps")
include(":feature:connectivity")
include(":feature:signal")
include(":feature:knowledge")
include(":feature:ai")
include(":feature:language")
include(":feature:devicesupport")
include(":feature:system")
include(":feature:localserver")
include(":feature:guide")
include(":feature:radio")
