import React, { useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { convertTemperature, getTemperatureSymbol } from '../utils/weatherData'
import '../styles/CityDetails.css'

const CityDetails = ({ weatherData }) => {
  const temperatureUnit = useSelector(state => state.temperatureUnit)
  const currentTemp = convertTemperature(weatherData.currentTemp, temperatureUnit)
  const tempSymbol = getTemperatureSymbol(temperatureUnit)

  const forecastData = useMemo(() => {
    return weatherData.forecast.map(day => ({
      ...day,
      temp: convertTemperature(day.temp, temperatureUnit),
      tempMin: convertTemperature(day.tempMin, temperatureUnit),
      tempMax: convertTemperature(day.tempMax, temperatureUnit),
    }))
  }, [weatherData.forecast, temperatureUnit])

  return (
    <div className="city-details">
      <div className="current-weather">
        <div className="current-main">
          <div className="current-icon">{weatherData.icon}</div>
          <div className="current-info">
            <h2>{weatherData.name}</h2>
            <div className="current-condition">{weatherData.condition}</div>
            <div className="current-temp">{currentTemp}{tempSymbol}</div>
          </div>
        </div>

        <div className="weather-details-grid">
          <div className="detail-item">
            <div className="detail-label">Wilgotność</div>
            <div className="detail-value">{weatherData.humidity}%</div>
          </div>
          <div className="detail-item">
            <div className="detail-label">Zachmurzenie</div>
            <div className="detail-value">{weatherData.cloudCover}%</div>
          </div>
          <div className="detail-item">
            <div className="detail-label">Wiatr</div>
            <div className="detail-value">{weatherData.windSpeed} km/h {weatherData.windDirection}</div>
          </div>
          <div className="detail-item">
            <div className="detail-label">Opady</div>
            <div className="detail-value">
              {weatherData.rainfall.probability}%
              <div className="rainfall-info">
                {weatherData.rainfall.type}: {weatherData.rainfall.amount} mm
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="forecast">
        <h3>Prognoza na 5 dni</h3>
        <div className="forecast-items">
          {forecastData.map((day, index) => (
            <div key={index} className="forecast-item">
              <div className="forecast-day">{day.day}</div>
              <div className="forecast-icon">{day.icon}</div>
              <div className="forecast-condition">{day.condition}</div>
              <div className="forecast-temp">
                <span className="forecast-max">{day.tempMax}{tempSymbol}</span>
                <span className="forecast-min">{day.tempMin}{tempSymbol}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CityDetails
