# Wetter App

A weather app built with plain JavaScript and SCSS. It shows the current weather and forecasts for a list of favorite cities, using data from [WeatherAPI](https://www.weatherapi.com/). The interface is in German.

## Features

- **City list:** your favorite cities with current temperature, conditions, daily low/high and a background image that matches the weather
- **Search:** finds cities as you type (autocomplete, debounced)
- **Detail view:** for one city:
  - current weather
  - hourly forecast for the next 24 hours
  - 3-day forecast
  - details: humidity, feels-like temperature, sunrise and sunset, precipitation, UV index
- **Favorites:** add a city from its detail view, or remove cities from the list in edit mode ("Bearbeiten"). Favorites are saved in `localStorage`. On first start, the list contains a few default cities.

## Tech stack

- [Vite](https://vite.dev/) for the dev server and build
- [Sass](https://sass-lang.com/) (SCSS) for styles
- Vanilla JavaScript (ES modules), no framework
- [WeatherAPI](https://www.weatherapi.com/) for weather data

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) and npm
- A free API key from [WeatherAPI](https://www.weatherapi.com/signup.aspx)

### Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root and add your API key:

   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

   `.env` is listed in `.gitignore`, so your key is not committed.

3. Start the dev server:

   ```bash
   npm run dev
   ```

   Then open the URL that Vite prints (usually http://localhost:5173).

### Scripts

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Starts the dev server with hot reload     |
| `npm run build`   | Builds the app into `dist/`               |
| `npm run preview` | Serves the production build locally       |

## Project structure

```
weather-app/
├── index.html            # Markup for all three views (loading, list, detail)
├── src/
│   ├── main.js           # Entry point: loads favorites, switches views
│   ├── api.js            # Requests to WeatherAPI (search, forecast)
│   ├── mapper.js         # Turns API responses into the data the views need
│   ├── cityList.js       # List view: city cards, search, edit mode
│   ├── detail.js         # Detail view: current weather and forecasts
│   ├── conditions.js     # Maps weather condition codes to background images
│   ├── utils.js          # Helpers: date/time formatting, debounce
│   ├── conditionImages/  # Day and night background images
│   └── styles/           # SCSS: variables, mixins and styles per view
└── package.json
```
