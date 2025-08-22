// ✅ Replace this with your real API key from OpenWeatherMap
const apiKey = "c4e05cc14e47fa35f2194b5aceea6a4b";

navigator.geolocation.getCurrentPosition(success, error);

function success(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  document.getElementById("location").innerText =
    `📍 Latitude: ${lat.toFixed(2)}, Longitude: ${lon.toFixed(2)}`;

  fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      const weather = data.weather[0].description;
      const temp = data.main.temp;
      const city = data.name;

      document.getElementById("weatherData").innerText =
        `🌆 ${city}: ${weather}, 🌡️ ${temp}°C`;
    })
    .catch(() => {
      document.getElementById("weatherData").innerText = "❌ Failed to fetch weather data.";
    });
}

function error() {
  document.getElementById("location").innerText = "❌ Could not get location.";
  document.getElementById("weatherData").innerText = "Weather not available.";
}
