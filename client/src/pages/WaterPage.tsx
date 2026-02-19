import { useState } from 'react'
import { Droplets, Calendar, Thermometer, Beaker, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useLanguage } from '@/contexts/LanguageContext'

const crops = [
  { value: 'wheat', label: 'Wheat / गेहूं', waterNeed: 'Medium' },
  { value: 'rice', label: 'Rice / चावल', waterNeed: 'High' },
  { value: 'maize', label: 'Maize / मक्का', waterNeed: 'Medium' },
  { value: 'cotton', label: 'Cotton / कपास', waterNeed: 'High' },
  { value: 'potato', label: 'Potato / आलू', waterNeed: 'Medium' },
  { value: 'tomato', label: 'Tomato / टमाटर', waterNeed: 'High' },
]

// TODO: Remove mock data - integrate with real agricultural database
const mockWaterPlan = {
  irrigationSchedule: [
    { day: 'Monday', time: '6:00 AM', duration: '45 min', amount: '25mm' },
    { day: 'Wednesday', time: '6:00 AM', duration: '45 min', amount: '25mm' },
    { day: 'Friday', time: '6:00 AM', duration: '45 min', amount: '25mm' },
  ],
  nutrients: [
    { name: 'Nitrogen (N)', current: 65, recommended: 80, status: 'low' },
    { name: 'Phosphorus (P)', current: 45, recommended: 50, status: 'adequate' },
    { name: 'Potassium (K)', current: 70, recommended: 70, status: 'optimal' },
  ],
  soilMoisture: 72,
  weeklyWaterBudget: 150, // in mm
  usedWater: 90
}

export default function WaterPage() {
  const { t } = useLanguage()
  const [selectedCrop, setSelectedCrop] = useState('')
  const [fieldSize, setFieldSize] = useState('')
  const [soilType, setSoilType] = useState('')
  const [waterPlan, setWaterPlan] = useState<typeof mockWaterPlan | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const generatePlan = () => {
    if (!selectedCrop || !fieldSize || !soilType) {
      console.log('Please fill all fields')
      return
    }

    setIsGenerating(true)
    console.log('Generating water plan for:', { selectedCrop, fieldSize, soilType })
    
    // TODO: Generate actual water and nutrient management plan
    setTimeout(() => {
      setWaterPlan(mockWaterPlan)
      setIsGenerating(false)
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'text-green-600 bg-green-100 border-green-200'
      case 'adequate': return 'text-blue-600 bg-blue-100 border-blue-200'
      case 'low': return 'text-red-600 bg-red-100 border-red-200'
      default: return 'text-gray-600 bg-gray-100 border-gray-200'
    }
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
            {t('page.water')}
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-subtitle">
            Optimize water usage and nutrient management for healthy crop growth
          </p>
        </div>

        {/* Input Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="h-5 w-5 text-blue-500" />
              Create Management Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Select Crop</label>
                <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                  <SelectTrigger data-testid="select-crop">
                    <SelectValue placeholder="Choose crop type" />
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

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Field Size (acres)</label>
                <Input
                  type="number"
                  placeholder="Enter field size"
                  value={fieldSize}
                  onChange={(e) => setFieldSize(e.target.value)}
                  data-testid="input-field-size"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Soil Type</label>
                <Select value={soilType} onValueChange={setSoilType}>
                  <SelectTrigger data-testid="select-soil-type">
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="clay">Clay Soil</SelectItem>
                    <SelectItem value="loam">Loam Soil</SelectItem>
                    <SelectItem value="sandy">Sandy Soil</SelectItem>
                    <SelectItem value="silt">Silt Soil</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              onClick={generatePlan}
              disabled={!selectedCrop || !fieldSize || !soilType || isGenerating}
              size="lg"
              className="w-full sm:w-auto"
              data-testid="button-generate-plan"
            >
              <Calendar className="h-4 w-4 mr-2" />
              {isGenerating ? 'Generating Plan...' : 'Generate Management Plan'}
            </Button>
          </CardContent>
        </Card>

        {waterPlan && (
          <>
            {/* Water Status Overview */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">Soil Moisture</p>
                      <p className="text-2xl font-bold" data-testid="text-soil-moisture">
                        {waterPlan.soilMoisture}%
                      </p>
                      <p className="text-sm text-blue-100 mt-1">Optimal Range</p>
                    </div>
                    <Droplets className="h-8 w-8 text-blue-200" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Weekly Water Budget</p>
                      <p className="text-2xl font-bold text-foreground" data-testid="text-water-budget">
                        {waterPlan.weeklyWaterBudget}mm
                      </p>
                      <Progress value={(waterPlan.usedWater / waterPlan.weeklyWaterBudget) * 100} className="mt-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Water Used</p>
                      <p className="text-2xl font-bold text-foreground" data-testid="text-water-used">
                        {waterPlan.usedWater}mm
                      </p>
                      <p className="text-sm text-green-600 mt-1">60% of budget</p>
                    </div>
                    <Thermometer className="h-8 w-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Irrigation Schedule */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Irrigation Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {waterPlan.irrigationSchedule.map((schedule, index) => (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800"
                        data-testid={`card-irrigation-${index}`}
                      >
                        <div>
                          <p className="font-semibold text-foreground" data-testid={`text-irrigation-day-${index}`}>
                            {schedule.day}
                          </p>
                          <p className="text-sm text-muted-foreground" data-testid={`text-irrigation-time-${index}`}>
                            {schedule.time} • {schedule.duration}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="text-blue-600 border-blue-300" data-testid={`badge-irrigation-amount-${index}`}>
                            {schedule.amount}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">
                          Irrigation Tips
                        </p>
                        <p className="text-sm text-yellow-700 dark:text-yellow-400">
                          Water early morning to reduce evaporation. Avoid watering during midday heat.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Nutrient Management */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Beaker className="h-5 w-5" />
                    Nutrient Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {waterPlan.nutrients.map((nutrient, index) => (
                      <div 
                        key={index}
                        className="p-4 rounded-lg border"
                        data-testid={`card-nutrient-${index}`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <p className="font-semibold text-foreground" data-testid={`text-nutrient-name-${index}`}>
                            {nutrient.name}
                          </p>
                          <Badge variant="outline" className={getStatusColor(nutrient.status)} data-testid={`badge-nutrient-status-${index}`}>
                            {nutrient.status}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Current: {nutrient.current}%</span>
                            <span>Target: {nutrient.recommended}%</span>
                          </div>
                          <Progress 
                            value={(nutrient.current / nutrient.recommended) * 100} 
                            className="h-2"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-start space-x-2">
                      <Beaker className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-green-800 dark:text-green-300">
                          Fertilizer Recommendation
                        </p>
                        <p className="text-sm text-green-700 dark:text-green-400">
                          Apply nitrogen-rich fertilizer (20kg/acre) before next irrigation cycle.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {!waterPlan && (
          <Card className="h-64 flex items-center justify-center">
            <CardContent className="text-center">
              <div className="text-6xl mb-4">💧</div>
              <h3 className="text-xl font-medium text-muted-foreground mb-2">
                Water & Nutrient Management
              </h3>
              <p className="text-sm text-muted-foreground">
                Select your crop, field size, and soil type to generate a customized management plan
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}