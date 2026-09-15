import { configureStore } from "@reduxjs/toolkit";
import { WeatherReducer } from "./weatherReducer";

export const store =configureStore({
    reducer:{
        WeatherReducer
    }
})