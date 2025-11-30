const apiKey = "25a1af85194fae30c25aac95fdc283a9";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", e => {
    if (e.key === "Enter") getWeather();
});

async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        showError("Please enter a city name");
        return;
    }

    try {
        const response = await fetch(`${apiUrl}${city}&appid=${apiKey}&units=metric`);

        if (!response.ok) {
            showError("City not found. Try again.");
            return;
        }

        const data = await response.json();
        displayWeather(data);
        errorMsg.textContent = "";
        weatherCard.classList.remove("hidden");
    } catch {
        showError("Unable to fetch data. Check your connection.");
    }
}

function displayWeather(data) {
    document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").textContent = data.main.temp;
    document.getElementById("condition").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("windSpeed").textContent = data.wind.speed;
    document.getElementById("dateTime").textContent = new Date().toLocaleString();
    
}

function showError(message) {
    errorMsg.textContent = message;
    weatherCard.classList.add("hidden");
}

