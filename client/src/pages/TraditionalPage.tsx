import { Eye, Hand, Stethoscope, Target, Calendar, Leaf } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/contexts/LanguageContext'

// TODO: Replace with actual traditional farming methods data
const traditionalMethods = [
  {
    id: 1,
    title: 'Visual Inspection',
    description: 'Examining leaves, stems, fruits, and roots for visible signs of disease, pest damage, or nutrient deficiency',
    icon: <Eye className="h-6 w-6" />,
    techniques: [
      'Check leaf discoloration and spots',
      'Inspect stem damage and wilting',
      'Look for pest presence and damage patterns',
      'Examine root health and growth'
    ],
    advantages: ['Immediate results', 'No equipment needed', 'Cost-effective'],
    limitations: ['Requires experience', 'May miss early symptoms'],
    accuracy: 75
  },
  {
    id: 2,
    title: 'Physical Touch Method',
    description: 'Using hands to feel texture changes, temperature variations, and structural abnormalities in plants',
    icon: <Hand className="h-6 w-6" />,
    techniques: [
      'Feel leaf texture and thickness',
      'Check stem firmness and flexibility',
      'Test soil moisture and temperature',
      'Assess fruit ripeness and quality'
    ],
    advantages: ['Detailed texture analysis', 'Temperature detection', 'Moisture assessment'],
    limitations: ['Risk of disease spread', 'Subjective results'],
    accuracy: 65
  },
  {
    id: 3,
    title: 'Smell Test',
    description: 'Detecting unusual odors that indicate fungal infections, bacterial diseases, or chemical issues',
    icon: <Stethoscope className="h-6 w-6" />,
    techniques: [
      'Identify rotting or fermentation smells',
      'Detect sweet or sour odors',
      'Recognize chemical or pesticide scents',
      'Smell soil for health indicators'
    ],
    advantages: ['Early disease detection', 'Chemical contamination alerts', 'Natural diagnostic method'],
    limitations: ['Weather dependent', 'Not all diseases have odors'],
    accuracy: 60
  },
  {
    id: 4,
    title: 'Pattern Recognition',
    description: 'Identifying disease spread patterns, growth irregularities, and environmental stress indicators across fields',
    icon: <Target className="h-6 w-6" />,
    techniques: [
      'Map disease distribution patterns',
      'Track seasonal growth variations',
      'Identify water stress patterns',
      'Recognize pest movement trails'
    ],
    advantages: ['Field-wide assessment', 'Predictive analysis', 'Resource optimization'],
    limitations: ['Time-intensive', 'Requires field knowledge'],
    accuracy: 80
  },
  {
    id: 5,
    title: 'Seasonal Monitoring',
    description: 'Tracking plant health changes through different seasons and growth stages',
    icon: <Calendar className="h-6 w-6" />,
    techniques: [
      'Monitor growth stage transitions',
      'Track seasonal pest cycles',
      'Observe weather impact patterns',
      'Document harvest quality trends'
    ],
    advantages: ['Long-term insights', 'Predictive planning', 'Historical data'],
    limitations: ['Requires long-term commitment', 'Weather dependent'],
    accuracy: 85
  },
  {
    id: 6,
    title: 'Traditional Plant Indicators',
    description: 'Using companion plants and natural indicators to assess soil health and environmental conditions',
    icon: <Leaf className="h-6 w-6" />,
    techniques: [
      'Monitor indicator plant health',
      'Use companion plant reactions',
      'Observe natural pest predators',
      'Track beneficial insect populations'
    ],
    advantages: ['Ecosystem-based assessment', 'Natural early warning', 'Sustainable approach'],
    limitations: ['Regional variations', 'Requires ecosystem knowledge'],
    accuracy: 70
  }
]

const getAccuracyColor = (accuracy: number) => {
  if (accuracy >= 80) return 'text-green-600 bg-green-100 border-green-200'
  if (accuracy >= 70) return 'text-blue-600 bg-blue-100 border-blue-200'
  if (accuracy >= 60) return 'text-yellow-600 bg-yellow-100 border-yellow-200'
  return 'text-red-600 bg-red-100 border-red-200'
}

export default function TraditionalPage() {
  const { t } = useLanguage()

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
            {t('page.traditional')}
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-subtitle">
            Time-tested methods for crop disease detection and agricultural assessment
          </p>
        </div>

        {/* Introduction */}
        <Card className="mb-8 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">Traditional Wisdom in Modern Farming</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                These time-honored methods have been used by farmers for generations. While modern technology offers 
                precision, traditional methods provide valuable insights and serve as reliable backup when technology 
                isn't available. Many successful farmers combine both approaches for comprehensive crop management.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Traditional Methods Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {traditionalMethods.map((method) => (
            <Card key={method.id} className="hover-elevate h-full" data-testid={`card-method-${method.id}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    {method.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold" data-testid={`text-method-title-${method.id}`}>
                      {method.title}
                    </h3>
                    <Badge variant="outline" className={getAccuracyColor(method.accuracy)} data-testid={`badge-accuracy-${method.id}`}>
                      {method.accuracy}% Accuracy
                    </Badge>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground" data-testid={`text-method-description-${method.id}`}>
                  {method.description}
                </p>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Key Techniques:</h4>
                  <ul className="space-y-1">
                    {method.techniques.map((technique, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2" data-testid={`text-technique-${method.id}-${index}`}>
                        <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                        {technique}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Advantages:</h4>
                    <ul className="space-y-1">
                      {method.advantages.map((advantage, index) => (
                        <li key={index} className="text-xs text-green-600 dark:text-green-400 flex items-start gap-2" data-testid={`text-advantage-${method.id}-${index}`}>
                          <div className="w-1 h-1 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                          {advantage}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-red-700 dark:text-red-400 mb-2">Limitations:</h4>
                    <ul className="space-y-1">
                      {method.limitations.map((limitation, index) => (
                        <li key={index} className="text-xs text-red-600 dark:text-red-400 flex items-start gap-2" data-testid={`text-limitation-${method.id}-${index}`}>
                          <div className="w-1 h-1 rounded-full bg-red-500 mt-1.5 flex-shrink-0"></div>
                          {limitation}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Best Practices */}
        <Card className="bg-green-50 dark:bg-green-950/20">
          <CardHeader>
            <CardTitle className="text-green-700 dark:text-green-400 flex items-center gap-2">
              <Target className="h-5 w-5" />
              Best Practices for Traditional Methods
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Daily Monitoring Tips:</h4>
                <ul className="space-y-2">
                  <li className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                    Inspect plants early morning when symptoms are most visible
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                    Keep a daily log of observations and weather conditions
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                    Use consistent routes through fields for systematic coverage
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                    Take photos to track changes over time
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-3">Combining with Modern Methods:</h4>
                <ul className="space-y-2">
                  <li className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                    Use traditional methods for quick daily assessments
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                    Verify findings with modern diagnostic tools when available
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                    Document traditional observations in digital apps
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                    Share findings with agricultural extension services
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}