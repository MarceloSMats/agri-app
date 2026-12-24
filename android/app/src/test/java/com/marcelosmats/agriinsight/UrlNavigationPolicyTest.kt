package com.marcelosmats.agriinsight

import org.junit.Assert.assertEquals
import org.junit.Test

class UrlNavigationPolicyTest {

    @Test
    fun allowsBundledAppAssetsInWebView() {
        assertEquals(
            NavigationAction.LOAD_IN_WEBVIEW,
            UrlNavigationPolicy.classify(UrlNavigationPolicy.APP_ENTRY_URL)
        )
        assertEquals(
            NavigationAction.LOAD_IN_WEBVIEW,
            UrlNavigationPolicy.classify("https://appassets.androidplatform.net/assets/vendor/chart.umd.min.js")
        )
        assertEquals(
            NavigationAction.LOAD_IN_WEBVIEW,
            UrlNavigationPolicy.classify("https://appassets.androidplatform.net/assets/www/css/styles.css")
        )
    }

    @Test
    fun opensExternalHttpAndHttpsLinksInBrowser() {
        assertEquals(
            NavigationAction.OPEN_EXTERNAL_BROWSER,
            UrlNavigationPolicy.classify("https://open-meteo.com/")
        )
        assertEquals(
            NavigationAction.OPEN_EXTERNAL_BROWSER,
            UrlNavigationPolicy.classify("https://github.com/MarceloSMats/agri-app")
        )
        assertEquals(
            NavigationAction.OPEN_EXTERNAL_BROWSER,
            UrlNavigationPolicy.classify("http://example.com/info")
        )
    }

    @Test
    fun blocksUnsafeSchemesTraversalAndUnknownAppPaths() {
        assertEquals(
            NavigationAction.BLOCK,
            UrlNavigationPolicy.classify("file:///etc/passwd")
        )
        assertEquals(
            NavigationAction.BLOCK,
            UrlNavigationPolicy.classify("javascript:alert(1)")
        )
        assertEquals(
            NavigationAction.BLOCK,
            UrlNavigationPolicy.classify("intent://scan/#Intent;scheme=zxing;end")
        )
        assertEquals(
            NavigationAction.BLOCK,
            UrlNavigationPolicy.classify("content://com.android.contacts/contacts")
        )
        assertEquals(
            NavigationAction.BLOCK,
            UrlNavigationPolicy.classify("https://appassets.androidplatform.net/other/index.html")
        )
        assertEquals(
            NavigationAction.BLOCK,
            UrlNavigationPolicy.classify("https://appassets.androidplatform.net/assets/../other/secret")
        )
        assertEquals(
            NavigationAction.BLOCK,
            UrlNavigationPolicy.classify(null)
        )
        assertEquals(
            NavigationAction.BLOCK,
            UrlNavigationPolicy.classify("   ")
        )
    }
}
