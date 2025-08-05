const API_KEY = "167574e5ef4d4e61a2594139252907"; // Provided key
const btn = document.getElementById("getWeatherBtn");
const cityInput = document.getElementById("city");
const weatherInfo = document.getElementById("weatherInfo");

btn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    alert("Please enter a city name");
    return;
  }
  fetchWeather(city);
});

async function fetchWeather(city) {
  const url = `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();

    displayWeather(data);
  } catch (error) {
    weatherInfo.innerHTML = `<p style="color:red">${error.message}</p>`;
  }
}

function displayWeather(data) {
  const { location, current } = data;
  weatherInfo.innerHTML = `
    <h2>${location.name}, ${location.country}</h2>
    <img src="${current.condition.icon}" alt="Weather icon">
    <p><strong>${current.temp_c}°C</strong> - ${current.condition.text}</p>
    <p>Humidity: ${current.humidity}%</p>
    <p>Wind: ${current.wind_kph} kph</p>
  `;
}
