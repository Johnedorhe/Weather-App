import React, { useEffect, useState } from 'react'
import sunnyDay from '../assets/clear.png'
import humidityIcon from '../assets/humidity.png'
import wind from '../assets/wind.png'
import cloud from '../assets/cloud.png'
import drizzle from '../assets/drizzle.png'
import rain from '../assets/rain.png'
import snow from '../assets/snow.png'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Weather = () => {
  const [weatherData, setWeatherdata] = useState(null)
  const [city, setCity] = useState('Benin City')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  const weatherImages = {
    '01d': sunnyDay,
    '01n': sunnyDay,
    '02d': cloud,
    '02n': cloud,
    '03d': cloud,
    '03n': cloud,
    '04d': drizzle,
    '04n': drizzle,
    '09d': rain,
    '09n': rain,
    '10d': rain,
    '10n': rain,
    '13d': snow,
    '13n': snow
  }

  const searchCity = async (cityName) => {
    setLoading(true)
    setError('')
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
      const res = await fetch(url)
      const data = await res.json()
      if (data.cod !== 200) {
        setError('City not found')
        setWeatherdata(null)
        setLoading(false)
        return
      }
      setWeatherdata({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.round(data.main.temp),
        location: data.name,
        icon: weatherImages[data.weather[0].icon] || sunnyDay
      })
      setCity(data.name)
    } catch (error) {
      setError('Error fetching weather')
      setWeatherdata(null)
    }
    setLoading(false)
  }

  useEffect(() => {
    searchCity(city)
  }, [])

  const handleInputChange = (e) => {
    setInput(e.target.value)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (input.trim()) {
      searchCity(input.trim())
      setInput('')
    }
  }

  return (
    <div className={darkMode ? 'bg-gray-900 text-white min-h-screen p-4 transition-colors duration-300' : 'bg-gray-100 text-gray-900 min-h-screen p-4 transition-colors duration-300'}>
      <div className='flex justify-end mb-4'>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={darkMode ? 'bg-gray-700 text-white px-4 py-2 rounded shadow' : 'bg-gray-200 text-gray-900 px-4 py-2 rounded shadow'}
        >
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
      <form onSubmit={handleSearch} className='mb-4 flex justify-center'>
        <input
          type='text'
          value={input}
          onChange={handleInputChange}
          placeholder='Enter city name'
          className={darkMode ? 'border px-2 py-1 rounded-l outline-none bg-gray-800 text-white' : 'border px-2 py-1 rounded-l outline-none bg-white text-gray-900'}
        />
        <button type='submit' className={darkMode ? 'bg-blue-700 text-white px-4 py-1 rounded-r' : 'bg-blue-500 text-white px-4 py-1 rounded-r'}>Search</button>
      </form>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className='text-red-500'>{error}</p>
      ) : weatherData ? (
        <>
          <img className='mx-auto' src={weatherData.icon} alt='weather icon' style={{ width: 100 }} />
          <p className='text-6xl'>{weatherData.temperature}&deg;C</p>
          <i> <FontAwesomeIcon icon={faLocationDot} /> </i> <strong>{weatherData.location}</strong>
          <div className='flex justify-evenly mt-8'>
            <div>
              <img src={humidityIcon} alt='humidity' className='mx-auto' />
              <p>{weatherData.humidity}%</p>
              <p>Humidity</p>
            </div>
            <div>
              <img src={wind} alt='windy image' className='mx-auto' />
              <p>{weatherData.windSpeed} Km/h</p>
              <p>Wind</p>
            </div>
          </div>
        </>
      ) : (
        <p>Enter a city to get weather</p>
      )}
    </div>
  )
}

export default Weather
