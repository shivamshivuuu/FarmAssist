import CropPage from '@/pages/CropPage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

export default function CropPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CropPage />
      </LanguageProvider>
    </ThemeProvider>
  )
}