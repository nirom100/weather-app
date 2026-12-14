import { getDailyForecast } from "./api";
import { initListActions, renderCityList, renderCitySearch } from "./cityList";
import { initDetailActions } from "./detail";

const STORAGE_KEY = "cityNames";
const DEFAULT_CITIES = ["Almaty", "Tiflis", "Berlin", "Chiang Mai"];

loadMain();

function getCityNames() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

function saveCityNames(cityNames) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cityNames));
}

function initLocalStorage() {
  const cityNames = getCityNames();
  if (!cityNames || cityNames.length === 0) {
    saveCityNames(DEFAULT_CITIES);
  }
}

export function isFavorite(city) {
  return getCityNames().includes(city);
}

export function addFavorite(city) {
  const cityNames = getCityNames();
  const button = document.querySelector(".detail-actions__favorite");

  if (!cityNames.includes(city)) {
    cityNames.push(city);
    saveCityNames(cityNames);
  }

  button.classList.add("hidden");
}

export function removeFavorite(city) {
  const cityNames = getCityNames();
  saveCityNames(cityNames.filter((name) => name != city));
}

async function loadForecasts() {
  const cityNames = getCityNames();
  const forecastList = [];

  for (const name of cityNames) {
    forecastList.push(await getDailyForecast(name, 3, Date.now));
  }

  return forecastList;
}

export async function reloadCityList() {
  showView("loading");
  const savedForecasts = await loadForecasts();
  renderCityList(savedForecasts);
  showView("list");
}

export function showView(name) {
  document
    .querySelector(".view-list")
    .classList.toggle("hidden", name !== "list");
  document
    .querySelector(".view-detail")
    .classList.toggle("hidden", name !== "detail");
  document
    .querySelector(".view-loading")
    .classList.toggle("hidden", name !== "loading");

  document
    .querySelector("#app")
    .classList.toggle("show-background", name === "detail");
}

async function loadMain() {
  showView("loading");
  initDetailActions();
  try {
    initLocalStorage();
    const savedForecasts = await loadForecasts();
    renderCitySearch();
    renderCityList(savedForecasts);
    initListActions();
  } finally {
    showView("list");
  }
}
