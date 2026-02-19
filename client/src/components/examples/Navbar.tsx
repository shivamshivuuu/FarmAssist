import Navbar from '../Layout/Navbar'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { Router } from 'wouter'

export default function NavbarExample() {
  return (
    <Router>
      <ThemeProvider>
        <LanguageProvider>
          <div className="min-h-screen bg-background">
            <Navbar />
            <div className="pt-20 p-8">
              <h2 className="text-2xl font-bold text-foreground">Navbar Component</h2>
              <p className="text-muted-foreground mt-2">
                Responsive navigation with logo, menu items, search, theme toggle, and language switching.
              </p>
            </div>
          </div>
        </LanguageProvider>
      </ThemeProvider>
    </Router>
  )
}