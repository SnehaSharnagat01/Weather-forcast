import React, { useEffect, useState } from 'react'
import axios from 'axios'
const App = () => {0
  const [cityName, setcityName] = useState(null)
  const [weatherData, setweatherData] = useState(null)
  const [coordinates, setCoordinates] = useState(null)

  useEffect(() => {
    if (coordinates) {
      fetchWeatherData()

    }
  }, [coordinates])

  // This is api which is provided cordinates acc. to city
  let getCoordinates = async (city) => {
    let res = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    // console.log(res.data.results[0]);
    setCoordinates(res.data.results[0])

  }

  // This api is dependent on coordinates 
  let fetchWeatherData = async () => {
    let res = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&hourly=temperature_2m&current=weather_code`)
    console.log(res);
  }

  let handleTempreture = () => {
    getCoordinates(cityName)
  }




  return (

    <div className='h-screen w-full bg-black text-white flex flex-col items-center justify-center'>

      <input type="text" className='border p-2' placeholder='City-Name' onChange={(e) => setcityName(e.target.value)
      } /> <br />

      <button onClick={handleTempreture} className='border p-2'> Tempreture</button > <br />

      {weatherData && <h1>Tempreture is - 52</h1>}

    </div>
  )
}

export default App