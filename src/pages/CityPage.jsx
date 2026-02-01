import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addFavoriteCity, removeFavoriteCity } from '../redux/actions'
import CityDetails from '../components/CityDetails'
import { mockWeatherData } from '../utils/weatherData'
import '../styles/CityPage.css'

const CityPage = () => {
  const { cityName } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const favoriteCities = useSelector(state => state.favoriteCities)

  // URL decode the city name
  const decodedCityName = cityName ? decodeURIComponent(cityName) : null
  const weatherData = decodedCityName && mockWeatherData[decodedCityName]
  const isFavorite = favoriteCities.includes(decodedCityName)

  useEffect(() => {
    if (!weatherData) {
      navigate('/')
    }
  }, [weatherData, navigate])

  if (!weatherData) {
    return null
  }

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavoriteCity(decodedCityName))
    } else {
      dispatch(addFavoriteCity(decodedCityName))
    }
  }

  return (
    <div className="city-page">
      <header className="city-page-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Powrót
        </button>
        <h1>{decodedCityName}</h1>
        <button
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
          onClick={handleToggleFavorite}
          title={isFavorite ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        >
          {isFavorite ? '★ Ulubione' : '☆ Dodaj do ulubionych'}
        </button>
      </header>
      <CityDetails weatherData={weatherData} />
    </div>
  )
}

export default CityPage
