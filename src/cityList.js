import { renderDetails } from "./detail";
import { removeFavorite, showView } from "./main";

const deleteIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>`;

export function initListActions() {
  const editButton = document.querySelector(".header__edit");
  const cityList = document.querySelector(".city-list");

  editButton.addEventListener("click", () => {
    const isEditing = cityList.classList.toggle("city-list--editing");
    editButton.textContent = isEditing ? "Fertig" : "Bearbeiten";

    document.querySelectorAll(".city-delete").forEach((element) => {
      element.classList.toggle("city-delete--hidden", !isEditing);
    });
  });
}

export function renderCityList(savedForecasts) {
  const cityList = document.querySelector(".city-list");
  const city = `<div class="city-wrapper">
        <div class="city-delete city-delete--hidden">
          <button class="city-delete__btn">${deleteIcon}</button>
        </div>
        <div class="city">
          <div class="city__header">
            <div class="city__left">
              <p class="city__name"></p>
              <p class="city__country"></p>
            </div>
            <div class="city__right"><h1 class="city__temp"></h1></div>
          </div>
          <div class="city__details">
            <div class="city__left">
              <p class="city__condition"></p>
            </div>
            <div class="city__right">
              <p class="city__min-temp"></p>
              <p class="city__max-temp"></p>
            </div>
          </div>
        </div>
        </div>`;

  cityList.innerHTML = city.repeat(savedForecasts.length);

  const cityWrappers = cityList.querySelectorAll(".city-wrapper");

  cityWrappers.forEach((wrapper, i) => {
    const data = savedForecasts[i];
    const element = wrapper.querySelector(".city");
    const deleteBtn = wrapper.querySelector(".city-delete__btn");

    element.addEventListener("click", () => {
      renderDetails(data);
      showView("detail");
    });

    deleteBtn.addEventListener("click", () => {
      removeFavorite(element.querySelector(".city__name").textContent);
      wrapper.remove();
    });

    element.querySelector(".city__name").textContent = data.basicForecast.city;
    element.querySelector(".city__country").textContent =
      data.basicForecast.country;

    element.querySelector(".city__temp").innerHTML =
      `${Math.round(data.basicForecast.currentTemp)}°`;

    element.querySelector(".city__condition").textContent =
      data.basicForecast.description;

    element.querySelector(".city__min-temp").textContent =
      `T: ${Math.round(data.basicForecast.minTemp)}°`;

    element.querySelector(".city__max-temp").textContent =
      `H: ${Math.round(data.basicForecast.maxTemp)}°`;

    element.style.setProperty(
      "--condition-url",
      `url("${data.basicForecast.condition}")`,
    );
  });
}
