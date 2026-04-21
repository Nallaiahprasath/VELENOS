import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, ScrollRestoration } from 'react-router';
import { Zap, Menu, X, PhoneCall, Cpu, Network, Mail } from 'lucide-react';
import velenosLogo from 'figma:asset/fa04f95aded9587c082e470c7f4a46403d33e846.png';

export function Root() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // Scroll to hash when navigating to /#hash from another page
  useEffect(() => {
    if (hash) {
      const elementId = hash.replace('#', '');
      const element = document.getElementById(elementId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-500 selection:text-white flex flex-col">
      <ScrollRestoration />
      
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 cursor-pointer group">
              <div className="bg-white rounded-lg flex items-center justify-center h-12 w-32 overflow-hidden mix-blend-multiply">
                <img src={velenosLogo} alt="Velenos Technologies" className="scale-[1.8] object-contain" />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex gap-8 items-center">
              <Link to="/#services" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Services</Link>
              <Link to="/#how-it-works" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">How it Works</Link>
              <Link to="/#contact" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Contact Us</Link>
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex items-center gap-6 mr-2">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <PhoneCall className="w-4 h-4 text-emerald-500" />
                  <a href="tel:+916374361003" className="hover:text-emerald-600 transition-colors">+91 6374361003</a>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                  <Mail className="w-4 h-4 text-indigo-500" />
                  <a href="mailto:velenostechnologies@gmail.com" className="hover:text-indigo-600 transition-colors">velenostechnologies@gmail.com</a>
                </div>
              </div>
              <Link to="/#contact" className="bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_4_15px_rgba(16,185,129,0.2)] whitespace-nowrap">
                Get Help Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-emerald-600 p-2"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 animate-in slide-in-from-top-4 shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/#services" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-emerald-600 rounded-lg">Services</Link>
              <Link to="/#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-emerald-600 rounded-lg">How it Works</Link>
              <Link to="/#contact" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-emerald-600 rounded-lg">Contact Us</Link>
              
              <div className="px-3 py-4 mt-2 border-t border-slate-100 space-y-3">
                <a href="tel:+916374361003" className="flex items-center gap-3 text-slate-700 hover:text-emerald-600 transition-colors">
                  <PhoneCall className="w-5 h-5 text-emerald-500" />
                  <span className="font-medium">+91 6374361003</span>
                </a>
                <a href="mailto:velenostechnologies@gmail.com" className="flex items-center gap-3 text-slate-700 hover:text-indigo-600 transition-colors">
                  <Mail className="w-5 h-5 text-indigo-500 shrink-0" />
                  <span className="font-medium whitespace-nowrap overflow-hidden text-ellipsis">velenostechnologies@gmail.com</span>
                </a>
              </div>

              <div className="mt-4 px-3">
                <Link to="/#contact" onClick={() => setMobileMenuOpen(false)} className="w-full bg-emerald-500 text-white px-6 py-3 rounded-xl text-base font-bold flex justify-center items-center gap-2 shadow-md">
                  <PhoneCall className="w-5 h-5" /> Get Help Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 pb-8 border-b border-slate-200">
            <div className="flex items-center justify-center h-12 w-32 overflow-hidden mix-blend-multiply">
              <img src={velenosLogo} alt="Velenos Technologies" className="scale-[1.8] object-contain" />
            </div>
            
            <div className="flex flex-col md:flex-row gap-6 text-sm font-medium items-center">
              <a href="tel:+916374361003" className="flex items-center gap-2 text-slate-700 hover:text-emerald-600 transition-colors">
                <PhoneCall className="w-4 h-4 text-emerald-500" /> +91 6374361003
              </a>
              <a href="mailto:velenostechnologies@gmail.com" className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition-colors">
                <Mail className="w-4 h-4 text-indigo-500" /> velenostechnologies@gmail.com
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Velenos Technologies. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm font-medium">
              <a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Client Portal</a>
              <a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
