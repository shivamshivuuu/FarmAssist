import { useState } from 'react'
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useLanguage } from '@/contexts/LanguageContext'
import { useToast } from '@/hooks/use-toast'

const contactInfo = [
  {
    icon: <Mail className="h-6 w-6" />,
    title: 'Email Us',
    details: 'info@khetsetu.com',
    description: 'Send us an email and we\'ll respond within 24 hours',
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20'
  },
  {
    icon: <Phone className="h-6 w-6" />,
    title: 'Call Us',
    details: '+91-123-456-7890',
    description: 'Available Monday to Friday, 9 AM to 6 PM',
    color: 'bg-green-100 text-green-600 dark:bg-green-900/20'
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: 'Visit Us',
    details: 'Agricultural Innovation Hub, Punjab',
    description: 'Schedule a visit to our research center',
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/20'
  }
]

const supportTopics = [
  'Technical Support',
  'Account Issues',
  'Feature Request',
  'Partnership Inquiry',
  'General Question',
  'Bug Report'
]

export default function ContactPage() {
  const { t } = useLanguage()
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    topic: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    console.log('Submitting contact form:', formData)
    
    // TODO: Integrate with actual contact form API
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      })
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        topic: '',
        message: ''
      })
      setIsSubmitting(false)
    }, 2000)
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-indigo-50 to-purple-50 dark:from-indigo-950 dark:to-purple-950">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
            {t('page.contact')}
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-subtitle">
            Get in touch with our team for support, partnerships, or any questions about Khet Setu
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Get in Touch
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  We're here to help you make the most of Khet Setu. Whether you need technical 
                  support, have questions about our features, or want to explore partnership 
                  opportunities, don't hesitate to reach out.
                </p>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4" data-testid={`card-contact-info-${index}`}>
                      <div className={`p-3 rounded-lg ${info.color}`}>
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1" data-testid={`text-contact-title-${index}`}>
                          {info.title}
                        </h3>
                        <p className="text-sm font-medium text-primary mb-1" data-testid={`text-contact-details-${index}`}>
                          {info.details}
                        </p>
                        <p className="text-xs text-muted-foreground" data-testid={`text-contact-description-${index}`}>
                          {info.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                  <Clock className="h-5 w-5" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="font-medium text-foreground">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium text-foreground">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium text-muted-foreground">Closed</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Emergency support available 24/7 for critical issues
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5" />
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Full Name *</label>
                      <Input
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                        data-testid="input-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Email Address *</label>
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Phone Number</label>
                      <Input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        data-testid="input-phone"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Topic *</label>
                      <Select value={formData.topic} onValueChange={(value) => handleInputChange('topic', value)}>
                        <SelectTrigger data-testid="select-topic">
                          <SelectValue placeholder="Select topic" />
                        </SelectTrigger>
                        <SelectContent>
                          {supportTopics.map((topic) => (
                            <SelectItem key={topic} value={topic.toLowerCase().replace(' ', '-')}>
                              {topic}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Subject *</label>
                    <Input
                      type="text"
                      placeholder="Brief subject line"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      required
                      data-testid="input-subject"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message *</label>
                    <Textarea
                      placeholder="Please describe your inquiry in detail..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      required
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full"
                    disabled={isSubmitting}
                    data-testid="button-submit"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {isSubmitting ? 'Sending Message...' : 'Send Message'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">How accurate is the crop disease detection?</h4>
                  <p className="text-sm text-muted-foreground">
                    Our AI model achieves 94% accuracy in identifying common crop diseases, trained on 
                    thousands of field images from across India.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Is Khet Setu free to use?</h4>
                  <p className="text-sm text-muted-foreground">
                    Basic features are completely free. Premium features like advanced analytics 
                    and personalized recommendations are available through our subscription plans.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Can I use the app without internet?</h4>
                  <p className="text-sm text-muted-foreground">
                    Yes, many features work offline including basic disease identification and 
                    traditional farming methods. Data syncs when you're back online.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Which crops are supported?</h4>
                  <p className="text-sm text-muted-foreground">
                    We support over 200 crop varieties including wheat, rice, cotton, vegetables, 
                    and fruits commonly grown in India.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">How do I get technical support?</h4>
                  <p className="text-sm text-muted-foreground">
                    Contact us through this form, email, or phone. Our technical team responds 
                    within 24 hours for most issues.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Do you offer training sessions?</h4>
                  <p className="text-sm text-muted-foreground">
                    Yes, we conduct regular training sessions for farmers and agricultural 
                    organizations. Contact us to schedule a session in your area.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}