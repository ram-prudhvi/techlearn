import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Menu, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

// --- LOGO IMPORT ---
// 'logo.png' ni assets folder nundi import chestunnam.
// Note: Ne assets folder lo file peru exact ga 'logo.png' ani undali (small letters).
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
      {/* Header Section */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            {/* LOGO IMAGE UPDATE */}
            {/* Ikkada import chesina variable 'logoImg' vadutunnam */}
            <img 
              src={logoImg} 
              alt="TechLearn Logo" 
              className="h-10 w-10 object-contain" // object-contain pedithe logo sagipokunda untundi
            />
            <span className="hidden sm:inline-block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TechLearn Institute
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-medium transition-colors hover:text-primary"
                activeProps={{ className: 'text-primary' }}
              >
                {item.label}
              </Link>
            ))}
            <Button onClick={() => navigate({ to: '/contact' })} size="sm">
              Get Started
            </Button>
          </nav>

          {/* Mobile Navigation (Sheet) */}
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
                    className="text-lg font-medium transition-colors hover:text-primary"
                    activeProps={{ className: 'text-primary' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button onClick={() => { navigate({ to: '/contact' }); setMobileMenuOpen(false); }} className="mt-4">
                  Get Started
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer Section */}
      <footer className="border-t bg-muted/50">
        <div className="container py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {/* Footer lo kuda Logo kavalante 'logoImg' vadachu, leda Icon unchachu */}
                {/* Present nenu Icon unchanu, but logo kavalante kinda line uncomment cheyi */}
                {/* <img src={logoImg} alt="Logo" className="h-6 w-6" /> */}
                <GraduationCap className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">TechLearn</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering professionals with industry-relevant training in software development and testing.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-muted-foreground hover:text-primary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Courses</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button 
                    onClick={() => navigate({ to: '/courses/$courseId', params: { courseId: 'java_full_stack' } })} 
                    className="text-muted-foreground hover:text-primary transition-colors text-left"
                  >
                    Java Full Stack
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate({ to: '/courses/$courseId', params: { courseId: 'python_full_stack' } })} 
                    className="text-muted-foreground hover:text-primary transition-colors text-left"
                  >
                    Python Full Stack
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate({ to: '/courses/$courseId', params: { courseId: 'software_testing' } })} 
                    className="text-muted-foreground hover:text-primary transition-colors text-left"
                  >
                    Software Testing
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email: ratnatutorial2@gmail.com</li>
                <li>Phone: +91 7989035251</li>
                <li>Address: Khajaguda Cross Roads, Gachibowli, Hyderabad, Telangana, 500081.</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2025. Built with ❤️ using <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Ratna Tutorials</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}