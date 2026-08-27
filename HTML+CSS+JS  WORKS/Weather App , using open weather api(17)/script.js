// OpenWeatherMap API Configuration
// Replace with your own key from https://openweathermap.org/api if needed
const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'; 

const cityNameElem = document.getElementById('cityName');
const currentDateElem = document.getElementById('currentDate');
const tempDisplay = document.getElementById('tempDisplay');
const weatherState = document.getElementById('weatherState');
const feelsLike = document.getElementById('feelsLike');
const windSpeed = document.getElementById('windSpeed');
const humidity = document.getElementById('humidity');
const visibility = document.getElementById('visibility');
const weatherIcon = document.getElementById('weatherMainIcon');
const bottomCard = document.getElementById('bottomCard');

const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');

// Format today's date (e.g. Mon, 20 March)
function updateCurrentDate() {
  const options = { weekday: 'short', day: 'numeric', month: 'long' };
  currentDateElem.textContent = new Date().toLocaleDateString('en-US', options);
}

// Fetch Weather Data from API
async function fetchWeather(city = 'London') {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    const res = await fetch(url);
    
    if (!res.ok) throw new Error('City not found');

    const data = await res.json();
    applyWeatherData(data);
  } catch (error) {
    alert(error.message || 'Unable to fetch weather data');
  }
}

// Apply Data to UI & Adapt Colors
function applyWeatherData(data) {
  cityNameElem.textContent = data.name;
  tempDisplay.textContent = Math.round(data.main.temp);
  weatherState.textContent = data.weather[0].main;
  feelsLike.textContent = `Feels like ${Math.round(data.main.feels_like)}°`;
  
  windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
  humidity.textContent = `${data.main.humidity}%`;
  visibility.textContent = `${(data.visibility / 1000).toFixed(0)} km`;

  // Dynamic Theme & Icon Adaptation
  const mainCondition = data.weather[0].main.toLowerCase();
  const isNight = data.weather[0].icon.includes('n');

  // Reset classes
  bottomCard.className = 'bottom-card';
  weatherIcon.className = 'fa-solid weather-main-icon';

  if (isNight) {
    bottomCard.classList.add('theme-night-sky');
    weatherIcon.classList.add('fa-moon', 'theme-night');
  } else if (mainCondition.includes('rain') || mainCondition.includes('drizzle') || mainCondition.includes('thunderstorm')) {
    bottomCard.classList.add('theme-rainy');
    weatherIcon.classList.add('fa-cloud-showers-heavy', 'theme-rain');
  } else if (mainCondition.includes('cloud')) {
    bottomCard.classList.add('theme-cloudy');
    weatherIcon.classList.add('fa-cloud', 'theme-cloud');
  } else {
    bottomCard.classList.add('theme-sunny');
    weatherIcon.classList.add('fa-sun', 'theme-sun');
  }
}

// Toggle Search Bar
searchToggleBtn.addEventListener('click', () => {
  searchOverlay.classList.toggle('active');
  if (searchOverlay.classList.contains('active')) {
    cityInput.focus();
  }
});

// Search Submit
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const query = cityInput.value.trim();
  if (query) {
    fetchWeather(query);
    cityInput.value = '';
    searchOverlay.classList.remove('active');
  }
});

// Initial Setup
updateCurrentDate();
fetchWeather('London');