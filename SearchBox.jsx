import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox() {
  let [City, setCity] = useState("");
  const API_KEY = "586304a4438242f94f31e2848d5e3575";

  let getWeatherInfo = async () => {
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=${API_KEY}&units=metric`
    );
    let jsonResponse = await response.json();
    console.log(jsonResponse); // For debugging
    let result={
temp:jsonResponse.main.temp,
tempMin:jsonResponse.main.temp_min,
tempMax:jsonResponse.main.temp_max,
humidity:jsonResponse.main.humidity,
feelsLike:jsonResponse.main.feelsLike,
weather:jsonResponse.weather[0].description,


    };
    console.log(result);
  };

  let handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let handleSubmit = (evt) => {
    evt.preventDefault();
    console.log(City);
    getWeatherInfo();
    setCity("");
  };

  return (
    <div className="SearchBox">
      <h3>Search for the Weather</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="City"
          label="City Name"
          variant="outlined"
          required
          value={City}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
      </form>
    </div>
  );
}
