import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  ArrowRight, 
  CheckCircle,
  PhoneCall,
  Mail,
  MapPin,
  Headset
} from 'lucide-react';
import abstractNetworkBg from 'figma:asset/43b8f8228d6981ea0d363eadc4f5f16f9067f24d.png';
import { services } from '../data/services';

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-32 lg:pb-40 overflow-hidden bg-slate-50">
        <div className="absolute inset-0">
          <img 
            src={abstractNetworkBg} 
            alt="Velenos Technology Background"
            className="w-full h-full object-cover opacity-10 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/40 via-slate-50/80 to-slate-50"></div>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-semibold mb-8 backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Support technicians are online right now
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
              Expert IT Solutions for Your Business & Home
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              At Velenos Technologies, we provide comprehensive 24/7 IT support, specialized hardware troubleshooting, secure data recovery, and seamless system setups. Our mission is to keep your technology running reliably, so you can focus on what matters most.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
              <a href="#services" className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-emerald-500/20">
                Explore Our Services
              </a>
              <a href="tel:+916374361003" className="bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-colors border border-slate-200 shadow-sm flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-emerald-500" />
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 relative bg-slate-50 scroll-mt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Dedicated Solutions for Every Need</h2>
              <p className="text-lg text-slate-600">Browse our core services or connect with a technician instantly to diagnose your unique issue.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`group relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${service.popular ? 'md:col-span-2 lg:col-span-2 bg-indigo-50 text-slate-900 border-indigo-100 overflow-hidden' : ''}`}
              >
                {service.popular && (
                  <>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                      <Headset className="w-64 h-64 text-indigo-400" />
                    </div>
                  </>
                )}

                <div className="relative z-10 flex flex-col h-full">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-4 rounded-2xl ${service.popular ? 'bg-white shadow-sm text-indigo-600' : service.color}`}>
                        {service.icon}
                      </div>
                      {service.popular && (
                        <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          Most Popular
                        </span>
                      )}
                    </div>
                    
                    <h3 className={`text-xl font-bold mb-3 ${service.popular ? 'text-indigo-950' : 'text-slate-900'}`}>
                      {service.title}
                    </h3>
                    <p className={`mb-8 leading-relaxed ${service.popular ? 'text-slate-700 max-w-md text-lg' : 'text-slate-600'}`}>
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <Link 
                      to={`/services/${service.slug}`}
                      className={`inline-flex items-center gap-2 font-bold transition-all ${
                        service.popular 
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-3 rounded-xl' 
                          : 'text-indigo-600 hover:text-indigo-700 group-hover:gap-3'
                      }`}
                    >
                      Learn more <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 bg-white border-t border-slate-100 scroll-mt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-indigo-50/20 to-white"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Tech Support, Simplified.</h2>
            <p className="text-lg text-slate-600">We've removed the headache from IT support. Getting your devices fixed is as easy as 1-2-3.</p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-slate-100 via-indigo-100 to-emerald-100 -translate-y-1/2 z-0"></div>

            <div className="grid md:grid-cols-3 gap-12 relative z-10">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 relative group hover:-translate-y-2 transition-transform duration-300 text-center flex flex-col">
                <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1664382951070-70a6e4ef8ed0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMGV4cGxhaW5pbmclMjBjb21wdXRlciUyMGlzc3VlfGVufDF8fHx8MTc3NTEyMzc0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Tell Us the Issue" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center text-xl font-black shadow-lg shadow-slate-900/20 border-4 border-white">1</div>
                </div>
                <div className="mt-4 flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Tell Us the Issue</h3>
                  <p className="text-slate-600">Search our portal or call us directly. Explain the problem, and we'll match you with the right specialist.</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 relative group hover:-translate-y-2 transition-transform duration-300 text-center flex flex-col">
                <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1681164315734-355fb1131685?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW1vdGUlMjB0ZWNoJTIwc3VwcG9ydCUyMGZpeGluZyUyMHNjcmVlbnxlbnwxfHx8fDE3NzUxMjM3NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Connect or Ship" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-indigo-500 text-white rounded-full flex items-center justify-center text-xl font-black shadow-lg shadow-indigo-500/20 border-4 border-white">2</div>
                </div>
                <div className="mt-4 flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Connect or Ship</h3>
                  <p className="text-slate-600">We'll fix software issues instantly via secure remote access, or arrange hardware pickup/drop-off.</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 relative group hover:-translate-y-2 transition-transform duration-300 text-center flex flex-col">
                <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1665791566577-a4f53c9b7185?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwcmVwYWlyZWQlMjBjb21wdXRlcnxlbnwxfHx8fDE3NzUxMjM3NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Problem Solved" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-emerald-500 text-slate-900 rounded-full flex items-center justify-center text-xl font-black shadow-lg shadow-emerald-500/20 border-4 border-white">3</div>
                </div>
                <div className="mt-4 flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Problem Solved</h3>
                  <p className="text-slate-600">Your device is expertly restored and optimized. Our thorough testing ensures long-lasting reliability.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-50 text-slate-900 overflow-hidden relative scroll-mt-20">
        <div className="absolute inset-0">
          <img 
            src={abstractNetworkBg} 
            alt="Velenos Technology Connections"
            className="w-full h-full object-cover opacity-10 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-100 via-slate-50/90 to-slate-50/40"></div>
          <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] translate-x-1/4 translate-y-1/4"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight text-slate-900">
              We're Here to Help
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Whether you need urgent remote support, have a question about our services, or want to drop off a device, our team is ready to assist you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Phone Card */}
            <div className="bg-white backdrop-blur-md border border-slate-200 p-8 rounded-3xl text-center hover:bg-slate-50 shadow-xl shadow-slate-200/40 transition-colors">
              <div className="w-14 h-14 bg-emerald-500/10 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <PhoneCall className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-slate-500 mb-6 text-sm">24/7 technical support hotline</p>
              <a href="tel:+916374361003" className="text-2xl font-black text-slate-900 hover:text-emerald-600 transition-colors">
                +91 6374361003
              </a>
            </div>

            {/* Email Card */}
            <div className="bg-white backdrop-blur-md border border-slate-200 p-8 rounded-3xl text-center hover:bg-slate-50 shadow-xl shadow-slate-200/40 transition-colors">
              <div className="w-14 h-14 bg-indigo-500/10 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">Email Support</h3>
              <p className="text-slate-500 mb-6 text-sm">We aim to reply within 15 minutes</p>
              <a href="mailto:velenostechnologies@gmail.com" className="text-[15px] lg:text-base font-bold text-slate-900 hover:text-indigo-600 transition-colors whitespace-nowrap tracking-tight block">
                velenostechnologies@gmail.com
              </a>
            </div>

            {/* Address Card */}
            <div className="bg-white backdrop-blur-md border border-slate-200 p-8 rounded-3xl text-center hover:bg-slate-50 shadow-xl shadow-slate-200/40 transition-colors">
              <div className="w-14 h-14 bg-rose-500/10 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">Visit Our Centers</h3>
              <p className="text-slate-500 mb-6 text-sm">Drop-offs & scheduled appointments</p>
              <address className="not-italic text-slate-900 font-medium">
                Tenkasi<br />
                &<br />
                Chennai
              </address>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-500 py-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-left max-w-xl text-center md:text-left">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
              Ready to get your tech working?
            </h2>
            <p className="text-slate-800 font-medium">
              Start a remote session or open a service ticket instantly.
            </p>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto">
            <Link to="/#contact" className="bg-slate-900 text-white hover:bg-slate-800 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl flex items-center justify-center gap-2 w-full md:w-auto">
              Open Support Ticket <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
