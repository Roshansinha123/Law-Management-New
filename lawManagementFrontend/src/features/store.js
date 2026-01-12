// src/features/store.js
import { configureStore } from '@reduxjs/toolkit';
import formReducer from './form/formSlice';

export const store = configureStore({
  reducer: {
    form: formReducer,
  },
});
