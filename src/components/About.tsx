import { ShieldCheck, HeartPulse, Award, Users, Trash2, CalendarCheck } from 'lucide-react';

export default function About() {
  const safetyStandards = [
    {
      icon: <Trash2 className="h-6 w-6 text-teal-600" />,
      title: '100% Single-Use Sterile Kits',
      description: 'We prioritize your safety above all. Every suction cup, surgical micro-blade, and tool used in your session is strictly single-use and disposed of in medical biohazard bins immediately.'
    },
    {
      icon: <Award className="h-6 w-6 text-blue-600" />,
      title: 'Certified & Licensed Therapists',
      description: 'Our practitioners are fully certified, licensed, and highly trained in anatomy, cross-contamination prevention, and advanced holistic cupping techniques.'
    },
    {
      icon: <HeartPulse className="h-6 w-6 text-rose-500" />,
      title: 'Personalized Clinical Assessment',
      description: 'We do not believe in one-size-fits-all. Before your treatment, we conduct a detailed assessment of your medical history, current symptoms, and cellular health goals.'
    },
    {
      icon: <CalendarCheck className="h-6 w-6 text-amber-500" />,
      title: 'Post-Therapy Care & Support',
      description: 'Our care doesn’t end when you leave. We provide customized post-cupping nutritional guidance, hydration checklists, and continuous follow-up support.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-blue-50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Aesthetic Clinical Grid / Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-sm font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
              About Al-Shifa
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Pioneering Sterile, Sunnah-Inspired Holistic Care
            </h2>
            <p className="text-slate-600 text-base font-light leading-relaxed">
              At Al-Shifa Clinic, we bridge the gap between ancient therapeutic wisdom and modern medical sanitation. Founded on the teachings of Prophetic medicine (Hijama), we provide an authentic healing environment designed for modern wellness.
            </p>
            <p className="text-slate-600 text-base font-light leading-relaxed">
              Whether you are an athlete looking for deep muscular recovery, an individual dealing with chronic inflammatory conditions, or simply seeking a cellular body flush, our certified team is dedicated to providing an premium, safe, and relaxing experience.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-center gap-3">
                <ShieldCheck className="h-8 w-8 text-emerald-500 flex-shrink-0" />
                <div>
                  <span className="block font-bold text-slate-900 text-lg">100%</span>
                  <span className="text-xs text-slate-500 font-medium">Hygienic Guarantee</span>
                </div>
              </div>
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-center gap-3">
                <Users className="h-8 w-8 text-blue-500 flex-shrink-0" />
                <div>
                  <span className="block font-bold text-slate-900 text-lg">Certified</span>
                  <span className="text-xs text-slate-500 font-medium">Practitioners</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Standards Cards Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {safetyStandards.map((standard, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md border border-slate-100 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="bg-slate-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-5 border border-slate-100">
                    {standard.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {standard.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">
                    {standard.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}