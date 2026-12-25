package com.marcelosmats.agriinsight

import android.content.Context
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.net.NetworkRequest
import android.os.Handler
import android.os.Looper

/**
 * Observes device internet connectivity changes using ConnectivityManager.NetworkCallback
 * and notifies listeners on the main thread.
 */
class NetworkMonitor(
    context: Context,
    private val onConnectivityChanged: (isOnline: Boolean) -> Unit
) {
    private val mainHandler = Handler(Looper.getMainLooper())
    private val connectivityManager =
        context.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager

    @Volatile
    var isOnline: Boolean = checkCurrentConnectivity()
        private set

    private var registered = false

    private val networkCallback = object : ConnectivityManager.NetworkCallback() {
        override fun onAvailable(network: Network) {
            updateState()
        }

        override fun onLost(network: Network) {
            updateState()
        }

        override fun onCapabilitiesChanged(network: Network, networkCapabilities: NetworkCapabilities) {
            updateState()
        }
    }

    fun start() {
        if (registered) return
        val manager = connectivityManager ?: return
        val request = NetworkRequest.Builder()
            .addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
            .build()

        try {
            manager.registerNetworkCallback(request, networkCallback)
            registered = true
        } catch (_: Exception) {
            // Fall back to initial synchronous state
        }

        val current = checkCurrentConnectivity()
        isOnline = current
        mainHandler.post { onConnectivityChanged(current) }
    }

    fun stop() {
        if (!registered) return
        val manager = connectivityManager ?: return
        try {
            manager.unregisterNetworkCallback(networkCallback)
        } catch (_: Exception) {
            // Ignore if already unregistered
        } finally {
            registered = false
        }
    }

    private fun updateState() {
        val online = checkCurrentConnectivity()
        if (online != isOnline) {
            isOnline = online
            mainHandler.post { onConnectivityChanged(online) }
        }
    }

    private fun checkCurrentConnectivity(): Boolean {
        val manager = connectivityManager ?: return false
        val network = manager.activeNetwork ?: return false
        val capabilities = manager.getNetworkCapabilities(network) ?: return false
        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }
}
