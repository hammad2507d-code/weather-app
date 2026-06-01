async function getWeather() {

    const city = document.getElementById("city").value;

    const result = document.getElementById("weatherResult");

    if(city === ""){
        alert("Enter city name");
        return;
    }

    result.innerHTML = "Loading...";

    try {

        // STEP 1: Get City Coordinates

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if(!geoData.results){
            result.innerHTML = `
                <div class="alert alert-danger">
                    City Not Found
                </div>
            `;
            return;
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;
        const cityName = geoData.results[0].name;
        const country = geoData.results[0].country;

        // STEP 2: Get Weather

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        const temp = weatherData.current.temperature_2m;
        const humidity = weatherData.current.relative_humidity_2m;
        const wind = weatherData.current.wind_speed_10m;

        result.innerHTML = `

            <div class="weather-info">

                <h2>${cityName}</h2>

                <p>${country}</p>

                <div class="temp">
                    ${temp}°C
                </div>

                <div class="details">

                    <div class="detail-box">
                        <h6>Humidity</h6>
                        <p>${humidity}%</p>
                    </div>

                    <div class="detail-box">
                        <h6>Wind</h6>
                        <p>${wind} km/h</p>
                    </div>

                </div>

            </div>

        `;

    }
    catch(error){

        result.innerHTML = `
            <div class="alert alert-danger">
                Something went wrong
            </div>
        `;

        console.log(error);
    }
}

// Enter Key Support

document.getElementById("city").addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        getWeather();
    }

});