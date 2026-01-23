import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Menu, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import logoImg from '@/assets/logo.png';

export default function Layout() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '/courses' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-8">
          
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <img 
              src={logoImg} 
              alt="Ratna Tutorials" 
              className="h-10 w-10 object-contain"
            />
            {/* FIXED HEADER TEXT VISIBILITY */}
            <span className="hidden sm:inline-block text-blue-900 font-extrabold tracking-tight">
              Ratna Software Training
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-medium transition-colors hover:text-blue-600"
                activeProps={{ className: 'text-blue-600 font-semibold' }}
              >
                {item.label}
              </Link>
            ))}
            <Button onClick={() => navigate({ to: '/contact' })} size="sm" className="bg-blue-600 hover:bg-blue-700">
              Get Started
            </Button>
          </nav>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-lg font-medium transition-colors hover:text-blue-600"
                    activeProps={{ className: 'text-blue-600' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button onClick={() => { navigate({ to: '/contact' }); setMobileMenuOpen(false); }} className="mt-4 bg-blue-600">
                  Get Started
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-slate-50">
        <div className="container py-8 md:py-12 px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-blue-600" />
                <span className="font-bold text-lg text-blue-900">TechLearn</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering professionals with industry-relevant training in software development and testing.
              </p>
            </div>
            {/* ... (Footer links same as before) ... */}
            <div>
              <h3 className="font-semibold mb-3 text-blue-900">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-muted-foreground hover:text-blue-600 transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-blue-900">Courses</h3>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => navigate({ to: '/courses/$courseId', params: { courseId: 'java_full_stack' } })} className="text-muted-foreground hover:text-blue-600 text-left">Java Full Stack</button></li>
                <li><button onClick={() => navigate({ to: '/courses/$courseId', params: { courseId: 'python_full_stack' } })} className="text-muted-foreground hover:text-blue-600 text-left">Python Full Stack</button></li>
                <li><button onClick={() => navigate({ to: '/courses/$courseId', params: { courseId: 'software_testing' } })} className="text-muted-foreground hover:text-blue-600 text-left">Software Testing</button></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-blue-900">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email: ratnatutorial2@gmail.com</li>
                <li>Phone: +91 9505741564</li>
                <li>Address: Gachibowli, Hyderabad, Telangana, 500081</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2025. Built with ❤️ <span className="text-blue-600 font-semibold">Ratna Software</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}