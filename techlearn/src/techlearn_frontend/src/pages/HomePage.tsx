import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from '@tanstack/react-router';
import { Code2, Database, TestTube, Clock, Award, Users, ArrowRight } from 'lucide-react';

import heroImg from '../assets/hero-image.jpg';
import javaImg from '../assets/java.jpg';
import pythonImg from '../assets/python.jpg';
import testingImg from '../assets/testing.jpg';

export default function HomePage() {
  const navigate = useNavigate();

  const courses = [
    {
      id: 'java_full_stack',
      title: 'Java Full Stack Development',
      description: 'Master Java, Spring Framework, and modern web technologies',
      duration: '6 months',
      image: javaImg,
      icon: Code2,
      color: 'text-blue-600', // Changed specific colors
    },
    {
      id: 'python_full_stack',
      title: 'Python Full Stack Development',
      description: 'Learn Python, Django, and full stack web development',
      duration: '6 months',
      image: pythonImg,
      icon: Database,
      color: 'text-green-600',
    },
    {
      id: 'software_testing',
      title: 'Software Testing',
      description: 'Comprehensive training in manual and automated testing',
      duration: '3 months',
      image: testingImg,
      icon: TestTube,
      color: 'text-orange-600',
    },
  ];

  const features = [
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of real-world experience',
    },
    {
      icon: Award,
      title: 'Industry Certification',
      description: 'Earn recognized certifications that boost your career prospects',
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Study at your own pace with our interactive online platform',
    },
  ];

  const stats = [
    { value: '500+', label: 'Students Trained' },
    { value: '95%', label: 'Job Placement Rate' },
    { value: '3', label: 'Specialized Courses' },
    { value: '10+', label: 'Expert Instructors' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <Badge variant="secondary" className="w-fit mx-auto lg:mx-0">
                🎓 Online Training Institute
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Transform Your Career with{' '}
                {/* COLOR FIX: Blue to Purple Gradient used here for visibility */}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Industry-Ready Skills
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Master Java, Python, and Software Testing with our comprehensive online training programs. 
                Learn from experts and build real-world projects.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" onClick={() => navigate({ to: '/courses' })} className="bg-blue-600 hover:bg-blue-700">
                  Explore Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate({ to: '/contact' })}>
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="relative mx-auto lg:mx-0">
              <img
                src={heroImg}
                alt="Online Training"
                className="rounded-lg shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-white">
        <div className="container py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="container py-16 md:py-24">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="secondary" className="w-fit mx-auto">Our Programs</Badge>
          <h2 className="text-3xl md:text-4xl font-bold">Popular Training Courses</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose from our specialized programs designed to make you job-ready in the tech industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => navigate({ to: `/courses/${course.id}` })}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 backdrop-blur text-black">
                      <Clock className="h-3 w-3 mr-1" />
                      {course.duration}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`h-5 w-5 ${course.color}`} />
                    <CardTitle className="text-xl">{course.title}</CardTitle>
                  </div>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary" className="w-fit mx-auto">Why Choose Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">Learn with the Best</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center border-none shadow-md">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16 md:py-24">
        <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-none">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to Start Your Journey?</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto text-blue-50">
              Join hundreds of successful students who have transformed their careers with our training programs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" onClick={() => navigate({ to: '/courses' })} className="bg-white text-blue-600 hover:bg-gray-100">
                View All Courses
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" onClick={() => navigate({ to: '/contact' })}>
                Contact Us Today
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}