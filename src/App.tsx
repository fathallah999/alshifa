import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import ReservationForm from './components/ReservationForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ArrowUp, Star, Sparkles, ShieldCheck } from 'lucide-react';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll to booking form and pre-fill service
  const handleSelectServiceAndBook = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToSection('#booking');
  };

  const handleBookClick = () => {
    scrollToSection('#booking');
  };

  const scrollToSection = (id: string) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const offset = 80; // height of sticky navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Sticky Premium Navbar */}
      <Navbar onBookClick={handleBookClick} />

      {/* Main Content Layout */}
      <main>
        
        {/* Hero Area */}
        <Hero onBookClick={handleBookClick} />

        {/* Clinical Benefits Ribbon */}
        <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-teal-500 py-6 text-white overflow-hidden shadow-inner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center lg:justify-between gap-y-4 gap-x-8 text-sm font-semibold">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-teal-300" />
                <span>100% Sterile Clinically Disinfected Setting</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-300 fill-current" />
                <span>Top-Rated Cupping Clinic in New York</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-200" />
                <span>Sunnah Days & Preventative Detox Sessions</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Showcase */}
        <Services onSelectService={handleSelectServiceAndBook} />

        {/* Trust & About Clinic */}
        <About />

        {/* Why Choose Hijama - Educational Section */}
        <section id="benefits" className="py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/20 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              
              {/* Educational Content */}
              <div className="space-y-6">
                <span className="text-sm font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
                  Why Choose Hijama
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  The Clinical Science Behind Traditional Wet Cupping
                </h2>
                <p className="text-slate-600 text-base font-light leading-relaxed">
                  Wet Cupping (Hijama) works by creating a mild vacuum suction on specific therapeutic reflex points. This suction draws stagnated blood, lactic acid, metabolic cellular waste, and inflammatory toxins from deeper muscle tissues up to the skin surface.
                </p>
                <p className="text-slate-600 text-base font-light leading-relaxed">
                  Through superficial microscopic incisions made on the epidermis, this toxic blood is safely extracted. This processes triggers a full systemic resetting of your immune system, boosts general micro-circulation, releases local muscular tension, and encourages cellular rejuvenation.
                </p>

                {/* Key Points */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl font-bold text-sm">01</div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-base">Deep Blood Cleansing</h4>
                      <p className="text-slate-500 text-sm font-light">Flushes stagnant heavy metals, excess cholesterol, and cell debris from capillary beds.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl font-bold text-sm">02</div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-base">Inflammation Reduction</h4>
                      <p className="text-slate-500 text-sm font-light">Lowers systemic inflammatory markers, providing long-term relief for arthritis and migraines.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl font-bold text-sm">03</div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-base">Nervous System Balancing</h4>
                      <p className="text-slate-500 text-sm font-light">Stimulates the parasympathetic system, reducing cortisol (stress) and inducing deep calming sleep.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Graphic Illustration Frame */}
              <div className="relative">
                <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-white p-4">
                  <img
                    src="/wx1.jpg"
                    alt="A patient enjoying cupping treatment"
                    className="w-full h-[400px] object-cover rounded-2xl"
                    loading="lazy"
                  />
                  <div className="absolute bottom-10 left-10 right-10 bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl text-white shadow-xl border border-slate-800">
                    <p className="text-sm font-light italic leading-relaxed text-slate-200">
                      "I felt an immediate sensation of lightness and mental clarity within just hours after my wet cupping session. The muscle tension in my neck completely vanished."
                    </p>
                    <span className="block mt-3 text-xs font-bold uppercase tracking-widest text-blue-400">
                      — Bilal A., Athlete & Regular Client
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Scheduling Form */}
        <ReservationForm selectedService={selectedService} />

        {/* Contact Info & Location */}
        <Contact />

      </main>

      {/* Footer Branding & Disclaimer */}
      <Footer />

      {/* Sticky Back to Top Button */}
      <button
        onClick={handleBackToTop}
        className={`fixed bottom-8 right-8 z-40 bg-blue-600 text-white p-3.5 rounded-2xl shadow-xl shadow-blue-200 hover:shadow-blue-300 border border-blue-500 hover:bg-blue-700 transition-all duration-300 transform ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>

    </div>
  );
}