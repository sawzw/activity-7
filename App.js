import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Cross-platform alert utility (works on web, iOS, and Android)
const showAlert = (title, message, buttons = [{ text: 'OK' }]) => {
  if (Platform.OS === 'web') {
    const result = window.confirm(`${title}\n\n${message}`);
    const okButton = buttons.find(b => b.text === 'OK' || b.style !== 'cancel');
    const cancelButton = buttons.find(b => b.style === 'cancel');
    if (result && okButton?.onPress) okButton.onPress();
    if (!result && cancelButton?.onPress) cancelButton.onPress();
  } else {
    Alert.alert(title, message, buttons);
  }
};

import WeatherCard from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { WeatherAPI } from './services/WeatherAPI';

/**
 * Activity 07: Fetch Weather
 *
 * This is the main app component for the weather fetching activity.
 * Students will complete 3 TODOs to implement API integration with
 * proper loading and error state handling.
 *
 * Pre-built for Students (100% Complete):
 * - UI layout with input and button
 * - Professional styling with 44px touch targets
 * - State management setup
 * - Component integration
 *
 * Student Tasks (30-35% to complete):
 * - TODO #1: Implement API fetch in services/WeatherAPI.js
 * - TODO #2: Add loading state management
 * - TODO #3: Add error handling with try-catch
 */
export default function App() {
  // State management (100% complete)
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');

  /**
   * TODO #2: Handle Loading State (25 min)
   *
   * Students will add loading state management to this function:
   * 1. Set loading to true before fetch
   * 2. Clear previous error
   * 3. Set loading to false in finally block
   *
   * TODO #3: Handle Error State (35 min)
   *
   * Students will add error handling:
   * 1. Catch errors in catch block
   * 2. Set user-friendly error messages
   * 3. Log errors for debugging
   */
  const loadWeather = async () => {
    // Validate input
    if (!city.trim()) {
      showAlert('Empty City', 'Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await WeatherAPI.fetchWeather(city);
      setWeather(data);
    } catch (err) {
      console.error('Error loading weather:', err);
      let errorMessage = err.message || 'Failed to fetch weather data.';

      if (err.message.includes('City not found')) {
        errorMessage = `City "${city}" not found. Please check the spelling.`;
      } else if (err.message.includes('Network') || err.message.includes('fetch')) {
        errorMessage = 'Network error. Please check your internet connection.';
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Conditional rendering (100% complete)
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadWeather} />;
  }

  // Main UI (100% complete)
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="auto" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Weather Finder</Text>
            <Text style={styles.subtitle}>Get real-time weather data</Text>
          </View>

          {/* City Input */}
          <TextInput
            style={styles.input}
            placeholder="Enter city name (e.g., London)"
            placeholderTextColor="#999"
            value={city}
            onChangeText={setCity}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={loadWeather}
          />

          {/* Get Weather Button */}
          <TouchableOpacity
            style={styles.button}
            onPress={loadWeather}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Get Weather</Text>
          </TouchableOpacity>

          {/* Weather Display */}
          {weather && (
            <View style={styles.weatherContainer}>
              <WeatherCard weather={weather} cityName={city} />
            </View>
          )}

          {/* Empty State */}
          {!weather && !loading && !error && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                Enter a city name above to see the weather
              </Text>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 16,
    minHeight: 48, // Professional touch target
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    minHeight: 48, // Professional touch target
    marginBottom: 24,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  weatherContainer: {
    marginTop: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    lineHeight: 24,
  },
});
