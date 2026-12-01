plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

android {
    namespace = "io.github.harissabtulibur.offlineuniverse"
    compileSdk = 35

    defaultConfig {
        applicationId = "io.github.harissabtulibur.offlineuniverse"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }

        // Target Samsung Galaxy Tab A9 (MediaTek Helio G99, 64-bit arm64-v8a)
        ndk {
            abiFilters += listOf("arm64-v8a")
        }
    }

    signingConfigs {
        create("release") {
            val keystorePath = System.getenv("ANDROID_KEYSTORE_PATH")
            if (!keystorePath.isNullOrBlank()) {
                storeFile = file(keystorePath)
                storePassword = System.getenv("ANDROID_KEYSTORE_PASSWORD")
                keyAlias = System.getenv("ANDROID_KEY_ALIAS")
                keyPassword = System.getenv("ANDROID_KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        debug {
            applicationIdSuffix = ""
            isMinifyEnabled = false
        }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            val keystorePath = System.getenv("ANDROID_KEYSTORE_PATH")
            if (!keystorePath.isNullOrBlank()) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }

    lint {
        abortOnError = true
        warningsAsErrors = false
    }
}

dependencies {
    implementation(project(":core:common"))
    implementation(project(":core:database"))
    implementation(project(":core:storage"))
    implementation(project(":core:network"))
    implementation(project(":core:permissions"))
    implementation(project(":core:update"))
    implementation(project(":core:diagnostics"))
    implementation(project(":core:ui"))

    implementation(project(":feature:home"))
    implementation(project(":feature:fileexplorer"))
    implementation(project(":feature:reader"))
    implementation(project(":feature:browser"))
    implementation(project(":feature:music"))
    implementation(project(":feature:video"))
    implementation(project(":feature:films"))
    implementation(project(":feature:maps"))
    implementation(project(":feature:connectivity"))
    implementation(project(":feature:signal"))
    implementation(project(":feature:knowledge"))
    implementation(project(":feature:ai"))
    implementation(project(":feature:language"))
    implementation(project(":feature:devicesupport"))
    implementation(project(":feature:system"))
    implementation(project(":feature:localserver"))
    implementation(project(":feature:guide"))
    implementation(project(":feature:radio"))

    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.navigation.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.compose.material.icons)

    testImplementation(libs.junit)
}
