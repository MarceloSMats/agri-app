package com.marcelosmats.agriinsight

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Build
import android.os.Bundle
import android.os.CancellationSignal
import android.os.Handler
import android.os.Looper
import androidx.core.content.ContextCompat

/**
 * Retrieves device coordinates using Android LocationManager (API 24–35)
 * without requiring Google Play Services.
 */
class LocationHelper(private val context: Context) {
    private val mainHandler = Handler(Looper.getMainLooper())
    private val locationManager =
        context.getSystemService(Context.LOCATION_SERVICE) as? LocationManager

    private var activeCancellation: CancellationSignal? = null
    private var activeListener: LocationListener? = null
    private var timeoutRunnable: Runnable? = null

    fun hasLocationPermission(): Boolean {
        val fine = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.ACCESS_FINE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED
        val coarse = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.ACCESS_COARSE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED
        return fine || coarse
    }

    @SuppressLint("MissingPermission")
    fun fetchCurrentLocation(
        onSuccess: (Location) -> Unit,
        onError: (code: Int, message: String) -> Unit
    ) {
        if (!hasLocationPermission()) {
            mainHandler.post {
                onError(CODE_PERMISSION_DENIED, context.getString(R.string.location_permission_denied))
            }
            return
        }

        val manager = locationManager
        if (manager == null) {
            mainHandler.post {
                onError(CODE_POSITION_UNAVAILABLE, context.getString(R.string.location_unavailable))
            }
            return
        }

        cancel()

        val providers = buildProviderPriority(manager)
        val fallbackBest = findBestLastKnownLocation(manager)

        if (providers.isEmpty()) {
            mainHandler.post {
                if (fallbackBest != null) {
                    onSuccess(fallbackBest)
                } else {
                    onError(CODE_POSITION_UNAVAILABLE, context.getString(R.string.location_unavailable))
                }
            }
            return
        }

        var completed = false
        val deliverSuccess: (Location) -> Unit = { loc ->
            mainHandler.post {
                if (!completed) {
                    completed = true
                    cancel()
                    onSuccess(loc)
                }
            }
        }
        val deliverFallbackOrError: (Int, String) -> Unit = { code, msg ->
            mainHandler.post {
                if (!completed) {
                    completed = true
                    cancel()
                    if (fallbackBest != null) {
                        onSuccess(fallbackBest)
                    } else {
                        onError(code, msg)
                    }
                }
            }
        }

        val timeout = Runnable {
            deliverFallbackOrError(CODE_TIMEOUT, context.getString(R.string.location_unavailable))
        }
        timeoutRunnable = timeout
        mainHandler.postDelayed(timeout, TIMEOUT_MS)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            val signal = CancellationSignal()
            activeCancellation = signal
            tryGetCurrentLocationApi30(
                manager = manager,
                providers = providers,
                index = 0,
                signal = signal,
                onSuccess = deliverSuccess,
                onExhausted = {
                    deliverFallbackOrError(
                        CODE_POSITION_UNAVAILABLE,
                        context.getString(R.string.location_unavailable)
                    )
                }
            )
        } else {
            val now = System.currentTimeMillis()
            if (fallbackBest != null && (now - fallbackBest.time) <= RECENT_LOCATION_MS) {
                deliverSuccess(fallbackBest)
                return
            }

            val listener = object : LocationListener {
                override fun onLocationChanged(location: Location) {
                    deliverSuccess(location)
                }

                @Deprecated("Deprecated in Android API 29")
                override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) = Unit
                override fun onProviderEnabled(provider: String) = Unit
                override fun onProviderDisabled(provider: String) = Unit
            }
            activeListener = listener

            try {
                @Suppress("DEPRECATION")
                manager.requestSingleUpdate(providers.first(), listener, Looper.getMainLooper())
            } catch (_: Exception) {
                deliverFallbackOrError(
                    CODE_POSITION_UNAVAILABLE,
                    context.getString(R.string.location_unavailable)
                )
            }
        }
    }

    @SuppressLint("MissingPermission")
    private fun tryGetCurrentLocationApi30(
        manager: LocationManager,
        providers: List<String>,
        index: Int,
        signal: CancellationSignal,
        onSuccess: (Location) -> Unit,
        onExhausted: () -> Unit
    ) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
            onExhausted()
            return
        }
        if (index >= providers.size) {
            onExhausted()
            return
        }
        val provider = providers[index]
        try {
            manager.getCurrentLocation(
                provider,
                signal,
                ContextCompat.getMainExecutor(context)
            ) { location ->
                if (signal.isCanceled) return@getCurrentLocation
                if (location != null) {
                    onSuccess(location)
                } else {
                    tryGetCurrentLocationApi30(manager, providers, index + 1, signal, onSuccess, onExhausted)
                }
            }
        } catch (_: Exception) {
            tryGetCurrentLocationApi30(manager, providers, index + 1, signal, onSuccess, onExhausted)
        }
    }

    private fun buildProviderPriority(manager: LocationManager): List<String> {
        val candidates = mutableListOf<String>()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            candidates.add(LocationManager.FUSED_PROVIDER)
        }
        candidates.add(LocationManager.GPS_PROVIDER)
        candidates.add(LocationManager.NETWORK_PROVIDER)

        return candidates.filter { provider ->
            try {
                manager.isProviderEnabled(provider)
            } catch (_: Exception) {
                false
            }
        }
    }

    @SuppressLint("MissingPermission")
    private fun findBestLastKnownLocation(manager: LocationManager): Location? {
        val providers = try {
            manager.getProviders(true)
        } catch (_: Exception) {
            emptyList()
        }

        var best: Location? = null
        for (provider in providers) {
            val loc = try {
                manager.getLastKnownLocation(provider)
            } catch (_: Exception) {
                null
            } ?: continue

            if (best == null ||
                (loc.time > best.time - RECENT_LOCATION_MS && loc.accuracy < best.accuracy) ||
                loc.time > best.time + RECENT_LOCATION_MS
            ) {
                best = loc
            }
        }
        return best
    }

    fun cancel() {
        timeoutRunnable?.let { mainHandler.removeCallbacks(it) }
        timeoutRunnable = null

        activeCancellation?.let {
            if (!it.isCanceled) it.cancel()
        }
        activeCancellation = null

        activeListener?.let { listener ->
            try {
                locationManager?.removeUpdates(listener)
            } catch (_: Exception) {
                // Ignore if already removed
            }
        }
        activeListener = null
    }

    companion object {
        const val CODE_PERMISSION_DENIED = 1
        const val CODE_POSITION_UNAVAILABLE = 2
        const val CODE_TIMEOUT = 3
        private const val TIMEOUT_MS = 8_000L
        private const val RECENT_LOCATION_MS = 10 * 60 * 1_000L
    }
}
