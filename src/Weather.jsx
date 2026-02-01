import React, { useState } from "react";
import "./weather.css";

export default function WeatherApp(){
     const [city, setCity] = useState('');
     const [weather, setWeather] = useState(null);
     const [loading, setLoading] = useState(false);

     const API = "aa6a2ffd27bd4653a49155620260102";

     const handleWeather=async()=>{
        if(!city){
            return;
        }
        setWeather(null);
        setLoading(true);
            try{
            const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API}&q=${city}`);
            const upi = await res.json();
            setWeather(upi);
            }
            catch(error){
                alert("Failed to fetch weather data");
                setLoading(false);
            }  
            finally{
                setLoading(false);
            }
     }

    return(
        <div>
         <div>
            <input type="text" value={city} onChange={(e)=>setCity(e.target.value)}  style={{padding: '3px 5px'}}/>
            <button onClick={handleWeather} style={{backgroundColor: 'green', padding: "3px 5px"}}>Search</button>
            {loading && <p>Loading Data...</p>}

            {weather && (
                <div className="weather_cards">
                    <div className="weather_card">
                         <p>Temperature: {weather.current.temp_c}°C</p>
                        <p>Humidity: {weather.current.humidity}%</p>
                        <p>Condition: {weather.current.condition.text}</p>
                        <p>Wind Speed: {weather.current.wind_kph} km/h</p>
                    </div>
                </div>
            )}
         </div>
        </div>
    )
}