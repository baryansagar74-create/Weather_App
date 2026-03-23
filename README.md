# Smart City Weather Dashboard 🌤️

## 📌 Project Overview

The **Smart City Weather Dashboard** is a React.js-based web application that provides real-time weather information along with intelligent lifestyle suggestions. Instead of just displaying temperature, the app enhances user experience by recommending what to wear or carry based on weather conditions.

---

## 🎯 Purpose

The purpose of this project is to build a user-friendly weather dashboard that:

* Helps users quickly understand weather conditions
* Provides practical suggestions (e.g., carry umbrella, wear warm clothes)
* Demonstrates integration of APIs and real-time data handling in React

---

## 🔗 API Used

This project uses the **OpenWeatherMap API** to fetch weather data.

👉 [https://openweathermap.org/api](https://openweathermap.org/api)

The API provides:

* Current weather data
* 5-day weather forecast
* Weather condition codes for icons and logic

---

## 🚀 Features

* 🔍 Search weather by city name
* 📍 Automatic weather detection using Geolocation API
* 📅 5-day weather forecast
* 👕 Smart "What to Wear" suggestions
* 🌦️ Dynamic weather icons based on conditions
* 🎨 Background color changes based on temperature

---

## 🛠️ Technologies Used

* **Frontend:** React.js
* **API Integration:** OpenWeatherMap API
* **Styling:** CSS / Tailwind CSS (optional)
* **Browser API:** Geolocation API
* **Package Manager:** npm

---

## ⚙️ Setup & Installation

Follow these steps to run the project locally:

1. Clone the repository:

```bash
git clone https://github.com/your-username/weather-dashboard.git
cd weather-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file and add your API key:

```env
REACT_APP_WEATHER_API_KEY=your_api_key_here
```

4. Start the development server:

```bash
npm start
```


---

## 📍 Geolocation Feature

The app uses the browser's Geolocation API to automatically detect the user's location and load weather data.

> Note: Location permission must be enabled in the browser.

---

## 🔮 Future Improvements

* Save favorite cities
* Add weather alerts
* Add charts and analytics
* Dark mode support

---

