const API_KEY = "ca1227b6b59ae11eba610ea894a325b9";
let unit = "celsius";
function city_input() {
    let inp = document.querySelector("#search-btn");
    let city_inp = document.querySelector("#city-input");
    inp.addEventListener("click", () => {
        let city_name = city_inp.value.trim();
        if (city_name !== "") fetchWeather(city_name);
    });
}
city_input();

const fetchWeather = async (city_name) => {
    try {
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${API_KEY}&units=metric`);
        if (!response.ok) {
            throw new Error("City layout not found in database.");
        }
        let data = await response.json();
        updateUi(data);
        toggle(data);
        console.log(data);
    }
    catch (error) {
        console.log("Error Found !!!", error.message);
    }
};

function updateUi(data) {
    let weatherCard = document.querySelector("#weather-card");
    weatherCard.classList.remove("hidden");
    let temperature = document.querySelector("#temperature");
    temperature.textContent = Math.round(data.main.temp); 
    let city = document.querySelector("#city-name"); 
    city.textContent = `${data.name}, ${data.sys.country}`;
    let weather_c = document.querySelector("#weather-condition"); 
    weather_c.textContent = data.weather[0].description; 
    document.querySelector("#humidity-val").textContent = `${data.main.humidity}%`;
    document.querySelector("#wind-val").textContent = `${data.wind.speed} m/s`;
}

function toggle(data) {
    let weather_toggle = document.querySelector("#unit-toggle");
    let temperature_display = document.querySelector("#temperature");
    weather_toggle.addEventListener("click", () => {
       let val = weather_toggle.dataset.unit;
       let base_celsius = data.main.temp; 
       if (val === 'C') {
           let temp = (base_celsius * 9 / 5) + 32;
           temperature_display.textContent = Math.round(temp);
           weather_toggle.dataset.unit = 'F';
           weather_toggle.textContent = "°F";
       } 
       else {
           temperature_display.textContent = Math.round(base_celsius);
           weather_toggle.dataset.unit = 'C';
           weather_toggle.textContent = "°C";
       }
    });
}