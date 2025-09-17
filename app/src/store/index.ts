import { configureStore } from '@reduxjs/toolkit'
import userReducer from './slices/userSlice'
import resultReducer from './slices/resultSlice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    result: resultReducer
  }
})

// TypeScript types for hooks and dispatch
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
