import { getDailyForecast } from "./fetch";
import { formatDate, formatHour } from "./utils";

loadWeather();

function renderDetailBackground(data) {
  const appElement = document.querySelector("#app");

  appElement.classList.add("show-background");
  appElement.style.setProperty("--condition-url", `url("${data.condition}")`);
}

function renderCurrentWeather(data) {
  document.querySelector(".current-weather__city").textContent = data.city;
  document.querySelector(".current-weather__temp").textContent =
    `${Math.round(data.currentTemp)}°`;
  document.querySelector(".current-weather__description").textContent =
    data.description;
  document.querySelector(".current-weather__min-temp").textContent =
    `T: ${Math.round(data.minTemp)}°`;
  document.querySelector(".current-weather__max-temp").textContent =
    `H: ${Math.round(data.maxTemp)}°`;
}

function renderHourlyForecast(data) {
  const forecastList = document.querySelector(".day-forecast__list");
  const forecastItem = `<div class="day-forecast__hour">
            <p class="day-forecast__time"></p>
            <img
              src=""
              alt=""
              class="day-forecast__icon"
            />
            <p class="day-forecast__temp"></p>
          </div>`;

  forecastList.innerHTML = forecastItem.repeat(24);

  const hourElements = forecastList.querySelectorAll(".day-forecast__hour");

  hourElements.forEach((element, i) => {
    const hour = data.dayHour[i];

    element.querySelector(".day-forecast__time").textContent =
      i === 0 ? "Jetzt" : formatHour(hour.time);

    element.querySelector(".day-forecast__icon").src = hour.condition.icon;

    element.querySelector(".day-forecast__temp").textContent =
      `${Math.round(hour.temp_c)}°`;
  });
}

function renderThreeDayForecast(data) {
  const forecastList = document.querySelector(".td-forecast__list");
  const forecastItem = `<div class="td-forecast__item">
            <p class="td-forecast__day"></p>
            <img
              src=""
              alt=""
              class="td-forecast__icon"
            />
            <p class="td-forecast__min-temp"></p>
            <p class="td-forecast__max-temp"></p>
            <p class="td-forecast__wind"></p>
          </div>`;

  forecastList.innerHTML = forecastItem.repeat(3);

  const dayElements = forecastList.querySelectorAll(".td-forecast__item");

  dayElements.forEach((element, i) => {
    const day = data[i];

    element.querySelector(".td-forecast__day").textContent =
      i === 0 ? "Heute: " : formatDate(day.date) + ": ";

    element.querySelector(".td-forecast__icon").src = day.icon;

    element.querySelector(".td-forecast__min-temp").textContent =
      `T: ${Math.round(day.min_temp)}°`;
    element.querySelector(".td-forecast__max-temp").textContent =
      `H: ${Math.round(day.max_temp)}°`;
    element.querySelector(".td-forecast__wind").textContent =
      `Wind: ${Math.round(day.wind)} km/h`;
  });
}

function renderDetailForecast(data) {
  const forecastList = document.querySelector(".detail-forecasts");
  const forecastItem = `<div class="detail-forecast">
          <p class="detail-forecast__title"></p>
          <p class="detail-forecast__data"></p>
        </div>`;

  forecastList.innerHTML = forecastItem.repeat(6);

  const detailElements = forecastList.querySelectorAll(".detail-forecast");

  detailElements.forEach((element, i) => {
    element.querySelector(".detail-forecast__title").textContent =
      data[i].title;
    element.querySelector(".detail-forecast__data").textContent = data[i].value;
  });
}

function renderForecastSummary(data) {
  const forecastSummaryEl = document.querySelector(".day-forecast__summary");
  const forecastSummary =
    "Heute " + data.description + ". Wind bis zu: " + data.maxWind + "km/h.";

  forecastSummaryEl.innerHTML = forecastSummary;
}

function renderLoading(isLoading) {
  const loadingElement = document.getElementById("loading");
  loadingElement.classList.toggle("loading--hidden", !isLoading);
}

async function loadWeather() {
  renderLoading(true);
  try {
    const currentForecast = await getDailyForecast("Almaty", 3, Date.now);
    renderDetailBackground(currentForecast);
    renderCurrentWeather(currentForecast);
    renderForecastSummary(currentForecast);
    renderHourlyForecast(currentForecast);
    renderThreeDayForecast(currentForecast.threeDayForecast);
    renderDetailForecast(currentForecast.detailForecast);
  } finally {
    renderLoading(false);
  }
}
