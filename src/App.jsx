import { useState } from "react";
import axios from "axios";
import "./App.css";


function App() {

  const [city, setCity] = useState("");

  const [weather, setWeather] = useState(null);

  const [forecast, setForecast] = useState([]);

  const [loading, setLoading] = useState(false);


  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("history")) || []
  );


  const API_KEY = "d916eaf93aae2b6a22297e4d1a877cd1";


  const getWeather = async () => {

    if (city === "") {
      alert("Please enter city name");
      return;
    }


    try {

      setLoading(true);


      // Current Weather

      const result = await axios.get(

        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`

      );


      setWeather(result.data);



      // Save Search History

      const updatedHistory = [

        city,

        ...history.filter((item) => item !== city)

      ].slice(0,5);


      setHistory(updatedHistory);


      localStorage.setItem(

        "history",

        JSON.stringify(updatedHistory)

      );




      // Forecast API

      const forecastResult = await axios.get(

        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`

      );


      const dailyForecast =

        forecastResult.data.list.filter((item) =>

          item.dt_txt.includes("12:00:00")

        );


      setForecast(dailyForecast);


      setLoading(false);


    } catch(error) {


      setLoading(false);


      alert(error.response.data.message);


    }

  };





  return (

    <div className="container">


      <h1>
        Live Weather Dashboard 🌦️
      </h1>



      <input

        type="text"

        placeholder="Enter city name"

        value={city}

        onChange={(e)=>setCity(e.target.value)}

      />



      <button onClick={getWeather}>

        Search Weather

      </button>





      {history.length > 0 && (

        <div>

          <h3>Recent Searches 💾</h3>


          {history.map((item,index)=>(


            <button

              key={index}

              onClick={()=>setCity(item)}

            >

              {item}

            </button>


          ))}


        </div>


      )}






      {loading && <h2>Loading...</h2>}






      {weather && (

        <div className="weather-card">


          <h2>{weather.name}</h2>



          <img

            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}

            alt="weather"

          />



          <h1>

            {weather.main.temp} °C

          </h1>



          <h3>

            {weather.weather[0].description}

          </h3>




          <p>

          💧 Humidity: {weather.main.humidity}%

          </p>



          <p>

          🌬️ Wind Speed: {weather.wind.speed} km/h

          </p>




          <p>

          🌡️ Feels Like: {weather.main.feels_like} °C

          </p>



        </div>

      )}









      {forecast.length > 0 && (

        <div>


          <h2>5 Day Forecast 📅</h2>



          <div className="forecast-container">



            {forecast.map((day,index)=>(


              <div 
                className="forecast-card"
                key={index}
              >



                <h3>

                {day.dt_txt.split(" ")[0]}

                </h3>



                <img

                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}

                  alt="forecast"

                />



                <h2>

                  {day.main.temp} °C

                </h2>




                <p>

                {day.weather[0].description}

                </p>



              </div>


            ))}


          </div>


        </div>

      )}



    </div>

  );

}


export default App;