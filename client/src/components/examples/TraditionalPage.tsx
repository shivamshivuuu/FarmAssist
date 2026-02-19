import TraditionalPage from '@/pages/TraditionalPage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

export default function TraditionalPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <TraditionalPage />
      </LanguageProvider>
    </ThemeProvider>
  )
}