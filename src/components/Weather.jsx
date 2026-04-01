import React from 'react';
import { 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  Sun, 
  Wind, 
  Droplets,
  CloudSnow,
  CloudSun,
  Shirt,
  Umbrella,
  ThermometerSnowflake,
  Flame
} from 'lucide-react';

const getWeatherIcon = (code) => {
  // OpenWeatherMap condition codes
  // https://openweathermap.org/weather-conditions
  if (code >= 200 && code < 300) return <CloudLightning size={80} className="weather-icon" color="#8b5cf6" />;
  if (code >= 300 && code < 600) return <CloudRain size={80} className="weather-icon" color="#60a5fa" />;
  if (code >= 600 && code < 700) return <CloudSnow size={80} className="weather-icon" color="#e2e8f0" />;
  if (code === 800) return <Sun size={80} className="weather-icon" color="#fbbf24" />;
  if (code === 801) return <CloudSun size={80} className="weather-icon" color="#94a3b8" />;
  return <Cloud size={80} className="weather-icon" color="#94a3b8" />;
};

const getAdvice = (temp, rain) => {
  let advice = [];
  
  if (rain > 20 || (rain && rain > 0)) advice.push({ icon: <Umbrella size={18} />, text: "Bring an umbrella!" });
  
  if (temp <= 10) advice.push({ icon: <ThermometerSnowflake size={18} />, text: "Wear a heavy coat." });
  else if (temp > 10 && temp <= 20) advice.push({ icon: <Shirt size={18} />, text: "A light jacket would be good." });
  else if (temp > 20 && temp <= 30) advice.push({ icon: <Shirt size={18} />, text: "T-shirt weather!" });
  else advice.push({ icon: <Flame size={18} />, text: "Stay hydrated, it's hot!" });

  return advice;
};

const Weather = ({ data, city }) => {
  const { main, weather, wind } = data;
  const temp = main.temp;
  const humidity = main.humidity;
  const windSpeed = wind.speed;
  const condition = weather[0].description;
  const code = weather[0].id;
  const rain = data.rain ? data.rain['1h'] || 0 : 0;

  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const adviceList = getAdvice(temp, rain);

  return (
    <div className="weather-card">
      <div className="location-info">
        <h2 className="city-name">{city}</h2>
        <p className="date-info">{date}</p>
      </div>

      <div className="main-weather">
        {getWeatherIcon(code)}
        <div className="temperature">
          {Math.round(temp)}°
        </div>
        <div className="weather-desc">
          {condition}
        </div>
      </div>

      <div className="advice-panel">
        <h4 className="advice-title">Smart Advice</h4>
        <div className="advice-list">
          {adviceList.map((item, index) => (
            <div key={index} className="advice-item">
              {item.icon}
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-item">
          <Droplets size={24} color="#60a5fa" />
          <span className="stat-value">{humidity}%</span>
          <span className="stat-label">Humidity</span>
        </div>
        <div className="stat-item">
          <Wind size={24} color="#94a3b8" />
          <span className="stat-value">{windSpeed} m/s</span>
          <span className="stat-label">Wind</span>
        </div>
      </div>
    </div>
  );
};

export default Weather;
