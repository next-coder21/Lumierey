import { combineReducers } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
// Import other reducers as needed

const rootReducer = combineReducers({
  cart: cartReducer,
  // Add other reducers here
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;