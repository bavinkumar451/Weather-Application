import React from 'react'
import { useState } from 'react'

const Home = () => {
  const Api_key = "14d3697b3ae27c505fb0ca599137d454";
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const OnSubmit = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeatherData(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api_key}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }
      
      const data = await response.json();
      setWeatherData(data);
    } catch (error) {
      setError(error.message || "Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      OnSubmit();
    }
  };
  return (
    <div className='home'>
        <h2>Weather App</h2>
        <h3>Enter your city to get the current weather</h3>
        <div className='search-container'>
            <input 
                type='text' 
                value={city} 
                onChange={(e) => setCity(e.target.value)} 
                onKeyPress={handleKeyPress}
                placeholder='Enter city name'
                disabled={loading}
            />
            <button 
                type='submit' 
                onClick={OnSubmit}
                disabled={loading}
            >
                {loading ? 'Loading...' : 'Get Weather'}
            </button>
        </div>
        
        {loading && <div className='loading'></div>}
        
        {error && (
          <div className='error'>
            <p>{error}</p>
          </div>
        )}
        
        {weatherData && (
          <div className='weather-container'>
            <div className='weather-main'>
              <h3>{weatherData.name}, {weatherData.sys.country}</h3>
              <div className='temperature'>
                <span className='temp-value'>{Math.round(weatherData.main.temp)}°C</span>
                <div className='weather-desc'>
                  <p>{weatherData.weather[0].main}</p>
                  <p className='desc'>{weatherData.weather[0].description}</p>
                </div>
              </div>
            </div>
            
            <div className='weather-details'>
              <div className='detail-item'>
                <span className='label'>Feels like</span>
                <span className='value'>{Math.round(weatherData.main.feels_like)}°C</span>
              </div>
              <div className='detail-item'>
                <span className='label'>Humidity</span>
                <span className='value'>{weatherData.main.humidity}%</span>
              </div>
              <div className='detail-item'>
                <span className='label'>Wind Speed</span>
                <span className='value'>{weatherData.wind.speed} m/s</span>
              </div>
              <div className='detail-item'>
                <span className='label'>Pressure</span>
                <span className='value'>{weatherData.main.pressure} hPa</span>
              </div>
            </div>
          </div>
        )}
    </div>
  )
}

export default Home