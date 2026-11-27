import axios from 'axios';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchWeather = createAsyncThunk("weatherAPI/fetchWeather",
    async () => {
        console.log("calling fetch weather from the slice");
        const response = await axios
            .get(
                "https://api.openweathermap.org/data/2.5/weather?lat=34.72682&lon=36.72559&appid=0557d4bd108f28977016ccfe3d56412b",
                // {
                //     cancelToken: new axios.CancelToken((c) => {
                //         ca = c;
                //     }),
                // }
            );

        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const responseIcon = response.data.weather[0].icon;
        console.log(response);
        // setTemp({
        //     number: responseTemp,
        //     description: description,
        //     min: min,
        //     max: max,
        //     icon: `https://openweathermap.org/payload/api/media/file/${responseIcon}.png`,
        return {
            number: responseTemp,
            min,
            max,
            description,
            icon: `https://openweathermap.org/payload/api/media/file/${responseIcon}.png`
        };
    });
const weatherAPIslice = createSlice({
    name: 'weatherAPI',
    initialState: {
        result: "empty",
        weather: {},
        isLoading: false,
    },
    reducers: {
        changeResult: (state, action) => {
            state.result = "changed";
        },
    },

    extraReducers(builder) {
        builder.addCase(fetchWeather.pending, (state, action) => {


            state.isLoading = true;
        }).addCase(fetchWeather.fulfilled, (state, action) => {
            state.isLoading = false;
            console.log("======================*****==/*/");
            console.log(state, action);
            state.weather = action.payload;
        }).addCase(fetchWeather.rejected, (state, action) => {
            state.isLoading = false;
        })
    }

});

export const { changeResult } = weatherAPIslice.actions;
export default weatherAPIslice.reducer;