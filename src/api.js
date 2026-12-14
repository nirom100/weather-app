import {
  mapBasicForecast,
  mapCurrentHourForecast,
  mapDetailForecast,
  mapThreeDayForecast,
} from "./mapper";

const BASE_URL = "https://api.weatherapi.com/v1";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getAutocomplete(input) {
  const params = new URLSearchParams({
    q: input,
    key: API_KEY,
  });

  try {
    const response = await fetch(`${BASE_URL}/search.json?${params}`);

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error("Request failed: ", error.message);
  }
}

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
  console.log("mainresult", result);

  return {
    basicForecast: mapBasicForecast(result),
    dayHour: mapCurrentHourForecast(result),
    threeDayForecast: mapThreeDayForecast(result),
    detailForecast: mapDetailForecast(result),
  };
}

function mapSearchToObj(result) {
  //TODO: impl logic
}
