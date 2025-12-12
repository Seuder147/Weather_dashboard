import { render, screen } from '@testing-library/react';
import { WeatherCard } from '../components/WeatherCard';
import { WeatherData } from '../types/Weather';
import '@testing-library/jest-dom';


test('renders WeatherCard with data', () => {
    const data: WeatherData = {
        name: 'Kyiv',
        main: { temp: 12, humidity: 50 },
        weather: [{ description: 'clear sky', icon: '01d' }]
    };


    render(<WeatherCard data={data} />);


    expect(screen.getByText('Kyiv')).toBeInTheDocument();
    expect(screen.getByText(/12°C/)).toBeInTheDocument();
    expect(screen.getByText(/clear sky/i)).toBeInTheDocument();
    expect(screen.getByText(/humidity: 50%/i)).toBeInTheDocument();
});