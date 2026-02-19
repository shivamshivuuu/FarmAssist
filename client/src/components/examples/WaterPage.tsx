import WaterPage from '@/pages/WaterPage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

export default function WaterPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <WaterPage />
      </LanguageProvider>
    </ThemeProvider>
  )
}