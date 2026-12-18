/**
 * Weather Service using Open-Meteo API (Forecast + Archive)
 * No API Key required.
 */

const WEATHER_CODES = {
    0: 'Céu Limpo',
    1: 'Principalmente Limpo',
    2: 'Parcialmente Nublado',
    3: 'Nublado',
    45: 'Nevoeiro',
    48: 'Nevoeiro com Geada',
    51: 'Garoa Leve',
    53: 'Garoa Moderada',
    55: 'Garoa Densa',
    56: 'Garoa Congelante Leve',
    57: 'Garoa Congelante Densa',
    61: 'Chuva Leve',
    63: 'Chuva Moderada',
    65: 'Chuva Forte',
    66: 'Chuva Congelante Leve',
    67: 'Chuva Congelante Forte',
    71: 'Neve Leve',
    73: 'Neve Moderada',
    75: 'Neve Forte',
    77: 'Grãos de Neve',
    80: 'Pancadas de Chuva Leves',
    81: 'Pancadas de Chuva Moderadas',
    82: 'Pancadas de Chuva Violentas',
    85: 'Pancadas de Neve Leves',
    86: 'Pancadas de Neve Fortes',
    95: 'Tempestade: Leve ou Moderada',
    96: 'Tempestade com Granizo Leve',
    99: 'Tempestade com Granizo Forte'
};

const WEATHER_ICONS = {
    0: 'sunny',
    1: 'partly_cloudy_day',
    2: 'partly_cloudy_day',
    3: 'cloud',
    45: 'foggy',
    48: 'foggy',
    51: 'rainy',
    53: 'rainy',
    55: 'rainy',
    56: 'weather_mix',
    57: 'weather_mix',
    61: 'rainy',
    63: 'rainy',
    65: 'thunderstorm',
    66: 'weather_mix',
    67: 'weather_mix',
    71: 'weather_snowy',
    73: 'weather_snowy',
    75: 'weather_snowy',
    77: 'weather_snowy',
    80: 'rainy',
    81: 'rainy',
    82: 'thunderstorm',
    85: 'weather_snowy',
    86: 'weather_snowy',
    95: 'thunderstorm',
    96: 'thunderstorm',
    99: 'thunderstorm'
};

const WEATHER_CACHE_TTL_MS = 15 * 60 * 1000;
const memoryWeatherCache = new Map();

function formatLocalYMD(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function getCachedWeather(cacheKey) {
    const now = Date.now();
    const mem = memoryWeatherCache.get(cacheKey);
    if (mem && now - mem.ts < WEATHER_CACHE_TTL_MS) {
        return mem.data;
    }

    const parts = cacheKey.split('|');
    if (parts.length === 3) {
        const prefix = `${parts[0]}|${parts[1]}|`;
        const requestedStart = parts[2];
        for (const [key, entry] of memoryWeatherCache.entries()) {
            if (key.startsWith(prefix) && now - entry.ts < WEATHER_CACHE_TTL_MS) {
                const entryStart = key.slice(prefix.length);
                if (entryStart <= requestedStart) {
                    return entry.data;
                }
            }
        }
    }

    if (typeof sessionStorage !== 'undefined') {
        try {
            const raw = sessionStorage.getItem(`agri_weather_${cacheKey}`);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && now - parsed.ts < WEATHER_CACHE_TTL_MS) {
                    memoryWeatherCache.set(cacheKey, parsed);
                    return parsed.data;
                }
            }
        } catch (_) {
            // Ignore storage quota/serialization issues
        }
    }
    return null;
}

function setCachedWeather(cacheKey, data) {
    const entry = { ts: Date.now(), data };
    memoryWeatherCache.set(cacheKey, entry);
    if (typeof sessionStorage !== 'undefined') {
        try {
            sessionStorage.setItem(`agri_weather_${cacheKey}`, JSON.stringify(entry));
        } catch (_) {
            // Ignore storage quota issues
        }
    }
}

async function fetchWeatherData(lat, lon, plantingDateStr, options = {}) {
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;

    const today = new Date();
    const prevYear = today.getFullYear() - 1;
    let startDateObj = new Date(prevYear, 6, 1); // July 1st of previous year

    if (plantingDateStr) {
        const [pYear, pMonth, pDay] = plantingDateStr.split('-').map(Number);
        if (pYear && pMonth && pDay) {
            const pDate = new Date(pYear, pMonth - 1, pDay);
            const customStart = new Date(pDate);
            customStart.setMonth(customStart.getMonth() - 1);
            if (customStart < startDateObj) {
                startDateObj = customStart;
            }
        }
    }

    const startDate = formatLocalYMD(startDateObj);
    const archiveEndObj = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2);
    const archiveEndStr = formatLocalYMD(archiveEndObj);

    const cacheKey = `${lat.toFixed(3)}|${lon.toFixed(3)}|${startDate}`;
    if (!options.forceRefresh) {
        const cached = getCachedWeather(cacheKey);
        if (cached) return cached;
    }

    const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,et0_fao_evapotranspiration,relative_humidity_2m_mean&timezone=auto&past_days=7&forecast_days=16`;
    const archiveUrl = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${startDate}&end_date=${archiveEndStr}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,et0_fao_evapotranspiration,relative_humidity_2m_mean&timezone=auto`;

    try {
        const fetchOpts = options.signal ? { signal: options.signal } : {};
        const [forecastResp, historyResp] = await Promise.all([
            fetch(forecastUrl, fetchOpts),
            archiveEndObj >= startDateObj ? fetch(archiveUrl, fetchOpts) : Promise.resolve(null)
        ]);

        if (!forecastResp.ok) throw new Error('Falha no Forecast');

        const forecastData = await forecastResp.json();
        const historyData = historyResp && historyResp.ok ? await historyResp.json() : null;

        const processed = processCombinedData(forecastData, historyData);
        setCachedWeather(cacheKey, processed);
        return processed;
    } catch (error) {
        if (error.name === 'AbortError') return null;
        console.error('Erro no serviço de clima:', error);
        return null;
    }
}

function processCombinedData(forecastData, historyData, todayOverride = null) {
    const dayMap = new Map();
    const todayStr = todayOverride ||
        (forecastData?.current?.time ? forecastData.current.time.slice(0, 10) : null) ||
        formatLocalYMD(new Date());

    const ingestDaily = (sourceObj, fromHistory) => {
        if (!sourceObj || !sourceObj.daily || !Array.isArray(sourceObj.daily.time)) return;
        const daily = sourceObj.daily;

        daily.time.forEach((date, i) => {
            const maxTemp = daily.temperature_2m_max ? daily.temperature_2m_max[i] : null;
            const minTemp = daily.temperature_2m_min ? daily.temperature_2m_min[i] : null;
            const rawPrecip = daily.precipitation_sum ? daily.precipitation_sum[i] : null;

            // Archive API returns nulls for the most recent 2-5 days; skip them so Forecast fills the gap
            if (maxTemp === null || maxTemp === undefined || minTemp === null || minTemp === undefined) {
                return;
            }

            const code = daily.weather_code && daily.weather_code[i] != null
                ? daily.weather_code[i]
                : (fromHistory ? -1 : 0);

            const et0 = daily.et0_fao_evapotranspiration && daily.et0_fao_evapotranspiration[i] != null
                ? daily.et0_fao_evapotranspiration[i]
                : null;

            const humidityMean = daily.relative_humidity_2m_mean && daily.relative_humidity_2m_mean[i] != null
                ? daily.relative_humidity_2m_mean[i]
                : null;

            const precipProb = daily.precipitation_probability_max && daily.precipitation_probability_max[i] != null
                ? daily.precipitation_probability_max[i]
                : null;

            const isForecast = date > todayStr;

            dayMap.set(date, {
                date,
                maxTemp,
                minTemp,
                precip: rawPrecip != null ? rawPrecip : 0,
                et0,
                humidityMean,
                precipProb,
                code,
                desc: WEATHER_CODES[code] || (fromHistory ? 'Histórico' : 'Variável'),
                icon: WEATHER_ICONS[code] || 'cloud',
                isForecast
            });
        });
    };

    // 1. Ingest older archive records (ignoring null entries)
    if (historyData) ingestDaily(historyData, true);
    // 2. Overwrite recent past + forecast days with higher-freshness forecast API data
    if (forecastData) ingestDaily(forecastData, false);

    const fullTimeline = Array.from(dayMap.values()).sort((a, b) => a.date.localeCompare(b.date));

    const currentRaw = forecastData?.current || {};
    const currentCode = currentRaw.weather_code ?? 0;

    return {
        todayStr,
        current: {
            temp: currentRaw.temperature_2m ?? 0,
            humidity: currentRaw.relative_humidity_2m ?? 0,
            precip: currentRaw.precipitation ?? 0,
            code: currentCode,
            desc: WEATHER_CODES[currentCode] || 'Variável',
            icon: WEATHER_ICONS[currentCode] || 'cloud'
        },
        timeline: fullTimeline,
        forecast7Days: fullTimeline.filter(d => d.date >= todayStr).slice(0, 7),
        forecast16Days: fullTimeline.filter(d => d.date >= todayStr).slice(0, 16)
    };
}

if (typeof window !== 'undefined') {
    window.WEATHER_CODES = WEATHER_CODES;
    window.WEATHER_ICONS = WEATHER_ICONS;
    window.fetchWeatherData = fetchWeatherData;
    window.processCombinedData = processCombinedData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        WEATHER_CODES,
        WEATHER_ICONS,
        fetchWeatherData,
        processCombinedData
    };
}
