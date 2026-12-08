const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

export async function getWeather(city) {
  try {
    // Find the geographical coordinates of the city
    const geoResponse = await fetch(
      `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    )

    if (!geoResponse.ok) {
      throw new Error('Unable to find city location.')
    }

    const geoData = await geoResponse.json()

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found.')
    }

    const { latitude, longitude } = geoData.results[0]

    // Fetch current weather using geographical coordinates
    const weatherResponse = await fetch(
      `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,is_day&timezone=auto`
    )

    if (!weatherResponse.ok) {
      throw new Error('Unable to retrieve weather information.')
    }

    const weatherData = await weatherResponse.json()

    return {
      city,
      temperature: weatherData.current.temperature_2m,
      humidity: weatherData.current.relative_humidity_2m,
      weatherCode: weatherData.current.weather_code,
      isDay: weatherData.current.is_day,
      timezone: weatherData.timezone,
    }

  } catch (error) {
  throw new Error(
    error.message || 'Something went wrong while fetching weather.',
    { cause: error }
  )
    }
}