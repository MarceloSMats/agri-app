/**
 * Location Service using Open-Meteo Geocoding API
 */

async function searchCity(query, options = {}) {
    if (!query || query.trim().length < 3) return [];

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=8&language=pt&format=json`;

    try {
        const response = await fetch(url, { signal: options.signal });
        if (!response.ok) throw new Error('Falha na busca de cidades');
        const data = await response.json();

        if (!data.results) return [];

        return data.results.map(city => ({
            name: city.name,
            admin1: city.admin1 || '',
            country: city.country || '',
            countryCode: city.country_code || '',
            lat: city.latitude,
            lon: city.longitude,
            displayName: [city.name, city.admin1, city.country_code].filter(Boolean).join(', ')
        }));
    } catch (error) {
        if (error.name === 'AbortError') return [];
        console.error('Geocoding Error:', error);
        return [];
    }
}

if (typeof window !== 'undefined') {
    window.searchCity = searchCity;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { searchCity };
}
