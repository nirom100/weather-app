const FALLBACK_BACKGROUND = "linear-gradient(#96b5cd, #e8e3e0)";

export function getConditionImagePath(code, isDay = false) {
  const condition = CONDITION_IMAGES.find((cond) => cond.code === code);

  if (!condition) return FALLBACK_BACKGROUND;

  return (
    import.meta.env.BASE_URL +
    "conditionImages/" +
    condition[isDay ? "day" : "night"]
  );
}

const CONDITION_IMAGES = [
  {
    code: 1000,
    day: "day/sunny.png",
    night: "night/clear.png",
  },
  {
    code: 1003,
    day: "day/partly_cloudy_day.png",
    night: "night/partly_cloudy_night.png",
  },
  {
    code: 1006,
    day: "day/cloudy_day.png",
    night: "night/cloudy_night.png",
  },
  {
    code: 1009,
    day: "day/cloudy_day.png",
    night: "night/cloudy_night.png",
  },
  {
    code: 1030,
    day: "day/foggy_day.png",
    night: "night/foggy_night.png",
  },
  {
    code: 1063,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1066,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1069,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1072,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1087,
    day: "day/lightning_day.png",
    night: "night/lightning_night.png",
  },
  {
    code: 1114,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1117,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1135,
    day: "day/foggy_day.png",
    night: "night/foggy_night.png",
  },
  {
    code: 1147,
    day: "day/foggy_day.png",
    night: "night/foggy_night.png",
  },
  {
    code: 1150,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1153,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1168,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1171,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1180,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1183,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1186,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1189,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1192,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1195,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1198,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1201,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1204,
    day: "day/rain_day.png",
    night: "night/rain_night.png",
  },
  {
    code: 1207,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1210,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1213,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1216,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1219,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1222,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1225,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1237,
    day: "day/ice_pellets.png",
    night: "day/ice_pellets.png",
  },
  {
    code: 1240,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1243,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1246,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1249,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1252,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1255,
    day: "day/snow_day.png",
    night: "night/snow_night.png",
  },
  {
    code: 1258,
    day: "day/heavy_rain_day.png",
    night: "night/heavy_rain_night.png",
  },
  {
    code: 1261,
    day: "day/ice_pellets.png",
    night: "day/ice_pellets.png",
  },
  {
    code: 1264,
    day: "day/ice_pellets.png",
    night: "day/ice_pellets.png",
  },
  {
    code: 1273,
    day: "day/lightning_day.png",
    night: "night/lightning_night.png",
  },
  {
    code: 1276,
    day: "day/lightning_day.png",
    night: "night/lightning_night.png",
  },
  {
    code: 1279,
    day: "day/lightning_day.png",
    night: "night/lightning_night.png",
  },
  {
    code: 1282,
    day: "day/lightning_day.png",
    night: "night/lightning_night.png",
  },
];
