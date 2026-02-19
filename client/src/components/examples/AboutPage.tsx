import AboutPage from '@/pages/AboutPage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

export default function AboutPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AboutPage />
      </LanguageProvider>
    </ThemeProvider>
  )
}