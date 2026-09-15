import jMoment from "moment-jalaali"
import moment from "moment-jalaali"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { errorWeatherrequest, giveWeatherrequest, sendWeatherrequest } from "./redux/weatherTypes"
import axios from "axios"
import { GiveWeatherrequest,SendWeatherrequest,ErrorWeatherrequest } from "./redux/weatherActoins"
import { DotLoader } from "react-spinners"


export const MainBody = function(){
    const{loading,data,error} = useSelector((state)=>state.WeatherReducer)
    const dispatch = useDispatch()

    const [cityName,setCityName] = useState("");

const changeCityName = function(e){
        e.preventDefault()
        dispatch(SendWeatherrequest())

        axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=7bf65f9d320104d45c7c202a4143e5f6&units=metric&lang=fa`
        )
        .then((res) => {
            dispatch(GiveWeatherrequest(res.data))
        })
        .catch((erro) => {
            dispatch(ErrorWeatherrequest(erro.message))
        })

    }

    const [weatherMode, setWeatherMode] = useState("undefind")

    useEffect(() => {

        const temp = data[0]?.main?.temp

        if (temp === undefined) {
            return
        }

        if (temp >= 35) {
            setWeatherMode("sunny")
        }
        else if (temp >= 15) {
            setWeatherMode("soft")
        }
        else if (temp >= 0) {
            setWeatherMode("cloudy")
        }
        else {
            setWeatherMode("snowy")
        }

    }, [data])


    const [weekdays , setWeekdays] = useState([
        "یکشنبه",
        "دوشنبه",
        "سه شنبه",
        "چهارشنبه",
        "پنجشنبه",
        "جمعه",
        "شنبه"
    ])

    const [month,setMonth] = useState([
        "فروردین ماه",
        "اردیبهشت ماه",
        "خرداد ماه",
        "تیر ماه",
        "مرداد ماه",
        "شهریور ماه",
        "مهر ماه",
        "ابان ماه",
        "اذر ماه",
        "دی ماه",
        "بهمن ماه",
        "اسفند ماه",
    ])

    const [time, setTime] = useState("");
    const [date, setDate] = useState("");

    useEffect(()=>{
        let m = moment()
        setDate(`${weekdays[m.day()]} ${m.jDate()} ${month[m.jMonth()]} ${m.jYear()}`)
        setTime(m.format("HH:mm"))
    },[])

    return(
        loading? (
            <div className="flex items-center justify-center h-screen w-full">
                <div><DotLoader color="#36d7b7" /></div>
            </div>
        ):data? (
            <div className="text-center bg-amber-100 w-full h-screen overflow-hidden bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('/images/${weatherMode}.jpg')`
                }}>
                <form id="header-cityName" onSubmit={changeCityName} className="border-b-4 border-black w-fit mx-auto py-8 px-30 mt-8"><input type="text" onChange={(e)=>{setCityName(e.target.value)}} value={cityName} placeholder={data[0]?.name||"نام شهر"} dir="rtl" className="text-[22px] p-2 outline-none bg-gray-400 text-white" name="" id="" /></form>
                <div id="mainbody-date&time-" className="w-fit mx-auto bg-gradient-to-bl from-yellow-300 via-yellow-200 to-yellow-100 py-6 px-10 mt-16"><p className="text-gray-600 text-[20px]">{date}<br/><br/>ساعت {time}</p></div>
                <div id="temp" className="w-fit mx-auto px-4 py-2 mt-28 bg-blue-400"><p className="text-[26px] text-white">{weatherMode} || {data[0]?.main?.temp}Centigrades</p></div>
            </div>
        ): error? (
            <div>
                <h1>error</h1>
            </div>
        ):(
            <div>
                <h1>enter a city</h1>
            </div>
        )
    )
}