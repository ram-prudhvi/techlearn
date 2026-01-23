import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetInstituteInfo } from '@/hooks/useQueries';
import { Target, Users, BookOpen, Award, TrendingUp, Heart } from 'lucide-react';

// --- IMAGE IMPORT ---
// Direct string paths work avvavu. Manam import cheyyali.
// NOTE: Neeku separate 'about-img.png' unte daani peru ikkada pettu. 
// Present nenu 'hero-image.jpg' vadutunnanu (endukante adi guarantee ga undi kabatti).
import aboutImg from '../assets/about-img.png'; 

export default function AboutPage() {
  const { data: instituteInfo, isLoading } = useGetInstituteInfo();

  if (isLoading) {
    return (
      <div className="container py-16">
        <Skeleton className="h-12 w-64 mb-8 mx-auto" />
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  const sections = [
    {
      icon: Target,
      title: 'Our Mission',
      content: instituteInfo?.mission || '',
      color: 'text-blue-600', // Changed to Blue theme
    },
    {
      icon: BookOpen,
      title: 'Teaching Approach',
      content: instituteInfo?.teachingApproach || '',
      color: 'text-purple-600', // Changed to Purple theme
    },
    {
      icon: Users,
      title: 'Team Expertise',
      content: instituteInfo?.teamExpertise || '',
      color: 'text-indigo-600', // Changed to Indigo theme
    },
    {
      icon: TrendingUp,
      title: 'Our Background',
      content: instituteInfo?.background || '',
      color: 'text-pink-600', // Changed to Pink theme
    },
  ];

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from curriculum design to student support.',
    },
    {
      icon: Heart,
      title: 'Student Success',
      description: 'Your success is our success. We are committed to helping you achieve your career goals.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We foster a supportive learning community where students can grow together.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit">About Us</Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Empowering the Next Generation of{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Tech Professionals
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                We are dedicated to providing high-quality, practical training that prepares students for successful careers in software development and testing.
              </p>
            </div>
            <div className="relative">
              {/* FIXED IMAGE SOURCE */}
              {/* Ikkada manam import chesina variable vadutunnam */}
              <img
                src={aboutImg}
                alt="About TechLearn Institute"
                className="rounded-lg shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="container py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow border-none shadow-sm bg-slate-50/50">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <Icon className={`h-5 w-5 ${section.color}`} />
                    </div>
                    <CardTitle>{section.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary" className="w-fit mx-auto">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">What Drives Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do and shape the learning experience we provide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:border-blue-200 transition-colors">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                    <CardDescription>{value.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container py-16 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '500+', label: 'Students Trained' },
            { value: '95%', label: 'Success Rate' },
            { value: '10+', label: 'Expert Instructors' },
            { value: '3', label: 'Specialized Programs' },
          ].map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-blue-600">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}