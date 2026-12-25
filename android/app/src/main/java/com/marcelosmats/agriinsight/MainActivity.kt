package com.marcelosmats.agriinsight

import android.Manifest
import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.webkit.GeolocationPermissions
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject

class MainActivity : AppCompatActivity() {

    private lateinit var swipeRefresh: SwipeRefreshLayout
    private lateinit var webView: WebView
    private lateinit var assetLoader: WebViewAssetLoader
    private lateinit var locationHelper: LocationHelper
    private lateinit var networkMonitor: NetworkMonitor

    private val mainHandler = Handler(Looper.getMainLooper())

    @Volatile
    private var isInitialPageLoaded = false

    @Volatile
    private var isModalOpen = false

    private var lastInsets = FloatArray(4) // top, bottom, left, right (CSS px)
    private var pendingGeoOrigin: String? = null
    private var pendingGeoCallback: GeolocationPermissions.Callback? = null
    private val pendingNativeLocationRequestIds = mutableListOf<Int>()

    private val splashTimeoutRunnable = Runnable {
        isInitialPageLoaded = true
    }

    private val refreshTimeoutRunnable = Runnable {
        if (::swipeRefresh.isInitialized && swipeRefresh.isRefreshing) {
            swipeRefresh.isRefreshing = false
        }
    }

    private val locationPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { results ->
        val granted = results[Manifest.permission.ACCESS_FINE_LOCATION] == true ||
            results[Manifest.permission.ACCESS_COARSE_LOCATION] == true

        val geoOrigin = pendingGeoOrigin
        val geoCallback = pendingGeoCallback
        pendingGeoOrigin = null
        pendingGeoCallback = null
        if (geoOrigin != null && geoCallback != null) {
            geoCallback.invoke(geoOrigin, granted, false)
        }

        val queuedIds = pendingNativeLocationRequestIds.toList()
        pendingNativeLocationRequestIds.clear()
        for (reqId in queuedIds) {
            if (granted) {
                resolveNativeLocation(reqId)
            } else {
                sendNativeLocationError(
                    reqId,
                    LocationHelper.CODE_PERMISSION_DENIED,
                    getString(R.string.location_permission_denied)
                )
            }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        val splashScreen = installSplashScreen()
        splashScreen.setKeepOnScreenCondition { !isInitialPageLoaded }
        mainHandler.postDelayed(splashTimeoutRunnable, SPLASH_TIMEOUT_MS)

        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        WindowInsetsControllerCompat(window, window.decorView).apply {
            isAppearanceLightStatusBars = true
            isAppearanceLightNavigationBars = true
        }

        swipeRefresh = findViewById(R.id.swipeRefresh)
        webView = findViewById(R.id.webView)
        locationHelper = LocationHelper(this)

        assetLoader = WebViewAssetLoader.Builder()
            .setDomain(UrlNavigationPolicy.APP_HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        configureSwipeRefresh()
        configureWebView()
        configureInsets()
        configureBackNavigation()

        networkMonitor = NetworkMonitor(this) { isOnline ->
            applyOfflineStateToWeb(isOnline)
        }
        networkMonitor.start()

        webView.loadUrl(UrlNavigationPolicy.APP_ENTRY_URL)
    }

    private fun configureSwipeRefresh() {
        swipeRefresh.setColorSchemeColors(ContextCompat.getColor(this, R.color.agri_primary))
        swipeRefresh.setProgressBackgroundColorSchemeColor(
            ContextCompat.getColor(this, R.color.agri_surface)
        )
        swipeRefresh.setOnChildScrollUpCallback { _, _ ->
            webView.scrollY > 0 || isModalOpen
        }
        swipeRefresh.setOnRefreshListener {
            mainHandler.removeCallbacks(refreshTimeoutRunnable)
            mainHandler.postDelayed(refreshTimeoutRunnable, REFRESH_TIMEOUT_MS)
            webView.evaluateJavascript("window.AgriAndroid?.refresh();", null)
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun configureWebView() {
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            setGeolocationEnabled(true)
            allowFileAccess = false
            allowContentAccess = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            mediaPlaybackRequiresUserGesture = true
            useWideViewPort = true
            loadWithOverviewMode = true
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            textZoom = 100
        }

        webView.addJavascriptInterface(AndroidBridge(), "AndroidNative")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val url = request.url?.toString()
                return when (UrlNavigationPolicy.classify(url)) {
                    NavigationAction.LOAD_IN_WEBVIEW -> false
                    NavigationAction.OPEN_EXTERNAL_BROWSER -> {
                        openExternalUrl(request.url)
                        true
                    }
                    NavigationAction.BLOCK -> true
                }
            }

            override fun onPageFinished(view: WebView, url: String?) {
                super.onPageFinished(view, url)
                isInitialPageLoaded = true
                mainHandler.removeCallbacks(splashTimeoutRunnable)
                injectInsetsToWeb()
                applyOfflineStateToWeb(networkMonitor.isOnline)
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onGeolocationPermissionsShowPrompt(
                origin: String,
                callback: GeolocationPermissions.Callback
            ) {
                if (locationHelper.hasLocationPermission()) {
                    callback.invoke(origin, true, false)
                } else {
                    pendingGeoOrigin = origin
                    pendingGeoCallback = callback
                    requestLocationPermissions()
                }
            }
        }
    }

    private fun configureInsets() {
        ViewCompat.setOnApplyWindowInsetsListener(swipeRefresh) { _, windowInsets ->
            val bars = windowInsets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            val density = resources.displayMetrics.density.takeIf { it > 0f } ?: 1f
            lastInsets = floatArrayOf(
                bars.top / density,
                bars.bottom / density,
                bars.left / density,
                bars.right / density
            )
            injectInsetsToWeb()
            windowInsets
        }
    }

    private fun configureBackNavigation() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (!isInitialPageLoaded) {
                    finish()
                    return
                }
                webView.evaluateJavascript(
                    "(window.AgriAndroid && typeof window.AgriAndroid.handleBackPress === 'function') ? window.AgriAndroid.handleBackPress() : 'EXIT'"
                ) { result ->
                    if (result != "\"HANDLED\"") {
                        finish()
                    }
                }
            }
        })
    }

    private fun injectInsetsToWeb() {
        if (!::webView.isInitialized) return
        val top = lastInsets[0]
        val bottom = lastInsets[1]
        val left = lastInsets[2]
        val right = lastInsets[3]
        webView.evaluateJavascript(
            "window.AgriAndroid?.applyInsets($top, $bottom, $left, $right);",
            null
        )
    }

    private fun applyOfflineStateToWeb(isOnline: Boolean) {
        if (!::webView.isInitialized || !isInitialPageLoaded) return
        val isOffline = !isOnline
        webView.evaluateJavascript("window.AgriAndroid?.setOfflineState($isOffline);", null)
    }

    private fun requestLocationPermissions() {
        locationPermissionLauncher.launch(
            arrayOf(
                Manifest.permission.ACCESS_FINE_LOCATION,
                Manifest.permission.ACCESS_COARSE_LOCATION
            )
        )
    }

    private fun resolveNativeLocation(requestId: Int) {
        locationHelper.fetchCurrentLocation(
            onSuccess = { location ->
                val lat = location.latitude
                val lon = location.longitude
                val accuracy = location.accuracy
                webView.evaluateJavascript(
                    "window.AgriAndroid?.onNativeLocation($requestId, $lat, $lon, $accuracy);",
                    null
                )
            },
            onError = { code, message ->
                sendNativeLocationError(requestId, code, message)
            }
        )
    }

    private fun sendNativeLocationError(requestId: Int, code: Int, message: String) {
        val quotedMessage = JSONObject.quote(message)
        webView.evaluateJavascript(
            "window.AgriAndroid?.onNativeLocationError($requestId, $code, $quotedMessage);",
            null
        )
    }

    private fun openExternalUrl(uri: Uri?) {
        if (uri == null) return
        try {
            startActivity(Intent(Intent.ACTION_VIEW, uri))
        } catch (_: ActivityNotFoundException) {
            Toast.makeText(this, R.string.open_external_error, Toast.LENGTH_SHORT).show()
        }
    }

    override fun onDestroy() {
        mainHandler.removeCallbacks(splashTimeoutRunnable)
        mainHandler.removeCallbacks(refreshTimeoutRunnable)
        if (::networkMonitor.isInitialized) {
            networkMonitor.stop()
        }
        if (::locationHelper.isInitialized) {
            locationHelper.cancel()
        }
        if (::webView.isInitialized) {
            webView.removeJavascriptInterface("AndroidNative")
            webView.stopLoading()
            (webView.parent as? android.view.ViewGroup)?.removeView(webView)
            webView.destroy()
        }
        super.onDestroy()
    }

    private inner class AndroidBridge {
        @JavascriptInterface
        fun onModalVisibilityChanged(open: Boolean) {
            isModalOpen = open
        }

        @JavascriptInterface
        fun onRefreshFinished() {
            mainHandler.post {
                mainHandler.removeCallbacks(refreshTimeoutRunnable)
                if (::swipeRefresh.isInitialized) {
                    swipeRefresh.isRefreshing = false
                }
            }
        }

        @JavascriptInterface
        fun requestNativeLocation(requestId: Int) {
            mainHandler.post {
                if (locationHelper.hasLocationPermission()) {
                    resolveNativeLocation(requestId)
                } else {
                    pendingNativeLocationRequestIds.add(requestId)
                    requestLocationPermissions()
                }
            }
        }
    }

    companion object {
        private const val SPLASH_TIMEOUT_MS = 2_000L
        private const val REFRESH_TIMEOUT_MS = 12_000L
    }
}
