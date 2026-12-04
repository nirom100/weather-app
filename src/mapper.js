import { formatTime } from "./utils.js";
import { getConditionImagePath } from "./conditions.js";

export function mapDetailForecast(result) {
  const current = result.current;
  const astro = result.forecast?.forecastday?.[0]?.astro;

  return [
    { title: "Feuchtigkeit", value: `${current.humidity}%` },
    { title: "Gefühlt", value: `${current.feelslike_c}°` },
    { title: "Sonnenaufgang", value: formatTime(astro.sunrise) + " Uhr" },
    { title: "Sonnenuntergang", value: formatTime(astro.sunset) + " Uhr" },
    { title: "Niederschlag", value: `${current.precip_mm}mm` },
    { title: "UV-Index", value: current.uv },
  ];
}

export function mapThreeDayForecast(result) {
  const forecast = result.forecast?.forecastday ?? [];

  const days = forecast.slice(0, 3).map((item) => {
    return {
      date: item.date,
      icon: item.day?.condition?.icon,
      max_temp: item.day?.maxtemp_c,
      min_temp: item.day?.mintemp_c,
      wind: item.day?.maxwind_kph,
    };
  });

  return days;
}

export function mapCurrentHourForecast(result) {
  // Get day 0 + 1
  const today = result.forecast?.forecastday[0].hour;
  const tomorrow = result.forecast?.forecastday[1].hour;

  // get current hour
  const time = result.location.localtime.split(" ")[1];
  const hour = Number(time.split(":")[0]);

  // determine lengths of arrays & combine
  const hoursToday = today.slice(hour);
  const missingLength = 24 - hoursToday.length;
  const missingTomorrow = tomorrow.slice(0, missingLength);

  const merged = hoursToday.concat(missingTomorrow);
  return merged;
}

export function mapBasicForecast(result) {
  const location = result.location;
  const currentData = result.current;
  const forecastDayData = result.forecast?.forecastday?.[0]?.day;

  return {
    city: location.name,
    country: location.country,
    currentTemp: currentData.temp_c,
    description: currentData.condition.text,
    condition: getConditionImagePath(
      currentData.condition.code,
      currentData.is_day,
    ),
    minTemp: forecastDayData.mintemp_c,
    maxTemp: forecastDayData.maxtemp_c,
    maxWind: forecastDayData.maxwind_kph,
  };
}
