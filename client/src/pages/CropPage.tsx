/**
 * Crop Disease Detection Page - Main Feature Component
 * 
 * Features:
 * - Camera integration for real-time photo capture
 * - File upload support for existing images
 * - Voice input for symptom description
 * - Disease category selection
 * - AI-powered analysis simulation
 * - Bilingual support (English/Hindi)
 * - Responsive design for mobile and desktop
 * 
 * Technologies:
 * - getUserMedia API for camera access
 * - Canvas API for photo capture
 * - FileReader API for file uploads
 * - React hooks for state management
 * - Shadcn/UI components for interface
 * 
 * TODO: Backend Integration
 * - Connect to actual AI/ML disease detection API
 * - Implement real speech recognition
 * - Add image processing and analysis
 * - Store analysis history
 */

import { useState, useRef, useCallback } from 'react'
import { Upload, Camera, Mic, MicOff, RotateCcw, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/contexts/LanguageContext'

/**
 * Disease categories for crop analysis
 * Supports bilingual labels through translation function
 * Each category includes visual icon and color coding for better UX
 */
const getDiseaseCategories = (t: (key: string) => string) => [
  { id: 'fungal', name: t('crop.fungal'), icon: '🍄', color: 'bg-orange-100 text-orange-800' },
  { id: 'bacterial', name: t('crop.bacterial'), icon: '🦠', color: 'bg-red-100 text-red-800' },
  { id: 'viral', name: t('crop.viral'), icon: '🧬', color: 'bg-purple-100 text-purple-800' },
  { id: 'nematode', name: t('crop.nematode'), icon: '🪱', color: 'bg-yellow-100 text-yellow-800' },
  { id: 'nutritional', name: t('crop.nutritional'), icon: '💊', color: 'bg-green-100 text-green-800' },
  { id: 'parasitic', name: t('crop.parasitic'), icon: '🌿', color: 'bg-blue-100 text-blue-800' },
]

export default function CropPage() {
  // ===========================================
  // HOOKS AND STATE MANAGEMENT
  // ===========================================
  
  const { t } = useLanguage() // Translation hook for bilingual support
  const diseaseCategories = getDiseaseCategories(t) // Dynamic disease categories
  
  // Image handling state
  const [selectedImage, setSelectedImage] = useState<string | null>(null) // Base64 image data
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]) // Selected disease types
  
  // Voice input state  
  const [isListening, setIsListening] = useState(false) // Voice recording status
  const [voiceInput, setVoiceInput] = useState('') // Recorded voice text
  
  // Analysis state
  const [analysisResult, setAnalysisResult] = useState<any>(null) // Disease analysis results
  const [isAnalyzing, setIsAnalyzing] = useState(false) // Loading state for analysis
  
  // Camera state
  const [isCameraOpen, setIsCameraOpen] = useState(false) // Camera UI visibility
  const [stream, setStream] = useState<MediaStream | null>(null) // Camera video stream
  
  // DOM references for file and camera operations
  const fileInputRef = useRef<HTMLInputElement>(null) // Hidden file input
  const videoRef = useRef<HTMLVideoElement>(null) // Camera video element  
  const canvasRef = useRef<HTMLCanvasElement>(null) // Hidden canvas for photo capture

  // ===========================================
  // FILE UPLOAD HANDLING
  // ===========================================
  
  /**
   * Handle image file upload from user's device
   * Converts selected file to base64 for display and analysis
   */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file) // Convert to base64 for immediate display
    }
  }

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const startVoiceInput = () => {
    setIsListening(true)
    // TODO: Implement actual speech recognition
    console.log('Voice input started')
    
    // Simulate voice input for demo
    setTimeout(() => {
      setVoiceInput('Leaves are turning yellow with brown spots appearing on edges')
      setIsListening(false)
    }, 3000)
  }

  // ===========================================
  // DISEASE ANALYSIS SIMULATION
  // ===========================================
  
  /**
   * Simulate crop disease analysis
   * 
   * Current: Mock implementation with realistic delay
   * TODO: Replace with actual API call to ML/AI service
   * 
   * Expected API integration:
   * - Send image data to disease detection service
   * - Include selected categories for better accuracy
   * - Process voice input for additional context
   * - Return confidence score, treatment, and prevention tips
   */
  const analyzeDisease = () => {
    setIsAnalyzing(true) // Show loading state
    console.log('Analyzing disease with:', { selectedImage, selectedCategories, voiceInput })
    
    // TODO: Replace with actual API call
    // Example: POST /api/crop/analyze with FormData containing image
    // const formData = new FormData()
    // formData.append('image', imageBlob)
    // formData.append('categories', JSON.stringify(selectedCategories))
    // formData.append('symptoms', voiceInput)
    
    // Simulate realistic API response time (2 seconds)
    setTimeout(() => {
      setAnalysisResult({
        disease: 'Leaf Blight', // Would come from AI analysis
        confidence: 89, // AI confidence percentage
        severity: 'Moderate', // Calculated severity level
        treatment: 'Apply copper-based fungicide and improve drainage',
        prevention: 'Ensure proper spacing between plants and avoid overhead watering'
      })
      setIsAnalyzing(false) // Hide loading state
    }, 2000)
  }

  // ===========================================
  // CAMERA FUNCTIONALITY
  // ===========================================
  
  /**
   * Start camera stream for live photo capture
   * Uses getUserMedia API with optimized settings for crop photography
   * 
   * Features:
   * - Prefers back camera on mobile devices (facingMode: 'environment')
   * - High resolution capture (1280x720 ideal)
   * - Proper error handling for permission denied
   */
  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment', // Use back camera on mobile for better crop photos
          width: { ideal: 1280 }, // High resolution for better analysis
          height: { ideal: 720 }
        } 
      })
      setStream(mediaStream) // Store stream reference for cleanup
      setIsCameraOpen(true) // Show camera UI
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream // Connect stream to video element
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      // User-friendly error message - could be translated
      alert('Camera access denied or not available. Please check permissions.')
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    setIsCameraOpen(false)
  }, [stream])

  /**
   * Capture photo from live camera stream
   * Uses HTML5 Canvas to grab current video frame and convert to image
   * 
   * Process:
   * 1. Get current video frame dimensions
   * 2. Draw video frame to hidden canvas
   * 3. Convert canvas content to JPEG base64
   * 4. Store as selected image for analysis
   * 5. Automatically close camera after capture
   */
  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      const context = canvas.getContext('2d')
      
      if (context) {
        // Match canvas size to video dimensions for perfect capture
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        
        // Capture current video frame to canvas
        context.drawImage(video, 0, 0)
        
        // Convert to JPEG with 80% quality (good balance of size/quality)
        const imageDataUrl = canvas.toDataURL('image/jpeg', 0.8)
        setSelectedImage(imageDataUrl)
        
        // Automatically close camera UI after successful capture
        stopCamera()
      }
    }
  }, [stopCamera])

  const resetForm = () => {
    setSelectedImage(null)
    setSelectedCategories([])
    setVoiceInput('')
    setAnalysisResult(null)
    stopCamera()
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
            {t('page.crop')}
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-subtitle">
            {t('crop.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            {/* Image Upload & Camera */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  {t('crop.imageCapture')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!isCameraOpen ? (
                  <>
                    {/* Image Upload Area */}
                    <div 
                      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors mb-4 ${
                        selectedImage ? 'border-primary bg-primary/5' : 'border-muted-foreground/30 hover:border-primary/50'
                      }`}
                      onClick={() => fileInputRef.current?.click()}
                      data-testid="button-image-upload"
                    >
                      {selectedImage ? (
                        <div className="relative">
                          <img src={selectedImage} alt="Selected crop" className="w-full h-48 object-cover rounded-lg mb-4" />
                          <Button
                            variant="secondary"
                            size="sm"
                            className="absolute top-2 right-2"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedImage(null)
                            }}
                            data-testid="button-remove-image"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div>
                          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-lg font-medium text-foreground mb-2">{t('crop.uploadImage')}</p>
                          <p className="text-sm text-muted-foreground">{t('crop.dragDrop')}</p>
                        </div>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        data-testid="input-file-upload"
                      />
                    </div>

                    {/* Camera Option */}
                    <div className="flex items-center justify-center">
                      <div className="flex items-center gap-4">
                        <div className="h-px bg-border flex-1"></div>
                        <span className="text-sm text-muted-foreground">{t('crop.or')}</span>
                        <div className="h-px bg-border flex-1"></div>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      onClick={startCamera}
                      className="w-full mt-4"
                      data-testid="button-start-camera"
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      {t('crop.takePhoto')}
                    </Button>
                  </>
                ) : (
                  /* Camera View */
                  <div className="space-y-4">
                    <div className="relative bg-black rounded-lg overflow-hidden">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-64 object-cover"
                        data-testid="video-camera"
                      />
                      <div className="absolute inset-0 border-2 border-dashed border-white/30 m-4 rounded-lg pointer-events-none">
                        <div className="absolute top-4 left-4 text-white text-sm bg-black/50 px-2 py-1 rounded">
                          {t('crop.positionFrame')}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button
                        onClick={capturePhoto}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        data-testid="button-capture-photo"
                      >
                        <Camera className="h-4 w-4 mr-2" />
                        {t('crop.capturePhoto')}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={stopCamera}
                        data-testid="button-close-camera"
                      >
                        <X className="h-4 w-4 mr-2" />
                        {t('crop.cancel')}
                      </Button>
                    </div>
                  </div>
                )}
                
                {/* Hidden canvas for photo capture */}
                <canvas ref={canvasRef} className="hidden" />
              </CardContent>
            </Card>

            {/* Voice Input */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="h-5 w-5" />
                  {t('crop.voiceInput')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant={isListening ? "destructive" : "outline"}
                  size="lg"
                  onClick={startVoiceInput}
                  disabled={isListening}
                  className="w-full mb-4"
                  data-testid="button-voice-input"
                >
                  {isListening ? (
                    <>
                      <MicOff className="h-4 w-4 mr-2" />
                      {t('crop.listening')}
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4 mr-2" />
                      {t('crop.voiceDescription')}
                    </>
                  )}
                </Button>
                {voiceInput && (
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm font-medium mb-1">{t('crop.voiceInput')}:</p>
                    <p className="text-sm text-foreground/80 italic" data-testid="text-voice-input">"{voiceInput}"</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Disease Categories */}
            <Card>
              <CardHeader>
                <CardTitle>{t('crop.categories')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {diseaseCategories.map((category) => (
                    <Badge
                      key={category.id}
                      variant={selectedCategories.includes(category.id) ? "default" : "outline"}
                      className={`p-3 cursor-pointer justify-center text-sm hover-elevate ${
                        selectedCategories.includes(category.id) ? '' : category.color
                      }`}
                      onClick={() => handleCategorySelect(category.id)}
                      data-testid={`badge-category-${category.id}`}
                    >
                      <span className="mr-2">{category.icon}</span>
                      {category.name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={analyzeDisease}
                disabled={!selectedImage && !voiceInput && selectedCategories.length === 0}
                className="flex-1"
                size="lg"
                data-testid="button-analyze"
              >
                {isAnalyzing ? t('crop.analyzing') : t('crop.analyzeDisease')}
              </Button>
              <Button variant="outline" onClick={resetForm} size="lg" data-testid="button-reset">
                <RotateCcw className="h-4 w-4 mr-2" />
                {t('crop.reset')}
              </Button>
            </div>
          </div>

          {/* Results Section */}
          <div>
            {analysisResult ? (
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-600">{t('crop.results')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg text-red-600 mb-2" data-testid="text-disease-name">
                      {analysisResult.disease}
                    </h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{t('crop.confidence')}</p>
                        <p className="text-lg font-semibold text-primary" data-testid="text-confidence">
                          {analysisResult.confidence}%
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{t('crop.severity')}</p>
                        <Badge variant="outline" className="text-orange-600 border-orange-200" data-testid="badge-severity">
                          {analysisResult.severity}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-2">{t('crop.treatment')}</h4>
                    <p className="text-sm text-foreground/80 bg-green-50 dark:bg-green-950/20 p-3 rounded-lg" data-testid="text-treatment">
                      {analysisResult.treatment}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-2">{t('crop.prevention')}</h4>
                    <p className="text-sm text-foreground/80 bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg" data-testid="text-prevention">
                      {analysisResult.prevention}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-12">
                  <div className="text-6xl mb-4">🔬</div>
                  <h3 className="text-xl font-medium text-muted-foreground mb-2">
                    {t('crop.readyAnalyze')}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t('crop.getStartedText')}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}