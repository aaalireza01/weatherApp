import { sendWeatherrequest, giveWeatherrequest, errorWeatherrequest } from "./weatherTypes";

export const SendWeatherrequest = function(){
    return{
        type: sendWeatherrequest
    }
}

export const GiveWeatherrequest = function(data){
    return{
        type: giveWeatherrequest,
        value: data
    }
}

export const ErrorWeatherrequest = function(err){
    return{
        type: errorWeatherrequest,
        error: err
    }
}