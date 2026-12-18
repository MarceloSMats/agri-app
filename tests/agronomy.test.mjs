import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(import.meta.dirname, '..');

const { AGRONOMIC_DB } = require(path.join(ROOT, 'js', 'data', 'agronomicIndices.js'));
const { detectBrazilRegion, getZarcSuggestion, isDateWithinWindow } = require(path.join(ROOT, 'js', 'zarc.js'));
const { calculateStage, diffDaysUTC, formatLocalDateBR } = require(path.join(ROOT, 'js', 'phenology.js'));
const { processCombinedData } = require(path.join(ROOT, 'js', 'weather.js'));
const { analyzeCropClimate } = require(path.join(ROOT, 'js', 'analysis.js'));
const monitoring = require(path.join(ROOT, 'js', 'monitoring.js'));

const REGION_KEYS = ['SUL', 'SUDESTE', 'CENTRO_OESTE', 'MATOPIBA', 'NORDESTE_SEMIARIDO', 'NORTE'];

function makeTimeline({ startDate, days, maxTemp = 28, minTemp = 18, precip = 5, et0 = 4.2, humidityMean = 68, overrides = {} }) {
    const [y, m, d] = startDate.split('-').map(Number);
    const list = [];
    for (let i = 0; i < days; i++) {
        const dt = new Date(y, m - 1, d + i);
        const dateStr = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
        const ov = overrides[dateStr] || {};
        list.push({
            date: dateStr,
            maxTemp: ov.maxTemp ?? maxTemp,
            minTemp: ov.minTemp ?? minTemp,
            precip: ov.precip ?? precip,
            et0: ov.et0 ?? et0,
            humidityMean: ov.humidityMean ?? humidityMean,
            isForecast: ov.isForecast ?? false
        });
    }
    return list;
}

test('1. Integridade da base agronômica: 54 culturas x 6 regiões em JSON e JS', () => {
    const jsonDb = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'agronomic-indices.json'), 'utf8'));
    assert.equal(Object.keys(jsonDb.crops).length, 54);
    assert.equal(Object.keys(AGRONOMIC_DB.crops).length, 54);

    for (const [key, crop] of Object.entries(AGRONOMIC_DB.crops)) {
        assert.ok(crop.name, `${key} sem nome`);
        assert.ok(crop.stages.length >= 3, `${key} sem estágios suficientes`);
        assert.ok(crop.thermal.tFrost < crop.thermal.tBase, `${key}: tFrost >= tBase`);
        assert.ok(crop.thermal.tHeatStress > crop.thermal.tOptMax, `${key}: tHeatStress <= tOptMax`);
        for (const r of REGION_KEYS) {
            assert.ok(crop.regional[r], `${key} sem região ${r}`);
            assert.ok(crop.regional[r].plantingWindow?.start, `${key}/${r} sem janela`);
        }
    }
    // Arroz não pode mais conter "Vagens"
    assert.equal(AGRONOMIC_DB.crops.RICE.stages.some(s => /vagem/i.test(s.name)), false);
});

test('2. Detecção regional do Brasil e janelas ZARC', () => {
    assert.equal(detectBrazilRegion(-11.85, -55.51, 'Mato Grosso'), 'CENTRO_OESTE');
    assert.equal(detectBrazilRegion(-23.31, -51.16, 'Paraná'), 'SUL');
    assert.equal(detectBrazilRegion(-12.15, -44.99, 'Bahia'), 'MATOPIBA');
    assert.equal(detectBrazilRegion(-9.39, -40.50, 'Pernambuco'), 'NORDESTE_SEMIARIDO');
    assert.equal(detectBrazilRegion(-21.18, -47.81, 'São Paulo'), 'SUDESTE');
    assert.equal(detectBrazilRegion(-2.44, -54.71, 'Pará'), 'NORTE');
    assert.equal(detectBrazilRegion(0, -51.07, ''), 'NORTE'); // lat=0 sem state name

    const zarcSoySul = getZarcSuggestion('SOY', -23.31, -51.16, 'Paraná');
    assert.equal(zarcSoySul.regionId, 'SUL');
    assert.equal(zarcSoySul.startFormatted, '01/10');
    assert.equal(isDateWithinWindow('2026-11-10', '10-15', '01-15'), true);
    assert.equal(isDateWithinWindow('2026-01-10', '10-15', '01-15'), true);
    assert.equal(isDateWithinWindow('2026-03-10', '10-15', '01-15'), false);
});

test('3. Fenologia: datas locais sem bug UTC, ciclo regional, perenes > 365d e GDD', () => {
    assert.equal(formatLocalDateBR('2026-10-15'), '15/10/2026');
    assert.equal(diffDaysUTC('2026-10-01', '2026-11-01'), 31);

    const timeline = makeTimeline({ startDate: '2026-10-01', days: 60, maxTemp: 30, minTemp: 20 }); // mean=25, tBase=10 => 15 GDD/dia
    const soyCO = calculateStage('SOY', '2026-10-01', '2026-11-20', 'CENTRO_OESTE', timeline); // 50 DAP
    assert.equal(soyCO.dap, 50);
    assert.ok(soyCO.gddAccumulated > 700);

    // Perene (Café) após 400 dias deve ciclar dentro de 365 dias
    const coffee = calculateStage('COFFEE', '2025-09-01', '2026-10-06', 'SUDESTE', null); // 400 dias
    assert.equal(coffee.cycleNumber, 2);
    assert.equal(coffee.dap, 35);
    assert.equal(coffee.stage, 'Florada Principal');
});

test('4. Costura Archive + Forecast com nulls e sobreposição', () => {
    const historyData = {
        daily: {
            time: ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'],
            temperature_2m_max: [31, 30, null, null],
            temperature_2m_min: [21, 20, null, null],
            precipitation_sum: [5, 0, null, null],
            et0_fao_evapotranspiration: [4.5, 4.2, null, null],
            relative_humidity_2m_mean: [75, 70, null, null]
        }
    };
    const forecastData = {
        current: { time: '2026-12-15T10:00', temperature_2m: 29, relative_humidity_2m: 72, precipitation: 0, weather_code: 1 },
        daily: {
            time: ['2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16'],
            weather_code: [1, 2, 61, 1, 0],
            temperature_2m_max: [32, 33, 28, 30, 31],
            temperature_2m_min: [22, 21, 20, 19, 20],
            precipitation_sum: [0, 0, 14, 0, 0],
            precipitation_probability_max: [10, 10, 80, 15, 5],
            et0_fao_evapotranspiration: [4.8, 5.0, 3.2, 4.5, 4.8],
            relative_humidity_2m_mean: [65, 62, 84, 70, 66]
        }
    };

    const combined = processCombinedData(forecastData, historyData, '2026-12-15');
    assert.equal(combined.timeline.length, 7);
    const dec12 = combined.timeline.find(d => d.date === '2026-12-12');
    assert.equal(dec12.maxTemp, 32); // Não bloqueado pelo null do Archive
    assert.equal(dec12.isForecast, false);
    const dec16 = combined.timeline.find(d => d.date === '2026-12-16');
    assert.equal(dec16.isForecast, true);
});

test('5. Motor de análise: cenários agronômicos distintos', () => {
    // (a) Veranico severo em R1 da Soja (50 DAP)
    const dryTimeline = makeTimeline({ startDate: '2026-10-20', days: 70, maxTemp: 31, minTemp: 21, precip: 0, et0: 5.5, humidityMean: 55 });
    const dryRes = analyzeCropClimate({
        cropKey: 'SOY',
        plantingDate: '2026-10-20',
        regionId: 'CENTRO_OESTE',
        weatherData: { todayStr: '2026-12-12', current: { temp: 25, humidity: 55, precip: 0 }, timeline: dryTimeline },
        referenceDateStr: '2026-12-12'
    });
    assert.notEqual(dryRes.status, 'FAVORAVEL');
    assert.ok(dryRes.alerts.some(a => /Veranico|Déficit/i.test(a.title)));

    // (b) Onda de calor em pendoamento (R1) do Milho
    const heatOverrides = {};
    for (let i = 55; i < 65; i++) {
        const dt = new Date(2026, 9, 1 + i);
        const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
        heatOverrides[key] = { maxTemp: 36, minTemp: 23, precip: 5 };
    }
    const heatTimeline = makeTimeline({ startDate: '2026-10-01', days: 75, maxTemp: 29, minTemp: 19, precip: 6, overrides: heatOverrides });
    const heatRes = analyzeCropClimate({
        cropKey: 'CORN',
        plantingDate: '2026-10-01',
        regionId: 'CENTRO_OESTE',
        weatherData: { todayStr: '2026-11-28', current: { temp: 34, humidity: 60, precip: 0 }, timeline: heatTimeline },
        referenceDateStr: '2026-11-28'
    });
    assert.ok(heatRes.alerts.some(a => /Estresse Térmico/i.test(a.title)));
    assert.ok(heatRes.score < 75);

    // (c) Risco de geada em Trigo no Sul
    const frostOverrides = { '2026-07-12': { minTemp: -3, maxTemp: 11, precip: 0 } };
    const frostTimeline = makeTimeline({ startDate: '2026-05-15', days: 70, maxTemp: 18, minTemp: 8, precip: 3, et0: 2.5, overrides: frostOverrides });
    const frostRes = analyzeCropClimate({
        cropKey: 'WHEAT',
        plantingDate: '2026-05-15',
        regionId: 'SUL',
        weatherData: { todayStr: '2026-07-10', current: { temp: 10, humidity: 70, precip: 0 }, timeline: frostTimeline },
        referenceDateStr: '2026-07-10'
    });
    assert.ok(frostRes.alerts.some(a => /Geada/i.test(a.title)));
    assert.ok(frostRes.score < 60);

    // (d) Chuva intensa na colheita de Soja (R8)
    const rainTimeline = makeTimeline({ startDate: '2026-09-15', days: 145, maxTemp: 28, minTemp: 19, precip: 15, et0: 4.0, humidityMean: 82 });
    const harvestRes = analyzeCropClimate({
        cropKey: 'SOY',
        plantingDate: '2026-09-15',
        regionId: 'CENTRO_OESTE',
        weatherData: { todayStr: '2027-01-25', current: { temp: 24, humidity: 85, precip: 10 }, timeline: rainTimeline },
        referenceDateStr: '2027-01-25'
    });
    assert.equal(harvestRes.stageInfo.type, 'HARVEST');
    assert.ok(harvestRes.alerts.some(a => /Colheita/i.test(a.title)));

    // (e) Cenário favorável
    const goodTimeline = makeTimeline({ startDate: '2026-10-15', days: 80, maxTemp: 28, minTemp: 19, precip: 5.5, et0: 4.2, humidityMean: 70 });
    const goodRes = analyzeCropClimate({
        cropKey: 'SOY',
        plantingDate: '2026-10-15',
        regionId: 'CENTRO_OESTE',
        weatherData: { todayStr: '2026-12-10', current: { temp: 26, humidity: 70, precip: 0 }, timeline: goodTimeline },
        referenceDateStr: '2026-12-10'
    });
    assert.equal(goodRes.status, 'FAVORAVEL');
    assert.ok(goodRes.score >= 75);
    assert.ok(goodRes.phaseHistory.length >= 3);

    // (f) Pré-plantio
    const preTimeline = makeTimeline({ startDate: '2026-10-01', days: 20, maxTemp: 29, minTemp: 19, precip: 4 });
    const preRes = analyzeCropClimate({
        cropKey: 'SOY',
        plantingDate: '2026-10-15',
        regionId: 'CENTRO_OESTE',
        weatherData: { todayStr: '2026-10-05', current: { temp: 26, humidity: 70, precip: 0 }, timeline: preTimeline },
        referenceDateStr: '2026-10-05'
    });
    assert.equal(preRes.isPrePlanting, true);
    assert.equal(preRes.status, 'FAVORAVEL');
});

test('6. Monitoramento travado por cultura/data/município, isolamento do Painel e clique único', () => {
    const getDefaultDateFn = (crop, lat, lon, admin1) => {
        const z = getZarcSuggestion(crop, lat, lon, admin1);
        return z ? `2026-${z.start}` : '2026-10-01';
    };

    // 6.1 Migração de estado legado v2 -> v3
    const legacyV2 = {
        location: { lat: -11.85, lon: -55.51, name: 'Sinop, Mato Grosso - BR', admin1: 'Mato Grosso', regionId: 'CENTRO_OESTE' },
        crops: [
            { id: 'crop-1', fieldName: 'Talhão Principal', type: 'SOY', plantingDate: '2026-10-15' },
            { id: 'crop-2', fieldName: 'Safra Especial', type: 'CORN', plantingDate: '2026-11-01' }
        ],
        activeCropId: 'crop-1',
        activeView: 'crops'
    };
    const state = monitoring.normalizeOrMigrateState(legacyV2, { detectRegionFn: detectBrazilRegion, getDefaultDateFn });
    assert.equal(state.monitoredCrops.length, 2);
    assert.equal(state.monitoredCrops[0].label, '');
    assert.equal(state.monitoredCrops[1].label, 'Safra Especial');
    assert.equal(state.monitoredCrops[0].locked, true);
    assert.equal(state.monitoredCrops[0].location.name, 'Sinop, Mato Grosso - BR');
    assert.equal(state.consultation.type, 'SOY');
    assert.equal(state.activeMonitoredId, 'crop-1');

    // 6.2 Isolamento: alterar consulta no Painel não altera nenhuma cultura monitorada
    const snapshotMonitored = structuredClone(state.monitoredCrops);
    monitoring.updateConsultation(state, {
        type: 'COFFEE',
        plantingDate: '2026-09-01',
        location: { lat: -21.18, lon: -47.81, name: 'Ribeirão Preto, São Paulo - BR', admin1: 'São Paulo' }
    }, detectBrazilRegion);
    assert.deepEqual(state.monitoredCrops, snapshotMonitored);
    assert.equal(state.activeMonitoredId, null);
    assert.equal(state.consultation.location.regionId, 'SUDESTE');

    // 6.3 Clique único adiciona consulta atual como item travado e evita duplicatas
    const click1 = monitoring.addCurrentConsultationToMonitoring(state, detectBrazilRegion);
    assert.equal(click1.added, true);
    assert.equal(state.monitoredCrops.length, 3);
    assert.equal(click1.item.locked, true);
    assert.equal(click1.item.location.name, 'Ribeirão Preto, São Paulo - BR');
    assert.equal(state.activeMonitoredId, click1.item.id);

    const click2 = monitoring.addCurrentConsultationToMonitoring(state, detectBrazilRegion);
    assert.equal(click2.added, false);
    assert.equal(state.monitoredCrops.length, 3);
    assert.equal(click2.item.id, click1.item.id);

    // 6.4 Mesma cultura em data diferente no mesmo município é aceita
    const diffDate = monitoring.addMonitoredCrop(state, {
        type: 'COFFEE',
        plantingDate: '2026-09-15',
        location: { lat: -21.18, lon: -47.81, name: 'Ribeirão Preto, São Paulo - BR', admin1: 'São Paulo' }
    }, detectBrazilRegion);
    assert.equal(diffDate.added, true);
    assert.equal(state.monitoredCrops.length, 4);

    // 6.5 Selecionar item monitorado carrega seu município/cultura/data na consulta, mantendo isolamento posterior
    const selected = monitoring.selectMonitoredCrop(state, click1.item.id, detectBrazilRegion);
    assert.equal(selected.id, click1.item.id);
    assert.equal(state.consultation.type, 'COFFEE');
    assert.equal(state.consultation.location.name, 'Ribeirão Preto, São Paulo - BR');
    assert.equal(state.activeMonitoredId, click1.item.id);

    monitoring.updateConsultation(state, {
        type: 'WHEAT',
        plantingDate: '2026-05-15',
        location: { lat: -23.31, lon: -51.16, name: 'Londrina, Paraná - BR', admin1: 'Paraná' }
    }, detectBrazilRegion);
    const reloadedSelected = state.monitoredCrops.find(c => c.id === click1.item.id);
    assert.equal(reloadedSelected.type, 'COFFEE');
    assert.equal(reloadedSelected.location.name, 'Ribeirão Preto, São Paulo - BR');

    // 6.6 Agrupamento por município para buscar clima próprio de cada município
    const groups = monitoring.groupMonitoredByLocation(state.monitoredCrops);
    assert.equal(groups.length, 2);
    const rpGroup = groups.find(g => g.location.name.includes('Ribeirão Preto'));
    assert.equal(rpGroup.items.length, 2);
    assert.equal(rpGroup.earliestPlantingDate, '2026-09-01');

    // 6.7 Remover todas as culturas monitoradas mantém consulta do Painel intacta
    for (const item of [...state.monitoredCrops]) {
        assert.equal(monitoring.removeMonitoredCrop(state, item.id), true);
    }
    assert.equal(state.monitoredCrops.length, 0);
    assert.equal(state.activeMonitoredId, null);
    assert.equal(state.consultation.type, 'WHEAT');

    // 6.8 Verificação estática: nenhum termo "talhão"/"talhões" na UI (index.html / js/app.js)
    const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const appJs = fs.readFileSync(path.join(ROOT, 'js', 'app.js'), 'utf8');
    assert.equal(/talh[ãa]o|talh[õo]es/i.test(indexHtml), false);
    assert.equal(/talh[ãa]o|talh[õo]es/i.test(appJs), false);
});
