 const place = document.getElementById('location');
 const mainTemperature = document.getElementById('main-temperature');
 const weatherMain = document.getElementById('weather-main');
 const weatherIcon = document.getElementById('weather-icon');
 const humidity = document.getElementById('humidity');
 const feelsLike = document.getElementById('feels-like');
 const wind = document.getElementById('wind');
 const windGust = document.getElementById('wind-gust');
 const clockPicture = document.getElementById('wind-direction-picture');
 const getWeatherBtn = document.getElementById('get-weather-btn');
 const cities = document.querySelector('#cities');
 const mainDetails = document.getElementById('main-details');
 const clockHand = document.getElementById('windhand');
 const loadingImage = document.getElementById('loading-image');

async function getWeather(city) {
  try {
    loadingImage.hidden = false;
    let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    let cityDatas = await response.json();
    const {latitude, longitude} = await cityDatas["results"][0];
    let cityInfo = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m`);
    let cityData = await cityInfo.json();
    console.log(cityData["current"]);
    return cityData.current;
  } catch (error) {
    console.error(error);
  } finally {
    loadingImage.hidden = true;
  }
}


// This the setting function.
async function showWeather(city) {
    if(!city) {
      return;
    }

    let coordinates = await getWeather(city);

    if (!coordinates || coordinates.error) {
     alert(`Something went wrong, please try again later`);
     return;
    }
    
    mainDetails.hidden = false;
    const {desc, icon} = convertWeatherCodes(coordinates["weather_code"])
    console.log(desc);
    place.innerText =  cities.options[cities.selectedIndex].text || "N/A";
    mainTemperature.innerText =  coordinates["temperature_2m"]? `${coordinates["temperature_2m"]}\u00B0 C` : "N/A";
    weatherMain.innerText = String(desc) || "N/A";
    weatherIcon.src = `./weather-icons/${icon}` || "";
    humidity.textContent = coordinates["relative_humidity_2m"] ? `Humdity: ${coordinates["relative_humidity_2m"]}%` : "N/A";
    feelsLike.textContent = coordinates["apparent_temperature"] ? `Feels Like: ${coordinates["apparent_temperature"]}\u00B0 C` : "N/A";
    wind.textContent = coordinates["wind_speed_10m"] ? `Wind: ${coordinates["wind_speed_10m"]} km/h` : "N/A";
    windGust.textContent = coordinates["wind_gusts_10m"] ? `Gusts: ${coordinates["wind_gusts_10m"]} km/h` : "N/A";
   
   getDirection(coordinates["wind_direction_10m"]);
   clockPicture.hidden = false;

    return;
}


// Wind Direction Rotate function 

const getDirection = (windDirection) => {
 clockHand.style.transform = `rotate(${windDirection}deg)`;
  return;
}


getWeatherBtn.addEventListener("click", () => {
    showWeather(cities.options[cities.selectedIndex].text)
  })

 const convertWeatherCodes = (num) => {
  const descIcon = {
    desc: "",
    icon: "",
  };
   if (num === 0) { descIcon.desc = "Clear / Sunny"; descIcon.icon = "clear-day.svg"; };
   if (num === 1 || num === 2) { descIcon.desc = "Partly Cloudy"; descIcon.icon = "mostly-clear-day.svg"; };
   if (num === 3) { descIcon.desc = "Cloudy / Overcast"; descIcon.icon = "overcast.svg"; };
   if (num === 45 || num === 48) { descIcon.desc = "Fog"; descIcon.icon = "overcast-fog.svg"; };
   if (num === 51 || num === 53 || num === 55) { descIcon.desc = "Drizzle"; descIcon.icon = "drizzle.svg"; };
   if (num === 61 || num === 63 || num === 65) { descIcon.desc = "Rain"; descIcon.icon = "rain.svg"; };
   if (num === 71 || num === 73 || num === 75) { descIcon.desc = "Snow"; descIcon.icon = "snow.svg"; };
   if (num === 81 || num === 81 || num === 82) { descIcon.desc = "Shower"; descIcon.icon = "extreme-rain.svg"; };
   if (num === 95) { descIcon.desc = "Thunderstorm"; descIcon.icon = "extreme-rain.svg"; };
   if (num === 96 || num === 99) { descIcon.desc = "Thunderstorm and Heavy Hail"; descIcon.icon = "extreme-rain.svg"; };
   return descIcon;
 } 


