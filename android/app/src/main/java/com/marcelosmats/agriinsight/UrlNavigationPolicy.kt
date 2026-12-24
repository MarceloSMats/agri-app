package com.marcelosmats.agriinsight

import java.net.URI

enum class NavigationAction {
    LOAD_IN_WEBVIEW,
    OPEN_EXTERNAL_BROWSER,
    BLOCK
}

/**
 * Pure JVM navigation policy used by WebViewClient.shouldOverrideUrlLoading.
 * Keeps local bundled assets strictly inside the HTTPS WebViewAssetLoader origin
 * and opens external HTTP/HTTPS links in the user's default browser.
 */
object UrlNavigationPolicy {
    const val APP_HOST = "appassets.androidplatform.net"
    const val APP_ENTRY_URL = "https://$APP_HOST/assets/www/index.html"

    fun classify(uriString: String?): NavigationAction {
        if (uriString.isNullOrBlank()) return NavigationAction.BLOCK

        val uri = try {
            URI(uriString.trim()).normalize()
        } catch (_: Exception) {
            return NavigationAction.BLOCK
        }

        val scheme = uri.scheme?.lowercase() ?: return NavigationAction.BLOCK
        val host = uri.host?.lowercase()

        if (scheme == "https" && host == APP_HOST) {
            val path = uri.path ?: ""
            return if (path.startsWith("/assets/")) {
                NavigationAction.LOAD_IN_WEBVIEW
            } else {
                NavigationAction.BLOCK
            }
        }

        if ((scheme == "https" || scheme == "http") && !host.isNullOrBlank()) {
            return NavigationAction.OPEN_EXTERNAL_BROWSER
        }

        return NavigationAction.BLOCK
    }
}
