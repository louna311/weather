import { configureStore } from '@reduxjs/toolkit';
import weatherAPIsliceReducer from './weatherAPIslice';


export default configureStore({
    reducer: { weather: weatherAPIsliceReducer },
});

//you must add reducer
