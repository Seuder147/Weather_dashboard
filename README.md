# Weather Dashboard Project

## Idea

The Weather Dashboard is a simple single-page application (SPA) built with React and TypeScript. 
Users can enter a city name to fetch and display current weather information, including temperature, humidity,
and weather description. The project demonstrates React components, hooks, state management, 
API fetching, and testing with Jest and React Testing Library.

## 👥 Team
Kateryna Tsyhanenko


## ⚙️ Build and Run Instructions

### Prerequisites

* Node.js >= 18.x
* npm >= 9.x

### Steps

1. Clone the repository:

   git clone <repository-url>
   cd weather_dashboard_project

2. Install dependencies:

   npm install

3. Create `.env` file in the project root with the following environment variable:

   ```env
   REACT_APP_WEATHER_API_KEY=your_openweathermap_api_key
   ```

4. Run the development server:

   npm start

   Open [http://localhost:3000] to view it in the browser.

5. Run tests:

   ```
   npm test
   ```
   Press `a` to run all tests in interactive mode.

6. Build for production:

   ```
   npm run build
   ```

## Environment Variables

* `REACT_APP_WEATHER_API_KEY`: Your API key for OpenWeatherMap (https://openweathermap.org/api). 
* Required to fetch weather data.

> Note: Do not commit your `.env` file to version control. Add `.env` to `.gitignore`.
