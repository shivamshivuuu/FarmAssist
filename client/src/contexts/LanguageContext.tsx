import { createContext, useContext, useState, ReactNode } from 'react'

/**
 * Language Context for Khet Setu Bilingual Support
 * 
 * Features:
 * - Complete English/Hindi translation system
 * - Dynamic language switching throughout the app
 * - Farming-specific terminology in both languages
 * - React Context API for global state management
 */

// Supported languages: English (en) and Hindi (hi)
type Language = 'en' | 'hi'

// Context interface for language management
interface LanguageContextType {
  language: Language              // Current selected language
  setLanguage: (lang: Language) => void  // Function to change language
  t: (key: string) => string     // Translation function (similar to i18n)
}

/**
 * Complete translation database for Khet Setu application
 * 
 * Structure:
 * - Organized by feature/page for easy maintenance
 * - Consistent naming convention: category.specific
 * - Both technical and user-friendly terms
 * - Farming-specific terminology in Hindi
 * 
 * TODO: Add translations for remaining pages:
 * - Weather forecasting terms
 * - Market price terminology
 * - Water management vocabulary
 * - Learning platform content
 * - Traditional farming methods
 */
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.crop': 'Crop',
    'nav.weather': 'Weather', 
    'nav.market': 'Market',
    'nav.water': 'Water',
    'nav.learning': 'Learning',
    'nav.traditional': 'Traditional',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.search': 'Search farming solutions...',
    'nav.language': 'हिंदी में देखें',
    
    // Homepage
    'hero.title': 'Khet Setu',
    'hero.subtitle': 'Smart Farming Platform',
    'hero.description': 'Digital companion for modern farmers - किसान का डिजिटल साथी',
    'hero.getStarted': 'Get Started',
    
    // Page titles (full names)
    'page.crop': 'Crop Disease Detection',
    'page.weather': 'Weather Forecast',
    'page.market': 'Market Price Optimizer',
    'page.water': 'Water & Nutrient Management',
    'page.learning': 'Farming Learning Platform',
    'page.traditional': 'Traditional Detection Methods',
    'page.about': 'About Us',
    'page.contact': 'Contact',
    
    // Crop Disease Detection Page
    'crop.title': 'AI-Powered Crop Disease Detection',
    'crop.subtitle': 'Upload or capture crop images to identify diseases and get treatment recommendations',
    'crop.imageCapture': 'Crop Image Capture',
    'crop.uploadImage': 'Click to upload crop image',
    'crop.dragDrop': 'Or drag and drop your image here',
    'crop.takePhoto': 'Take Photo with Camera',
    'crop.capturePhoto': 'Capture Photo',
    'crop.cancel': 'Cancel',
    'crop.positionFrame': 'Position crop in frame',
    'crop.or': 'OR',
    
    // Disease Categories
    'crop.categories': 'Disease Categories',
    'crop.selectCategories': 'Select potential disease categories for better analysis',
    'crop.fungal': 'Fungal',
    'crop.bacterial': 'Bacterial',
    'crop.viral': 'Viral',
    'crop.nematode': 'Nematode',
    'crop.nutritional': 'Nutritional',
    'crop.parasitic': 'Parasitic',
    
    // Voice Input
    'crop.voiceInput': 'Voice Description',
    'crop.voiceDescription': 'Describe crop symptoms in voice',
    'crop.startListening': 'Start Voice Input',
    'crop.stopListening': 'Stop Recording',
    'crop.listening': 'Listening...',
    
    // Analysis
    'crop.analyzeDisease': 'Analyze Disease',
    'crop.analyzing': 'Analyzing...',
    'crop.reset': 'Reset Form',
    'crop.results': 'Analysis Results',
    'crop.disease': 'Disease',
    'crop.confidence': 'Confidence',
    'crop.severity': 'Severity',
    'crop.treatment': 'Treatment',
    'crop.prevention': 'Prevention',
    
    // Severity levels
    'crop.mild': 'Mild',
    'crop.moderate': 'Moderate',
    'crop.severe': 'Severe',
    
    // Ready to analyze
    'crop.readyAnalyze': 'Ready to Analyze',
    'crop.getStartedText': 'Upload an image or describe symptoms to get started with disease detection',
    
    // Common phrases
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.close': 'Close',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.view': 'View',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
  },
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.crop': 'फसल',
    'nav.weather': 'मौसम',
    'nav.market': 'बाजार', 
    'nav.water': 'पानी',
    'nav.learning': 'शिक्षा',
    'nav.traditional': 'पारंपरिक',
    'nav.about': 'हमारे बारे में',
    'nav.contact': 'संपर्क',
    'nav.search': 'कृषि समाधान खोजें...',
    'nav.language': 'View in English',
    
    // Homepage  
    'hero.title': 'खेत सेतु',
    'hero.subtitle': 'स्मार्ट कृषि मंच',
    'hero.description': 'आधुनिक किसानों का डिजिटल साथी - Farmer\'s Digital Companion',
    'hero.getStarted': 'शुरू करें',
    
    // Page titles (full names)
    'page.crop': 'फसल रोग पहचान',
    'page.weather': 'मौसम पूर्वानुमान',
    'page.market': 'बाजार मूल्य अनुकूलक',
    'page.water': 'जल और पोषक तत्व प्रबंधन',
    'page.learning': 'कृषि शिक्षा मंच',
    'page.traditional': 'पारंपरिक पहचान विधियां',
    'page.about': 'हमारे बारे में',
    'page.contact': 'संपर्क करें',
    
    // Crop Disease Detection Page
    'crop.title': 'एआई-संचालित फसल रोग पहचान',
    'crop.subtitle': 'रोगों की पहचान करने और उपचार की सिफारिशें पाने के लिए फसल की तस्वीरें अपलोड करें या कैप्चर करें',
    'crop.imageCapture': 'फसल छवि कैप्चर',
    'crop.uploadImage': 'फसल की तस्वीर अपलोड करने के लिए क्लिक करें',
    'crop.dragDrop': 'या अपनी तस्वीर यहाँ खींचकर छोड़ें',
    'crop.takePhoto': 'कैमरे से फोटो लें',
    'crop.capturePhoto': 'फोटो कैप्चर करें',
    'crop.cancel': 'रद्द करें',
    'crop.positionFrame': 'फसल को फ्रेम में रखें',
    'crop.or': 'या',
    
    // Disease Categories
    'crop.categories': 'रोग श्रेणियां',
    'crop.selectCategories': 'बेहतर विश्लेषण के लिए संभावित रोग श्रेणियों का चयन करें',
    'crop.fungal': 'कवक',
    'crop.bacterial': 'बैक्टीरियल',
    'crop.viral': 'वायरल',
    'crop.nematode': 'नेमाटोड',
    'crop.nutritional': 'पोषण संबंधी',
    'crop.parasitic': 'परजीवी',
    
    // Voice Input
    'crop.voiceInput': 'आवाज़ विवरण',
    'crop.voiceDescription': 'फसल के लक्षणों का आवाज़ में वर्णन करें',
    'crop.startListening': 'आवाज़ इनपुट शुरू करें',
    'crop.stopListening': 'रिकॉर्डिंग बंद करें',
    'crop.listening': 'सुन रहे हैं...',
    
    // Analysis
    'crop.analyzeDisease': 'रोग का विश्लेषण करें',
    'crop.analyzing': 'विश्लेषण कर रहे हैं...',
    'crop.reset': 'फॉर्म रीसेट करें',
    'crop.results': 'विश्लेषण परिणाम',
    'crop.disease': 'रोग',
    'crop.confidence': 'विश्वास',
    'crop.severity': 'गंभीरता',
    'crop.treatment': 'उपचार',
    'crop.prevention': 'रोकथाम',
    
    // Severity levels
    'crop.mild': 'हल्का',
    'crop.moderate': 'मध्यम',
    'crop.severe': 'गंभीर',
    
    // Ready to analyze
    'crop.readyAnalyze': 'विश्लेषण के लिए तैयार',
    'crop.getStartedText': 'रोग पहचान शुरू करने के लिए एक छवि अपलोड करें या लक्षणों का वर्णन करें',
    
    // Common phrases
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि',
    'common.success': 'सफलता',
    'common.close': 'बंद करें',
    'common.save': 'सेव करें',
    'common.delete': 'डिलीट करें',
    'common.edit': 'संपादित करें',
    'common.view': 'देखें',
    'common.back': 'वापस',
    'common.next': 'अगला',
    'common.previous': 'पिछला',
  }
}

// Create React Context for language management
const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

/**
 * Language Provider Component
 * Wraps the entire app to provide language context to all components
 * 
 * Usage: Wrap your app root with <LanguageProvider>
 * Default: English (en)
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  // Default language is English - can be changed to user's browser preference
  const [language, setLanguage] = useState<Language>('en')
  
  /**
   * Translation function - returns translated text for given key
   * @param key - Translation key (e.g., 'crop.title', 'nav.home')
   * @returns Translated string or original key if translation not found
   */
  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key
  }
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

/**
 * Custom hook to access language context
 * 
 * Usage:
 * const { language, setLanguage, t } = useLanguage()
 * const title = t('crop.title') // Gets translated title
 * 
 * @throws Error if used outside LanguageProvider
 */
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}