import { createStore, combineReducers, applyMiddleware, compose } from 'redux'

// Load initial state from localStorage
const loadInitialState = () => {
  try {
    const savedTempUnit = localStorage.getItem('temperatureUnit')
    const savedFavorites = localStorage.getItem('favoriteCities')
    
    return {
      temperatureUnit: savedTempUnit || 'C',
      favoriteCities: savedFavorites ? JSON.parse(savedFavorites) : []
    }
  } catch (error) {
    console.error('Error loading initial state from localStorage:', error)
    return {
      temperatureUnit: 'C',
      favoriteCities: []
    }
  }
}

// Temperature unit reducer
const temperatureUnitReducer = (state = 'C', action) => {
  switch (action.type) {
    case 'SET_TEMP_UNIT':
      return action.payload
    default:
      return state
  }
}

// Favorite cities reducer
const favoriteCitiesReducer = (state = [], action) => {
  switch (action.type) {
    case 'ADD_FAVORITE':
      return state.includes(action.payload) ? state : [...state, action.payload]
    case 'REMOVE_FAVORITE':
      return state.filter(city => city !== action.payload)
    case 'SET_FAVORITES':
      return action.payload
    default:
      return state
  }
}

// Root reducer
const rootReducer = combineReducers({
  temperatureUnit: temperatureUnitReducer,
  favoriteCities: favoriteCitiesReducer,
})

// Middleware to save to localStorage on every state change
const localStorageMiddleware = store => next => action => {
  const result = next(action)
  const state = store.getState()
  
  // Save temperature unit
  localStorage.setItem('temperatureUnit', state.temperatureUnit)
  
  // Save favorite cities
  localStorage.setItem('favoriteCities', JSON.stringify(state.favoriteCities))
  
  return result
}

// Create store with initial state from localStorage
const initialState = loadInitialState()
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
const store = createStore(
  rootReducer,
  initialState,
  composeEnhancers(applyMiddleware(localStorageMiddleware))
)

export default store
