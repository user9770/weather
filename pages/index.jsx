import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function WeatherApp() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const getWeatherIcon = (condition) => {
    const icons = {
      'Clear': '☀️',
      'Sunny': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Drizzle': '🌦️',
      'Thunderstorm': '⛈️',
      'Snow': '❄️',
      'Mist': '�️',
      'Fog': '🌫️',
      'Haze': '🌫️',
    };
    return icons[condition] || '�️';
  };

  const searchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=demo`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      
      setWeather({
        city: data.name,
        temp: Math.round(data.main.temp),
        condition: data.weather[0].main,
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed),
        icon: getWeatherIcon(data.weather[0].main)
      });
    } catch (err) {
      // Fallback to wttr.in if OpenWeatherMap fails
      try {
        const wttrResponse = await fetch(`https://wttr.in/${city}?format=j1`);
        const wttrData = await wttrResponse.json();
        
        const current = wttrData.current_condition[0];
        setWeather({
          city: city,
          temp: parseInt(current.temp_C),
          condition: current.weatherDesc[0].value,
          humidity: current.humidity,
          wind: parseInt(current.windspeedKmph),
          icon: getWeatherIcon(current.weatherDesc[0].value)
        });
      } catch (wttrErr) {
        setError('City not found. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Weather App</title>
        <meta name="description" content="Beautiful weather app with animations" />
      </Head>

      <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' : 'bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600'} flex items-center justify-center p-4`}>
        <div className="w-full max-w-md">
          {/* Main Card */}
          <div className={`${darkMode ? 'bg-slate-800/60' : 'bg-white/25'} backdrop-blur-xl rounded-3xl shadow-2xl p-8 animate-fade-in border ${darkMode ? 'border-purple-500/30' : 'border-white/30'}`}>
            {/* Header with Dark Mode Toggle */}
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold text-white animate-bounce-slow">
                Weather App
              </h1>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${darkMode ? 'bg-yellow-400 text-slate-900' : 'bg-slate-800 text-yellow-400'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>

            {/* Search Form */}
            <form onSubmit={searchWeather} className="mb-8">
              <div className="relative">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter city name..."
                  className={`w-full px-6 py-4 rounded-full ${darkMode ? 'bg-slate-700/50 text-white placeholder-slate-400 border-purple-400/50 focus:border-purple-400 focus:ring-purple-400/50' : 'bg-white/40 text-slate-800 placeholder-slate-500 border-cyan-400/50 focus:border-cyan-400 focus:ring-cyan-400/50'} border-2 focus:outline-none focus:ring-2 transition-all duration-300 animate-slide-down shadow-lg`}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 ${darkMode ? 'bg-purple-500 hover:bg-purple-400 text-white' : 'bg-cyan-500 hover:bg-cyan-400 text-white'} px-6 py-2 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg font-semibold`}
                >
                  {loading ? '⏳' : '🔍'}
                </button>
              </div>
            </form>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/30 text-white px-4 py-2 rounded-lg mb-4 animate-shake">
                {error}
              </div>
            )}

            {/* Weather Display */}
            {weather && (
              <div className="animate-scale-up">
                <div className="text-center mb-6">
                  <div className="text-8xl mb-4 animate-float drop-shadow-2xl">{weather.icon}</div>
                  <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">{weather.city}</h2>
                  <div className={`inline-block px-8 py-4 rounded-2xl ${darkMode ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gradient-to-r from-cyan-500 to-blue-500'} shadow-xl mb-4`}>
                    <p className="text-6xl font-bold text-white animate-pulse-slow">
                      {weather.temp}°C
                    </p>
                  </div>
                  <p className={`text-xl mt-2 font-semibold ${darkMode ? 'text-purple-300' : 'text-cyan-100'}`}>{weather.condition}</p>
                </div>

                {/* Weather Details */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className={`${darkMode ? 'bg-gradient-to-br from-purple-600/40 to-pink-600/40 border-purple-400/30' : 'bg-gradient-to-br from-cyan-400/40 to-blue-400/40 border-cyan-300/30'} rounded-2xl p-4 text-center animate-slide-in-left border backdrop-blur-sm shadow-xl`}>
                    <div className="text-3xl mb-2">💧</div>
                    <p className={`${darkMode ? 'text-purple-200' : 'text-cyan-100'} text-sm font-medium`}>Humidity</p>
                    <p className="text-white font-bold text-2xl">{weather.humidity}%</p>
                  </div>
                  <div className={`${darkMode ? 'bg-gradient-to-br from-pink-600/40 to-purple-600/40 border-pink-400/30' : 'bg-gradient-to-br from-blue-400/40 to-cyan-400/40 border-blue-300/30'} rounded-2xl p-4 text-center animate-slide-in-right border backdrop-blur-sm shadow-xl`}>
                    <div className="text-3xl mb-2">💨</div>
                    <p className={`${darkMode ? 'text-pink-200' : 'text-blue-100'} text-sm font-medium`}>Wind</p>
                    <p className="text-white font-bold text-2xl">{weather.wind} km/h</p>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Cities */}
            {!weather && (
              <div className="mt-8">
                <p className={`${darkMode ? 'text-purple-300' : 'text-cyan-100'} text-center mb-4 text-sm font-medium`}>Popular cities:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Tashkent', 'Moscow', 'New York', 'London', 'Tokyo', 'Dubai'].map((cityName) => (
                    <button
                      key={cityName}
                      onClick={() => { setCity(cityName); }}
                      className={`px-4 py-2 ${darkMode ? 'bg-purple-500/40 hover:bg-purple-400/60 border-purple-400/50' : 'bg-cyan-400/40 hover:bg-cyan-300/60 border-cyan-300/50'} border text-white rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in backdrop-blur-sm`}
                      style={{ animationDelay: `${['Tashkent', 'Moscow', 'New York', 'London', 'Tokyo', 'Dubai'].indexOf(cityName) * 100}ms` }}
                    >
                      {cityName}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animate-slide-down {
          animation: slide-down 0.5s ease-out;
        }
        
        .animate-scale-up {
          animation: scale-up 0.5s ease-out;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.5s ease-out;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out;
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </>
  );
}
