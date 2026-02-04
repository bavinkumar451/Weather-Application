# Weather Application

A modern, responsive weather application built with React and Vite. Get real-time weather information for any city worldwide.

## Features

- 🌤️ Real-time weather data from OpenWeatherMap API
- 🌡️ Temperature display in Celsius
- 💨 Wind speed and direction
- 💧 Humidity levels
- 🔍 Search by city name
- 📱 Fully responsive design
- ⚡ Fast loading with Vite
- 🎨 Modern glassmorphism UI

## Technologies Used

- **React 19** - Frontend framework
- **Vite** - Build tool and development server
- **OpenWeatherMap API** - Weather data source
- **CSS3** - Styling with glassmorphism effects
- **ESLint** - Code linting

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- OpenWeatherMap API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/bavinkumar451/Weather-Application.git
cd Weather-Application
```

2. Install dependencies:
```bash
npm install
```

3. Get your API key from [OpenWeatherMap](https://openweathermap.org/api) and update it in `src/pages/Home.jsx`

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

This app uses the OpenWeatherMap API to fetch weather data. The API provides:

- Current weather conditions
- Temperature (actual and feels like)
- Humidity and pressure
- Wind speed and direction
- Weather descriptions

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- OpenWeatherMap for providing the weather API
- React team for the amazing framework
- Vite team for the fast build tool
