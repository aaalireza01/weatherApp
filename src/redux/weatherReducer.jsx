import { errorWeatherrequest, giveWeatherrequest, sendWeatherrequest } from "./weatherTypes"

const firstState={
    loading: false,
    data:[],
    error:""
}

export const WeatherReducer = function(state = firstState, action){
    switch(action.type){
        case sendWeatherrequest:
            return{...state, loading:true}
        case giveWeatherrequest:
            return{loading:false, data:[action.value] , error:""}
        case errorWeatherrequest:
            return{loading:false, data:[], error:action.error}
        default:
            return state
    }
}