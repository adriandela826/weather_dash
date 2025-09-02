const apiKey = "1fa89a0f5d67b656f13ff46db399987f"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="
const input = document.getElementById("input")

async function checkWeather (cityName){
const response = await fetch (apiUrl + cityName +`&appid=${apiKey}`)
if (response.status === 404){
    document.querySelector(".error").style.display= "block"
    document.querySelector(".weather").style.display = "none";

}

const info = await response.json()
const imgWeather = document.querySelector(".weather img")

if (info.weather[0].main == "Clear") {
    imgWeather.src = "src/crear.png"
}else if (info.weather[0].main == "Clouds") {
    imgWeather.src = "src/clouds.png"
}else if (info.weather[0].main == "Drizzle") {
    imgWeather.src = "src/drizzle.png"
}else if (info.weather[0].main == "Mist") {
    imgWeather.src = "src/mist.png"
}else if (info.weather[0].main == "Rain") {
    imgWeather.src = "src/rain.png"
}else if (info.weather[0].main == "Snow") {
    imgWeather.src = "src/snow.png"
}

document.querySelector(".weather h1").innerHTML = Math.round(info.main.temp) + "°C"
document.querySelector(".weather h2").innerHTML = info.name
document.querySelector(".porcentage").innerHTML = info.main.humidity + " %"
document.querySelector(".km-h").innerHTML = info.wind.speed + " km/h"

document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display= "none"

}

const button = document.getElementById("button")
button.addEventListener("click", () => {
    checkWeather (input.value) 
})




