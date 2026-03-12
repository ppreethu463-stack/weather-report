async function getWeather(){

const city = document.getElementById("city").value;
const apiKey = "ac";

const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

const response = await fetch(url);
const data = await response.json();

if(data.cod !== "200"){
document.getElementById("result").innerHTML = "City not found";
return;
}

let output = "";

for(let i=0;i<data.list.length;i+=8){

const day = data.list[i];

const date = new Date(day.dt * 1000).toDateString();

output += `
<div class="card">
<h3>${date}</h3>
<p>Temperature: ${day.main.temp} °C</p>
<p>Weather: ${day.weather[0].main}</p>
</div>
`;

}

document.getElementById("result").innerHTML = output;

}