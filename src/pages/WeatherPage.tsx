import {useState} from "react";
import {useWeather} from "../hooks/useWeather";
import {SearchBar} from "../components/SearchBar";
import {WeatherCard} from "../components/WeatherCard";

// Main page of app
export default function WeatherPage() {
    const [city, setCity] = useState("");
    const { data, loading, error, search } = useWeather();

    return (
        <div className="max-w-md mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Weather Dashboard</h1>

            <SearchBar city={city} onChange={setCity} onSearch={() => search(city)} />

            {loading && <p>Loading...</p>}
            {error && <p className="text-red-600">{error}</p>}
            {data && <WeatherCard data={data} />}
        </div>
    );
}