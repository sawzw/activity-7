import { WeatherAPI } from './services/WeatherAPI.js';

async function verify() {
    console.log('--- OPEN-METEO VERIFICATION ---');
    const cities = ['London', 'New York', 'Tokyo', 'InvalidCity123'];

    for (const city of cities) {
        console.log(`\nTesting: ${city}`);
        try {
            const data = await WeatherAPI.fetchWeather(city);
            console.log('✅ Success:', JSON.stringify(data, null, 2));
        } catch (err) {
            console.log('❌ Expected Error caught:', err.message);
        }
    }
    console.log('\n--- VERIFICATION END ---');
}

verify();
