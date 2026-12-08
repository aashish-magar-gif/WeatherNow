import { useEffect, useState } from 'react'
import { getWeather } from '../services/weatherApi'

const cities = [
  'Kathmandu',
  'Pokhara',
  'London',
  'Tokyo',
  'New York',
  'Sydney',
]

function Home() {
  const [city, setCity] = useState('Kathmandu')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [unit, setUnit] = useState(
    () => localStorage.getItem('temperatureUnit') || 'C'
  )

  useEffect(() => {
    let isCurrent = true

    async function fetchWeather() {
      try {
        setLoading(true)
        setError('')

        const data = await getWeather(city)

        if (isCurrent) {
          setWeather(data)
        }
      } catch (err) {
        if (isCurrent) {
          setError(err.message)
        }
      } finally {
        if (isCurrent) {
          setLoading(false)
        }
      }
    }

    fetchWeather()

    return () => {
      isCurrent = false
    }
  }, [city])

  function handleUnitChange(event) {
    const selectedUnit = event.target.value
    setUnit(selectedUnit)
    localStorage.setItem('temperatureUnit', selectedUnit)
  }

  const temperature =
    weather && unit === 'F'
      ? (weather.temperature * 9) / 5 + 32
      : weather?.temperature

  const weatherConditions = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing Rime Fog',
    51: 'Light Drizzle',
    53: 'Moderate Drizzle',
    55: 'Dense Drizzle',
    61: 'Slight Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    71: 'Slight Snow',
    73: 'Moderate Snow',
    75: 'Heavy Snow',
    80: 'Rain Showers',
    81: 'Moderate Rain Showers',
    82: 'Violent Rain Showers',
    95: 'Thunderstorm',
  }

  return (
    <section className="weather-dashboard">
      <div className="dashboard-heading">
        <p className="eyebrow">WEATHER DASHBOARD</p>
        <h1>Weather Today</h1>
        <p>Check the current weather conditions in your city.</p>
      </div>

      <div className="weather-controls">
        <div>
          <label htmlFor="city-select">Select a city</label>
          <select
            id="city-select"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {cities.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="unit-select">Temperature unit</label>
          <select
            id="unit-select"
            value={unit}
            onChange={handleUnitChange}
          >
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
      </div>

      {loading && <p>Loading weather information...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && weather && (
        <div className="weather-content">
          <div className="weather-main">
            <h2>{weather.city}</h2>

            <p className="temperature">
              {temperature.toFixed(1)}°{unit}
            </p>

            <p>
              {weatherConditions[weather.weatherCode] ||
                'Weather information unavailable'}
            </p>
          </div>

          <div className="weather-details">
            <div className="weather-card">
              <span>Humidity</span>
              <h3>{weather.humidity}%</h3>
            </div>

            <div className="weather-card">
              <span>Temperature</span>
              <h3>
                {temperature.toFixed(1)}°{unit}
              </h3>
            </div>

            <div className="weather-card">
              <span>Time Zone</span>
              <h3>{weather.timezone}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Home