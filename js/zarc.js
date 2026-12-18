/**
 * ZARC & Regional Agroclimatic Detection Service
 * Maps coordinates/Brazilian state (UF) to one of the 6 macro-regions
 * and reads calibrated planting windows and regional suitability from AGRONOMIC_DB.
 */

function getAgronomicDb() {
    if (typeof AGRONOMIC_DB !== 'undefined') return AGRONOMIC_DB;
    if (typeof window !== 'undefined' && window.AGRONOMIC_DB) return window.AGRONOMIC_DB;
    if (typeof require === 'function') {
        return require('./data/agronomicIndices.js').AGRONOMIC_DB;
    }
    return null;
}

function normalizeText(str) {
    return (str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

const STATE_TO_REGION = {
    'rio grande do sul': 'SUL',
    'rs': 'SUL',
    'santa catarina': 'SUL',
    'sc': 'SUL',
    'parana': 'SUL',
    'pr': 'SUL',

    'sao paulo': 'SUDESTE',
    'sp': 'SUDESTE',
    'minas gerais': 'SUDESTE',
    'mg': 'SUDESTE',
    'rio de janeiro': 'SUDESTE',
    'rj': 'SUDESTE',
    'espirito santo': 'SUDESTE',
    'es': 'SUDESTE',

    'mato grosso': 'CENTRO_OESTE',
    'mt': 'CENTRO_OESTE',
    'mato grosso do sul': 'CENTRO_OESTE',
    'ms': 'CENTRO_OESTE',
    'goias': 'CENTRO_OESTE',
    'go': 'CENTRO_OESTE',
    'distrito federal': 'CENTRO_OESTE',
    'df': 'CENTRO_OESTE',

    'tocantins': 'MATOPIBA',
    'to': 'MATOPIBA',
    'maranhao': 'MATOPIBA',
    'ma': 'MATOPIBA',

    'ceara': 'NORDESTE_SEMIARIDO',
    'ce': 'NORDESTE_SEMIARIDO',
    'rio grande do norte': 'NORDESTE_SEMIARIDO',
    'rn': 'NORDESTE_SEMIARIDO',
    'paraiba': 'NORDESTE_SEMIARIDO',
    'pb': 'NORDESTE_SEMIARIDO',
    'pernambuco': 'NORDESTE_SEMIARIDO',
    'pe': 'NORDESTE_SEMIARIDO',
    'alagoas': 'NORDESTE_SEMIARIDO',
    'al': 'NORDESTE_SEMIARIDO',
    'sergipe': 'NORDESTE_SEMIARIDO',
    'se': 'NORDESTE_SEMIARIDO',

    'amazonas': 'NORTE',
    'am': 'NORTE',
    'para': 'NORTE',
    'pa': 'NORTE',
    'rondonia': 'NORTE',
    'ro': 'NORTE',
    'acre': 'NORTE',
    'ac': 'NORTE',
    'roraima': 'NORTE',
    'rr': 'NORTE',
    'amapa': 'NORTE',
    'ap': 'NORTE'
};

/**
 * Detects Brazilian agroclimatic macro-region from state (admin1) and coordinates.
 * Works properly at lat = 0 (e.g. Macapa/AP) using Number.isFinite.
 */
function detectBrazilRegion(lat, lon, admin1 = '') {
    const normAdmin = normalizeText(admin1);
    const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);

    if (normAdmin) {
        if (normAdmin === 'bahia' || normAdmin === 'ba') {
            if (hasCoords && lon <= -43.5) return 'MATOPIBA';
            return 'NORDESTE_SEMIARIDO';
        }
        if (normAdmin === 'piaui' || normAdmin === 'pi') {
            if (hasCoords && lat <= -6.5 && lon <= -42.5) return 'MATOPIBA';
            return 'NORDESTE_SEMIARIDO';
        }
        if (STATE_TO_REGION[normAdmin]) {
            return STATE_TO_REGION[normAdmin];
        }
    }

    if (!hasCoords) return 'CENTRO_OESTE';

    // Geographic fallback when state name is unavailable (manual coordinates)
    if (lat <= -25.0 || (lat <= -22.5 && lon >= -54.6 && lon <= -48.0)) {
        return 'SUL';
    }
    if ((lat <= -19.8 && lon > -51.0) || (lat <= -14.2 && lat > -23.5 && lon >= -46.5 && lon <= -39.5)) {
        return 'SUDESTE';
    }
    if (lat > -9.5 && lon < -46.5) {
        return 'NORTE';
    }
    if (lat <= -9.5 && lat >= -13.7 && lon <= -59.8) {
        return 'NORTE'; // Rondonia / Acre
    }
    if (lat >= -15.0 && lat <= -2.0 && lon >= -50.8 && lon <= -43.0) {
        return 'MATOPIBA';
    }
    if (lat >= -18.5 && lat <= -2.5 && lon > -43.0) {
        return 'NORDESTE_SEMIARIDO';
    }
    return 'CENTRO_OESTE';
}

function getRegionInfo(regionId) {
    const db = getAgronomicDb();
    if (db && db.regions && db.regions[regionId]) {
        return db.regions[regionId];
    }
    return { id: regionId, name: regionId, climate: '' };
}

function formatMonthDayBR(mmdd) {
    if (!mmdd || !mmdd.includes('-')) return mmdd || '';
    const [m, d] = mmdd.split('-');
    return `${d}/${m}`;
}

function toMonthDayNum(mmdd) {
    const [m, d] = mmdd.split('-').map(Number);
    return m * 100 + d;
}

/**
 * Checks whether a YYYY-MM-DD date falls inside an MM-DD window (handles year wrap like 10-15..01-15).
 */
function isDateWithinWindow(dateStr, startMMDD, endMMDD) {
    if (!dateStr || !startMMDD || !endMMDD) return true;
    const parts = dateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return true;
    const current = parts[1] * 100 + parts[2];
    const start = toMonthDayNum(startMMDD);
    const end = toMonthDayNum(endMMDD);

    if (start <= end) {
        return current >= start && current <= end;
    }
    return current >= start || current <= end;
}

function getZarcSuggestion(cropKey, lat, lon = null, admin1 = '') {
    const db = getAgronomicDb();
    const regionId = detectBrazilRegion(lat, lon, admin1);
    const regionInfo = getRegionInfo(regionId);
    const crop = db?.crops?.[cropKey];
    const regional = crop?.regional?.[regionId];

    if (!regional || !regional.plantingWindow) {
        return null;
    }

    const { start, end, label } = regional.plantingWindow;
    return {
        regionId,
        regionName: regionInfo.name,
        start,
        end,
        startFormatted: formatMonthDayBR(start),
        endFormatted: formatMonthDayBR(end),
        label: label || 'Janela ZARC',
        desc: `${regionInfo.name} - ${label || 'Janela ZARC'}`,
        suitability: regional.suitability,
        frostRisk: regional.frostRisk,
        diseasePressure: regional.diseasePressure,
        notes: regional.notes
    };
}

/**
 * Computes a sensible active planting date inside the most recent planting window relative to `today`.
 */
function getDefaultPlantingDate(cropKey, lat, lon, admin1 = '', today = new Date()) {
    const suggestion = getZarcSuggestion(cropKey, lat, lon, admin1);
    const startMMDD = suggestion?.start || '10-01';
    const [m, d] = startMMDD.split('-').map(Number);

    const todayLocal = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    let year = todayLocal.getFullYear();
    const candidateThisYear = new Date(year, m - 1, d);
    if (candidateThisYear > todayLocal) {
        year -= 1;
    }
    return `${year}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

if (typeof window !== 'undefined') {
    window.detectBrazilRegion = detectBrazilRegion;
    window.getRegionInfo = getRegionInfo;
    window.formatMonthDayBR = formatMonthDayBR;
    window.isDateWithinWindow = isDateWithinWindow;
    window.getZarcSuggestion = getZarcSuggestion;
    window.getDefaultPlantingDate = getDefaultPlantingDate;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        detectBrazilRegion,
        getRegionInfo,
        formatMonthDayBR,
        isDateWithinWindow,
        getZarcSuggestion,
        getDefaultPlantingDate
    };
}
