import LearningPage from '@/pages/LearningPage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

export default function LearningPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LearningPage />
      </LanguageProvider>
    </ThemeProvider>
  )
}