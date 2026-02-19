import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { Menu, X, Search, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLanguage } from '@/contexts/LanguageContext'
import { useTheme } from '@/contexts/ThemeContext'
import logoImg from '@assets/logo_1757763001262.png'

const navItems = [
  { key: 'home', href: '/', icon: '🏠' },
  { key: 'crop', href: '/crop', icon: '🌱' },
  { key: 'weather', href: '/weather', icon: '🌤️' },
  { key: 'market', href: '/market', icon: '📈' },
  { key: 'water', href: '/water', icon: '💧' },
  { key: 'learning', href: '/learning', icon: '📚' },
  { key: 'traditional', href: '/traditional', icon: '🌾' },
  { key: 'about', href: '/about', icon: '👥' },
  { key: 'contact', href: '/contact', icon: '📞' },
]

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [location] = useLocation()
  const { language, setLanguage, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Search query:', searchQuery)
    // TODO: Implement search functionality
  }

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
              <img src={logoImg} alt="Khet Setu Logo" className="w-8 h-8 object-contain" />
            </div>
            <span className="text-xl font-bold text-primary hidden sm:inline">
              {t('hero.title')}
            </span>
          </Link>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder={t('nav.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 w-64"
                data-testid="input-search"
              />
            </div>
          </form>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.key} href={item.href}>
                <Button
                  variant={location === item.href ? "default" : "ghost"}
                  size="sm"
                  className="text-sm font-medium"
                  data-testid={`link-${item.key}`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {t(`nav.${item.key}`)}
                </Button>
              </Link>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>

            {/* Language Toggle - Always Visible */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={toggleLanguage}
              className="text-xs sm:text-sm px-2 sm:px-3 border-primary/20 hover:border-primary/40"
              data-testid="button-language-toggle"
            >
              {language === 'en' ? 'हि' : 'EN'}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border bg-background/95 backdrop-blur-sm">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="px-4 pb-4 md:hidden">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="search"
                  placeholder={t('nav.search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4"
                  data-testid="input-mobile-search"
                />
              </div>
            </form>
            
            {/* Mobile Navigation Items */}
            <div className="grid grid-cols-2 gap-2 px-4">
              <Link href="/">
                <Button
                  variant={location === '/' ? "default" : "ghost"}
                  className="w-full justify-start text-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="mobile-link-home"
                >
                  <span className="mr-2">🏠</span>
                  {t('nav.home')}
                </Button>
              </Link>
              {navItems.slice(1).map((item) => (
                <Link key={item.key} href={item.href}>
                  <Button
                    variant={location === item.href ? "default" : "ghost"}
                    className="w-full justify-start text-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                    data-testid={`mobile-link-${item.key}`}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {t(`nav.${item.key}`)}
                  </Button>
                </Link>
              ))}
            </div>
            
            {/* Mobile Language Toggle */}
            <div className="px-4 pt-4 border-t border-border mt-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={toggleLanguage}
                className="w-full justify-start"
                data-testid="button-mobile-language"
              >
                {t('nav.language')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}