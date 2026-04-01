import React, { useState, useEffect } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import Weather from './components/Weather';
import Forecast from './components/Forecast';
import './App.css';

function App() {
  const [city, setCity] = useState('London');
  const [searchQuery, setSearchQuery] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [bgClass, setBgClass] = useState('bg-default');

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const updateBackground = (temp) => {
    if (temp <= 15) setBgClass('bg-cold');
    else if (temp > 15 && temp <= 25) setBgClass('bg-warm');
    else setBgClass('bg-hot');
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
        fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
      ]);

      if (!weatherRes.ok || !forecastRes.ok) throw new Error('Failed to fetch weather data');

      const weather = await weatherRes.json();
      const forecast = await forecastRes.json();

      setWeatherData(weather);
      setForecastData(forecast);
      setCity(`${weather.name}, ${weather.sys.country}`);
      updateBackground(weather.main.temp);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(cityName)}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoRes.json();

      // Handle 401 Unauthorized or other error objects
      if (geoData.cod && geoData.cod !== 200) {
        throw new Error(geoData.message || 'API Error occured');
      }

      // Ensure we have an array and at least one result
      if (!Array.isArray(geoData) || geoData.length === 0) {
        throw new Error('City not found. Please try another name.');
      }

      const { lat, lon } = geoData[0];
      await fetchWeatherByCoords(lat, lon);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        () => {
          fetchWeatherByCity('London'); // Fallback to London
        }
      );
    } else {
      fetchWeatherByCity('London');
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchWeatherByCity(searchQuery);
      setSearchQuery('');
    }
  };

  return (
    <div className={`app-wrapper ${bgClass}`}>
      <div className="app-container">
        <form className="search-container" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search for a city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            <Search size={20} />
          </button>
        </form>

        {error && (
          <div className="error-message">
            <AlertCircle size={20} style={{ marginBottom: '8px' }} />
            <p>{error}</p>
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Fetching weather data...</p>
          </div>
        ) : (
          <>
            {weatherData && <Weather data={weatherData} city={city} />}
            {forecastData && <Forecast data={forecastData} />}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
