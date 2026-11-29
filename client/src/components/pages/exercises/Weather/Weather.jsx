import { useState, useEffect, useRef } from "react"
import { Sketch } from "./p5/Sketch.jsx";

export default function Weather() {

    const [ weatherData, setWeatherData ] = useState();
    const [ locations, setLocations ] = useState([]);

    const [isAboutOn, setIsAboutOn] = useState(false);

    function About() {

        return (
            <>
                <p>
                    Using geolocation and weather data APIs, I can retrieve the current weather information for different locations. With it, I then attempt to make a simple representation of the weather conditions. The animation elements' properties change in relation to the data.
                </p>
            </>
        )
    }

    useEffect(() => {

        getLocation();
    }, []);

    function displayData() {

        return (
            <div className="weather-params">  
                <div className="weather-param-section">
                    <p>current temperature: </p>
                    <p> {weatherData.temp}</p>
                </div>
                <div className="weather-param-section">
                    <p>cloudiness: </p>
                    <p> {weatherData.clouds}</p>
                </div>
                <div className="weather-param-section">
                    <p>wind speed: </p>
                    <p> {weatherData.wind.speed}</p>
                </div>
                <div className="weather-param-section">
                    <p>wind degrees: </p>
                    <p> {weatherData.wind.deg}</p>
                </div>
                
                <div className="weather-param-section">
                    <p>rain: </p>
                    <p> {weatherData.rain ? weatherData.rain: "---"}</p>
                </div>
                
                
                <div className="weather-param-section">
                    <p>snow: </p>
                    <p>
                        {weatherData.snow ? weatherData.snow : "---"}
                    </p>
                </div>

                <div className="weather-param-section">
                    <p>current time: </p>
                    <p> {weatherData.currtime.toISOString().substring(11, 19)}</p>
                </div>
                <div className="weather-param-section">
                    <p>sunrise: </p>
                    <p> {weatherData.sunrise.toISOString().substring(11, 19)}</p>
                </div>
                <div className="weather-param-section">
                    <p>sunset: </p>
                    <p> {weatherData.sunset.toISOString().substring(11, 19)}</p>
                </div>
                
                
            </div>
        )

    }

    async function getLocation() {

        let res = await fetch("/api/weather/locations");
        const data = await res.json();

        const orderedLoc = data.data.sort((a, b) =>
            a.capital.localeCompare(b.capital)
        );
        
        setLocations(orderedLoc);
    }

    async function getWeatherData(selCity) {

        const coordinatesResponse = await fetch(`/api/weather/coordinates/${selCity}`);
        const coordinatesData = await coordinatesResponse.json();
        const {lat, lon} = {
            lat: coordinatesData.data[0].lat,
            lon: coordinatesData.data[0].lon
        }

        
        const resWeather = await fetch(`/api/weather/data/${lat}/${lon}`)
        const resWeatherJson = await resWeather.json();
        const resWeatherData = resWeatherJson.data;
        console.log("testing fetching weather data")
        console.log(resWeatherData);
        resWeatherData.main.temp -= 273.15;
        resWeatherData.main.temp = Math.round(resWeatherData.main.temp)

        

        const filteredData = {
            temp: resWeatherData.main.temp,
            clouds: resWeatherData.clouds.all,
            wind: {
                speed: resWeatherData.wind.speed,
                deg: resWeatherData.wind.deg
            },
            currtime: getLocalTime(resWeatherData.timezone),
            sunrise: getLocalTime(resWeatherData.timezone, resWeatherData.sys.sunrise * 1000),
            sunset: getLocalTime(resWeatherData.timezone, resWeatherData.sys.sunset * 1000)
        }

        filteredData.rain = resWeatherData.rain ? resWeatherData.rain["1h"] : null;
        filteredData.snow = resWeatherData.snow ? resWeatherData.snow["1h"] : null;

        console.log("filtered data: ")
        console.log(filteredData);


        setWeatherData(filteredData);
    }

    function getLocalTime(timezone, timestamp = Date.now()) {
        const localTime = new Date(
            timestamp + timezone * 1000
        );

        return localTime;
    }

    return (
        <div className="weather-window">
            <p>Displaying weather data. Try diferent locationsr</p>

            <a 
                href=""
                onClick={(e) => {
                    e.preventDefault()
                    setIsAboutOn(!isAboutOn);
                }}
            >About</a>
            {isAboutOn && About()}
            
            <select 
                name="locations" 
                id="locations-select"
                onChange={async (e) => {

                        let sel = e.target.value;
                        await getWeatherData(sel);
                    }                    
                        
                }
            >
            <option value="">--Select a location--</option>
            {locations && locations.map((l, index) => {
                if (l.capital) {
                    return <option key={index} value={l.capital}>{l.capital}, {l.name}</option>
                }
            })}
            </select>

            <div className = "weather-page">
                <div
                    style={{ 
                        marginTop: "10px",
                        marginBottom: "10px" 
                    }}
                >
                    <Sketch
                        weatherData = {weatherData}
                    />
                </div>
                <div className="weather-info">
                    {weatherData && displayData()}
                </div>
            </div>
        </div>
    )
}