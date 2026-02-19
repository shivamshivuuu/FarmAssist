import HomePage from '@/pages/HomePage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { Router } from 'wouter'

export default function HomePageExample() {
  return (
    <Router>
      <ThemeProvider>
        <LanguageProvider>
          <HomePage />
        </LanguageProvider>
      </ThemeProvider>
    </Router>
  )
}