import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val agriWebRoot = rootProject.layout.projectDirectory.dir("..")
val generatedAgriAssetsDir = layout.buildDirectory.dir("generated/agriAssets")

val keystoreProps = Properties().apply {
    val propsFile = rootProject.file("keystore.properties")
    if (propsFile.isFile) {
        propsFile.inputStream().use { load(it) }
    }
}

fun signingValue(key: String): String? {
    val fromProps = keystoreProps.getProperty(key)?.trim()
    if (!fromProps.isNullOrEmpty()) return fromProps
    val fromEnv = System.getenv(key)?.trim()
    return if (!fromEnv.isNullOrEmpty()) fromEnv else null
}

val releaseKeystorePath = signingValue("ANDROID_KEYSTORE_PATH")
val releaseKeystorePassword = signingValue("ANDROID_KEYSTORE_PASSWORD")
val releaseKeyAlias = signingValue("ANDROID_KEY_ALIAS")
val releaseKeyPassword = signingValue("ANDROID_KEY_PASSWORD")
val hasReleaseSigning = !releaseKeystorePath.isNullOrEmpty() &&
    !releaseKeystorePassword.isNullOrEmpty() &&
    !releaseKeyAlias.isNullOrEmpty() &&
    !releaseKeyPassword.isNullOrEmpty() &&
    file(releaseKeystorePath).isFile

val appVersionName = (project.findProperty("versionName") as? String)?.trim()?.takeIf { it.isNotEmpty() } ?: "2.0.0"
val appVersionCode = (project.findProperty("versionCode") as? String)?.trim()?.toIntOrNull() ?: 1

val syncWebAssets by tasks.registering {
    group = "agri"
    description = "Copia css/js da raiz e gera www/index.html com ativos vendor e camada Android locais."

    val indexFile = agriWebRoot.file("index.html")
    val cssDir = agriWebRoot.dir("css")
    val jsDir = agriWebRoot.dir("js")

    inputs.file(indexFile)
    inputs.dir(cssDir)
    inputs.dir(jsDir)
    outputs.dir(generatedAgriAssetsDir)

    doLast {
        val outRoot = generatedAgriAssetsDir.get().asFile
        val wwwDir = File(outRoot, "www")
        if (wwwDir.exists()) {
            wwwDir.deleteRecursively()
        }
        wwwDir.mkdirs()

        cssDir.asFile.copyRecursively(File(wwwDir, "css"), overwrite = true)
        jsDir.asFile.copyRecursively(File(wwwDir, "js"), overwrite = true)

        var html = indexFile.asFile.readText(Charsets.UTF_8)

        // Enable viewport-fit=cover for edge-to-edge safe-area support
        html = html.replace(
            Regex("""<meta\s+name="viewport"\s+content="[^"]*"\s*/?>""", RegexOption.IGNORE_CASE),
            """<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">"""
        )

        // Remove Google Fonts preconnect hints and external Roboto link
        html = html.replace(
            Regex("""<link[^>]*href="https://fonts\.g(?:oogleapis|static)\.com[^"]*"[^>]*>\s*""", RegexOption.IGNORE_CASE),
            ""
        )

        // Replace external Chart.js & plugins with bundled offline vendor assets
        val vendorReplacements = listOf(
            "https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js" to "../vendor/chart.umd.min.js",
            "https://cdn.jsdelivr.net/npm/chartjs-plugin-annotation@3.0.1/dist/chartjs-plugin-annotation.min.js" to "../vendor/chartjs-plugin-annotation.min.js",
            "https://cdn.jsdelivr.net/npm/hammerjs@2.0.8/hammer.min.js" to "../vendor/hammer.min.js",
            "https://cdn.jsdelivr.net/npm/chartjs-plugin-zoom@2.0.1/dist/chartjs-plugin-zoom.min.js" to "../vendor/chartjs-plugin-zoom.min.js"
        )
        for ((remoteUrl, localPath) in vendorReplacements) {
            check(html.contains(remoteUrl)) {
                "Esperada referencia CDN ausente em index.html: $remoteUrl"
            }
            html = html.replace(remoteUrl, localPath)
        }

        // Inject local Material Symbols Rounded stylesheet and Android CSS overrides
        val headInjection = """
    <link rel="stylesheet" href="../vendor/fonts/material-symbols.css">
    <link rel="stylesheet" href="../android/android-overrides.css">
</head>"""
        check(html.contains("</head>")) { "Tag </head> nao encontrada em index.html" }
        html = html.replaceFirst("</head>", headInjection)

        // Inject Android JS bridge right before closing body (after app scripts)
        val bodyInjection = """    <script src="../android/android-bridge.js"></script>
</body>"""
        check(html.contains("</body>")) { "Tag </body> nao encontrada em index.html" }
        html = html.replaceFirst("</body>", bodyInjection)

        // Guard against any leaked remote CDN/font URLs
        val forbiddenRefs = listOf("cdn.jsdelivr.net", "fonts.googleapis.com", "fonts.gstatic.com")
        for (forbidden in forbiddenRefs) {
            check(!html.contains(forbidden, ignoreCase = true)) {
                "Referencia externa proibida encontrada em www/index.html: $forbidden"
            }
        }

        File(wwwDir, "index.html").writeText(html, Charsets.UTF_8)
    }
}

android {
    namespace = "com.marcelosmats.agriinsight"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.marcelosmats.agriinsight"
        minSdk = 24
        targetSdk = 35
        versionCode = appVersionCode
        versionName = appVersionName

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildFeatures {
        buildConfig = true
    }

    if (hasReleaseSigning) {
        signingConfigs {
            create("release") {
                storeFile = file(releaseKeystorePath!!)
                storePassword = releaseKeystorePassword
                keyAlias = releaseKeyAlias
                keyPassword = releaseKeyPassword
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            if (hasReleaseSigning) {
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

    sourceSets {
        getByName("main") {
            assets.srcDir(generatedAgriAssetsDir)
        }
    }
}

tasks.named("preBuild").configure {
    dependsOn(syncWebAssets)
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("androidx.webkit:webkit:1.12.1")
    implementation("androidx.swiperefreshlayout:swiperefreshlayout:1.1.0")
    implementation("androidx.core:core-splashscreen:1.0.1")

    testImplementation("junit:junit:4.13.2")
}
