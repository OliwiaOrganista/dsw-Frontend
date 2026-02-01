// Action creators for temperature unit
export const setTemperatureUnit = (unit) => ({
  type: 'SET_TEMP_UNIT',
  payload: unit,
})

// Action creators for favorites
export const addFavoriteCity = (cityName) => ({
  type: 'ADD_FAVORITE',
  payload: cityName,
})

export const removeFavoriteCity = (cityName) => ({
  type: 'REMOVE_FAVORITE',
  payload: cityName,
})

export const setFavoriteCities = (cities) => ({
  type: 'SET_FAVORITES',
  payload: cities,
})
