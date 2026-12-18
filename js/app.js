/**
 * Main Application Logic - AgriInsight
 */

const STORAGE_KEY = 'agriInsight_state_v2';

let appState = null;
let weatherChart = null;
let lastWeatherData = null;
let currentChartTimeline = [];
let currentChartRange = 'season';
let activeAbortController = null;
let searchAbortController = null;
let modalMode = 'edit-active'; // 'edit-active' | 'add' | 'edit-id'
let modalEditCropId = null;
let pendingAdmin1 = '';
let pendingLocationName = '';

function createDefaultState() {
    const lat = -11.85;
    const lon = -55.51;
    const admin1 = 'Mato Grosso';
    const regionId = detectBrazilRegion(lat, lon, admin1);
    const defaultDate = getDefaultPlantingDate('SOY', lat, lon, admin1);

    return {
        location: {
            lat,
            lon,
            name: 'Sinop, Mato Grosso - BR',
            admin1,
            regionId
        },
        crops: [
            {
                id: 'crop-1',
                fieldName: 'Talhão Principal',
                type: 'SOY',
                plantingDate: defaultDate
            }
        ],
        activeCropId: 'crop-1',
        activeView: 'dashboard'
    };
}

function loadPersistedState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.location && Array.isArray(parsed.crops) && parsed.crops.length > 0) {
                if (!parsed.location.regionId) {
                    parsed.location.regionId = detectBrazilRegion(parsed.location.lat, parsed.location.lon, parsed.location.admin1 || '');
                }
                if (!parsed.activeCropId || !parsed.crops.some(c => c.id === parsed.activeCropId)) {
                    parsed.activeCropId = parsed.crops[0].id;
                }
                return parsed;
            }
        }
    } catch (_) {
        // Ignore storage errors
    }
    return createDefaultState();
}

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (_) {
        // Ignore storage quota errors
    }
}

function getActiveCrop() {
    return appState.crops.find(c => c.id === appState.activeCropId) || appState.crops[0];
}

function getEarliestPlantingDate() {
    const dates = appState.crops.map(c => c.plantingDate).filter(Boolean).sort();
    return dates[0] || getActiveCrop()?.plantingDate;
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    appState = loadPersistedState();
    updateDate();
    populateCropSelect('');
    setupNavigation();
    setupModalEvents();
    syncHeaderLocationUI();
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
    const locText = appState.location.name || `${appState.location.lat.toFixed(2)}, ${appState.location.lon.toFixed(2)}`;
    document.getElementById('current-location').querySelector('.location-text').textContent = locText;
    const regionInfo = getRegionInfo(appState.location.regionId);
    document.getElementById('current-region-badge').querySelector('.region-text').textContent = regionInfo.name || appState.location.regionId;
}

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
        crops: 'Talhões & Culturas',
        weather: 'Previsão Climática (16 dias)'
    };
    document.getElementById('page-title').textContent = titles[target];

    if (target === 'dashboard' && weatherChart) {
        setTimeout(() => weatherChart.resize(), 50);
    }
}

// --- Populate & Filter Crops Select (54 cultures) ---
function populateCropSelect(filterText = '', selectedKey = null) {
    const select = document.getElementById('crop-select');
    const currentSelection = selectedKey || select.value || getActiveCrop()?.type || 'SOY';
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
        checkZarcSuggestion();
    };
    latInput.addEventListener('input', onManualCoords);
    lonInput.addEventListener('input', onManualCoords);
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

    checkZarcSuggestion();
}

function useBrowserGeolocation() {
    if (!navigator.geolocation) {
        alert('Geolocalização não suportada neste navegador.');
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
            checkZarcSuggestion();
        },
        () => {
            alert('Não foi possível obter sua localização. Verifique as permissões do navegador.');
        },
        { enableHighAccuracy: false, timeout: 8000 }
    );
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

    const effectiveAdmin1 = pendingAdmin1 || (lat === appState.location.lat && lon === appState.location.lon ? appState.location.admin1 : '');
    const regionId = detectBrazilRegion(lat, lon, effectiveAdmin1);
    const regionInfo = getRegionInfo(regionId);
    regionBanner.innerHTML = `Região detectada: <strong>${regionInfo.name}</strong>`;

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
    const effectiveAdmin1 = pendingAdmin1 || (lat === appState.location.lat && lon === appState.location.lon ? appState.location.admin1 : '');
    if (crop && Number.isFinite(lat) && Number.isFinite(lon)) {
        document.getElementById('planting-date').value = getDefaultPlantingDate(crop, lat, lon, effectiveAdmin1);
    }
};

function openModalWithCrop(cropObj, mode, title, applyLabel) {
    modalMode = mode;
    modalEditCropId = cropObj?.id || null;

    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-apply-btn').textContent = applyLabel;

    document.getElementById('city-search').value = '';
    document.getElementById('search-results').style.display = 'none';
    document.getElementById('lat-input').value = appState.location.lat;
    document.getElementById('lon-input').value = appState.location.lon;
    pendingAdmin1 = appState.location.admin1 || '';
    pendingLocationName = appState.location.name || '';

    document.getElementById('crop-filter-input').value = '';
    populateCropSelect('', cropObj?.type || 'SOY');
    document.getElementById('field-name-input').value = cropObj?.fieldName || '';
    document.getElementById('planting-date').value = cropObj?.plantingDate || getDefaultPlantingDate(cropObj?.type || 'SOY', appState.location.lat, appState.location.lon, pendingAdmin1);

    checkZarcSuggestion();
    document.getElementById('location-modal').style.display = 'flex';
}

window.showLocationModal = function () {
    openModalWithCrop(getActiveCrop(), 'edit-active', 'Localização e Lavoura Ativa', 'Aplicar');
};

window.openNewCropModal = function () {
    const num = appState.crops.length + 1;
    openModalWithCrop(
        { fieldName: `Talhão ${num}`, type: 'CORN', plantingDate: getDefaultPlantingDate('CORN', appState.location.lat, appState.location.lon, appState.location.admin1) },
        'add',
        'Adicionar Novo Talhão',
        'Adicionar Talhão'
    );
};

window.editCropById = function (cropId) {
    const target = appState.crops.find(c => c.id === cropId);
    if (!target) return;
    openModalWithCrop(target, 'edit-id', `Editar ${target.fieldName || 'Talhão'}`, 'Salvar Alterações');
};

window.closeLocationModal = function () {
    document.getElementById('location-modal').style.display = 'none';
};

window.applySettings = function () {
    const lat = parseFloat(document.getElementById('lat-input').value);
    const lon = parseFloat(document.getElementById('lon-input').value);
    const cropType = document.getElementById('crop-select').value;
    let pDate = document.getElementById('planting-date').value;
    const fieldNameRaw = document.getElementById('field-name-input').value.trim();

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        alert('Informe latitude e longitude válidas.');
        return;
    }

    const coordsChanged = Math.abs(lat - appState.location.lat) > 0.0001 || Math.abs(lon - appState.location.lon) > 0.0001;
    if (coordsChanged || pendingLocationName) {
        appState.location.lat = lat;
        appState.location.lon = lon;
        appState.location.admin1 = pendingAdmin1 || '';
        const searchVal = document.getElementById('city-search').value.trim();
        appState.location.name = pendingLocationName || searchVal || `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
    }
    appState.location.regionId = detectBrazilRegion(appState.location.lat, appState.location.lon, appState.location.admin1);

    if (!pDate && cropType) {
        pDate = getDefaultPlantingDate(cropType, appState.location.lat, appState.location.lon, appState.location.admin1);
    }

    if (cropType) {
        const cropInfo = getCropInfo(cropType);
        const defaultFieldName = fieldNameRaw || (cropInfo ? `Talhão ${cropInfo.name}` : 'Talhão');

        if (modalMode === 'add') {
            const newId = `crop-${Date.now()}`;
            appState.crops.push({
                id: newId,
                fieldName: defaultFieldName,
                type: cropType,
                plantingDate: pDate
            });
            appState.activeCropId = newId;
        } else {
            const targetId = modalMode === 'edit-id' ? modalEditCropId : appState.activeCropId;
            const target = appState.crops.find(c => c.id === targetId) || appState.crops[0];
            if (target) {
                target.fieldName = defaultFieldName;
                target.type = cropType;
                target.plantingDate = pDate;
                appState.activeCropId = target.id;
            }
        }
    }

    saveState();
    syncHeaderLocationUI();
    closeLocationModal();
    refreshDashboard();
};

window.selectActiveCrop = function (cropId) {
    if (!appState.crops.some(c => c.id === cropId)) return;
    appState.activeCropId = cropId;
    saveState();
    if (lastWeatherData) {
        renderAllViews(lastWeatherData);
    } else {
        refreshDashboard();
    }
};

window.removeCropById = function (cropId) {
    if (appState.crops.length <= 1) return;
    appState.crops = appState.crops.filter(c => c.id !== cropId);
    if (appState.activeCropId === cropId) {
        appState.activeCropId = appState.crops[0].id;
    }
    saveState();
    if (lastWeatherData) {
        renderAllViews(lastWeatherData);
    }
};

// --- Dashboard & Views Rendering ---
async function refreshDashboard() {
    const loader = '<div class="loader"></div>';
    document.getElementById('weather-display').innerHTML = loader;
    document.getElementById('crops-container').innerHTML = loader;
    document.getElementById('fields-comparison-container').innerHTML = loader;
    document.getElementById('weather-table-container').innerHTML = loader;

    if (activeAbortController) {
        activeAbortController.abort();
    }
    activeAbortController = new AbortController();

    const weatherData = await fetchWeatherData(
        appState.location.lat,
        appState.location.lon,
        getEarliestPlantingDate(),
        { signal: activeAbortController.signal }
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
        document.getElementById('fields-comparison-container').innerHTML = errHtml;
        document.getElementById('weather-table-container').innerHTML = errHtml;
        return;
    }

    lastWeatherData = weatherData;
    renderAllViews(weatherData);
}

function renderAllViews(weatherData) {
    renderWeather(weatherData);
    renderFieldSwitcher();
    renderActiveCrop(weatherData);
    renderChart(weatherData.timeline);
    renderFieldsComparison(weatherData);
    renderWeather16DayTable(weatherData);
}

function renderWeather(data) {
    const current = data.current;
    const todayItem = data.forecast7Days?.[0];
    const regionInfo = getRegionInfo(appState.location.regionId);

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
        <p class="muted-text" style="margin-top: 10px;">Macrorregião: <strong>${regionInfo.name}</strong></p>
    `;
}

function renderFieldSwitcher() {
    const container = document.getElementById('field-switcher');
    container.innerHTML = '';
    if (appState.crops.length <= 1) return;

    appState.crops.forEach(c => {
        const cropInfo = getCropInfo(c.type);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `field-pill ${c.id === appState.activeCropId ? 'active' : ''}`;
        btn.textContent = `${c.fieldName || cropInfo?.name || c.type}`;
        btn.onclick = () => selectActiveCrop(c.id);
        container.appendChild(btn);
    });
}

function renderActiveCrop(weatherData) {
    const container = document.getElementById('crops-container');
    container.innerHTML = '';

    const active = getActiveCrop();
    if (!active || !getCropInfo(active.type)) {
        container.innerHTML = '<p>Cultura não suportada.</p>';
        return;
    }

    const cropInfo = getCropInfo(active.type);
    const regionId = appState.location.regionId;
    const regionInfo = getRegionInfo(regionId);
    const analysis = analyzeCropClimate({
        cropKey: active.type,
        plantingDate: active.plantingDate,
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

    const card = document.createElement('div');
    card.className = 'crop-card';
    card.innerHTML = `
        <div class="crop-card-top">
            <div class="crop-title-block">
                <h3>${cropInfo.name} <span class="muted-text" style="font-weight:400;">(${active.fieldName || 'Talhão'})</span></h3>
                <div class="crop-meta-row">
                    <span>Plantio/Ref: <strong>${formatLocalDateBR(active.plantingDate)}</strong></span>
                    <span>·</span>
                    <span>Região: <strong>${regionInfo.name}</strong></span>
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
                    <span class="stage-title-text">Aguardando data de início (${formatLocalDateBR(active.plantingDate)})</span>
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

        ${analysis.regionalNotes ? `<div class="regional-note-box"><strong>Contexto regional (${regionInfo.name}):</strong> ${analysis.regionalNotes}</div>` : ''}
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

    const active = getActiveCrop();
    const regionId = appState.location.regionId;
    const cropInfo = getCropInfo(active.type);
    const regional = cropInfo?.regional?.[regionId];

    const labels = timeline.map(d => {
        const [y, m, day] = d.date.split('-').map(Number);
        return new Date(y, m - 1, day).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    });

    const maxTemps = timeline.map(d => d.maxTemp);
    const minTemps = timeline.map(d => d.minTemp);
    const rainObserved = timeline.map(d => (d.isForecast ? null : d.precip));
    const rainForecast = timeline.map(d => (d.isForecast ? d.precip : null));

    const stageCache = timeline.map(d => calculateStage(active.type, active.plantingDate, d.date, regionId, null));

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

    const currentStage = calculateStage(active.type, active.plantingDate, todayStr, regionId, null);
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

    if (active.plantingDate) {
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
    const pDate = getActiveCrop()?.plantingDate;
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

// --- View 2: Talhoes / Culturas Comparison ---
function renderFieldsComparison(weatherData) {
    const container = document.getElementById('fields-comparison-container');
    container.innerHTML = '';

    const regionId = appState.location.regionId;
    appState.crops.forEach(c => {
        const cropInfo = getCropInfo(c.type);
        if (!cropInfo) return;
        const analysis = analyzeCropClimate({
            cropKey: c.type,
            plantingDate: c.plantingDate,
            regionId,
            weatherData
        });
        const isActive = c.id === appState.activeCropId;

        const card = document.createElement('div');
        card.className = `field-compare-card ${isActive ? 'active-card' : ''}`;
        card.innerHTML = `
            <div class="crop-card-top" style="margin-bottom:0;">
                <div>
                    <h3 style="font-size:17px;">${c.fieldName || cropInfo.name}</h3>
                    <p class="muted-text">${cropInfo.name} · Plantio ${formatLocalDateBR(c.plantingDate)}</p>
                </div>
                <div class="score-badge ${analysis.cssClass}" style="padding:6px 10px;">
                    <span class="score-number" style="font-size:18px;">${analysis.score}</span>
                    <div class="score-label-wrap"><span class="score-verdict">${analysis.label}</span></div>
                </div>
            </div>
            <div style="font-size:13px;">
                <strong>Estágio:</strong> ${analysis.stageInfo ? `${analysis.stageInfo.dap} DAP — ${analysis.stageInfo.stage}` : 'Pré-plantio'}
            </div>
            <div style="font-size:12.5px; color: var(--md-sys-color-on-surface-variant);">
                Chuva 7d: <strong>${analysis.metrics.rainNext7 ?? 0} mm</strong> ·
                Balanço 14d: <strong>${(analysis.metrics.waterBalance14d ?? 0) >= 0 ? '+' : ''}${analysis.metrics.waterBalance14d ?? 0} mm</strong> ·
                Veranico: <strong>${analysis.metrics.drySpellDays ?? 0}d</strong>
            </div>
            <div style="font-size:12.5px;">
                ${analysis.alerts[0] ? `<strong>Principal ponto:</strong> ${analysis.alerts[0].title}` : ''}
            </div>
            <div class="field-card-actions">
                <button class="btn-outlined-sm" type="button" onclick="selectActiveCrop('${c.id}'); switchView('dashboard');">
                    ${isActive ? 'Ativo no Painel' : 'Ver no Painel'}
                </button>
                <button class="btn-text btn-sm" type="button" onclick="editCropById('${c.id}')">Editar</button>
                ${appState.crops.length > 1 ? `<button class="btn-text btn-sm" style="color:var(--md-sys-color-error)" type="button" onclick="removeCropById('${c.id}')">Remover</button>` : ''}
            </div>
        `;
        container.appendChild(card);
    });
}

// --- View 3: 16-Day Weather Table ---
function renderWeather16DayTable(weatherData) {
    const container = document.getElementById('weather-table-container');
    const active = getActiveCrop();
    const cropInfo = getCropInfo(active.type);
    const regionId = appState.location.regionId;

    document.getElementById('weather-view-subtitle').textContent =
        `Local: ${appState.location.name} · Cruzamento com ${cropInfo?.name || active.type} (${active.fieldName || 'Talhão'})`;

    const days = weatherData.forecast16Days || [];
    if (days.length === 0) {
        container.innerHTML = '<p class="muted-text">Sem previsão disponível.</p>';
        return;
    }

    const rowsHtml = days.map(d => {
        const st = calculateStage(active.type, active.plantingDate, d.date, regionId, null);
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
