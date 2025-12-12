import {WeatherData} from "../types/Weather";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

// Function to fetch current weather data from OpenWeatherMap API
// API key stored in environment variable (.env file)

export async function fetchWeather(city: string): Promise<WeatherData> {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");
    // If response is not OK, throw an error (e.g., city not found)
    return res.json();
}