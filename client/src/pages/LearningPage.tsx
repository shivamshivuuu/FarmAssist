import { useState } from 'react'
import { Play, Book, Clock, Users, Award, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useLanguage } from '@/contexts/LanguageContext'

// TODO: Remove mock data - integrate with real learning management system
const mockCourses = [
  {
    id: 1,
    title: 'Modern Farming Techniques',
    description: 'Learn the latest precision agriculture methods and smart farming technologies',
    instructor: 'Dr. Rajesh Kumar',
    duration: '4 hours',
    progress: 65,
    students: 1240,
    rating: 4.8,
    level: 'Intermediate',
    category: 'Technology',
    thumbnail: '🌱',
    lessons: 12
  },
  {
    id: 2,
    title: 'Crop Rotation & Planning',
    description: 'Master sustainable farming practices to maximize soil health and yield',
    instructor: 'Prof. Meera Sharma',
    duration: '3.5 hours',
    progress: 30,
    students: 980,
    rating: 4.6,
    level: 'Beginner',
    category: 'Sustainable',
    thumbnail: '🔄',
    lessons: 10
  },
  {
    id: 3,
    title: 'Organic Farming Methods',
    description: 'Chemical-free agriculture techniques for healthier crops and environment',
    instructor: 'Dr. Amit Patel',
    duration: '5 hours',
    progress: 80,
    students: 2100,
    rating: 4.9,
    level: 'Advanced',
    category: 'Organic',
    thumbnail: '🌿',
    lessons: 15
  },
  {
    id: 4,
    title: 'Water Management Systems',
    description: 'Efficient irrigation and water conservation strategies for farming',
    instructor: 'Eng. Priya Singh',
    duration: '3 hours',
    progress: 45,
    students: 850,
    rating: 4.7,
    level: 'Intermediate',
    category: 'Water',
    thumbnail: '💧',
    lessons: 8
  },
  {
    id: 5,
    title: 'Integrated Pest Management',
    description: 'Natural and sustainable pest control methods for crop protection',
    instructor: 'Dr. Sunil Verma',
    duration: '4.5 hours',
    progress: 20,
    students: 1150,
    rating: 4.5,
    level: 'Intermediate',
    category: 'Pest Control',
    thumbnail: '🐛',
    lessons: 11
  },
  {
    id: 6,
    title: 'Digital Agriculture',
    description: 'Use smartphones, apps, and IoT devices to enhance farming productivity',
    instructor: 'Tech. Arjun Joshi',
    duration: '6 hours',
    progress: 10,
    students: 650,
    rating: 4.4,
    level: 'Advanced',
    category: 'Technology',
    thumbnail: '📱',
    lessons: 18
  }
]

export default function LearningPage() {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [courses, setCourses] = useState(mockCourses)

  const categories = ['all', 'Technology', 'Sustainable', 'Organic', 'Water', 'Pest Control']

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Searching for:', searchQuery)
    // TODO: Implement actual course search
    const filtered = mockCourses.filter(course =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setCourses(filtered)
  }

  const filterByCategory = (category: string) => {
    setSelectedCategory(category)
    if (category === 'all') {
      setCourses(mockCourses)
    } else {
      const filtered = mockCourses.filter(course => course.category === category)
      setCourses(filtered)
    }
  }

  const startCourse = (courseId: number) => {
    console.log('Starting course:', courseId)
    // TODO: Navigate to course content
  }

  const continueCourse = (courseId: number) => {
    console.log('Continuing course:', courseId)
    // TODO: Navigate to current lesson
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800 border-green-200'
      case 'Intermediate': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Advanced': return 'bg-purple-100 text-purple-800 border-purple-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-purple-50 to-indigo-50 dark:from-purple-950 dark:to-indigo-950">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
            {t('page.learning')}
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-subtitle">
            Master modern farming techniques with expert-led courses and hands-on learning
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <form onSubmit={handleSearch} className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-courses"
              />
            </div>
          </form>
          
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => filterByCategory(category)}
                data-testid={`button-category-${category}`}
              >
                {category === 'all' ? 'All Courses' : category}
              </Button>
            ))}
          </div>
        </div>

        {/* Learning Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Courses Completed</p>
                  <p className="text-2xl font-bold" data-testid="text-completed-courses">3</p>
                </div>
                <Award className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Hours Learned</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-hours-learned">24.5</p>
                </div>
                <Clock className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Certificates</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-certificates">2</p>
                </div>
                <Book className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Learning Streak</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-learning-streak">7 days</p>
                </div>
                <Users className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="hover-elevate h-full" data-testid={`card-course-${course.id}`}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{course.thumbnail}</div>
                  <Badge variant="outline" className={getLevelColor(course.level)} data-testid={`badge-level-${course.id}`}>
                    {course.level}
                  </Badge>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2" data-testid={`text-course-title-${course.id}`}>
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4" data-testid={`text-course-description-${course.id}`}>
                  {course.description}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium" data-testid={`text-progress-${course.id}`}>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Book className="h-3 w-3" />
                      {course.lessons} lessons
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span data-testid={`text-instructor-${course.id}`}>By {course.instructor}</span>
                  <div className="flex items-center gap-2">
                    <span>⭐ {course.rating}</span>
                    <span>({course.students})</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {course.progress > 0 ? (
                    <Button
                      onClick={() => continueCourse(course.id)}
                      className="flex-1"
                      data-testid={`button-continue-${course.id}`}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Continue
                    </Button>
                  ) : (
                    <Button
                      onClick={() => startCourse(course.id)}
                      className="flex-1"
                      data-testid={`button-start-${course.id}`}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Start Course
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {courses.length === 0 && (
          <Card className="h-64 flex items-center justify-center">
            <CardContent className="text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-medium text-muted-foreground mb-2">
                No courses found
              </h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search terms or category filters
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}