import WeatherPage from '@/pages/WeatherPage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

export default function WeatherPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <WeatherPage />
      </LanguageProvider>
    </ThemeProvider>
  )
}