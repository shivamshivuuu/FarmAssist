import ContactPage from '@/pages/ContactPage'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { Toaster } from '@/components/ui/toaster'

export default function ContactPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ContactPage />
        <Toaster />
      </LanguageProvider>
    </ThemeProvider>
  )
}