import MarketPage from '@/pages/MarketPage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

export default function MarketPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <MarketPage />
      </LanguageProvider>
    </ThemeProvider>
  )
}