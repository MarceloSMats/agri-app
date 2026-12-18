/**
 * Pure State & Monitoring Management Module - AgriInsight
 * Separates Painel consultation state from locked monitored crops per municipality.
 */

const MONITORING_STORAGE_KEY = 'agriInsight_state_v3';
const LEGACY_STORAGE_KEY = 'agriInsight_state_v2';

function cloneLocation(loc, detectRegionFn) {
    const lat = Number(loc?.lat);
    const lon = Number(loc?.lon);
    const safeLat = Number.isFinite(lat) ? lat : -11.85;
    const safeLon = Number.isFinite(lon) ? lon : -55.51;
    const admin1 = typeof loc?.admin1 === 'string' ? loc.admin1 : '';
    const fallbackName = `${safeLat.toFixed(2)}, ${safeLon.toFixed(2)}`;
    const name = (typeof loc?.name === 'string' && loc.name.trim()) ? loc.name.trim() : fallbackName;
    const regionId = loc?.regionId || (typeof detectRegionFn === 'function' ? detectRegionFn(safeLat, safeLon, admin1) : 'CENTRO_OESTE');

    return {
        lat: safeLat,
        lon: safeLon,
        name,
        admin1,
        regionId
    };
}

function getLocationKey(location) {
    const lat = Number(location?.lat);
    const lon = Number(location?.lon);
    const safeLat = Number.isFinite(lat) ? lat : 0;
    const safeLon = Number.isFinite(lon) ? lon : 0;
    return `${safeLat.toFixed(3)}|${safeLon.toFixed(3)}`;
}

function isSameLocation(locA, locB, tolerance = 0.005) {
    if (!locA || !locB) return false;
    const latA = Number(locA.lat);
    const lonA = Number(locA.lon);
    const latB = Number(locB.lat);
    const lonB = Number(locB.lon);
    if (!Number.isFinite(latA) || !Number.isFinite(lonA) || !Number.isFinite(latB) || !Number.isFinite(lonB)) {
        return false;
    }
    return Math.abs(latA - latB) <= tolerance && Math.abs(lonA - lonB) <= tolerance;
}

function isSameMonitoringTarget(a, b) {
    if (!a || !b) return false;
    return a.type === b.type &&
        (a.plantingDate || '') === (b.plantingDate || '') &&
        isSameLocation(a.location, b.location);
}

function findMatchingMonitoredCrop(monitoredCrops, consultation) {
    if (!Array.isArray(monitoredCrops) || !consultation) return null;
    return monitoredCrops.find(item => isSameMonitoringTarget(item, consultation)) || null;
}

function sanitizeLegacyLabel(rawLabel) {
    const trimmed = typeof rawLabel === 'string' ? rawLabel.trim() : '';
    if (!trimmed) return '';
    if (/^talh[ãa]o(\b|\s|$)/i.test(trimmed)) return '';
    return trimmed;
}

function formatCityShortName(locationName) {
    if (typeof locationName !== 'string') return '';
    const trimmed = locationName.trim();
    if (!trimmed) return '';
    const firstPart = trimmed.split(',')[0].trim();
    if (firstPart) return firstPart;
    const beforeDash = trimmed.split(' - ')[0].trim();
    return beforeDash || trimmed;
}

function createDefaultMonitoringState({ detectRegionFn, getDefaultDateFn } = {}) {
    const lat = -11.85;
    const lon = -55.51;
    const admin1 = 'Mato Grosso';
    const location = cloneLocation({
        lat,
        lon,
        name: 'Sinop, Mato Grosso - BR',
        admin1
    }, detectRegionFn);
    const plantingDate = typeof getDefaultDateFn === 'function'
        ? getDefaultDateFn('SOY', lat, lon, admin1)
        : '';

    return {
        consultation: {
            type: 'SOY',
            plantingDate,
            location: cloneLocation(location, detectRegionFn)
        },
        monitoredCrops: [
            {
                id: 'mon-1',
                label: '',
                type: 'SOY',
                plantingDate,
                location: cloneLocation(location, detectRegionFn),
                locked: true
            }
        ],
        activeMonitoredId: 'mon-1',
        activeView: 'dashboard'
    };
}

function normalizeOrMigrateState(rawState, { detectRegionFn, getDefaultDateFn } = {}) {
    if (!rawState || typeof rawState !== 'object') {
        return createDefaultMonitoringState({ detectRegionFn, getDefaultDateFn });
    }

    const validViews = ['dashboard', 'crops', 'weather'];
    const activeView = validViews.includes(rawState.activeView) ? rawState.activeView : 'dashboard';

    // Current v3 format
    if (rawState.consultation && Array.isArray(rawState.monitoredCrops)) {
        const defaultState = createDefaultMonitoringState({ detectRegionFn, getDefaultDateFn });
        const consLoc = cloneLocation(rawState.consultation.location || defaultState.consultation.location, detectRegionFn);
        const consType = rawState.consultation.type || 'SOY';
        const consDate = rawState.consultation.plantingDate || (
            typeof getDefaultDateFn === 'function'
                ? getDefaultDateFn(consType, consLoc.lat, consLoc.lon, consLoc.admin1)
                : defaultState.consultation.plantingDate
        );

        const consultation = {
            type: consType,
            plantingDate: consDate,
            location: consLoc
        };

        const monitoredCrops = rawState.monitoredCrops
            .filter(item => item && item.type)
            .map((item, idx) => {
                const itemLoc = cloneLocation(item.location || consLoc, detectRegionFn);
                const itemDate = item.plantingDate || (
                    typeof getDefaultDateFn === 'function'
                        ? getDefaultDateFn(item.type, itemLoc.lat, itemLoc.lon, itemLoc.admin1)
                        : ''
                );
                return {
                    id: item.id || `mon-${idx + 1}`,
                    label: sanitizeLegacyLabel(item.label),
                    type: item.type,
                    plantingDate: itemDate,
                    location: itemLoc,
                    locked: true
                };
            });

        const matched = findMatchingMonitoredCrop(monitoredCrops, consultation);
        return {
            consultation,
            monitoredCrops,
            activeMonitoredId: matched ? matched.id : null,
            activeView
        };
    }

    // Legacy v2 format: { location, crops, activeCropId, activeView }
    if (rawState.location && Array.isArray(rawState.crops) && rawState.crops.length > 0) {
        const legacyLoc = cloneLocation(rawState.location, detectRegionFn);
        const monitoredCrops = rawState.crops
            .filter(c => c && c.type)
            .map((c, idx) => {
                const cLoc = cloneLocation(c.location || legacyLoc, detectRegionFn);
                const cDate = c.plantingDate || (
                    typeof getDefaultDateFn === 'function'
                        ? getDefaultDateFn(c.type, cLoc.lat, cLoc.lon, cLoc.admin1)
                        : ''
                );
                return {
                    id: c.id || `mon-${idx + 1}`,
                    label: sanitizeLegacyLabel(c.fieldName ?? c.label),
                    type: c.type,
                    plantingDate: cDate,
                    location: cLoc,
                    locked: true
                };
            });

        if (monitoredCrops.length === 0) {
            return createDefaultMonitoringState({ detectRegionFn, getDefaultDateFn });
        }

        const activeLegacy = monitoredCrops.find(c => c.id === rawState.activeCropId) || monitoredCrops[0];
        const consultation = {
            type: activeLegacy.type,
            plantingDate: activeLegacy.plantingDate,
            location: cloneLocation(activeLegacy.location, detectRegionFn)
        };

        return {
            consultation,
            monitoredCrops,
            activeMonitoredId: activeLegacy.id,
            activeView
        };
    }

    return createDefaultMonitoringState({ detectRegionFn, getDefaultDateFn });
}

function updateConsultation(state, { type, plantingDate, location }, detectRegionFn) {
    const nextLoc = cloneLocation(location || state.consultation?.location, detectRegionFn);
    state.consultation = {
        type: type || state.consultation?.type || 'SOY',
        plantingDate: plantingDate || state.consultation?.plantingDate || '',
        location: nextLoc
    };
    const match = findMatchingMonitoredCrop(state.monitoredCrops, state.consultation);
    state.activeMonitoredId = match ? match.id : null;
    return state.consultation;
}

function generateMonitoredId(monitoredCrops) {
    const base = `mon-${Date.now()}`;
    if (!monitoredCrops.some(c => c.id === base)) return base;
    let counter = 1;
    while (monitoredCrops.some(c => c.id === `${base}-${counter}`)) {
        counter += 1;
    }
    return `${base}-${counter}`;
}

function addMonitoredCrop(state, { type, plantingDate, location, label = '' }, detectRegionFn) {
    const normalizedCandidate = {
        type,
        plantingDate: plantingDate || '',
        location: cloneLocation(location, detectRegionFn)
    };

    const existing = findMatchingMonitoredCrop(state.monitoredCrops, normalizedCandidate);
    if (existing) {
        return { added: false, item: existing };
    }

    const item = {
        id: generateMonitoredId(state.monitoredCrops),
        label: sanitizeLegacyLabel(label),
        type: normalizedCandidate.type,
        plantingDate: normalizedCandidate.plantingDate,
        location: normalizedCandidate.location,
        locked: true
    };
    state.monitoredCrops.push(item);

    const match = findMatchingMonitoredCrop(state.monitoredCrops, state.consultation);
    state.activeMonitoredId = match ? match.id : null;

    return { added: true, item };
}

function addCurrentConsultationToMonitoring(state, detectRegionFn) {
    const result = addMonitoredCrop(state, {
        type: state.consultation.type,
        plantingDate: state.consultation.plantingDate,
        location: state.consultation.location,
        label: ''
    }, detectRegionFn);

    state.activeMonitoredId = result.item.id;
    return result;
}

function selectMonitoredCrop(state, monitoredId, detectRegionFn) {
    const item = state.monitoredCrops.find(c => c.id === monitoredId);
    if (!item) return null;

    state.consultation = {
        type: item.type,
        plantingDate: item.plantingDate,
        location: cloneLocation(item.location, detectRegionFn)
    };
    state.activeMonitoredId = item.id;
    return item;
}

function removeMonitoredCrop(state, monitoredId) {
    const beforeLen = state.monitoredCrops.length;
    state.monitoredCrops = state.monitoredCrops.filter(c => c.id !== monitoredId);
    if (state.monitoredCrops.length === beforeLen) return false;

    const match = findMatchingMonitoredCrop(state.monitoredCrops, state.consultation);
    state.activeMonitoredId = match ? match.id : null;
    return true;
}

function groupMonitoredByLocation(monitoredCrops) {
    if (!Array.isArray(monitoredCrops)) return [];
    const groupsMap = new Map();

    for (const item of monitoredCrops) {
        if (!item || !item.location) continue;
        const key = getLocationKey(item.location);
        if (!groupsMap.has(key)) {
            groupsMap.set(key, {
                key,
                location: item.location,
                earliestPlantingDate: item.plantingDate || '',
                items: []
            });
        }
        const group = groupsMap.get(key);
        group.items.push(item);
        if (item.plantingDate && (!group.earliestPlantingDate || item.plantingDate < group.earliestPlantingDate)) {
            group.earliestPlantingDate = item.plantingDate;
        }
    }

    return Array.from(groupsMap.values());
}

if (typeof window !== 'undefined') {
    window.MONITORING_STORAGE_KEY = MONITORING_STORAGE_KEY;
    window.LEGACY_STORAGE_KEY = LEGACY_STORAGE_KEY;
    window.cloneLocation = cloneLocation;
    window.getLocationKey = getLocationKey;
    window.isSameLocation = isSameLocation;
    window.isSameMonitoringTarget = isSameMonitoringTarget;
    window.findMatchingMonitoredCrop = findMatchingMonitoredCrop;
    window.sanitizeLegacyLabel = sanitizeLegacyLabel;
    window.formatCityShortName = formatCityShortName;
    window.createDefaultMonitoringState = createDefaultMonitoringState;
    window.normalizeOrMigrateState = normalizeOrMigrateState;
    window.updateConsultation = updateConsultation;
    window.addMonitoredCrop = addMonitoredCrop;
    window.addCurrentConsultationToMonitoring = addCurrentConsultationToMonitoring;
    window.selectMonitoredCrop = selectMonitoredCrop;
    window.removeMonitoredCrop = removeMonitoredCrop;
    window.groupMonitoredByLocation = groupMonitoredByLocation;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        MONITORING_STORAGE_KEY,
        LEGACY_STORAGE_KEY,
        cloneLocation,
        getLocationKey,
        isSameLocation,
        isSameMonitoringTarget,
        findMatchingMonitoredCrop,
        sanitizeLegacyLabel,
        formatCityShortName,
        createDefaultMonitoringState,
        normalizeOrMigrateState,
        updateConsultation,
        addMonitoredCrop,
        addCurrentConsultationToMonitoring,
        selectMonitoredCrop,
        removeMonitoredCrop,
        groupMonitoredByLocation
    };
}
