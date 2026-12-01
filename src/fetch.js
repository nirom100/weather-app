import {
  mapCurrentHourForecast,
  mapDetailForecast,
  mapThreeDayForecast,
} from "./mapper";

import { getConditionImagePath } from "./conditions";

const BASE_URL = "https://api.weatherapi.com/v1";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getDailyForecast(currentCity, days, date) {
  const params = new URLSearchParams({
    q: currentCity,
    days: days,
    dt: date,
    key: API_KEY,
    lang: "de",
  });

  try {
    const response = await fetch(`${BASE_URL}/forecast.json?${params}`);

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return mapResultToObj(result);
  } catch (error) {
    console.error("Request failed: ", error.message);
  }
}

function mapResultToObj(result) {
  console.log(result);
  const location = result.location;
  const currentData = result.current;
  const forecastDayData = result.forecast?.forecastday?.[0]?.day;

  return {
    city: location.name,
    currentTemp: currentData.temp_c,
    description: currentData.condition.text,
    condition: getConditionImagePath(
      currentData.condition.code,
      currentData.is_day,
    ),
    minTemp: forecastDayData.mintemp_c,
    maxTemp: forecastDayData.maxtemp_c,
    maxWind: forecastDayData.maxwind_kph,
    dayHour: mapCurrentHourForecast(result),
    threeDayForecast: mapThreeDayForecast(result),
    detailForecast: mapDetailForecast(result),
  };
}
