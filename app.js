const apiKey = "d857e4cbd6727cdc9999f8c09389537a"; 
const cityName = "London";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

axios.get(url)
  .then(response => {
    const data = response.data;

    document.getElementById("city").innerText = data.name;
    document.getElementById("temperature").innerText =
      `Temperature: ${data.main.temp}°C`;

    document.getElementById("description").innerText =
      data.weather[0].description;

    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  })
  .catch(error => {
    console.error("Error fetching weather data:", error);
  });