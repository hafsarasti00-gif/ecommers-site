import { configureStore, combineReducers } from '@reduxjs/toolkit'

const reducer = combineReducers({
  // your reducers will go here
})

const store = configureStore({
  reducer: reducer,  // or simply reducer (shorthand)
})

export default store