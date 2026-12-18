/**
 * Phenology Service
 * Reads calibrated crop data from AGRONOMIC_DB and computes DAP, regionalized stage,
 * and Growing Degree Days (GDD) without UTC/DST off-by-one bugs.
 */

function getDb() {
    if (typeof AGRONOMIC_DB !== 'undefined') return AGRONOMIC_DB;
    if (typeof window !== 'undefined' && window.AGRONOMIC_DB) return window.AGRONOMIC_DB;
    if (typeof require === 'function') {
        return require('./data/agronomicIndices.js').AGRONOMIC_DB;
    }
    return { crops: {}, regions: {} };
}

const CROPS = new Proxy({}, {
    get(_, prop) {
        return getDb().crops[prop];
    },
    ownKeys() {
        return Object.keys(getDb().crops);
    },
    getOwnPropertyDescriptor(_, prop) {
        const val = getDb().crops[prop];
        if (val === undefined) return undefined;
        return { enumerable: true, configurable: true, value: val };
    }
});

function parseLocalDate(dateStr) {
    if (!dateStr || typeof dateStr !== 'string') return null;
    const parts = dateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatLocalYMDFromDate(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function formatLocalDateBR(dateStr) {
    const d = parseLocalDate(dateStr);
    if (!d) return 'Não definido';
    return d.toLocaleDateString('pt-BR');
}

function diffDaysUTC(startStr, endStr) {
    const [sy, sm, sd] = startStr.split('-').map(Number);
    const [ey, em, ed] = endStr.split('-').map(Number);
    const startUtc = Date.UTC(sy, sm - 1, sd);
    const endUtc = Date.UTC(ey, em - 1, ed);
    return Math.round((endUtc - startUtc) / (1000 * 60 * 60 * 24));
}

function getCropInfo(key) {
    return getDb().crops[key] || null;
}

function listCropsByCategory() {
    const groups = {};
    const crops = getDb().crops || {};
    for (const [key, crop] of Object.entries(crops)) {
        const cat = crop.category || 'Outras';
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push({ key, ...crop });
    }
    return groups;
}

function findCropKeyByName(name) {
    if (!name) return null;
    const normalize = s => (s || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toUpperCase().trim();
    const target = normalize(name);
    const crops = getDb().crops || {};

    for (const k of Object.keys(crops)) {
        if (k === target) return k;
        if (crops[k]?.name && normalize(crops[k].name) === target) return k;
    }

    const synonyms = {
        'SOJA': 'SOY', 'SOYBEAN': 'SOY',
        'MILHO': 'CORN', 'MAIZE': 'CORN',
        'MILHO SAFRINHA': 'CORN_SAFRINHA', 'SAFRINHA': 'CORN_SAFRINHA',
        'CAFE': 'COFFEE', 'FEIJAO': 'BEANS',
        'TRIGO': 'WHEAT', 'ARROZ': 'RICE', 'GIRASSOL': 'SUNFLOWER',
        'ALGODAO': 'COTTON', 'SORGO': 'SORGHUM', 'BATATA': 'POTATO',
        'CANA': 'SUGARCANE', 'TOMATE': 'TOMATO', 'MANDIOCA': 'CASSAVA'
    };
    if (synonyms[target]) return synonyms[target];

    for (const k of Object.keys(crops)) {
        if (crops[k]?.name && normalize(crops[k].name).includes(target)) return k;
    }
    for (const [syn, k] of Object.entries(synonyms)) {
        if (target.includes(syn)) return k;
    }
    return null;
}

function getEffectiveStages(crop, regionId = null) {
    const factor = (regionId && crop.regional?.[regionId]?.cycleFactor) ? crop.regional[regionId].cycleFactor : 1;
    let prevMax = 0;
    return crop.stages.map(st => {
        if (st.maxDap >= 999) {
            return { ...st, effectiveMaxDap: st.maxDap };
        }
        const scaled = Math.max(prevMax + 1, Math.round(st.maxDap * factor));
        prevMax = scaled;
        return { ...st, effectiveMaxDap: scaled };
    });
}

function calculateGdd(timeline, startStr, endStr, tBase) {
    if (!Array.isArray(timeline) || timeline.length === 0) return null;
    let gdd = 0;
    let countedDays = 0;
    for (const day of timeline) {
        if (day.date < startStr || day.date > endStr) continue;
        if (day.maxTemp == null || day.minTemp == null) continue;
        const tMean = (day.maxTemp + day.minTemp) / 2;
        gdd += Math.max(0, tMean - tBase);
        countedDays += 1;
    }
    return countedDays > 0 ? Math.round(gdd) : 0;
}

/**
 * Calculates current crop phenological stage using UTC day difference, regional cycle factor,
 * perennial cycle wrap-around, and optional GDD accumulation from weather timeline.
 */
function calculateStage(cropKey, plantingDateStr, referenceDateStr = null, regionId = null, timeline = null) {
    if (!plantingDateStr) return null;
    const crop = getCropInfo(cropKey);
    if (!crop) return null;

    const pDate = parseLocalDate(plantingDateStr);
    if (!pDate) return null;

    const refStr = referenceDateStr || formatLocalYMDFromDate(new Date());
    const refDate = parseLocalDate(refStr);
    if (!refDate || refDate < pDate) return null;

    const totalDap = diffDaysUTC(plantingDateStr, refStr);
    const factor = (regionId && crop.regional?.[regionId]?.cycleFactor) ? crop.regional[regionId].cycleFactor : 1;
    const effectiveCycleDays = Math.max(30, Math.round((crop.cycleDays || 120) * factor));

    let dap = totalDap;
    let cycleNumber = 1;
    let gddStartStr = plantingDateStr;

    if (crop.isPerennial) {
        cycleNumber = Math.floor(totalDap / effectiveCycleDays) + 1;
        dap = totalDap % effectiveCycleDays;
        if (cycleNumber > 1) {
            const cycleStart = new Date(pDate.getFullYear(), pDate.getMonth(), pDate.getDate() + (cycleNumber - 1) * effectiveCycleDays);
            gddStartStr = formatLocalYMDFromDate(cycleStart);
        }
    }

    const stages = getEffectiveStages(crop, regionId);
    let currentStage = stages[stages.length - 1];
    for (const st of stages) {
        if (dap <= st.effectiveMaxDap) {
            currentStage = st;
            break;
        }
    }

    const gddAccumulated = timeline ? calculateGdd(timeline, gddStartStr, refStr, crop.thermal.tBase) : null;
    const gddTarget = crop.thermal.gddTotal;
    const progressPct = Math.min(100, Math.round((dap / effectiveCycleDays) * 100));

    return {
        dap,
        totalDap,
        cycleNumber,
        isPerennial: !!crop.isPerennial,
        effectiveCycleDays,
        stage: currentStage.name,
        stageOrder: currentStage.order,
        type: currentStage.type,
        isCritical: !!currentStage.critical,
        kc: currentStage.kc,
        ky: currentStage.ky,
        tMinCritical: currentStage.tMinCritical,
        tMaxCritical: currentStage.tMaxCritical,
        maxDrySpellDays: currentStage.maxDrySpellDays,
        excessRainMm7d: currentStage.excessRainMm7d,
        humidityDiseaseRisk: currentStage.humidityDiseaseRisk,
        gddAccumulated,
        gddTarget,
        progressPct
    };
}

function generateInsights(cropKey, stageInfo, weatherData, regionId = null, plantingDate = null) {
    if (typeof analyzeCropClimate === 'function') {
        const result = analyzeCropClimate({
            cropKey,
            plantingDate,
            regionId,
            weatherData
        });
        return result.alerts.map(a => ({
            type: a.severity === 'danger' || a.severity === 'warning' ? 'warning' : a.severity === 'info' ? 'info' : 'good',
            text: a.text,
            icon: a.icon
        }));
    }
    return [];
}

if (typeof window !== 'undefined') {
    window.CROPS = CROPS;
    window.parseLocalDate = parseLocalDate;
    window.formatLocalDateBR = formatLocalDateBR;
    window.diffDaysUTC = diffDaysUTC;
    window.getCropInfo = getCropInfo;
    window.listCropsByCategory = listCropsByCategory;
    window.findCropKeyByName = findCropKeyByName;
    window.getEffectiveStages = getEffectiveStages;
    window.calculateStage = calculateStage;
    window.generateInsights = generateInsights;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CROPS,
        parseLocalDate,
        formatLocalDateBR,
        diffDaysUTC,
        getCropInfo,
        listCropsByCategory,
        findCropKeyByName,
        getEffectiveStages,
        calculateStage,
        generateInsights
    };
}
