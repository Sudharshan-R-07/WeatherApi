
import React, { useState } from "react";
import axios from "axios";

const Home = () => {

    const [city,setcity]=useState("")
    const [weather,setweather]=useState("")
     const [temperature,settemperature]=useState("")
      const [description,setdescription]=useState("")

function handleCity(e){
    setcity(e.target.value)

}
function getWeather(){
    var weatherdata=axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=5059539eb7fce859f705682d9e7cc324`)
    weatherdata.then(function(sucess){
         console.log(sucess.data)
         setweather(sucess.data.weather[0].main)
         settemperature(sucess.data.main.temp)
         setdescription(sucess.data.weather[0].description)

    })
   
}

    return (
        <div className="bg-black  p-20">

            <div className="bg-green-800 text-white p-20  ">
                <h1 className="font-bold text-2xl mb-3">Weather Report</h1>
                <p className="">I can give you a Weather Report about your city</p>
                <input onChange={handleCity} className="outline-0 border border-white p-2 mt-3 mb-5" type="text" placeholder="Search your city">
                </input><br></br>
                <button onClick={getWeather} className="bg-black p-2 rounded-2xl cursor-pointer mb-5">
                    Get Report
                </button>
                
                <h3 className="font-bold mt-2"> Weather:{weather} </h3>
                <h3 className="font-bold mt-2">Temperature:{temperature}</h3>
                <h3 className="font-bold mt-2">Description:{description}</h3>
                
                

            </div>

        </div>
    )
}

export default Home