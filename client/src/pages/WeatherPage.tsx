import { useState } from 'react'
import { Search, MapPin, Thermometer, Droplets, Wind, Eye, Sun, Cloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { useLanguage } from '@/contexts/LanguageContext'

// TODO: Remove mock data - integrate with real weather API
const mockWeatherData = {
  current: {
    location: 'Ludhiana, Punjab',
    temperature: 28,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    visibility: 8,
    uvIndex: 6,
    icon: '⛅'
  },
  forecast: [
    { day: 'Today', high: 32, low: 24, condition: 'Partly Cloudy', icon: '⛅', rain: 10 },
    { day: 'Tomorrow', high: 30, low: 22, condition: 'Sunny', icon: '☀️', rain: 0 },
    { day: 'Wed', high: 29, low: 21, condition: 'Light Rain', icon: '🌦️', rain: 60 },
    { day: 'Thu', high: 27, low: 20, condition: 'Thunderstorms', icon: '⛈️', rain: 80 },
    { day: 'Fri', high: 31, low: 23, condition: 'Sunny', icon: '☀️', rain: 5 },
    { day: 'Sat', high: 33, low: 25, condition: 'Hot', icon: '🌞', rain: 0 },
    { day: 'Sun', high: 28, low: 22, condition: 'Cloudy', icon: '☁️', rain: 15 }
  ]
}

export default function WeatherPage() {
  const { t } = useLanguage()
  const [location, setLocation] = useState('Ludhiana')
  const [weatherData, setWeatherData] = useState(mockWeatherData)
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    console.log('Searching weather for:', location)
    
    // TODO: Integrate with real weather API
    // Simulate API call
    setTimeout(() => {
      setWeatherData(mockWeatherData)
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 dark:from-sky-950 dark:to-blue-950">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
            {t('page.weather')}
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-subtitle">
            Get accurate weather forecasts to plan your farming activities
          </p>
        </div>

        {/* Location Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <form onSubmit={handleSearch} className="flex gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Enter city name..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10"
                  data-testid="input-location"
                />
              </div>
              <Button type="submit" disabled={isLoading} data-testid="button-search-weather">
                <Search className="h-4 w-4 mr-2" />
                {isLoading ? 'Searching...' : 'Get Weather'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Current Weather */}
        <Card className="mb-8 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2" data-testid="text-current-location">
                  {weatherData.current.location}
                </h2>
                <p className="text-blue-100" data-testid="text-current-condition">
                  {weatherData.current.condition}
                </p>
              </div>
              <div className="text-right">
                <div className="text-5xl mb-2">{weatherData.current.icon}</div>
                <div className="text-4xl font-bold" data-testid="text-current-temp">
                  {weatherData.current.temperature}°C
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <Droplets className="h-6 w-6 mx-auto mb-2 text-blue-200" />
                <p className="text-sm text-blue-100">Humidity</p>
                <p className="font-semibold" data-testid="text-humidity">{weatherData.current.humidity}%</p>
              </div>
              <div className="text-center">
                <Wind className="h-6 w-6 mx-auto mb-2 text-blue-200" />
                <p className="text-sm text-blue-100">Wind Speed</p>
                <p className="font-semibold" data-testid="text-wind-speed">{weatherData.current.windSpeed} km/h</p>
              </div>
              <div className="text-center">
                <Eye className="h-6 w-6 mx-auto mb-2 text-blue-200" />
                <p className="text-sm text-blue-100">Visibility</p>
                <p className="font-semibold" data-testid="text-visibility">{weatherData.current.visibility} km</p>
              </div>
              <div className="text-center">
                <Sun className="h-6 w-6 mx-auto mb-2 text-blue-200" />
                <p className="text-sm text-blue-100">UV Index</p>
                <p className="font-semibold" data-testid="text-uv-index">{weatherData.current.uvIndex}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <Card>
          <CardHeader>
            <CardTitle>7-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {weatherData.forecast.map((day, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-4 rounded-lg hover-elevate bg-card border border-card-border"
                  data-testid={`card-forecast-${index}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">{day.icon}</div>
                    <div>
                      <p className="font-semibold text-foreground" data-testid={`text-day-${index}`}>
                        {day.day}
                      </p>
                      <p className="text-sm text-muted-foreground" data-testid={`text-condition-${index}`}>
                        {day.condition}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">High/Low</p>
                      <p className="font-semibold" data-testid={`text-temp-${index}`}>
                        {day.high}°/{day.low}°
                      </p>
                    </div>
                    <div className="text-center">
                      <Droplets className="h-4 w-4 mx-auto mb-1 text-blue-500" />
                      <p className="text-sm font-medium text-blue-600" data-testid={`text-rain-${index}`}>
                        {day.rain}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Farming Tips Based on Weather */}
        <Card className="mt-8 bg-green-50 dark:bg-green-950/20">
          <CardHeader>
            <CardTitle className="text-green-700 dark:text-green-400 flex items-center gap-2">
              <Sun className="h-5 w-5" />
              Farming Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                <p className="text-sm text-green-800 dark:text-green-300">
                  Good conditions for field work today with low rainfall expected
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  Heavy rain expected on Thursday - plan indoor activities or postpone spraying
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2"></div>
                <p className="text-sm text-orange-800 dark:text-orange-300">
                  High temperatures this weekend - ensure adequate irrigation for crops
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}