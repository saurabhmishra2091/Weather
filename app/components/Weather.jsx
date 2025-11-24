"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

const Weather = () => {
    const [weatherData, setWeatherData] = useState(null);
    const [city, setCity] = useState("London");

    const allIcon = {
        "01d": "/humidity.png",
        "01n": "/humidity.png",
        "02d": "/cloudy.png",
        "02n": "/cloudy.png",
        "03d": "/snowflake.png",
        "03n": "/snowflake.png",
        "04d": "/cloudy.png",
        "04n": "/cloudy.png",
        "09d": "/rainy-day.png",
        "09n": "/rainy-day.png",
        "10d": "/sun.png",
        "10n": "/sun.png",
        "11d": "/drizzle.png",
        "11n": "/drizzle.png",
        "13d": "/weather.png",
        "13n": "/weather.png",
        "50d": "/wind.png",
        "50n": "/wind.png",
    };

    const search = async (cityName) => {
        if (!cityName) return;

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${process.env.NEXT_PUBLIC_APP_ID}&units=metric`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.cod !== 200) {
                console.error("API Error:", data.message);
                return;
            }

            const iconCode = data.weather[0].icon;

            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: allIcon[iconCode] || "/cloudy.png"
            });

        } catch (error) {
            console.error("Fetch error:", error);
        }
    };

    useEffect(() => {
        search(city);
    }, []);

    return (
        <div className="place-self-center p-10 rounded-2xl bg-[linear-gradient(45deg,#2f4680,#500ae4)] flex flex-col items-center">
            
            <div className="flex items-center gap-4">
                <input
                    onKeyDown={(e) => e.key === "Enter" && search(city)}

                    className="h-[50px] border-none outline-none rounded-full px-6 text-[#626262] bg-[#ebfffc] text-[18px]"
                    type="text"
                    placeholder="Search city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <div
                    onClick={() => search(city)}
                    className="w-[50px] h-[50px] flex items-center justify-center rounded-full bg-[#ebfffc] cursor-pointer"
                >
                    <Image src="/search.png" alt="Search icon" width={20} height={20} />
                </div>
            </div>
            {weatherData && (
                <>
                    <Image
                        key={weatherData.icon}
                        className="mt-8"
                        src={weatherData.icon}
                        alt="weather-icon"
                        width={100}
                        height={100}
                    />

                    <p className="text-white text-[60px] font-semibold leading-none mt-4">
                        {weatherData.temperature}°C
                    </p>
                    <p className="text-white text-[32px]">
                        {weatherData.location}
                    </p>

                    <div className="w-full mt-10 text-white flex flex-col gap-6 sm:flex-row sm:justify-between">

                        <div className="flex items-center gap-4">
                            <Image src="/humidity.png" alt="humidity" width={26} height={26} />
                            <div>
                                <p className="text-[22px] font-semibold">{weatherData.humidity}%</p>
                                <span className="text-[16px]">Humidity</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <Image src="/wind.png" alt="wind speed" width={26} height={26} />
                            <div>
                                <p className="text-[22px] font-semibold">{weatherData.windSpeed} km/h</p>
                                <span className="text-[16px]">Wind speed</span>
                            </div>
                        </div>

                    </div>
                </>
            )}
        </div>
    )
}

export default Weather
