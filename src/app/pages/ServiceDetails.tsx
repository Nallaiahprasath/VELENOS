import React from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, CheckCircle2, PhoneCall, ArrowRight } from 'lucide-react';
import { services } from '../data/services';

export function ServiceDetails() {
  const { serviceId } = useParams<{ serviceId: string }>();
  
  const service = services.find(s => s.slug === serviceId);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Service not found</h2>
          <p className="text-slate-600 mb-8">The service you are looking for does not exist or has been moved.</p>
          <Link to="/" className="inline-flex items-center gap-2 bg-emerald-500 text-slate-900 px-6 py-3 rounded-xl font-bold">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none"></div>
      
      {/* Service Hero */}
      <section className={`${service.popular ? 'bg-indigo-50 border-b border-indigo-100 text-slate-900' : 'bg-white border-b border-slate-200'} py-16 md:py-24 relative overflow-hidden`}>
        {service.popular && (
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>
          </div>
        )}
        {!service.popular && (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 via-white to-slate-50/50 pointer-events-none"></div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link to="/#services" className={`inline-flex items-center gap-2 mb-8 font-medium ${service.popular ? 'text-indigo-600 hover:text-indigo-900' : 'text-slate-500 hover:text-slate-900'} transition-colors`}>
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
          
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center relative z-10">
            <div className={`p-6 rounded-3xl ${service.popular ? 'bg-white shadow-[0_0_30px_rgba(99,102,241,0.1)] border border-indigo-100' : service.color + ' shadow-sm'}`}>
              {React.cloneElement(service.icon as React.ReactElement, { className: 'w-16 h-16 ' + (service.popular ? 'text-indigo-600' : '') })}
            </div>
            <div className="max-w-3xl">
              {service.popular && (
                <span className="inline-block bg-emerald-100 text-emerald-800 border border-emerald-200 text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                  Most Popular Service
                </span>
              )}
              <h1 className={`text-4xl md:text-5xl font-extrabold mb-4 tracking-tight ${service.popular ? 'text-indigo-950' : 'text-slate-900'}`}>
                {service.title}
              </h1>
              <p className={`text-xl ${service.popular ? 'text-indigo-800' : 'text-slate-600'}`}>
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm mb-12">
              {/* Added Image here */}
              {(service as any).image && (
                <div className="mb-8 rounded-2xl overflow-hidden shadow-md h-64 md:h-80 w-full relative">
                  <img 
                    src={(service as any).image} 
                    alt={service.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Service Overview</h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-10">
                {service.longDescription}
              </p>

              <h3 className="text-xl font-bold text-slate-900 mb-6">What's Included:</h3>
              <ul className="space-y-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border border-slate-200 text-slate-900 rounded-3xl p-8 shadow-xl shadow-slate-200/40">
              <h3 className="text-2xl font-bold mb-4">Need this fixed right now?</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Skip the line and connect with a certified technician immediately. We are available 24/7 to resolve your issue.
              </p>

              <div className="space-y-4">
                <a href="tel:+916374361003" className="w-full bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-sm">
                  <PhoneCall className="w-5 h-5" /> +91 6374361003
                </a>
                <Link to="/#contact" className="w-full bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-6 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-sm">
                  Open Support Ticket <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="flex items-center gap-3 text-slate-600 text-sm mb-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Secure & Confidential
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
