import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Building2, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function MainLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const isClient = location.pathname.startsWith('/client');
  const isProfessional = location.pathname.startsWith('/professional');

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Building2 className="h-6 w-6 text-brand-900" />
            <span className="font-serif text-xl font-bold text-brand-900">NirmanSetu</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-brand-900">Home</Link>
            <Link to="/client" className="text-sm font-medium text-slate-600 hover:text-brand-900">Client Dashboard</Link>
            <Link to="/professional" className="text-sm font-medium text-slate-600 hover:text-brand-900">Pro Dashboard</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {isClient ? (
              <Button variant="outline" asChild>
                <Link to="/client/post-project">Post a Project</Link>
              </Button>
            ) : isProfessional ? (
              <Button variant="outline" className="text-gold-600 border-gold-200 hover:bg-gold-50">
                15 Bid Credits
              </Button>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link to="/professional">Join as Pro</Link>
                </Button>
                <Button asChild>
                  <Link to="/client">Post a Project</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white p-4 space-y-4">
            <Link to="/" className="block text-sm font-medium text-slate-600" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/client" className="block text-sm font-medium text-slate-600" onClick={() => setIsMobileMenuOpen(false)}>Client Dashboard</Link>
            <Link to="/professional" className="block text-sm font-medium text-slate-600" onClick={() => setIsMobileMenuOpen(false)}>Pro Dashboard</Link>
            <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
              <Button variant="outline" className="w-full justify-center" asChild onClick={() => setIsMobileMenuOpen(false)}>
                <Link to="/professional">Join as Pro</Link>
              </Button>
              <Button className="w-full justify-center" asChild onClick={() => setIsMobileMenuOpen(false)}>
                <Link to="/client">Post a Project</Link>
              </Button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-brand-900 text-slate-300 py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-white" />
              <span className="font-serif text-xl font-bold text-white">NirmanSetu</span>
            </div>
            <p className="text-sm text-slate-400">
              The high-trust marketplace for construction and renovation projects.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">For Clients</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/client" className="hover:text-white transition-colors">Post a Project</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">How it Works</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Trust & Safety</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">For Professionals</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/professional" className="hover:text-white transition-colors">Find Projects</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Get Verified</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Success Stories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 text-center">
          © {new Date().getFullYear()} NirmanSetu. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
