import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  CloudSnow, 
  CloudSun 
} from 'lucide-react';

const ForecastIcon = ({ code }) => {
  // OpenWeatherMap condition codes
  if (code >= 200 && code < 300) return <CloudLightning size={24} color="#8b5cf6" />;
  if (code >= 300 && code < 600) return <CloudRain size={24} color="#60a5fa" />;
  if (code >= 600 && code < 700) return <CloudSnow size={24} color="#e2e8f0" />;
  if (code === 800) return <Sun size={24} color="#fbbf24" />;
  if (code === 801) return <CloudSun size={24} color="#94a3b8" />;
  return <Cloud size={24} color="#94a3b8" />;
};

const Forecast = ({ data }) => {
  // Filter for mid-day forecasts (around 12:00:00) to represent each day
  const dailyData = data.list.filter(item => item.dt_txt.includes('12:00:00')).slice(0, 5);

  return (
    <div className="forecast-container">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {dailyData.map((day, index) => {
          const date = new Date(day.dt * 1000);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const temp = Math.round(day.main.temp);
          const conditionCode = day.weather[0].id;

          return (
            <div key={index} className="forecast-item">
              <span className="forecast-day">{dayName}</span>
              <ForecastIcon code={conditionCode} />
              <span className="forecast-temp">{temp}°</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;
