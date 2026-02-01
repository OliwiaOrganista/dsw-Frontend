import React, { useState, useCallback, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setTemperatureUnit } from '../redux/actions'
import CityCard from '../components/CityCard'
import { mockWeatherData } from '../utils/weatherData'
import '../styles/HomePage.css'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const dispatch = useDispatch()
  const temperatureUnit = useSelector(state => state.temperatureUnit)

  const cities = Object.keys(mockWeatherData)

  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) {
      return cities
    }
    return cities.filter(city =>
      city.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery, cities])

  const handleSearch = useCallback((e) => {
    setSearchQuery(e.target.value)
  }, [])

  const handleTempUnitChange = useCallback((unit) => {
    dispatch(setTemperatureUnit(unit))
    // Save to localStorage
    localStorage.setItem('temperatureUnit', unit)
  }, [dispatch])

  return (
    <div className="home-page">
      <header className="app-header">
        <h1>Prognoza Pogody</h1>
        <div className="header-controls">
          <div className="temperature-controls">
            <span className="temp-label">Jednostka temperatury:</span>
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
        </div>
      </header>

      <main className="main-content">
        <div className="search-box">
          <input
            type="text"
            placeholder="Szukaj miasta..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
        </div>

        <div className="cities-list">
          {filteredCities.length > 0 ? (
            filteredCities.map(city => (
              <CityCard
                key={city}
                city={city}
                weatherData={mockWeatherData[city]}
              />
            ))
          ) : (
            <div className="no-results">
              Nie znaleziono miast spełniających kryteria wyszukiwania
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default HomePage
