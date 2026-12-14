export function formatDate(dateTimeString) {
  return new Date(dateTimeString).toLocaleDateString("de-DE", {
    weekday: "short",
  });
}

export function formatTime(timeString) {
  const [time, period] = timeString.split(" ");
  const [hour, minute] = time.split(":");

  let formattedHour = parseInt(hour);

  if (period === "PM") {
    formattedHour += 12;
  }

  return `${formattedHour}:${minute}`;
}

export function formatHour(dateTimeString) {
  return new Date(dateTimeString).getHours() + " Uhr";
}

export function debounce(callback, delay) {
  let timeoutId;

  return (event) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(event), delay);
  };
}
