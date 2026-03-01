import { WeatherAPI } from './services/WeatherAPI.js';

async function testFetch() {
    console.log('Testing WeatherAPI.fetchWeather("London")...');
    try {
        const data = await WeatherAPI.fetchWeather('London');
        console.log('Success!', data);

        console.log('\nTesting WeatherAPI.fetchWeather("InvalidCity123")...');
        try {
            await WeatherAPI.fetchWeather('InvalidCity123');
        } catch (err) {
            console.log('Correctly handled error:', err.message);
        }
    } catch (err) {
        console.error('Test failed:', err);
    }
}

testFetch();
