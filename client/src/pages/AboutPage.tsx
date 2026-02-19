import { Users, Target, Award, Heart, Leaf, Globe } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/contexts/LanguageContext'

// TODO: Replace with actual company data
const teamMembers = [
  {
    id: 1,
    name: 'Dr. Rajesh Kumar',
    role: 'Founder & Agricultural Expert',
    expertise: 'Precision Agriculture, Crop Science',
    experience: '15+ years',
    image: '👨‍🌾'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Technology Director',
    expertise: 'AI/ML, Software Development',
    experience: '12+ years',
    image: '👩‍💻'
  },
  {
    id: 3,
    name: 'Dr. Amit Patel',
    role: 'Research Head',
    expertise: 'Plant Pathology, Disease Detection',
    experience: '18+ years',
    image: '👨‍🔬'
  },
  {
    id: 4,
    name: 'Meera Singh',
    role: 'Community Outreach',
    expertise: 'Farmer Training, Rural Development',
    experience: '10+ years',
    image: '👩‍🏫'
  }
]

const milestones = [
  { year: '2020', event: 'Khet Setu founded with vision to digitize agriculture', icon: '🌱' },
  { year: '2021', event: 'First AI-powered crop disease detection model launched', icon: '🤖' },
  { year: '2022', event: 'Reached 10,000+ farmers across 5 states', icon: '🎯' },
  { year: '2023', event: 'Introduced multilingual support and offline capabilities', icon: '🌍' },
  { year: '2024', event: 'Partnership with agricultural universities and research institutes', icon: '🏛️' },
]

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
            {t('page.about')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-page-subtitle">
            Empowering farmers with smart technology for sustainable and profitable agriculture
          </p>
        </div>

        {/* Mission and Vision */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Target className="h-6 w-6" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-100" data-testid="text-mission">
                To bridge the gap between traditional farming wisdom and modern technology, making 
                precision agriculture accessible to every farmer regardless of their location or 
                economic status. We believe in empowering farmers with the tools and knowledge 
                they need to increase productivity while maintaining sustainable practices.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Globe className="h-6 w-6" />
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-100" data-testid="text-vision">
                To create a world where every farmer has access to intelligent agricultural 
                solutions that maximize crop yield, minimize environmental impact, and ensure 
                food security for future generations. We envision a digitally connected 
                farming community sharing knowledge and best practices globally.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Features */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-center">What Makes Khet Setu Special</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">AI-Powered Detection</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced machine learning algorithms trained on thousands of crop images for 
                  accurate disease identification and treatment recommendations.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Bilingual Support</h3>
                <p className="text-sm text-muted-foreground">
                  Available in English and Hindi with voice input support, making it accessible 
                  to farmers from diverse linguistic backgrounds across India.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Farmer-Centric Design</h3>
                <p className="text-sm text-muted-foreground">
                  Built with real farmer feedback, featuring simple interfaces, offline 
                  capabilities, and solutions tailored to local farming practices.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6" />
              Our Team
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member) => (
                <div key={member.id} className="text-center" data-testid={`card-team-member-${member.id}`}>
                  <div className="w-20 h-20 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-4 text-4xl">
                    {member.image}
                  </div>
                  <h3 className="font-semibold text-foreground mb-1" data-testid={`text-member-name-${member.id}`}>
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-2" data-testid={`text-member-role-${member.id}`}>
                    {member.role}
                  </p>
                  <p className="text-xs text-muted-foreground mb-1" data-testid={`text-member-expertise-${member.id}`}>
                    {member.expertise}
                  </p>
                  <Badge variant="outline" className="text-xs" data-testid={`badge-member-experience-${member.id}`}>
                    {member.experience}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Impact Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-farmers">
                50,000+
              </div>
              <p className="text-sm text-muted-foreground">Farmers Served</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-states">
                12
              </div>
              <p className="text-sm text-muted-foreground">States Covered</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-crops">
                200+
              </div>
              <p className="text-sm text-muted-foreground">Crop Varieties</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-accuracy">
                94%
              </div>
              <p className="text-sm text-muted-foreground">Detection Accuracy</p>
            </CardContent>
          </Card>
        </div>

        {/* Timeline */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-6 w-6" />
              Our Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start gap-4" data-testid={`card-milestone-${index}`}>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-xl flex-shrink-0">
                    {milestone.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <Badge variant="outline" className="text-primary border-primary" data-testid={`badge-milestone-year-${index}`}>
                        {milestone.year}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground" data-testid={`text-milestone-event-${index}`}>
                      {milestone.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">Join Our Mission</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Whether you're a farmer looking to improve your yields, a researcher interested in 
                agricultural technology, or someone passionate about sustainable farming, we'd love 
                to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Badge className="px-6 py-2 text-sm bg-primary hover:bg-primary/90">
                  📧 info@khetsetu.com
                </Badge>
                <Badge variant="outline" className="px-6 py-2 text-sm border-primary text-primary">
                  📞 +91-123-456-7890
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}