import { HeartPulse, Waves, Sparkles, Check } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const services = [
    {
      id: 'hijama',
      title: 'Hijama Therapy (Wet Cupping)',
      category: 'Clinical Detoxification',
      icon: <HeartPulse className="h-6 w-6 text-blue-600" />,
      image: '/wx1.jpg',
      description: 'The ancient Sunnah healing art of wet cupping. Involves gentle vacuum suction followed by micro-incisions to safely extract toxic, stagnant blood and stimulate lymphatic detoxification.',
      benefits: [
        'Draws out cellular wastes & heavy toxins',
        'Relieves chronic back, neck, & joint pain',
        'Improves cardiovascular & blood flow',
        'Resets immune system response'
      ],
      duration: '45 - 60 mins',
      popular: true
    },
    {
      id: 'massage',
      title: 'Massage Therapy (Deep Tissue)',
      category: 'Muscular Rejuvenation',
      icon: <Waves className="h-6 w-6 text-blue-600" />,
      image: '/wx3.jpg',
      description: 'Custom pressure-point massage targeting deeper layers of muscles and connective tissues. Ideal for relieving chronic tension, sports soreness, and tight muscle fibers.',
      benefits: [
        'Releases stubborn knots & muscle tension',
        'Improves muscle flexibility & range',
        'Boosts serotonin & reduces stress',
        'Enhances lymphatic drainage pathways'
      ],
      duration: '60 - 90 mins',
      popular: false
    },
    {
      id: 'relaxation',
      title: 'Relaxation & Dry Cupping',
      category: 'Holistic Stress Relief',
      icon: <Sparkles className="h-6 w-6 text-blue-600" />,
      image: '/wx2.jpeg',
      description: 'A soothing combination of gentle dry cupping suction and calming aromatic oils. Perfect for settling the nervous system, lifting mood, and inducing deep restorative relaxation.',
      benefits: [
        'Calms the nervous system (fight-or-flight)',
        'Eases mental fatigue & anxiety symptoms',
        'Improves sleep quality & patterns',
        'Mild, non-invasive muscular suction'
      ],
      duration: '45 - 60 mins',
      popular: false
    }
  ];

  const handleBookService = (serviceTitle: string) => {
    onSelectService(serviceTitle);
  };

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">Our Services</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Therapeutic Treatments
          </h2>
          <p className="text-slate-600 text-lg font-light leading-relaxed">
            We provide customized treatments designed to address your physical ailments, mental stress, and general cellular health, using clinical-grade, sterile procedures.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {services.map((service) => (
            <div
              key={service.id}
              className={`relative bg-white rounded-3xl overflow-hidden shadow-lg border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between ${
                service.popular 
                  ? 'border-blue-500 shadow-blue-100/50 ring-4 ring-blue-500/10' 
                  : 'border-slate-100'
              }`}
            >
              {service.popular && (
                <div className="absolute top-4 right-4 z-10 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  Most Popular
                </div>
              )}

              {/* Card Image */}
              <div className="relative h-56 overflow-hidden group">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md p-2 rounded-xl shadow-md flex items-center gap-2">
                  {service.icon}
                  <span className="text-xs font-bold text-slate-800">{service.category}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium">
                    Duration: <span className="text-blue-600 font-semibold">{service.duration}</span>
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Benefits List */}
                <div className="space-y-2.5 pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Key Benefits:</p>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-700 text-sm">
                        <Check className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="font-light">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Button */}
                <button
                  onClick={() => handleBookService(service.title)}
                  className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all duration-200 mt-6 ${
                    service.popular
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-100 hover:shadow-lg'
                      : 'bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold'
                  }`}
                >
                  Book This Service
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}