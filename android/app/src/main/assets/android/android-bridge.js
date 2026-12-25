(function () {
    'use strict';

    window.__agriAndroidForceRefresh = false;
    var currentOfflineState = false;
    var nextLocationRequestId = 1;
    var pendingLocationRequests = new Map();

    function ensureOfflineBanner() {
        var existing = document.getElementById('android-offline-banner');
        if (existing) return existing;

        var main = document.querySelector('.main-content');
        if (!main) return null;

        var banner = document.createElement('div');
        banner.id = 'android-offline-banner';
        banner.className = 'hidden';
        banner.setAttribute('role', 'status');
        banner.setAttribute('aria-live', 'polite');

        var icon = document.createElement('span');
        icon.className = 'material-symbols-rounded';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = 'cloud_off';

        var text = document.createElement('span');
        text.textContent = 'Sem conexão com a internet — exibindo base agronômica local e dados em cache.';

        banner.appendChild(icon);
        banner.appendChild(text);

        var header = main.querySelector('.top-bar');
        if (header && header.parentNode === main) {
            main.insertBefore(banner, header);
        } else {
            main.insertBefore(banner, main.firstChild);
        }
        return banner;
    }

    function applyOfflineStateToDom(isOffline) {
        var banner = ensureOfflineBanner();
        if (!banner) return;
        if (isOffline) {
            banner.classList.remove('hidden');
        } else {
            banner.classList.add('hidden');
        }
    }

    function wrapFetchWeatherData() {
        if (typeof window.fetchWeatherData !== 'function' || window.fetchWeatherData.__agriAndroidWrapped) {
            return;
        }
        var originalFetchWeatherData = window.fetchWeatherData;
        var wrapped = function (lat, lon, plantingDateStr, options) {
            var nextOptions = options && typeof options === 'object' ? Object.assign({}, options) : {};
            if (window.__agriAndroidForceRefresh) {
                nextOptions.forceRefresh = true;
            }
            return originalFetchWeatherData.call(this, lat, lon, plantingDateStr, nextOptions);
        };
        wrapped.__agriAndroidWrapped = true;
        window.fetchWeatherData = wrapped;
    }

    function installNativeGeolocationBridge() {
        try {
            if (!window.AndroidNative || typeof window.AndroidNative.requestNativeLocation !== 'function') {
                return;
            }
            if (typeof Geolocation === 'undefined' || !Geolocation.prototype || typeof Geolocation.prototype.getCurrentPosition !== 'function') {
                return;
            }
            if (Geolocation.prototype.getCurrentPosition.__agriAndroidWrapped) {
                return;
            }

            var originalGetCurrentPosition = Geolocation.prototype.getCurrentPosition;
            var patched = function (successCallback, errorCallback, options) {
                if (window.AndroidNative && typeof window.AndroidNative.requestNativeLocation === 'function') {
                    var reqId = nextLocationRequestId++;
                    pendingLocationRequests.set(reqId, {
                        success: typeof successCallback === 'function' ? successCallback : null,
                        error: typeof errorCallback === 'function' ? errorCallback : null
                    });
                    try {
                        window.AndroidNative.requestNativeLocation(reqId);
                    } catch (err) {
                        pendingLocationRequests.delete(reqId);
                        if (typeof errorCallback === 'function') {
                            errorCallback({
                                code: 2,
                                message: err && err.message ? err.message : 'Falha ao solicitar localização nativa.'
                            });
                        }
                    }
                    return;
                }
                return originalGetCurrentPosition.call(this, successCallback, errorCallback, options);
            };
            patched.__agriAndroidWrapped = true;
            Geolocation.prototype.getCurrentPosition = patched;
        } catch (_) {
            // Keep browser geolocation fallback intact if prototype patching is disallowed
        }
    }

    function observeModalVisibility() {
        var modal = document.getElementById('location-modal');
        if (!modal) return;

        var notify = function () {
            var computed = window.getComputedStyle ? window.getComputedStyle(modal) : null;
            var isOpen = modal.style.display === 'flex' || (computed && computed.display !== 'none');
            if (window.AndroidNative && typeof window.AndroidNative.onModalVisibilityChanged === 'function') {
                try {
                    window.AndroidNative.onModalVisibilityChanged(Boolean(isOpen));
                } catch (_) {
                    // Ignore bridge teardown errors
                }
            }
        };

        notify();

        if (typeof MutationObserver !== 'undefined') {
            var observer = new MutationObserver(notify);
            observer.observe(modal, { attributes: true, attributeFilter: ['style', 'class'] });
        }
    }

    function finishRefresh() {
        window.__agriAndroidForceRefresh = false;
        if (window.AndroidNative && typeof window.AndroidNative.onRefreshFinished === 'function') {
            try {
                window.AndroidNative.onRefreshFinished();
            } catch (_) {
                // Ignore bridge teardown errors
            }
        }
    }

    window.AgriAndroid = {
        applyInsets: function (topPx, bottomPx, leftPx, rightPx) {
            var root = document.documentElement;
            if (!root || !root.style) return;
            var safe = function (val) {
                var num = Number(val);
                return Number.isFinite(num) && num > 0 ? num.toFixed(2) + 'px' : '0px';
            };
            root.style.setProperty('--android-inset-top', safe(topPx));
            root.style.setProperty('--android-inset-bottom', safe(bottomPx));
            root.style.setProperty('--android-inset-left', safe(leftPx));
            root.style.setProperty('--android-inset-right', safe(rightPx));
        },

        setOfflineState: function (isOffline) {
            currentOfflineState = Boolean(isOffline);
            applyOfflineStateToDom(currentOfflineState);
        },

        handleBackPress: function () {
            var chartPopup = document.getElementById('chart-detail-popup');
            if (chartPopup && !chartPopup.hidden) {
                if (typeof window.closeChartPopup === 'function') {
                    window.closeChartPopup();
                } else {
                    chartPopup.hidden = true;
                }
                return 'HANDLED';
            }

            var modal = document.getElementById('location-modal');
            if (modal && modal.style.display === 'flex') {
                var searchResults = document.getElementById('search-results');
                if (searchResults && searchResults.style.display !== 'none' && searchResults.children.length > 0) {
                    searchResults.style.display = 'none';
                    return 'HANDLED';
                }
                if (typeof window.closeLocationModal === 'function') {
                    window.closeLocationModal();
                } else {
                    modal.style.display = 'none';
                }
                return 'HANDLED';
            }

            var activeViewEl = document.querySelector('.view-section.active');
            var activeViewId = activeViewEl ? activeViewEl.id : '';
            if (activeViewId && activeViewId !== 'view-dashboard') {
                if (typeof window.switchView === 'function') {
                    window.switchView('dashboard');
                } else {
                    var dashTab = document.querySelector('.nav-item[data-view="dashboard"]');
                    if (dashTab && typeof dashTab.click === 'function') {
                        dashTab.click();
                    }
                }
                return 'HANDLED';
            }

            return 'EXIT';
        },

        refresh: function () {
            wrapFetchWeatherData();
            window.__agriAndroidForceRefresh = true;

            var tasks = [];
            try {
                if (typeof window.refreshDashboard === 'function') {
                    tasks.push(Promise.resolve(window.refreshDashboard()));
                }
                var cropsView = document.getElementById('view-crops');
                var isCropsActive = Boolean(cropsView && cropsView.classList.contains('active'));
                if (isCropsActive && typeof window.refreshMonitoredCropsView === 'function') {
                    tasks.push(Promise.resolve(window.refreshMonitoredCropsView()));
                }
            } catch (_) {
                finishRefresh();
                return;
            }

            if (tasks.length === 0) {
                finishRefresh();
                return;
            }

            Promise.allSettled(tasks).then(finishRefresh, finishRefresh);
        },

        onNativeLocation: function (requestId, lat, lon, accuracy) {
            var entry = pendingLocationRequests.get(requestId);
            if (!entry) return;
            pendingLocationRequests.delete(requestId);
            if (entry.success) {
                entry.success({
                    coords: {
                        latitude: Number(lat),
                        longitude: Number(lon),
                        accuracy: Number.isFinite(Number(accuracy)) ? Number(accuracy) : 50,
                        altitude: null,
                        altitudeAccuracy: null,
                        heading: null,
                        speed: null
                    },
                    timestamp: Date.now()
                });
            }
        },

        onNativeLocationError: function (requestId, code, message) {
            var entry = pendingLocationRequests.get(requestId);
            if (!entry) return;
            pendingLocationRequests.delete(requestId);
            if (entry.error) {
                entry.error({
                    code: Number.isFinite(Number(code)) ? Number(code) : 2,
                    message: message || 'Não foi possível obter a localização.',
                    PERMISSION_DENIED: 1,
                    POSITION_UNAVAILABLE: 2,
                    TIMEOUT: 3
                });
            }
        }
    };

    wrapFetchWeatherData();
    installNativeGeolocationBridge();

    document.addEventListener('DOMContentLoaded', function () {
        wrapFetchWeatherData();
        installNativeGeolocationBridge();
        ensureOfflineBanner();
        applyOfflineStateToDom(currentOfflineState);
        observeModalVisibility();
    });
})();
