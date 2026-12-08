# WeatherNow – Weather Application

## Project Overview

WeatherNow is a responsive, client-side weather application developed using React. It allows users to check current weather conditions in different cities around the world. Users can view temperature, humidity, weather conditions, and time zone information through a simple and user-friendly interface.

The application uses the Open-Meteo API to retrieve weather information and React Router for navigation between pages.

## Project Objectives

- Develop a responsive multi-page weather application using React.
- Retrieve real-time weather information from an external API.
- Allow users to select different global cities.
- Display temperature, humidity, and weather conditions.
- Provide Celsius and Fahrenheit temperature options.
- Save user preferences using Local Storage.
- Implement navigation using React Router.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development environment and build tool |
| React Router DOM | Page navigation |
| JavaScript | Application functionality |
| CSS | Styling and responsive design |
| Lucide React | Icons |
| Fetch API | Retrieving weather data |
| Open-Meteo API | Weather and geocoding data |
| Local Storage | Saving temperature preferences |

## Main Features

- **Weather Dashboard:** Displays current weather information.
- **Multiple Cities:** Supports Kathmandu, Pokhara, London, Tokyo, New York, and Sydney.
- **Weather Information:** Shows temperature, humidity, weather conditions, and time zone.
- **Temperature Conversion:** Allows users to switch between Celsius and Fahrenheit.
- **Local Storage:** Remembers the selected temperature unit after refreshing the browser.
- **About Page:** Provides information about the application, its features, and technologies.
- **Contact Page:** Includes a contact form with input validation and submission feedback.
- **Responsive Design:** Adjusts the application layout for desktop, tablet, and mobile screens.
- **Client-Side Navigation:** Uses React Router to navigate between pages without full-page refreshes.

## Weather API

WeatherNow uses the Open-Meteo API to retrieve weather information.

Two API services are used:

1. **Geocoding API:** Finds the geographical coordinates of the selected city.
2. **Weather Forecast API:** Retrieves weather information using the city's coordinates.

Open-Meteo does not require an API key for normal non-commercial use.

Official API documentation:

https://open-meteo.com/en/docs

https://open-meteo.com/en/docs/geocoding-api

## Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual repository URL after publishing the project on GitHub.

### 2. Open the Project Directory

```bash
cd Weatherapp
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local address displayed in the terminal to access WeatherNow in your browser.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run lint` | Checks the code using