// Mock weather data for demonstration
export const mockWeatherData = {
  'Warszawa': {
    name: 'Warszawa',
    country: 'Polska',
    currentTemp: 5,
    condition: 'Pochmurnie',
    icon: '☁️',
    humidity: 65,
    windSpeed: 12,
    windDirection: 'N',
    cloudCover: 85,
    rainfall: {
      probability: 30,
      type: 'lekki deszcz',
      amount: 1.2,
    },
    forecast: [
      { day: 'Poniedziałek', temp: 6, tempMin: 3, tempMax: 8, condition: 'Pochmurnie', icon: '☁️' },
      { day: 'Wtorek', temp: 4, tempMin: 2, tempMax: 7, condition: 'Deszcz', icon: '🌧️' },
      { day: 'Środa', temp: 3, tempMin: 1, tempMax: 5, condition: 'Śnieg', icon: '❄️' },
      { day: 'Czwartek', temp: 5, tempMin: 3, tempMax: 7, condition: 'Słonecznie', icon: '☀️' },
      { day: 'Piątek', temp: 7, tempMin: 4, tempMax: 9, condition: 'Słonecznie', icon: '☀️' },
    ],
  },
  'Kraków': {
    name: 'Kraków',
    country: 'Polska',
    currentTemp: 4,
    condition: 'Deszcz',
    icon: '🌧️',
    humidity: 75,
    windSpeed: 15,
    windDirection: 'SW',
    cloudCover: 95,
    rainfall: {
      probability: 80,
      type: 'deszcz',
      amount: 3.5,
    },
    forecast: [
      { day: 'Poniedziałek', temp: 5, tempMin: 2, tempMax: 7, condition: 'Deszcz', icon: '🌧️' },
      { day: 'Wtorek', temp: 3, tempMin: 1, tempMax: 6, condition: 'Pochmurnie', icon: '☁️' },
      { day: 'Środa', temp: 4, tempMin: 2, tempMax: 6, condition: 'Pochmurnie', icon: '☁️' },
      { day: 'Czwartek', temp: 6, tempMin: 4, tempMax: 8, condition: 'Słonecznie', icon: '☀️' },
      { day: 'Piątek', temp: 8, tempMin: 5, tempMax: 10, condition: 'Słonecznie', icon: '☀️' },
    ],
  },
  'Gdańsk': {
    name: 'Gdańsk',
    country: 'Polska',
    currentTemp: 3,
    condition: 'Słonecznie',
    icon: '☀️',
    humidity: 55,
    windSpeed: 18,
    windDirection: 'W',
    cloudCover: 20,
    rainfall: {
      probability: 10,
      type: 'brak',
      amount: 0,
    },
    forecast: [
      { day: 'Poniedziałek', temp: 4, tempMin: 1, tempMax: 6, condition: 'Słonecznie', icon: '☀️' },
      { day: 'Wtorek', temp: 5, tempMin: 2, tempMax: 7, condition: 'Słonecznie', icon: '☀️' },
      { day: 'Środa', temp: 3, tempMin: 1, tempMax: 5, condition: 'Pochmurnie', icon: '☁️' },
      { day: 'Czwartek', temp: 2, tempMin: 0, tempMax: 4, condition: 'Deszcz', icon: '🌧️' },
      { day: 'Piątek', temp: 4, tempMin: 2, tempMax: 6, condition: 'Pochmurnie', icon: '☁️' },
    ],
  },
  'Wrocław': {
    name: 'Wrocław',
    country: 'Polska',
    currentTemp: 6,
    condition: 'Pochmurnie',
    icon: '☁️',
    humidity: 70,
    windSpeed: 10,
    windDirection: 'E',
    cloudCover: 75,
    rainfall: {
      probability: 25,
      type: 'lekki deszcz',
      amount: 0.8,
    },
    forecast: [
      { day: 'Poniedziałek', temp: 7, tempMin: 4, tempMax: 9, condition: 'Pochmurnie', icon: '☁️' },
      { day: 'Wtorek', temp: 6, tempMin: 3, tempMax: 8, condition: 'Pochmurnie', icon: '☁️' },
      { day: 'Środa', temp: 5, tempMin: 2, tempMax: 7, condition: 'Deszcz', icon: '🌧️' },
      { day: 'Czwartek', temp: 7, tempMin: 4, tempMax: 9, condition: 'Słonecznie', icon: '☀️' },
      { day: 'Piątek', temp: 8, tempMin: 5, tempMax: 10, condition: 'Słonecznie', icon: '☀️' },
    ],
  },
  'Poznań': {
    name: 'Poznań',
    country: 'Polska',
    currentTemp: 5,
    condition: 'Słonecznie',
    icon: '☀️',
    humidity: 60,
    windSpeed: 8,
    windDirection: 'N',
    cloudCover: 30,
    rainfall: {
      probability: 5,
      type: 'brak',
      amount: 0,
    },
    forecast: [
      { day: 'Poniedziałek', temp: 6, tempMin: 3, tempMax: 8, condition: 'Słonecznie', icon: '☀️' },
      { day: 'Wtorek', temp: 7, tempMin: 4, tempMax: 9, condition: 'Słonecznie', icon: '☀️' },
      { day: 'Środa', temp: 5, tempMin: 2, tempMax: 7, condition: 'Pochmurnie', icon: '☁️' },
      { day: 'Czwartek', temp: 4, tempMin: 1, tempMax: 6, condition: 'Pochmurnie', icon: '☁️' },
      { day: 'Piątek', temp: 6, tempMin: 3, tempMax: 8, condition: 'Słonecznie', icon: '☀️' },
    ],
  },
}

// Temperature conversion utilities
export const convertTemperature = (celsius, unit) => {
  switch (unit) {
    case 'F':
      return Math.round((celsius * 9/5) + 32)
    case 'K':
      return Math.round(celsius + 273.15)
    case 'C':
    default:
      return celsius
  }
}

export const getTemperatureSymbol = (unit) => {
  switch (unit) {
    case 'F':
      return '°F'
    case 'K':
      return 'K'
    case 'C':
    default:
      return '°C'
  }
}
