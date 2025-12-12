import { WeatherData } from "../types/Weather";

// Component to display weather information for a given city
export const WeatherCard = ({ data }: { data: WeatherData }) => (
    <div className="weather-card">
        <h2 className="text-xl font-bold mb-2">{data.name}</h2>
        <p className="temp">{Math.round(data.main.temp)}°C</p>
        <p className="description">{data.weather[0].description}</p>
        <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt="icon"
        />
        <p className="humidity">Humidity: {data.main.humidity}%</p>
    </div>
);