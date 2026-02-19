import { Link } from 'wouter'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/contexts/LanguageContext'
import FarmerSlider from '@/components/Layout/FarmerSlider'
import heroImg from '@assets/generated_images/Smart_farming_hero_background_b30b904b.png'

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        
        {/* Hero Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-shadow-lg" data-testid="text-hero-title">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-2 text-shadow" data-testid="text-hero-subtitle">
            {t('hero.subtitle')}
          </p>
          <p className="text-lg md:text-xl mb-8 text-shadow opacity-90" data-testid="text-hero-description">
            {t('hero.description')}
          </p>
          
          {/* CTA Button */}
          <Link href="/crop">
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              data-testid="button-get-started"
            >
              🌱 {t('hero.getStarted')}
            </Button>
          </Link>
        </div>
      </section>

      {/* Farmer Stories Section */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-farmers-title">
              Success Stories
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-farmers-subtitle">
              Meet farmers who are transforming agriculture with Khet Setu
            </p>
          </div>
          
          <FarmerSlider />
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-16 bg-muted/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-features-title">
              Comprehensive Farming Solutions
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-features-subtitle">
              Everything you need to make informed farming decisions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🌱', title: 'Disease Detection', desc: 'AI-powered crop analysis', href: '/crop' },
              { icon: '🌤️', title: 'Weather Forecast', desc: '7-day accurate predictions', href: '/weather' },
              { icon: '📈', title: 'Market Prices', desc: 'Real-time price optimization', href: '/market' },
              { icon: '💧', title: 'Water Management', desc: 'Smart irrigation planning', href: '/water' }
            ].map((feature, index) => (
              <Link key={index} href={feature.href}>
                <div className="bg-card rounded-lg p-6 hover-elevate cursor-pointer text-center h-full" data-testid={`card-feature-${index}`}>
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}