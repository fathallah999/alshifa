import React from 'react';
import { Calendar, ShieldCheck, Award, HeartHandshake } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const handleExploreServices = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector('#services');
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-blue-50/70 via-white to-white overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-200/30 to-teal-200/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-[-100px] w-[400px] h-[400px] bg-gradient-to-tr from-blue-100/40 to-slate-100/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider animate-pulse-slow">
              <Award className="h-4 w-4 text-teal-600" />
              <span>Certified & Sterile Hijama Clinic</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Hijama Therapy
                <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-700 to-teal-500">
                  Natural healing with professional care
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                Rejuvenate your body and mind through Sunnah-inspired, clinical cupping therapy. We specialize in deep detoxification, chronic pain relief, and immune support in a 100% sterile and peaceful clinical environment.
              </p>
            </div>

            {/* Benefit Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="bg-teal-50 text-teal-600 p-2 rounded-lg">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="font-semibold text-slate-700 text-sm">100% Sterile, Single-use Equipment</span>
              </div>
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="bg-teal-50 text-teal-600 p-2 rounded-lg">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <span className="font-semibold text-slate-700 text-sm">Certified Holistic Practitioners</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-blue-200 hover:shadow-blue-300 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                <Calendar className="h-5 w-5 group-hover:scale-110 transition-transform" />
                <span>Book Now</span>
              </button>
              <button
                onClick={handleExploreServices}
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold px-8 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Services</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4">
              <div>
                <span className="block text-2xl font-bold text-slate-900">4.9/5</span>
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Patient Satisfaction</span>
              </div>
              <div className="w-px h-8 bg-slate-200 hidden sm:block" />
              <div>
                <span className="block text-2xl font-bold text-slate-900">100%</span>
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Safe & Hygienic</span>
              </div>
              <div className="w-px h-8 bg-slate-200 hidden sm:block" />
              <div>
                <span className="block text-2xl font-bold text-slate-900">1,500+</span>
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Sessions Conducted</span>
              </div>
            </div>
          </div>

          {/* Right Side Image / Illustration */}
          <div className="lg:col-span-5 relative mt-10 lg:mt-0">
            {/* Main Image Frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/10 border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
              <img
                src="/wx1.jpg"
                alt="Hijama Wet Cupping Therapy session at clinic"
                className="w-full h-[450px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-transparent" />
            </div>

            {/* Floating Card 1 */}
            <div className="absolute -left-6 top-1/4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 max-w-[200px] hidden sm:flex items-center gap-3 animate-float">
              <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Equipment</p>
                <p className="font-bold text-slate-800 text-sm">Sterile & Single-Use</p>
              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute -right-6 bottom-10 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 max-w-[200px] hidden sm:flex items-center gap-3 animate-float [animation-delay:2s]">
              <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Care</p>
                <p className="font-bold text-slate-800 text-sm">Sunnah-Inspired</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}