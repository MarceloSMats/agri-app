/**
 * Agrometeorological Analysis Engine (Pure Logic)
 * Cross-references crop phenological stage & regional indices with weather windows
 * (historical phase performance + 7/15-day forecast) to compute favorability.
 */

function getDeps() {
    const db = typeof AGRONOMIC_DB !== 'undefined'
        ? AGRONOMIC_DB
        : (typeof window !== 'undefined' && window.AGRONOMIC_DB)
            ? window.AGRONOMIC_DB
            : require('./data/agronomicIndices.js').AGRONOMIC_DB;

    const pheno = typeof calculateStage === 'function'
        ? { calculateStage, parseLocalDate }
        : require('./phenology.js');

    const zarc = typeof isDateWithinWindow === 'function'
        ? { isDateWithinWindow, formatMonthDayBR }
        : require('./zarc.js');

    return { db, ...pheno, ...zarc };
}

function round1(n) {
    return Math.round(n * 10) / 10;
}

function sumBy(arr, fn) {
    return arr.reduce((acc, item) => acc + fn(item), 0);
}

function maxDrySpellLength(days, dryThresholdMm = 2) {
    let best = 0;
    let streak = 0;
    for (const d of days) {
        if ((d.precip ?? 0) < dryThresholdMm) {
            streak += 1;
            if (streak > best) best = streak;
        } else {
            streak = 0;
        }
    }
    return best;
}

function classifyScore(score) {
    if (score >= 75) return { status: 'FAVORAVEL', label: 'Favorável', cssClass: 'good' };
    if (score >= 45) return { status: 'ATENCAO', label: 'Atenção', cssClass: 'attention' };
    return { status: 'DESFAVORAVEL', label: 'Desfavorável', cssClass: 'danger' };
}

function computePhaseHistory(cropKey, plantingDate, todayStr, regionId, timeline, crop, deps) {
    if (!plantingDate || !Array.isArray(timeline) || timeline.length === 0) return [];

    const observedDays = timeline.filter(d => d.date >= plantingDate && d.date <= todayStr);
    if (observedDays.length === 0) return [];

    const groups = [];
    let current = null;

    for (const day of observedDays) {
        const st = deps.calculateStage(cropKey, plantingDate, day.date, regionId, null);
        if (!st) continue;

        if (!current || current.stageName !== st.stage) {
            if (current) groups.push(current);
            current = {
                stageName: st.stage,
                type: st.type,
                isCritical: st.isCritical,
                kc: st.kc,
                tMinCritical: st.tMinCritical,
                tMaxCritical: st.tMaxCritical + (crop.regional?.[regionId]?.tHeatAdjustment || 0),
                startDate: day.date,
                endDate: day.date,
                days: 0,
                rainMm: 0,
                etcMm: 0,
                heatDays: 0,
                coldDays: 0
            };
        }

        current.endDate = day.date;
        current.days += 1;
        current.rainMm += day.precip ?? 0;
        current.etcMm += (day.et0 ?? 4.5) * st.kc;
        if (day.maxTemp != null && day.maxTemp > current.tMaxCritical) current.heatDays += 1;
        if (day.minTemp != null && day.minTemp < current.tMinCritical) current.coldDays += 1;
    }
    if (current) groups.push(current);

    return groups.map(g => {
        const waterBalanceMm = round1(g.rainMm - g.etcMm);
        const rainMm = round1(g.rainMm);
        const etcMm = round1(g.etcMm);

        let status = 'FAVORAVEL';
        if (g.type === 'HARVEST') {
            if (rainMm > 60) status = 'DESFAVORAVEL';
            else if (rainMm > 30) status = 'ATENCAO';
        } else {
            const severeDeficit = waterBalanceMm < -35 && g.isCritical;
            const moderateDeficit = waterBalanceMm < -20;
            if (g.coldDays >= 2 || (g.heatDays >= 4 && g.isCritical) || severeDeficit) {
                status = 'DESFAVORAVEL';
            } else if (g.coldDays >= 1 || g.heatDays >= 2 || moderateDeficit) {
                status = 'ATENCAO';
            }
        }

        return {
            stageName: g.stageName,
            type: g.type,
            startDate: g.startDate,
            endDate: g.endDate,
            days: g.days,
            rainMm,
            etcMm,
            waterBalanceMm,
            heatDays: g.heatDays,
            coldDays: g.coldDays,
            status
        };
    });
}

function analyzePrePlanting({ cropKey, crop, plantingDate, regionId, regional, timeline, todayStr, deps }) {
    const next7 = timeline.filter(d => d.date >= todayStr).slice(0, 7);
    const rainNext7 = round1(sumBy(next7, d => d.precip ?? 0));
    const maxTempNext7 = next7.length ? Math.max(...next7.map(d => d.maxTemp ?? -99)) : 0;
    const minTempNext7 = next7.length ? Math.min(...next7.map(d => d.minTemp ?? 99)) : 0;

    const zarcWindow = regional?.plantingWindow;
    const withinZarc = zarcWindow ? deps.isDateWithinWindow(plantingDate, zarcWindow.start, zarcWindow.end) : true;

    let score = 85;
    const alerts = [];

    if (!withinZarc && zarcWindow) {
        score -= 25;
        alerts.push({
            severity: 'warning',
            icon: 'event_busy',
            title: 'Fora da janela ZARC',
            text: `Plantio programado fora da janela regional recomendada (${deps.formatMonthDayBR(zarcWindow.start)} a ${deps.formatMonthDayBR(zarcWindow.end)}).`
        });
    }

    if (regional?.suitability === 'RESTRITA') {
        score -= 25;
        alerts.push({
            severity: 'warning',
            icon: 'public_off',
            title: 'Baixa aptidão regional',
            text: regional.notes
        });
    } else if (regional?.suitability === 'IRRIGADA') {
        score -= 10;
        alerts.push({
            severity: 'info',
            icon: 'water_pump',
            title: 'Região exige irrigação',
            text: regional.notes
        });
    }

    if (next7.some(d => (d.minTemp ?? 99) <= crop.thermal.tFrost)) {
        score -= 35;
        alerts.push({
            severity: 'danger',
            icon: 'ac_unit',
            title: 'Risco de geada no estabelecimento',
            text: `Mínima prevista de ${minTempNext7}°C nos próximos 7 dias pode prejudicar a emergência.`
        });
    }

    if (rainNext7 < 10 && regional?.suitability !== 'IRRIGADA') {
        score -= 15;
        alerts.push({
            severity: 'warning',
            icon: 'water_drop',
            title: 'Baixa umidade para semeadura',
            text: `Apenas ${rainNext7} mm previstos nos próximos 7 dias; monitorar umidade do solo antes de semear.`
        });
    } else if (rainNext7 > 130) {
        score -= 15;
        alerts.push({
            severity: 'warning',
            icon: 'flood',
            title: 'Excesso de chuva para plantio',
            text: `${rainNext7} mm previstos em 7 dias podem dificultar operações mecanizadas e causar encharcamento.`
        });
    }

    if (alerts.length === 0) {
        alerts.push({
            severity: 'good',
            icon: 'check_circle',
            title: 'Janela de plantio favorável',
            text: 'Condições térmicas e de umidade previstas estão adequadas para o início do plantio.'
        });
    }

    score = Math.max(0, Math.min(100, Math.round(score)));
    const verdict = classifyScore(score);

    return {
        isPrePlanting: true,
        score,
        ...verdict,
        cropKey,
        cropName: crop.name,
        regionId,
        withinZarc,
        suitability: regional?.suitability || 'MEDIA',
        stageInfo: null,
        metrics: {
            rainPast7: 0,
            rainNext7,
            rainNext15: round1(sumBy(timeline.filter(d => d.date >= todayStr).slice(0, 15), d => d.precip ?? 0)),
            etcPast7: 0,
            etcNext7: 0,
            waterBalancePast7: 0,
            waterBalanceNext7: 0,
            waterBalance14d: 0,
            drySpellDays: maxDrySpellLength(next7),
            heatStressDaysNext7: 0,
            coldRiskDaysNext7: 0,
            frostRiskDaysNext7: next7.filter(d => (d.minTemp ?? 99) <= crop.thermal.tFrost).length,
            maxTempNext7: round1(maxTempNext7),
            minTempNext7: round1(minTempNext7),
            avgHumidityNext7: null
        },
        alerts,
        phaseHistory: [],
        regionalNotes: regional?.notes || ''
    };
}

/**
 * Main agrometeorological cross-analysis entry point.
 */
function analyzeCropClimate({ cropKey, plantingDate, regionId, weatherData, referenceDateStr = null }) {
    const deps = getDeps();
    const crop = deps.db.crops[cropKey];
    if (!crop || !weatherData || !Array.isArray(weatherData.timeline)) {
        return {
            score: 50,
            status: 'ATENCAO',
            label: 'Dados insuficientes',
            cssClass: 'attention',
            alerts: [{ severity: 'info', icon: 'info', title: 'Sem dados', text: 'Aguardando dados climáticos e configuração da lavoura.' }],
            metrics: {},
            phaseHistory: [],
            stageInfo: null
        };
    }

    const timeline = weatherData.timeline;
    const todayStr = referenceDateStr || weatherData.todayStr || timeline[timeline.length - 1]?.date;
    const effectiveRegion = regionId || 'CENTRO_OESTE';
    const regional = crop.regional?.[effectiveRegion] || null;

    if (!plantingDate || todayStr < plantingDate) {
        return analyzePrePlanting({ cropKey, crop, plantingDate, regionId: effectiveRegion, regional, timeline, todayStr, deps });
    }

    const stageInfo = deps.calculateStage(cropKey, plantingDate, todayStr, effectiveRegion, timeline);
    if (!stageInfo) {
        return analyzePrePlanting({ cropKey, crop, plantingDate, regionId: effectiveRegion, regional, timeline, todayStr, deps });
    }

    const pastDays = timeline.filter(d => d.date <= todayStr);
    const past7 = pastDays.slice(-7);
    const next7 = timeline.filter(d => d.date >= todayStr).slice(0, 7);
    const next15 = timeline.filter(d => d.date >= todayStr).slice(0, 15);
    const recentAndNext7 = [...past7, ...next7.filter(d => d.date > todayStr)];

    const rainPast7 = round1(sumBy(past7, d => d.precip ?? 0));
    const rainNext7 = round1(sumBy(next7, d => d.precip ?? 0));
    const rainNext15 = round1(sumBy(next15, d => d.precip ?? 0));

    const etcPast7 = round1(sumBy(past7, d => (d.et0 ?? 4.5) * stageInfo.kc));
    const etcNext7 = round1(sumBy(next7, d => (d.et0 ?? 4.5) * stageInfo.kc));

    const waterBalancePast7 = round1(rainPast7 - etcPast7);
    const waterBalanceNext7 = round1(rainNext7 - etcNext7);
    const waterBalance14d = round1(waterBalancePast7 + waterBalanceNext7);

    const drySpellDays = maxDrySpellLength(recentAndNext7, 2);
    const tHeatAdj = regional?.tHeatAdjustment || 0;
    const effectiveTMax = stageInfo.tMaxCritical + tHeatAdj;

    const heatStressDaysNext7 = next7.filter(d => d.maxTemp != null && d.maxTemp > effectiveTMax).length;
    const coldRiskDaysNext7 = next7.filter(d => d.minTemp != null && d.minTemp < stageInfo.tMinCritical).length;
    const frostRiskDaysNext7 = next7.filter(d => d.minTemp != null && d.minTemp <= crop.thermal.tFrost).length;

    const maxTempNext7 = next7.length ? round1(Math.max(...next7.map(d => d.maxTemp ?? -99))) : round1(weatherData.current?.temp ?? 0);
    const minTempNext7 = next7.length ? round1(Math.min(...next7.map(d => d.minTemp ?? 99))) : round1(weatherData.current?.temp ?? 0);

    const humDays = next7.filter(d => d.humidityMean != null);
    const avgHumidityNext7 = humDays.length
        ? Math.round(sumBy(humDays, d => d.humidityMean) / humDays.length)
        : (weatherData.current?.humidity ?? null);

    let score = 100;
    const alerts = [];

    // 1. Geada e frio crítico
    if (frostRiskDaysNext7 > 0) {
        const penalty = stageInfo.type === 'HARVEST' ? 20 : 48;
        score -= penalty;
        alerts.push({
            severity: 'danger',
            icon: 'ac_unit',
            title: 'Risco de Geada',
            text: `Mínima prevista de ${minTempNext7}°C (abaixo do limite de ${crop.thermal.tFrost}°C para ${crop.name}) nos próximos 7 dias.`
        });
    } else if (coldRiskDaysNext7 > 0) {
        const penalty = stageInfo.isCritical ? 25 : 14;
        score -= penalty;
        alerts.push({
            severity: 'warning',
            icon: 'severe_cold',
            title: 'Estresse por Frio',
            text: `${coldRiskDaysNext7} dia(s) com mínima abaixo de ${stageInfo.tMinCritical}°C em ${stageInfo.stage} podem atrasar o metabolismo ou causar esterilidade.`
        });
    }

    // 2. Estresse térmico por calor
    if (heatStressDaysNext7 > 0) {
        const perDay = stageInfo.isCritical ? 14 : 8;
        const penalty = Math.min(42, heatStressDaysNext7 * perDay);
        score -= penalty;
        alerts.push({
            severity: stageInfo.isCritical && heatStressDaysNext7 >= 2 ? 'danger' : 'warning',
            icon: 'thermostat',
            title: 'Estresse Térmico (Calor)',
            text: `${heatStressDaysNext7} dia(s) acima de ${effectiveTMax}°C (pico de ${maxTempNext7}°C) durante ${stageInfo.stage}${stageInfo.isCritical ? ' — fase crítica com risco de abortamento.' : '.'}`
        });
    }

    // 3. Déficit hídrico & veranico (não penaliza fase de colheita por falta de chuva)
    const isHarvestOrLateMat = stageInfo.type === 'HARVEST' || (stageInfo.type === 'MATURATION' && stageInfo.ky <= 0.4);
    const isIrrigatedRegion = regional?.suitability === 'IRRIGADA';

    if (!isHarvestOrLateMat) {
        const drySpellExceeded = drySpellDays >= stageInfo.maxDrySpellDays;
        const severeDeficit = waterBalance14d < -30;
        const moderateDeficit = waterBalance14d < -15;

        if (drySpellExceeded || severeDeficit) {
            const basePenalty = (stageInfo.isCritical ? 32 : 20) * Math.min(1.3, Math.max(0.7, stageInfo.ky));
            const penalty = Math.round(isIrrigatedRegion ? basePenalty * 0.55 : basePenalty);
            score -= penalty;

            alerts.push({
                severity: stageInfo.isCritical && !isIrrigatedRegion ? 'danger' : 'warning',
                icon: isIrrigatedRegion ? 'water_pump' : 'wb_sunny',
                title: isIrrigatedRegion ? 'Demanda de Irrigação Elevada' : 'Déficit Hídrico / Veranico',
                text: `Sequência de ${drySpellDays} dia(s) secos (<2 mm) e balanço hídrico de ${waterBalance14d} mm em 14d (ETc 7d: ${etcNext7} mm). ${isIrrigatedRegion ? 'Manter lâmina de irrigação em dia.' : 'Alto impacto potencial na produtividade.'}`
            });
        } else if (moderateDeficit && stageInfo.isCritical) {
            score -= isIrrigatedRegion ? 8 : 15;
            alerts.push({
                severity: 'warning',
                icon: 'water_drop',
                title: 'Atenção Hídrica em Fase Crítica',
                text: `Saldo hídrico de 14d negativo (${waterBalance14d} mm) durante ${stageInfo.stage}.`
            });
        }
    }

    // 4. Excesso de chuva / risco na colheita
    if (stageInfo.type === 'HARVEST') {
        if (rainNext7 >= stageInfo.excessRainMm7d) {
            score -= 35;
            alerts.push({
                severity: 'danger',
                icon: 'rainy',
                title: 'Risco Alto na Colheita',
                text: `Previsão de ${rainNext7} mm nos próximos 7 dias (acima de ${stageInfo.excessRainMm7d} mm) pode paralisar máquinas e degradar grãos/frutos.`
            });
        } else if (rainNext7 >= 15) {
            score -= 15;
            alerts.push({
                severity: 'warning',
                icon: 'rainy',
                title: 'Atenção na Janela de Colheita',
                text: `${rainNext7} mm previstos nos próximos 7 dias exigem planejamento de colheita nos intervalos secos.`
            });
        }
    } else if (rainNext7 >= stageInfo.excessRainMm7d) {
        score -= stageInfo.type === 'MATURATION' ? 22 : 14;
        alerts.push({
            severity: 'warning',
            icon: 'flood',
            title: 'Excesso de Precipitação',
            text: `Acumulado previsto de ${rainNext7} mm em 7 dias pode causar encharcamento ou prejudicar qualidade na ${stageInfo.stage}.`
        });
    }

    // 5. Pressão fitossanitária (umidade alta + chuva)
    if (avgHumidityNext7 != null && avgHumidityNext7 >= stageInfo.humidityDiseaseRisk && rainNext7 >= 30 && stageInfo.type !== 'HARVEST') {
        const pressureMult = regional?.diseasePressure === 'ALTA' ? 1.3 : regional?.diseasePressure === 'BAIXA' ? 0.7 : 1.0;
        score -= Math.round(12 * pressureMult);
        alerts.push({
            severity: 'warning',
            icon: 'coronavirus',
            title: 'Alerta Fitossanitário',
            text: `Umidade média prevista de ${avgHumidityNext7}% com ${rainNext7} mm de chuva em 7d favorece doenças fúngicas e bacterianas.`
        });
    }

    // 6. ZARC e aptidão regional
    const zarcWindow = regional?.plantingWindow;
    const withinZarc = zarcWindow ? deps.isDateWithinWindow(plantingDate, zarcWindow.start, zarcWindow.end) : true;
    if (!withinZarc && zarcWindow) {
        score -= 10;
        alerts.push({
            severity: 'info',
            icon: 'event_note',
            title: 'Plantio fora da janela ZARC',
            text: `A data de referência (${plantingDate.split('-').reverse().join('/')}) está fora da janela regional recomendada (${deps.formatMonthDayBR(zarcWindow.start)} a ${deps.formatMonthDayBR(zarcWindow.end)}).`
        });
    }

    if (regional?.suitability === 'RESTRITA') {
        score -= 15;
        alerts.push({
            severity: 'warning',
            icon: 'warning',
            title: 'Aptidão Regional Restrita',
            text: regional.notes
        });
    } else if (regional?.suitability === 'IRRIGADA' && !alerts.some(a => a.title.includes('Irrigação'))) {
        alerts.push({
            severity: 'info',
            icon: 'water_pump',
            title: 'Cultivo Recomendado sob Irrigação',
            text: regional.notes
        });
    }

    score = Math.max(0, Math.min(100, Math.round(score)));
    const verdict = classifyScore(score);

    const hasProblem = alerts.some(a => a.severity === 'danger' || a.severity === 'warning');
    if (!hasProblem) {
        alerts.unshift({
            severity: 'good',
            icon: 'check_circle',
            title: 'Condições Favoráveis',
            text: `Clima equilibrado para ${stageInfo.stage}: balanço hídrico 14d de ${waterBalance14d >= 0 ? '+' : ''}${waterBalance14d} mm e extremos térmicos dentro da faixa da cultura.`
        });
    }

    const phaseHistory = computePhaseHistory(cropKey, plantingDate, todayStr, effectiveRegion, timeline, crop, deps);

    return {
        isPrePlanting: false,
        score,
        ...verdict,
        cropKey,
        cropName: crop.name,
        regionId: effectiveRegion,
        withinZarc,
        suitability: regional?.suitability || 'MEDIA',
        stageInfo,
        metrics: {
            rainPast7,
            rainNext7,
            rainNext15,
            etcPast7,
            etcNext7,
            waterBalancePast7,
            waterBalanceNext7,
            waterBalance14d,
            drySpellDays,
            heatStressDaysNext7,
            coldRiskDaysNext7,
            frostRiskDaysNext7,
            maxTempNext7,
            minTempNext7,
            avgHumidityNext7
        },
        alerts,
        phaseHistory,
        regionalNotes: regional?.notes || ''
    };
}

if (typeof window !== 'undefined') {
    window.analyzeCropClimate = analyzeCropClimate;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        analyzeCropClimate,
        maxDrySpellLength,
        classifyScore
    };
}
