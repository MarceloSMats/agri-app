/**
 * Main Application Logic - AgriInsight
 */

let appState = null;
let weatherChart = null;
let lastDashboardWeatherData = null;
let currentChartTimeline = [];
let currentChartRange = 'season';
let dashboardAbortController = null;
let monitoredAbortController = null;
let searchAbortController = null;
let modalMode = 'consult'; // 'consult' | 'add'
let modalBaseLocation = null;
let pendingAdmin1 = '';
let pendingLocationName = '';

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function announceStatus(message) {
    if (!message) return;
    if (typeof document.ariaNotify === 'function') {
        try {
            document.ariaNotify(message);
            return;
        } catch (_) {
            // Fall through to live region
        }
    }
    const announcer = document.getElementById('sr-status-announcer');
    if (announcer) {
        announcer.textContent = '';
        requestAnimationFrame(() => {
            announcer.textContent = message;
        });
    }
}

function loadPersistedState() {
    let rawParsed = null;
    try {
        const rawV3 = localStorage.getItem(MONITORING_STORAGE_KEY);
        if (rawV3) {
            rawParsed = JSON.parse(rawV3);
        } else {
            const rawV2 = localStorage.getItem(LEGACY_STORAGE_KEY);
            if (rawV2) {
                rawParsed = JSON.parse(rawV2);
            }
        }
    } catch (_) {
        rawParsed = null;
    }
    return normalizeOrMigrateState(rawParsed, {
        detectRegionFn: detectBrazilRegion,
        getDefaultDateFn: getDefaultPlantingDate
    });
}

function saveState() {
    try {
        localStorage.setItem(MONITORING_STORAGE_KEY, JSON.stringify(appState));
    } catch (_) {
        // Ignore storage quota errors
    }
}

function getCurrentConsultation() {
    return appState.consultation;
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    appState = loadPersistedState();
    saveState();
    updateDate();
    populateCropSelect('');
    setupNavigation();
    setupModalEvents();
    syncHeaderLocationUI();
    syncQuickMonitorButton();
    renderFieldSwitcher();
    switchView(appState.activeView || 'dashboard');
    refreshDashboard();

    window.addEventListener('resize', () => {
        if (weatherChart) weatherChart.resize();
    });
});

function updateDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = new Date().toLocaleDateString('pt-BR', options);
    document.getElementById('current-date').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
}

function syncHeaderLocationUI() {
    const loc = getCurrentConsultation().location;
    const locText = loc.name || `${loc.lat.toFixed(2)}, ${loc.lon.toFixed(2)}`;
    document.getElementById('current-location').querySelector('.location-text').textContent = locText;
    const regionInfo = getRegionInfo(loc.regionId);
    document.getElementById('current-region-badge').querySelector('.region-text').textContent = regionInfo.name || loc.regionId;
}

function syncQuickMonitorButton() {
    const btn = document.getElementById('quick-monitor-btn');
    if (!btn) return;
    const matched = findMatchingMonitoredCrop(appState.monitoredCrops, appState.consultation);
    if (matched) {
        btn.className = 'btn-monitored-sm';
        btn.disabled = true;
        btn.title = 'Esta combinação de cultura, data e município já está monitorada';
        btn.innerHTML = `
            <span class="material-symbols-rounded icon-sm" aria-hidden="true">bookmark_added</span>
            <span>Monitorada</span>
        `;
    } else {
        btn.className = 'btn-filled-sm';
        btn.disabled = false;
        btn.title = 'Adicionar a cultura, data e município consultados ao monitoramento com um clique';
        btn.innerHTML = `
            <span class="material-symbols-rounded icon-sm" aria-hidden="true">bookmark_add</span>
            <span>Adicionar ao monitoramento</span>
        `;
    }
}

window.quickAddCurrentToMonitoring = function () {
    const result = addCurrentConsultationToMonitoring(appState, detectBrazilRegion);
    saveState();
    syncQuickMonitorButton();
    renderFieldSwitcher();
    if (lastDashboardWeatherData) {
        renderActiveCrop(lastDashboardWeatherData);
    }
    if (appState.activeView === 'crops') {
        refreshMonitoredCropsView();
    }
    const cropInfo = getCropInfo(result.item.type);
    const cityShort = formatCityShortName(result.item.location.name) || result.item.location.name;
    announceStatus(
        result.added
            ? `${cropInfo?.name || result.item.type} em ${cityShort} adicionada ao monitoramento.`
            : `${cropInfo?.name || result.item.type} em ${cityShort} já está no monitoramento.`
    );
};

function setupNavigation() {
    document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
}

function switchView(viewName) {
    const valid = ['dashboard', 'crops', 'weather'];
    const target = valid.includes(viewName) ? viewName : 'dashboard';
    appState.activeView = target;
    saveState();

    document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
        const isActive = btn.dataset.view === target;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    document.querySelectorAll('.view-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === `view-${target}`);
    });

    const titles = {
        dashboard: 'Visão Geral',
        crops: 'Culturas Monitoradas',
        weather: 'Previsão Climática (16 dias)'
    };
    document.getElementById('page-title').textContent = titles[target];

    if (target === 'dashboard' && weatherChart) {
        setTimeout(() => weatherChart.resize(), 50);
    } else if (target === 'crops') {
        refreshMonitoredCropsView();
    }
}

// --- Populate & Filter Crops Select (54 cultures) ---
function populateCropSelect(filterText = '', selectedKey = null) {
    const select = document.getElementById('crop-select');
    const currentSelection = selectedKey || select.value || getCurrentConsultation()?.type || 'SOY';
    const normFilter = (filterText || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

    const groups = listCropsByCategory();
    select.innerHTML = '';

    let count = 0;
    for (const [cat, items] of Object.entries(groups)) {
        const filtered = items.filter(c => {
            if (!normFilter) return true;
            const normName = c.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
            return normName.includes(normFilter) || c.key.toLowerCase().includes(normFilter);
        });
        if (filtered.length === 0) continue;

        const optgroup = document.createElement('optgroup');
        optgroup.label = cat;
        filtered.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.key;
            opt.textContent = c.isPerennial ? `${c.name} (Perene)` : c.name;
            optgroup.appendChild(opt);
            count++;
        });
        select.appendChild(optgroup);
    }

    if (count === 0) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.textContent = 'Nenhuma cultura encontrada para o filtro';
        select.appendChild(opt);
        return;
    }

    if ([...select.options].some(o => o.value === currentSelection)) {
        select.value = currentSelection;
    } else {
        select.selectedIndex = 0;
    }
}

// --- Search & Modal Logic ---
function setupModalEvents() {
    const backdrop = document.getElementById('location-modal');
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeLocationModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.style.display === 'flex') {
            closeLocationModal();
        }
    });

    const cityInput = document.getElementById('city-search');
    cityInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch();
        }
    });

    const filterInput = document.getElementById('crop-filter-input');
    filterInput.addEventListener('input', () => {
        populateCropSelect(filterInput.value);
        checkZarcSuggestion();
    });

    const latInput = document.getElementById('lat-input');
    const lonInput = document.getElementById('lon-input');
    const onManualCoords = () => {
        pendingAdmin1 = '';
        pendingLocationName = '';
        clearModalError();
        checkZarcSuggestion();
    };
    latInput.addEventListener('input', onManualCoords);
    lonInput.addEventListener('input', onManualCoords);

    document.getElementById('crop-select').addEventListener('change', clearModalError);
    document.getElementById('planting-date').addEventListener('change', clearModalError);
}

function clearModalError() {
    const errEl = document.getElementById('modal-error-banner');
    if (errEl) {
        errEl.style.display = 'none';
        errEl.textContent = '';
    }
}

function showModalError(message) {
    const errEl = document.getElementById('modal-error-banner');
    if (!errEl) return;
    errEl.textContent = message;
    errEl.style.display = 'block';
}

async function performSearch() {
    const query = document.getElementById('city-search').value;
    const resultsDiv = document.getElementById('search-results');
    resultsDiv.style.display = 'block';
    resultsDiv.innerHTML = '<div style="padding: 10px;">Buscando...</div>';

    if (typeof searchCity !== 'function') {
        resultsDiv.innerHTML = '<div style="padding: 10px; color: red">Serviço de busca indisponível.</div>';
        return;
    }

    if (searchAbortController) searchAbortController.abort();
    searchAbortController = new AbortController();

    const results = await searchCity(query, { signal: searchAbortController.signal });
    resultsDiv.innerHTML = '';

    if (results.length === 0) {
        resultsDiv.innerHTML = '<div style="padding: 10px;">Nenhum resultado encontrado.</div>';
        return;
    }

    results.forEach(city => {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.textContent = city.displayName;
        item.onclick = () => selectCity(city);
        resultsDiv.appendChild(item);
    });
}

function selectCity(city) {
    document.getElementById('lat-input').value = city.lat;
    document.getElementById('lon-input').value = city.lon;
    document.getElementById('search-results').style.display = 'none';
    document.getElementById('city-search').value = city.displayName;
    pendingAdmin1 = city.admin1 || '';
    pendingLocationName = city.displayName;
    clearModalError();

    checkZarcSuggestion();
}

function useBrowserGeolocation() {
    if (!navigator.geolocation) {
        showModalError('Geolocalização não suportada neste navegador.');
        return;
    }
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const lat = Number(pos.coords.latitude.toFixed(4));
            const lon = Number(pos.coords.longitude.toFixed(4));
            document.getElementById('lat-input').value = lat;
            document.getElementById('lon-input').value = lon;
            document.getElementById('city-search').value = `Minha localização (${lat}, ${lon})`;
            pendingAdmin1 = '';
            pendingLocationName = `Local Atual (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
            clearModalError();
            checkZarcSuggestion();
        },
        () => {
            showModalError('Não foi possível obter sua localização. Verifique as permissões do navegador.');
        },
        { enableHighAccuracy: false, timeout: 8000 }
    );
}

function resolveModalEffectiveAdmin1(lat, lon) {
    if (pendingAdmin1) return pendingAdmin1;
    if (modalBaseLocation && Math.abs(lat - modalBaseLocation.lat) <= 0.0001 && Math.abs(lon - modalBaseLocation.lon) <= 0.0001) {
        return modalBaseLocation.admin1 || '';
    }
    return '';
}

window.checkZarcSuggestion = function () {
    const crop = document.getElementById('crop-select').value;
    const lat = parseFloat(document.getElementById('lat-input').value);
    const lon = parseFloat(document.getElementById('lon-input').value);
    const suggestionEl = document.getElementById('zarc-suggestion');
    const regionBanner = document.getElementById('modal-region-banner');

    if (!Number.isFinite(lat) || !Number.isFinite(lon) || typeof getZarcSuggestion !== 'function') {
        suggestionEl.style.display = 'none';
        return;
    }

    const effectiveAdmin1 = resolveModalEffectiveAdmin1(lat, lon);
    const regionId = detectBrazilRegion(lat, lon, effectiveAdmin1);
    const regionInfo = getRegionInfo(regionId);
    const effectiveLocLabel = pendingLocationName ||
        (modalBaseLocation && Math.abs(lat - modalBaseLocation.lat) <= 0.0001 && Math.abs(lon - modalBaseLocation.lon) <= 0.0001
            ? modalBaseLocation.name
            : `${lat.toFixed(2)}, ${lon.toFixed(2)}`);
    regionBanner.innerHTML = `Local: <strong>${escapeHtml(effectiveLocLabel)}</strong> · Região: <strong>${escapeHtml(regionInfo.name)}</strong>`;

    if (!crop) {
        suggestionEl.style.display = 'none';
        return;
    }

    const zarc = getZarcSuggestion(crop, lat, lon, effectiveAdmin1);
    if (zarc) {
        const suitLabels = { ALTA: 'Aptidão Alta', MEDIA: 'Aptidão Média', IRRIGADA: 'Exige Irrigação', RESTRITA: 'Aptidão Restrita' };
        suggestionEl.style.display = 'flex';
        suggestionEl.innerHTML = `
            <div>
                <strong>${suitLabels[zarc.suitability] || zarc.suitability}</strong> · ZARC (${zarc.label}):
                <b>${zarc.startFormatted} a ${zarc.endFormatted}</b>
            </div>
            <button type="button" class="btn-outlined-sm" onclick="applyZarcStartDate()">Usar início ZARC</button>
        `;
    } else {
        suggestionEl.style.display = 'none';
    }
};

window.applyZarcStartDate = function () {
    const crop = document.getElementById('crop-select').value;
    const lat = parseFloat(document.getElementById('lat-input').value);
    const lon = parseFloat(document.getElementById('lon-input').value);
    const effectiveAdmin1 = resolveModalEffectiveAdmin1(lat, lon);
    if (crop && Number.isFinite(lat) && Number.isFinite(lon)) {
        document.getElementById('planting-date').value = getDefaultPlantingDate(crop, lat, lon, effectiveAdmin1);
        clearModalError();
    }
};

function openModalForMode({ mode, title, applyLabel, cropType, plantingDate, location, label = '' }) {
    modalMode = mode;
    const baseLoc = cloneLocation(location || getCurrentConsultation().location, detectBrazilRegion);
    modalBaseLocation = baseLoc;

    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-apply-btn').textContent = applyLabel;

    document.getElementById('city-search').value = '';
    document.getElementById('search-results').style.display = 'none';
    document.getElementById('lat-input').value = baseLoc.lat;
    document.getElementById('lon-input').value = baseLoc.lon;
    pendingAdmin1 = baseLoc.admin1 || '';
    pendingLocationName = baseLoc.name || '';

    const isAddMode = mode === 'add';
    document.getElementById('modal-crop-section-title').textContent = isAddMode
        ? 'Cultura a Monitorar'
        : 'Cultura e Data de Referência';
    document.getElementById('modal-lock-note').style.display = isAddMode ? 'flex' : 'none';
    document.getElementById('field-name-group').style.display = isAddMode ? 'block' : 'none';
    document.getElementById('field-name-input').value = isAddMode ? label : '';

    document.getElementById('crop-filter-input').value = '';
    const effectiveType = cropType || 'SOY';
    populateCropSelect('', effectiveType);
    document.getElementById('planting-date').value = plantingDate || getDefaultPlantingDate(effectiveType, baseLoc.lat, baseLoc.lon, baseLoc.admin1);

    clearModalError();
    checkZarcSuggestion();
    document.getElementById('location-modal').style.display = 'flex';
}

window.showLocationModal = function () {
    const cons = getCurrentConsultation();
    openModalForMode({
        mode: 'consult',
        title: 'Consultar Município e Cultura',
        applyLabel: 'Consultar',
        cropType: cons.type,
        plantingDate: cons.plantingDate,
        location: cons.location
    });
};

window.openNewCropModal = function () {
    const cons = getCurrentConsultation();
    openModalForMode({
        mode: 'add',
        title: 'Adicionar Cultura ao Monitoramento',
        applyLabel: 'Adicionar ao Monitoramento',
        cropType: cons.type || 'SOY',
        plantingDate: cons.plantingDate || getDefaultPlantingDate(cons.type || 'SOY', cons.location.lat, cons.location.lon, cons.location.admin1),
        location: cons.location,
        label: ''
    });
};

window.closeLocationModal = function () {
    document.getElementById('location-modal').style.display = 'none';
};

window.applySettings = function () {
    const lat = parseFloat(document.getElementById('lat-input').value);
    const lon = parseFloat(document.getElementById('lon-input').value);
    const cropType = document.getElementById('crop-select').value;
    let pDate = document.getElementById('planting-date').value;
    const labelRaw = document.getElementById('field-name-input').value.trim();

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        showModalError('Informe latitude e longitude válidas.');
        return;
    }
    if (!cropType) {
        showModalError('Selecione uma cultura válida.');
        return;
    }

    const baseLoc = modalBaseLocation || getCurrentConsultation().location;
    const coordsChanged = Math.abs(lat - baseLoc.lat) > 0.0001 || Math.abs(lon - baseLoc.lon) > 0.0001;
    const searchVal = document.getElementById('city-search').value.trim();
    const resolvedName = coordsChanged
        ? (pendingLocationName || searchVal || `${lat.toFixed(2)}, ${lon.toFixed(2)}`)
        : (pendingLocationName || baseLoc.name || `${lat.toFixed(2)}, ${lon.toFixed(2)}`);
    const resolvedAdmin1 = coordsChanged ? (pendingAdmin1 || '') : (pendingAdmin1 || baseLoc.admin1 || '');

    const targetLocation = cloneLocation({
        lat,
        lon,
        name: resolvedName,
        admin1: resolvedAdmin1
    }, detectBrazilRegion);

    if (!pDate) {
        pDate = getDefaultPlantingDate(cropType, targetLocation.lat, targetLocation.lon, targetLocation.admin1);
    }

    if (modalMode === 'add') {
        const res = addMonitoredCrop(appState, {
            type: cropType,
            plantingDate: pDate,
            location: targetLocation,
            label: labelRaw
        }, detectBrazilRegion);

        if (!res.added) {
            showModalError('Esta cultura com a mesma data de plantio e município já está no monitoramento.');
            return;
        }

        saveState();
        closeLocationModal();
        const cropInfo = getCropInfo(res.item.type);
        const cityShort = formatCityShortName(res.item.location.name) || res.item.location.name;
        announceStatus(`${cropInfo?.name || res.item.type} em ${cityShort} adicionada ao monitoramento.`);

        if (appState.activeView === 'crops') {
            renderFieldSwitcher();
            syncQuickMonitorButton();
            refreshMonitoredCropsView();
        } else {
            selectActiveCrop(res.item.id, false);
        }
        return;
    }

    // 'consult' mode: updates ONLY Painel consultation, never mutating monitoredCrops
    updateConsultation(appState, {
        type: cropType,
        plantingDate: pDate,
        location: targetLocation
    }, detectBrazilRegion);

    saveState();
    syncHeaderLocationUI();
    syncQuickMonitorButton();
    renderFieldSwitcher();
    closeLocationModal();
    refreshDashboard();
};

window.selectActiveCrop = function (monitoredId, goToDashboard = false) {
    const selected = selectMonitoredCrop(appState, monitoredId, detectBrazilRegion);
    if (!selected) return;
    saveState();
    syncHeaderLocationUI();
    syncQuickMonitorButton();
    renderFieldSwitcher();
    if (goToDashboard) {
        switchView('dashboard');
    }
    refreshDashboard();
};

window.removeCropById = function (monitoredId) {
    const removed = removeMonitoredCrop(appState, monitoredId);
    if (!removed) return;
    saveState();
    syncQuickMonitorButton();
    renderFieldSwitcher();
    if (lastDashboardWeatherData) {
        renderActiveCrop(lastDashboardWeatherData);
    }
    if (appState.activeView === 'crops') {
        refreshMonitoredCropsView();
    }
};

// --- Dashboard & Views Rendering ---
async function refreshDashboard() {
    const loader = '<div class="loader"></div>';
    document.getElementById('weather-display').innerHTML = loader;
    document.getElementById('crops-container').innerHTML = loader;
    document.getElementById('weather-table-container').innerHTML = loader;

    if (dashboardAbortController) {
        dashboardAbortController.abort();
    }
    dashboardAbortController = new AbortController();

    const consultation = getCurrentConsultation();
    const loc = consultation.location;
    const weatherData = await fetchWeatherData(
        loc.lat,
        loc.lon,
        consultation.plantingDate,
        { signal: dashboardAbortController.signal }
    );

    if (!weatherData) {
        const errHtml = `
            <div class="error-state-box">
                <div><strong>Erro ao carregar dados climáticos.</strong> Verifique sua conexão ou as coordenadas informadas.</div>
                <button class="btn-filled" type="button" onclick="refreshDashboard()">Tentar novamente</button>
            </div>
        `;
        document.getElementById('weather-display').innerHTML = errHtml;
        document.getElementById('crops-container').innerHTML = errHtml;
        document.getElementById('weather-table-container').innerHTML = errHtml;
        return;
    }

    lastDashboardWeatherData = weatherData;
    renderDashboardViews(weatherData);
}

function renderDashboardViews(weatherData) {
    renderWeather(weatherData);
    renderFieldSwitcher();
    renderActiveCrop(weatherData);
    renderChart(weatherData.timeline);
    renderWeather16DayTable(weatherData);
}

function renderWeather(data) {
    const current = data.current;
    const todayItem = data.forecast7Days?.[0];
    const loc = getCurrentConsultation().location;
    const regionInfo = getRegionInfo(loc.regionId);

    document.getElementById('weather-display').innerHTML = `
        <div class="weather-main">
            <span class="weather-temp">${Math.round(current.temp)}°C</span>
            <div class="weather-desc">
                <span class="material-symbols-rounded" style="font-size: 46px">${current.icon}</span>
                <p>${current.desc}</p>
            </div>
        </div>
        <div class="weather-detail-row">
            <div>
                <span class="material-symbols-rounded icon-sm">water_drop</span>
                <span>${current.humidity}% Umid.</span>
            </div>
            <div>
                <span class="material-symbols-rounded icon-sm">rainy</span>
                <span>${current.precip} mm agora</span>
            </div>
            ${todayItem ? `
            <div>
                <span class="material-symbols-rounded icon-sm">device_thermostat</span>
                <span>${Math.round(todayItem.minTemp)}° / ${Math.round(todayItem.maxTemp)}°C hoje</span>
            </div>` : ''}
            ${todayItem && todayItem.et0 != null ? `
            <div>
                <span class="material-symbols-rounded icon-sm">ev_shadow</span>
                <span>ET₀ ${todayItem.et0} mm/d</span>
            </div>` : ''}
        </div>
        <p class="muted-text" style="margin-top: 10px;">Município: <strong>${escapeHtml(loc.name)}</strong> · ${escapeHtml(regionInfo.name)}</p>
    `;
}

function renderFieldSwitcher() {
    const container = document.getElementById('field-switcher');
    container.innerHTML = '';
    const list = appState.monitoredCrops;
    if (list.length === 0) return;
    if (list.length === 1 && appState.activeMonitoredId === list[0].id) return;

    list.forEach(item => {
        const cropInfo = getCropInfo(item.type);
        const cityShort = formatCityShortName(item.location?.name);
        const displayTitle = item.label || cropInfo?.name || item.type;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `field-pill ${item.id === appState.activeMonitoredId ? 'active' : ''}`;
        btn.textContent = cityShort ? `${displayTitle} · ${cityShort}` : displayTitle;
        btn.title = `${cropInfo?.name || item.type} — ${item.location?.name || ''} (Plantio ${formatLocalDateBR(item.plantingDate)})`;
        btn.onclick = () => selectActiveCrop(item.id, false);
        container.appendChild(btn);
    });
}

function renderActiveCrop(weatherData) {
    const container = document.getElementById('crops-container');
    container.innerHTML = '';

    const consultation = getCurrentConsultation();
    if (!consultation || !getCropInfo(consultation.type)) {
        container.innerHTML = '<p>Cultura não suportada.</p>';
        return;
    }

    const cropInfo = getCropInfo(consultation.type);
    const loc = consultation.location;
    const regionId = loc.regionId;
    const regionInfo = getRegionInfo(regionId);
    const matchedMonitored = findMatchingMonitoredCrop(appState.monitoredCrops, consultation);
    const analysis = analyzeCropClimate({
        cropKey: consultation.type,
        plantingDate: consultation.plantingDate,
        regionId,
        weatherData
    });

    const stageInfo = analysis.stageInfo;
    const phaseLabels = {
        VEGETATIVE: 'Vegetativo',
        REPRODUCTIVE: 'Reprodutivo',
        MATURATION: 'Maturação',
        HARVEST: 'Colheita'
    };

    const suitLabels = {
        ALTA: 'Aptidão Alta',
        MEDIA: 'Aptidão Média',
        IRRIGADA: 'Recomendada Irrigação',
        RESTRITA: 'Aptidão Restrita'
    };

    const m = analysis.metrics;
    const bal14 = m.waterBalance14d ?? 0;
    const balSign = bal14 > 0 ? '+' : '';

    const alertsHtml = analysis.alerts.map(a => `
        <div class="insight-box ${a.severity}">
            <span class="material-symbols-rounded" aria-hidden="true">${a.icon}</span>
            <div>
                <strong>${a.title}:</strong> ${a.text}
            </div>
        </div>
    `).join('');

    const historyHtml = analysis.phaseHistory && analysis.phaseHistory.length > 0 ? `
        <div class="phase-history-section">
            <div class="phase-history-title">Desempenho Histórico por Fase (desde o plantio)</div>
            <div class="phase-history-strip">
                ${analysis.phaseHistory.map(ph => `
                    <div class="phase-hist-card ${ph.status}" title="${ph.startDate} a ${ph.endDate}">
                        <div class="phase-hist-name">${ph.stageName}</div>
                        <div class="phase-hist-meta">${ph.days}d · Chuva ${ph.rainMm} mm / ETc ${ph.etcMm} mm</div>
                        <div class="phase-hist-meta">Saldo: ${ph.waterBalanceMm >= 0 ? '+' : ''}${ph.waterBalanceMm} mm · Calor: ${ph.heatDays}d</div>
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    const labelSuffix = matchedMonitored?.label
        ? ` <span class="muted-text" style="font-weight:400;">(${escapeHtml(matchedMonitored.label)})</span>`
        : '';

    const card = document.createElement('div');
    card.className = 'crop-card';
    card.innerHTML = `
        <div class="crop-card-top">
            <div class="crop-title-block">
                <h3>${escapeHtml(cropInfo.name)}${labelSuffix}</h3>
                <div class="crop-meta-row">
                    <span>Município: <strong>${escapeHtml(loc.name)}</strong></span>
                    <span>·</span>
                    <span>Plantio/Ref: <strong>${formatLocalDateBR(consultation.plantingDate)}</strong></span>
                    <span>·</span>
                    <span>Região: <strong>${escapeHtml(regionInfo.name)}</strong></span>
                    <span>·</span>
                    <span>ZARC: <strong>${analysis.withinZarc ? 'Dentro da janela' : 'Fora da janela'}</strong></span>
                </div>
            </div>
            <div class="score-badge ${analysis.cssClass}">
                <span class="score-number">${analysis.score}</span>
                <div class="score-label-wrap">
                    <span>Índice /100</span>
                    <span class="score-verdict">${analysis.label}</span>
                </div>
            </div>
        </div>

        <div class="stage-summary-bar">
            <div class="stage-left">
                ${stageInfo ? `
                    <span class="phase-badge ${stageInfo.type}">${phaseLabels[stageInfo.type] || stageInfo.type}</span>
                    <span class="stage-title-text">${stageInfo.dap} DAP${stageInfo.isPerennial ? ` (Ciclo ${stageInfo.cycleNumber})` : ''} — ${stageInfo.stage}</span>
                ` : `
                    <span class="phase-badge VEGETATIVE">Pré-Plantio</span>
                    <span class="stage-title-text">Aguardando data de início (${formatLocalDateBR(consultation.plantingDate)})</span>
                `}
            </div>
            <div class="stage-left">
                ${stageInfo && stageInfo.gddAccumulated != null ? `<span class="gdd-chip">GDD: ${stageInfo.gddAccumulated} / ${stageInfo.gddTarget} °C·d</span>` : ''}
                <span class="suitability-chip">${suitLabels[analysis.suitability] || analysis.suitability}</span>
            </div>
        </div>

        <div class="kpi-grid">
            <div class="kpi-item">
                <div class="kpi-label">Balanço Hídrico (14d)</div>
                <div class="kpi-value">${balSign}${bal14} mm</div>
                <div class="kpi-sub">P − ETc (últ. 7d + próx. 7d)</div>
            </div>
            <div class="kpi-item">
                <div class="kpi-label">Chuva Prevista (7d / 15d)</div>
                <div class="kpi-value">${m.rainNext7 ?? 0} mm</div>
                <div class="kpi-sub">15 dias: ${m.rainNext15 ?? 0} mm</div>
            </div>
            <div class="kpi-item">
                <div class="kpi-label">Veranico na Janela</div>
                <div class="kpi-value">${m.drySpellDays ?? 0} dias</div>
                <div class="kpi-sub">Sequência seca (&lt;2 mm)</div>
            </div>
            <div class="kpi-item">
                <div class="kpi-label">Extremos Próx. 7d</div>
                <div class="kpi-value">${m.minTempNext7 ?? '-'}° / ${m.maxTempNext7 ?? '-'}°C</div>
                <div class="kpi-sub">Calor crítico: ${m.heatStressDaysNext7 ?? 0}d</div>
            </div>
        </div>

        <div class="crop-insights">
            ${alertsHtml}
        </div>

        ${analysis.regionalNotes ? `<div class="regional-note-box"><strong>Contexto regional (${escapeHtml(regionInfo.name)}):</strong> ${escapeHtml(analysis.regionalNotes)}</div>` : ''}
        ${historyHtml}
    `;

    container.appendChild(card);
}

// --- Chart ---
function renderChart(timeline) {
    currentChartTimeline = timeline || [];
    const ctx = document.getElementById('forecastChart').getContext('2d');
    if (weatherChart) {
        weatherChart.destroy();
    }

    const consultation = getCurrentConsultation();
    const regionId = consultation.location.regionId;
    const cropInfo = getCropInfo(consultation.type);
    const regional = cropInfo?.regional?.[regionId];

    const labels = timeline.map(d => {
        const [y, m, day] = d.date.split('-').map(Number);
        return new Date(y, m - 1, day).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    });

    const maxTemps = timeline.map(d => d.maxTemp);
    const minTemps = timeline.map(d => d.minTemp);
    const rainObserved = timeline.map(d => (d.isForecast ? null : d.precip));
    const rainForecast = timeline.map(d => (d.isForecast ? d.precip : null));

    const stageCache = timeline.map(d => calculateStage(consultation.type, consultation.plantingDate, d.date, regionId, null));

    const annotations = {};
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const todayIndex = timeline.findIndex(d => d.date === todayStr);

    if (todayIndex !== -1) {
        annotations.todayLine = {
            type: 'line',
            xMin: todayIndex,
            xMax: todayIndex,
            borderColor: 'rgba(0, 0, 0, 0.55)',
            borderWidth: 2,
            borderDash: [6, 6],
            label: {
                content: 'Hoje',
                display: true,
                position: 'start',
                backgroundColor: 'rgba(0,0,0,0.75)',
                color: 'white',
                font: { size: 10 }
            }
        };
    }

    const currentStage = calculateStage(consultation.type, consultation.plantingDate, todayStr, regionId, null);
    if (currentStage) {
        const tCrit = currentStage.tMaxCritical + (regional?.tHeatAdjustment || 0);
        annotations.heatThreshold = {
            type: 'line',
            yScaleID: 'y',
            yMin: tCrit,
            yMax: tCrit,
            borderColor: 'rgba(216, 67, 21, 0.65)',
            borderWidth: 1.5,
            borderDash: [4, 4],
            label: {
                content: `Máx Crítica (${tCrit}°C)`,
                display: true,
                position: 'end',
                backgroundColor: 'rgba(216, 67, 21, 0.85)',
                color: '#fff',
                font: { size: 10 }
            }
        };
    }

    if (consultation.plantingDate) {
        let currentStageName = null;
        let currentStageType = null;
        let startIdx = -1;

        timeline.forEach((day, index) => {
            const st = stageCache[index];
            const stageName = st ? st.stage : 'NONE';
            const stageType = st ? st.type : 'NONE';

            if (stageName !== currentStageName) {
                if (currentStageName && currentStageName !== 'NONE' && startIdx !== -1) {
                    addStageBox(annotations, currentStageType, currentStageName, startIdx, index - 1);
                }
                currentStageName = stageName;
                currentStageType = stageType;
                startIdx = index;
            }
            if (index === timeline.length - 1 && currentStageName && currentStageName !== 'NONE' && startIdx !== -1) {
                addStageBox(annotations, currentStageType, currentStageName, startIdx, index);
            }
        });
    }

    function addStageBox(obj, type, name, start, end) {
        const colors = {
            VEGETATIVE: 'rgba(76, 175, 80, 0.11)',
            REPRODUCTIVE: 'rgba(255, 193, 7, 0.18)',
            MATURATION: 'rgba(121, 85, 72, 0.12)',
            HARVEST: 'rgba(33, 150, 243, 0.11)'
        };
        const id = `box${Object.keys(obj).length}`;
        const labelText = name.split('(')[0].trim();

        obj[id] = {
            type: 'box',
            xMin: start - 0.5,
            xMax: end + 0.5,
            yMin: 'min',
            yMax: 'max',
            backgroundColor: colors[type] || 'rgba(0,0,0,0.05)',
            borderWidth: 0,
            label: {
                content: labelText,
                display: (end - start) >= 8,
                position: 'start',
                rotation: (end - start) < 12 ? 270 : 0,
                yAdjust: 10,
                font: { size: 10, weight: 'bold' }
            }
        };
    }

    weatherChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [
                {
                    type: 'line',
                    label: 'Máx Temp (°C)',
                    data: maxTemps,
                    borderColor: '#ba1a1a',
                    backgroundColor: '#ba1a1a',
                    borderWidth: 1.7,
                    pointRadius: 0,
                    tension: 0.35,
                    yAxisID: 'y'
                },
                {
                    type: 'line',
                    label: 'Mín Temp (°C)',
                    data: minTemps,
                    borderColor: '#386a20',
                    backgroundColor: '#386a20',
                    borderWidth: 1.7,
                    pointRadius: 0,
                    tension: 0.35,
                    yAxisID: 'y'
                },
                {
                    type: 'bar',
                    label: 'Chuva Observada (mm)',
                    data: rainObserved,
                    backgroundColor: '#006c99',
                    yAxisID: 'y1'
                },
                {
                    type: 'bar',
                    label: 'Chuva Prevista (mm)',
                    data: rainForecast,
                    backgroundColor: '#4fc3f7',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                annotation: { annotations },
                legend: { position: 'top' },
                tooltip: {
                    callbacks: {
                        afterBody: (items) => {
                            if (!items || !items.length) return [];
                            const idx = items[0].dataIndex;
                            const day = timeline[idx];
                            const st = stageCache[idx];
                            const lines = [];
                            if (day) {
                                lines.push(`Tipo: ${day.isForecast ? 'Previsão' : 'Observado'}${day.et0 != null ? ` · ET₀: ${day.et0} mm` : ''}`);
                            }
                            if (st) {
                                lines.push(`Fase: ${st.dap} DAP — ${st.stage}`);
                            }
                            return lines;
                        }
                    }
                },
                zoom: {
                    zoom: {
                        wheel: { enabled: true },
                        pinch: { enabled: true },
                        mode: 'x'
                    },
                    pan: { enabled: true, mode: 'x' },
                    limits: { x: { min: 'original', max: 'original' } }
                }
            },
            scales: {
                x: { ticks: { maxTicksLimit: 10 } },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: { display: true, text: 'Temperatura (°C)' }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    min: 0,
                    title: { display: true, text: 'Precipitação (mm)' },
                    grid: { drawOnChartArea: false }
                }
            }
        }
    });

    applyChartRange(currentChartRange);
}

window.applyChartRange = function (range) {
    currentChartRange = range;
    document.querySelectorAll('.chart-controls .chip-btn[data-range]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.range === range);
    });

    if (!weatherChart || currentChartTimeline.length === 0) return;

    const total = currentChartTimeline.length;
    if (range === 'all') {
        weatherChart.zoomScale('x', { min: 0, max: total - 1 }, 'none');
        return;
    }

    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const todayIdx = currentChartTimeline.findIndex(d => d.date === todayStr);
    const anchor = todayIdx !== -1 ? todayIdx : Math.max(0, total - 16);

    if (range === '30d') {
        const min = Math.max(0, anchor - 15);
        const max = Math.min(total - 1, anchor + 15);
        weatherChart.zoomScale('x', { min, max }, 'none');
        return;
    }

    // 'season': start ~7 days before planting date up to end of forecast
    const pDate = getCurrentConsultation()?.plantingDate;
    let startIdx = Math.max(0, anchor - 45);
    if (pDate) {
        const pIdx = currentChartTimeline.findIndex(d => d.date >= pDate);
        if (pIdx !== -1) startIdx = Math.max(0, pIdx - 7);
    }
    weatherChart.zoomScale('x', { min: startIdx, max: total - 1 }, 'none');
};

window.resetChartZoom = function () {
    applyChartRange('all');
};

// --- View 2: Culturas Monitoradas (clima próprio por município) ---
function createMonitoredCardShell(item) {
    const cropInfo = getCropInfo(item.type);
    const regionInfo = getRegionInfo(item.location.regionId);
    const isActive = item.id === appState.activeMonitoredId;
    const titleLabel = item.label ? `${cropInfo?.name || item.type} — ${item.label}` : (cropInfo?.name || item.type);

    const card = document.createElement('div');
    card.className = `field-compare-card ${isActive ? 'active-card' : ''}`;
    card.dataset.monitoredId = item.id;
    card.innerHTML = `
        <div class="crop-card-top" style="margin-bottom:0;">
            <div>
                <h3 style="font-size:17px;">${escapeHtml(titleLabel)}</h3>
                <p class="muted-text">${escapeHtml(item.location.name)} · ${escapeHtml(regionInfo.name)}</p>
                <p class="muted-text">Plantio/Ref: <strong>${formatLocalDateBR(item.plantingDate)}</strong></p>
            </div>
            <div class="monitored-card-score" data-role="score">
                <span class="locked-pill" title="Cultura, data e município travados no monitoramento">
                    <span class="material-symbols-rounded icon-xs" aria-hidden="true">lock</span>
                    Travada
                </span>
            </div>
        </div>
        <div class="monitored-card-body" data-role="body">
            <p class="muted-text">Carregando clima de ${escapeHtml(item.location.name)}...</p>
        </div>
        <div class="field-card-actions">
            <button class="btn-outlined-sm" type="button" onclick="selectActiveCrop('${item.id}', true)">
                ${isActive ? 'Ativa no Painel' : 'Ver no Painel'}
            </button>
            <button class="btn-text btn-sm" style="color:var(--md-sys-color-error)" type="button" onclick="removeCropById('${item.id}')">Remover</button>
        </div>
    `;

    card.addEventListener('click', (e) => {
        if (e.target.closest('button, a')) return;
        selectActiveCrop(item.id, true);
    });

    return card;
}

function updateMonitoredCardAnalysis(card, item, weatherData) {
    const scoreEl = card.querySelector('[data-role="score"]');
    const bodyEl = card.querySelector('[data-role="body"]');
    if (!scoreEl || !bodyEl) return;

    const analysis = analyzeCropClimate({
        cropKey: item.type,
        plantingDate: item.plantingDate,
        regionId: item.location.regionId,
        weatherData
    });

    scoreEl.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
            <div class="score-badge ${analysis.cssClass}" style="padding:6px 10px;">
                <span class="score-number" style="font-size:18px;">${analysis.score}</span>
                <div class="score-label-wrap"><span class="score-verdict">${analysis.label}</span></div>
            </div>
            <span class="locked-pill" title="Cultura, data e município travados no monitoramento">
                <span class="material-symbols-rounded icon-xs" aria-hidden="true">lock</span>
                Travada
            </span>
        </div>
    `;

    const currentTemp = weatherData.current?.temp != null ? `${Math.round(weatherData.current.temp)}°C agora · ` : '';
    const bal14 = analysis.metrics.waterBalance14d ?? 0;
    const balSign = bal14 >= 0 ? '+' : '';

    bodyEl.innerHTML = `
        <div style="font-size:13px;">
            <strong>Estágio:</strong> ${analysis.stageInfo ? `${analysis.stageInfo.dap} DAP — ${analysis.stageInfo.stage}` : 'Pré-plantio'}
        </div>
        <div style="font-size:12.5px; color: var(--md-sys-color-on-surface-variant);">
            ${currentTemp}Chuva 7d: <strong>${analysis.metrics.rainNext7 ?? 0} mm</strong> ·
            Balanço 14d: <strong>${balSign}${bal14} mm</strong> ·
            Veranico: <strong>${analysis.metrics.drySpellDays ?? 0}d</strong>
        </div>
        <div style="font-size:12.5px;">
            ${analysis.alerts[0] ? `<strong>Principal ponto:</strong> ${escapeHtml(analysis.alerts[0].title)}` : ''}
        </div>
    `;
}

function updateMonitoredCardError(card, item) {
    const bodyEl = card.querySelector('[data-role="body"]');
    if (!bodyEl) return;
    bodyEl.innerHTML = `
        <div class="error-state-box" style="padding:10px; font-size:12.5px;">
            <div>Falha ao carregar o clima de <strong>${escapeHtml(item.location.name)}</strong>.</div>
            <button class="btn-outlined-sm" type="button" onclick="refreshMonitoredCropsView()">Tentar novamente</button>
        </div>
    `;
}

async function refreshMonitoredCropsView() {
    const container = document.getElementById('fields-comparison-container');
    if (!container) return;

    if (monitoredAbortController) {
        monitoredAbortController.abort();
    }

    if (appState.monitoredCrops.length === 0) {
        const cons = getCurrentConsultation();
        const cropInfo = getCropInfo(cons.type);
        container.innerHTML = `
            <div class="empty-monitored-state">
                <p><strong>Nenhuma cultura monitorada no momento.</strong></p>
                <p class="muted-text">Adicione a cultura consultada no Painel (${escapeHtml(cropInfo?.name || cons.type)} em ${escapeHtml(cons.location.name)}) ou cadastre outra combinação de cultura, data e município.</p>
                <div class="card-header-actions" style="justify-content:center; margin-top:12px;">
                    <button class="btn-filled" type="button" onclick="quickAddCurrentToMonitoring()">Monitorar consulta atual</button>
                    <button class="btn-outlined" type="button" onclick="openNewCropModal()">+ Adicionar Cultura</button>
                </div>
            </div>
        `;
        return;
    }

    monitoredAbortController = new AbortController();
    const signal = monitoredAbortController.signal;

    container.innerHTML = '';
    const cardsById = new Map();

    appState.monitoredCrops.forEach(item => {
        if (!getCropInfo(item.type)) return;
        const card = createMonitoredCardShell(item);
        cardsById.set(item.id, card);
        container.appendChild(card);
    });

    const groups = groupMonitoredByLocation(appState.monitoredCrops);
    await Promise.all(groups.map(async (group) => {
        const weatherData = await fetchWeatherData(
            group.location.lat,
            group.location.lon,
            group.earliestPlantingDate,
            { signal }
        );
        if (signal.aborted) return;

        group.items.forEach(item => {
            const card = cardsById.get(item.id);
            if (!card) return;
            if (!weatherData) {
                updateMonitoredCardError(card, item);
            } else {
                updateMonitoredCardAnalysis(card, item, weatherData);
            }
        });
    }));
}

// --- View 3: 16-Day Weather Table ---
function renderWeather16DayTable(weatherData) {
    const container = document.getElementById('weather-table-container');
    const consultation = getCurrentConsultation();
    const cropInfo = getCropInfo(consultation.type);
    const loc = consultation.location;
    const regionId = loc.regionId;

    document.getElementById('weather-view-subtitle').textContent =
        `Município: ${loc.name} · Cruzamento com ${cropInfo?.name || consultation.type} (Plantio ${formatLocalDateBR(consultation.plantingDate)})`;

    const days = weatherData.forecast16Days || [];
    if (days.length === 0) {
        container.innerHTML = '<p class="muted-text">Sem previsão disponível.</p>';
        return;
    }

    const rowsHtml = days.map(d => {
        const st = calculateStage(consultation.type, consultation.plantingDate, d.date, regionId, null);
        return `
            <tr>
                <td><strong>${formatLocalDateBR(d.date)}</strong></td>
                <td>
                    <span class="material-symbols-rounded icon-sm" style="vertical-align:middle; margin-right:4px;">${d.icon}</span>
                    ${d.desc}
                </td>
                <td>${Math.round(d.minTemp)}° / ${Math.round(d.maxTemp)}°C</td>
                <td>${d.precip} mm ${d.precipProb != null ? `(${d.precipProb}%)` : ''}</td>
                <td>${d.et0 != null ? `${d.et0} mm` : '-'}</td>
                <td>${d.humidityMean != null ? `${d.humidityMean}%` : '-'}</td>
                <td>${st ? `${st.dap} DAP · ${st.stage}` : 'Pré-plantio'}</td>
            </tr>
        `;
    }).join('');

    container.innerHTML = `
        <table class="forecast-table">
            <thead>
                <tr>
                    <th>Data</th>
                    <th>Condição</th>
                    <th>Mín / Máx</th>
                    <th>Chuva (Prob.)</th>
                    <th>ET₀</th>
                    <th>Umidade Média</th>
                    <th>Estágio Previsto</th>
                </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
        </table>
    `;
}
