const apiKey = "ecea83937ab4474b94d162441262406";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const weatherIcon = document.getElementById("weatherIcon");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const historyList = document.getElementById("historyList");
const  themeBtn = document.getElementById("themeBtn");
const dateTime = document.getElementById("dateTime");


//fetch data

async function getWeather(city){

    loading.textContent = "Loading...";
    error.textContent = "";

    try{
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
        );

        const data = await response.json();

        if(data.error){
            throw new Error(data.error.message);

        }

        displayWeather(data);

        saveHistory(city);
    }

    catch(err){
        error.textContent = err.message;
    }

    finally{
        loading.textContent = "";
    }
}


//display data


function displayWeather(data){

    cityName.textContent = data.location.name + ", " + data.location.country;

    temperature.textContent = "🌡 Temperature :" + data.current.temp_c + "°C";

    condition.textContent = "☁ Condition : " + data.current.condition.text;

    humidity.textContent = "💧 Humidity :" + data.current.humidity + "%";

    windSpeed.textContent = "🌬 Wind Speed : " + data.current.wind_kph + "km/h";
    
    weatherIcon.src = "https:" + data.current.condition.icon;

    setBackground(data.current.condition.text);
}

//search 

searchBtn.addEventListener("click" , ()=>{
    const city =  cityInput.value.trim();

    if(city===""){
        error.textContent = "Please enter a city.";

        return;
    }

    getWeather(city);
});


//enter key

cityInput.addEventListener("keypress" , (e)=>{

    if(e.key==="Enter"){
        searchBtn.click();
    }
});

//date and time

function updateDateTime(){

    const now =  new Date();

    dateTime.textContent = now.toLocaleString();
}

updateDateTime();

setInterval(updateDateTime,1000);


//dark mode

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.textContent = "☀";
}

themeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
//search history

function saveHistory(city){

    let history = JSON.parse(localStorage.getItem("history"))|| [];

    city = city.charAt(0).toUpperCase() + city.slice(1);

    if(!history.includes(city)){
        history.unshift(city);
    }

    if(history.length>5){
        history.pop();

    }

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    displayHistory();
}


//diplay history

function displayHistory(){
    historyList.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.forEach(city=>{
        const li = document.createElement("li");

        li.textContent=city;
        li.style.cursor="pointer";
        li.addEventListener("click" , ()=>{
            cityInput.value=city;

            getWeather(city);
        });

        historyList.appendChild(li);
    });

}

displayHistory();

//set  background

function setBackground(condition){
    const body = document.body;

    const cond = condition.toLowerCase();

    let bgImage = "img/default.jpg";

    if(cond.includes("sunny") || cond.includes("clear")){
        bgImage="img/sunny.jpg";
    }else if (cond.includes("rain") || cond.includes("drizzle")){
        bgImage= "img/rainy.jpg";
    }else if (cond.includes("cloud")){
        bgImage = "img/cloudy.jpg";
    }else if (cond.includes("snow")){
        bgImage = "img/snow.jpg";
    }else if (cond.includes("thunder") || cond.includes("storm")){
        bgImage = "img/thunder.jpg";
    }else if (cond.includes("fog") || cond.includes("mist") || cond.includes("haze")){
        bgImage = "img/fog.jpg";
    }

    body.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3) , rgba(0,0,0,0.3)) , url('${bgImage}')`;
    body.style.backgroundSize = "cover";
    body.style.backgroundPosition = "center";
    body.style.backgroundRepeat = "no-repeat";
    body.style.backgroundAttachment = "fixed";
}