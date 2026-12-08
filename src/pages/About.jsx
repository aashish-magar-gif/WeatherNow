import { CloudSun, Code, Globe, Thermometer } from 'lucide-react'

function About() {
  return (
    <section className="about-page">
      <div className="about-heading">
        <p className="eyebrow">ABOUT WEATHERNow</p>
        <h1>About WeatherNow</h1>
        <p>
          WeatherNow is a simple weather application that helps users
          check current weather conditions in cities around the world.
        </p>
      </div>

      <div className="about-content">
        <div className="about-card">
          <CloudSun size={30} />
          <h2>Our Purpose</h2>
          <p>
            The purpose of WeatherNow is to provide users with quick
            and accessible weather information. Users can select a
            city and view its current temperature, humidity, and
            weather conditions.
          </p>
        </div>

        <div className="about-card">
          <Thermometer size={30} />
          <h2>Main Features</h2>
          <p>
            WeatherNow supports multiple city selections, automatic
            weather updates, and Celsius and Fahrenheit temperature
            units. It also remembers the selected temperature unit
            using Local Storage.
          </p>
        </div>

        <div className="about-card">
          <Code size={30} />
          <h2>Technologies Used</h2>
          <p>
            The application is developed using React and Vite.
            React Router handles page navigation, while the Fetch API
            retrieves weather information from Open-Meteo. React
            Hooks manage application state and side effects.
          </p>
        </div>

        <div className="about-card">
          <Globe size={30} />
          <h2>Weather Data</h2>
          <p>
            WeatherNow uses the Open-Meteo geocoding and weather APIs
            to find city locations and retrieve current weather
            information without requiring an API key.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About