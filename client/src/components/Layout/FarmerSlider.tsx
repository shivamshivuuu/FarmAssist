import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import farmerImg1 from '@assets/generated_images/Farmer_with_technology_portrait_e4b0fb06.png'
import farmerImg2 from '@assets/generated_images/Female_farmer_with_smartphone_9ff55731.png'
import farmerImg3 from '@assets/generated_images/Traditional_farmer_with_plant_e44b1be8.png'

const farmers = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    location: 'Punjab',
    image: farmerImg1,
    story: 'Using smart technology to increase wheat yield by 30%'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    location: 'Haryana', 
    image: farmerImg2,
    story: 'Revolutionizing farming with mobile apps and precision agriculture'
  },
  {
    id: 3,
    name: 'Govind Singh',
    location: 'Uttar Pradesh',
    image: farmerImg3,
    story: 'Combining traditional wisdom with modern sustainable practices'
  }
]

export default function FarmerSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % farmers.length)
    }, 4000) // Auto-advance every 4 seconds

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % farmers.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + farmers.length) % farmers.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="relative bg-card/50 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
      <div className="relative overflow-hidden rounded-lg">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {farmers.map((farmer) => (
            <div key={farmer.id} className="w-full flex-shrink-0">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                  <img 
                    src={farmer.image} 
                    alt={farmer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1" data-testid={`text-farmer-name-${farmer.id}`}>
                  {farmer.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-2" data-testid={`text-farmer-location-${farmer.id}`}>
                  {farmer.location}
                </p>
                <p className="text-sm text-foreground/80 italic" data-testid={`text-farmer-story-${farmer.id}`}>
                  "{farmer.story}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <Button 
        variant="ghost" 
        size="icon"
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background/90"
        onClick={prevSlide}
        data-testid="button-slider-prev"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <Button 
        variant="ghost" 
        size="icon"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background/90"
        onClick={nextSlide}
        data-testid="button-slider-next"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Indicators */}
      <div className="flex justify-center space-x-2 mt-4">
        {farmers.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentSlide 
                ? 'bg-primary w-6' 
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
            data-testid={`button-slider-dot-${index}`}
          />
        ))}
      </div>
    </div>
  )
}