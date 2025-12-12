import {WeatherData} from "../types/Weather";
import {useState} from "react";
import {fetchWeather} from "../api/weather";

// Custom hook to manage weather fetching and state for the Weather Dashboard
export function useWeather() {
    const [data, setData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const search = async (city: string) => {
        setLoading(true);
        setError("");
        try {
            const result = await fetchWeather(city);
            setData(result);
        } catch (e) {
            setError("City not found");
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, error, search };
}