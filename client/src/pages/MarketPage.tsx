import { useState } from 'react'
import { TrendingUp, TrendingDown, MapPin, Calendar, IndianRupee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/contexts/LanguageContext'

// TODO: Remove mock data - integrate with real market API
const crops = [
  { value: 'wheat', label: 'Wheat / गेहूं' },
  { value: 'rice', label: 'Rice / चावल' },
  { value: 'maize', label: 'Maize / मक्का' },
  { value: 'cotton', label: 'Cotton / कपास' },
  { value: 'sugarcane', label: 'Sugarcane / गन्ना' },
  { value: 'potato', label: 'Potato / आलू' },
  { value: 'onion', label: 'Onion / प्याज' },
  { value: 'tomato', label: 'Tomato / टमाटर' },
]

const mockMarketData = {
  wheat: {
    currentPrice: 2450,
    weeklyAverage: 2380,
    monthlyAverage: 2250,
    change: 70,
    changePercent: 2.9,
    bestMarket: { name: 'Ludhiana Mandi', distance: '12 km', price: 2500 },
    nearbyMarkets: [
      { name: 'Khanna Mandi', distance: '25 km', price: 2420 },
      { name: 'Jalandhar Mandi', distance: '45 km', price: 2380 },
      { name: 'Patiala Mandi', distance: '60 km', price: 2350 },
    ],
    priceHistory: [
      { date: 'Mon', price: 2380 },
      { date: 'Tue', price: 2400 },
      { date: 'Wed', price: 2420 },
      { date: 'Thu', price: 2450 },
      { date: 'Fri', price: 2450 },
    ]
  }
}

export default function MarketPage() {
  const { t } = useLanguage()
  const [selectedCrop, setSelectedCrop] = useState('wheat')
  const [marketData, setMarketData] = useState(mockMarketData.wheat)

  const handleCropChange = (crop: string) => {
    setSelectedCrop(crop)
    console.log('Selected crop:', crop)
    // TODO: Fetch real market data for selected crop
    setMarketData(mockMarketData.wheat) // Using wheat data for demo
  }

  const optimizeSelling = () => {
    console.log('Optimizing selling strategy for:', selectedCrop)
    // TODO: Implement selling optimization logic
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
            {t('page.market')}
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-subtitle">
            Real-time market prices and selling optimization for better profits
          </p>
        </div>

        {/* Crop Selection */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <label className="text-sm font-medium text-foreground">Select Crop:</label>
              <Select value={selectedCrop} onValueChange={handleCropChange}>
                <SelectTrigger className="w-full sm:w-64" data-testid="select-crop">
                  <SelectValue placeholder="Select a crop" />
                </SelectTrigger>
                <SelectContent>
                  {crops.map((crop) => (
                    <SelectItem key={crop.value} value={crop.value}>
                      {crop.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Price Overview Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Today's Price</p>
                  <p className="text-2xl font-bold" data-testid="text-current-price">
                    ₹{marketData.currentPrice}
                  </p>
                  <div className="flex items-center mt-2">
                    {marketData.change >= 0 ? (
                      <TrendingUp className="h-4 w-4 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 mr-1" />
                    )}
                    <span className="text-sm" data-testid="text-price-change">
                      {marketData.change >= 0 ? '+' : ''}₹{marketData.change} ({marketData.changePercent}%)
                    </span>
                  </div>
                </div>
                <IndianRupee className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Weekly Average</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-weekly-price">
                    ₹{marketData.weeklyAverage}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">per quintal</p>
                </div>
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Monthly Average</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-monthly-price">
                    ₹{marketData.monthlyAverage}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">per quintal</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Best Market</p>
                  <p className="text-lg font-bold" data-testid="text-best-market-name">
                    {marketData.bestMarket.name}
                  </p>
                  <div className="flex items-center mt-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm" data-testid="text-best-market-distance">
                      {marketData.bestMarket.distance}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold" data-testid="text-best-market-price">
                    ₹{marketData.bestMarket.price}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Nearby Markets */}
          <Card>
            <CardHeader>
              <CardTitle>Nearby Markets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {marketData.nearbyMarkets.map((market, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover-elevate"
                    data-testid={`card-market-${index}`}
                  >
                    <div>
                      <p className="font-semibold text-foreground" data-testid={`text-market-name-${index}`}>
                        {market.name}
                      </p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3 mr-1" />
                        <span data-testid={`text-market-distance-${index}`}>{market.distance}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary" data-testid={`text-market-price-${index}`}>
                        ₹{market.price}
                      </p>
                      <p className="text-xs text-muted-foreground">per quintal</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Price Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Price Trend (This Week)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {marketData.priceHistory.map((day, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/20"
                    data-testid={`card-price-history-${index}`}
                  >
                    <span className="font-medium text-foreground" data-testid={`text-history-day-${index}`}>
                      {day.date}
                    </span>
                    <span className="font-semibold text-primary" data-testid={`text-history-price-${index}`}>
                      ₹{day.price}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Optimization Section */}
        <Card className="mt-8 bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-950/20 dark:to-yellow-950/20">
          <CardHeader>
            <CardTitle className="text-orange-700 dark:text-orange-400">
              Selling Strategy Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mb-6">
              <div className="flex items-start space-x-3">
                <Badge variant="default" className="bg-green-500">
                  Optimal
                </Badge>
                <p className="text-sm text-foreground">
                  Current prices are 2.9% above weekly average - Good time to sell
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Badge variant="outline" className="border-blue-500 text-blue-600">
                  Market
                </Badge>
                <p className="text-sm text-foreground">
                  Ludhiana Mandi offers ₹50 premium over current location
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Badge variant="outline" className="border-purple-500 text-purple-600">
                  Timing
                </Badge>
                <p className="text-sm text-foreground">
                  Prices expected to remain stable for next 3 days
                </p>
              </div>
            </div>
            <Button 
              onClick={optimizeSelling} 
              size="lg" 
              className="w-full sm:w-auto"
              data-testid="button-optimize-selling"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Get Detailed Selling Plan
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}