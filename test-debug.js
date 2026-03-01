import { WeatherAPI } from './services/WeatherAPI.js';

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

async function run() {
    console.log('--- START TEST ---');
    try {
        console.log('Calling fetchWeather("London")...');
        const data = await WeatherAPI.fetchWeather('London');
        console.log('TRANSFORMED DATA:', data);
    } catch (err) {
        console.log('CAUGHT ERROR:', err.message);
        if (err.stack) console.log(err.stack);
    }
    console.log('--- END TEST ---');
}

run();
