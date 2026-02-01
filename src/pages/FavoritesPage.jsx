import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setTemperatureUnit, setFavoriteCities } from '../redux/actions'
import CityCard from '../components/CityCard'
import { mockWeatherData } from '../utils/weatherData'
import '../styles/FavoritesPage.css'

const FavoritesPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const favoriteCities = useSelector(state => state.favoriteCities)
  const temperatureUnit = useSelector(state => state.temperatureUnit)

  const handleTempUnitChange = (unit) => {
    dispatch(setTemperatureUnit(unit))
    localStorage.setItem('temperatureUnit', unit)
  }

  return (
    <div className="favorites-page">
      <header className="app-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Powrót do listy miast
        </button>
        <h1>Moje Ulubione Miasta</h1>
        <div className="temperature-controls">
          <span className="temp-label">Jednostka:</span>
          <div className="temp-buttons">
            {['C', 'F', 'K'].map(unit => (
              <button
                key={unit}
                className={`temp-btn ${temperatureUnit === unit ? 'active' : ''}`}
                onClick={() => handleTempUnitChange(unit)}
              >
                {unit}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="main-content">
        {favoriteCities.length > 0 ? (
          <div className="cities-list">
            {favoriteCities.map(city => (
              mockWeatherData[city] && (
                <CityCard
                  key={city}
                  city={city}
                  weatherData={mockWeatherData[city]}
                />
              )
            ))}
          </div>
        ) : (
          <div className="no-favorites">
            <div className="empty-state">
              <div className="empty-icon">☆</div>
              <h2>Brak ulubionych miast</h2>
              <p>Dodaj miasta do ulubionych, aby zobaczyć je tutaj</p>
              <button className="goto-home-btn" onClick={() => navigate('/')}>
                Przejdź do listy miast
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default FavoritesPage
