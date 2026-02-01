import React, { useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { addFavoriteCity, removeFavoriteCity } from '../redux/actions'
import { convertTemperature, getTemperatureSymbol } from '../utils/weatherData'
import '../styles/CityCard.css'

const CityCard = ({ city, weatherData, onViewDetails }) => {
  const dispatch = useDispatch()
  const temperatureUnit = useSelector(state => state.temperatureUnit)
  const favoriteCities = useSelector(state => state.favoriteCities)
  const isFavorite = favoriteCities.includes(city)

  const handleToggleFavorite = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isFavorite) {
      dispatch(removeFavoriteCity(city))
    } else {
      dispatch(addFavoriteCity(city))
    }
  }, [isFavorite, dispatch, city])

  const currentTemp = convertTemperature(weatherData.currentTemp, temperatureUnit)
  const tempSymbol = getTemperatureSymbol(temperatureUnit)

  return (
    <Link to={`/city/${city}`} style={{ textDecoration: 'none' }}>
      <div className="city-card">
        <div className="city-info">
          <div className="city-name">{weatherData.name}</div>
          <div className="city-temp">{currentTemp}{tempSymbol}</div>
          <div className="city-condition">{weatherData.condition}</div>
        </div>
        <div className="city-icon">{weatherData.icon}</div>
        <button
          className={`favorite-btn ${isFavorite ? '' : 'inactive'}`}
          onClick={handleToggleFavorite}
          title={isFavorite ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        >
          ★
        </button>
      </div>
    </Link>
  )
}

export default CityCard
