
document.getElementById("getWeatherBtn").addEventListener("click", () => {
    const city = document.getElementById("cityInput").value;
    const apiKey = "878bfa4484d38be4da7f51d100fb909f"; 
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
        if (data.cod === 200) {
          const weatherInfo = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Temperature: ${data.main.temp}°C</p>
            `;
          document.getElementById("weatherResult").innerHTML = weatherInfo;
          
        } else {
          document.getElementById("weatherResult").innerText = "City not found!";
        }
      })
      .catch(error => {
        document.getElementById("weatherResult").innerText = "Error fetching data.";
        console.error(error);
      });
      
  });

  