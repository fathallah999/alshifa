import { Phone, MessageSquare, MapPin, Clock, Mail } from 'lucide-react';

export default function Contact() {
  const contactDetails = [
    {
      icon: <Phone className="h-6 w-6 text-blue-600" />,
      title: 'Phone Number',
      value: '+1 (234) 567-890',
      actionText: 'Call Us Now',
      actionHref: 'tel:+1234567890',
      bg: 'bg-blue-50/50'
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-emerald-600" />,
      title: 'WhatsApp Chat',
      value: '+1 (234) 567-890',
      actionText: 'Chat on WhatsApp',
      actionHref: 'https://wa.me/1234567890?text=Assalamu%20Alaikum%20Al-Shifa%20Clinic,%20I%20have%20a%20question%20about%20your%20services.',
      bg: 'bg-emerald-50/50'
    },
    {
      icon: <MapPin className="h-6 w-6 text-amber-600" />,
      title: 'Clinic Address',
      value: '102 Wellness Dr, Suite A, Brooklyn, NY 11201',
      actionText: 'Get Directions',
      actionHref: 'https://maps.google.com',
      bg: 'bg-amber-50/50'
    },
    {
      icon: <Mail className="h-6 w-6 text-rose-600" />,
      title: 'Email Address',
      value: 'support@alshifahijama.com',
      actionText: 'Send Email',
      actionHref: 'mailto:support@alshifahijama.com',
      bg: 'bg-rose-50/50'
    }
  ];

  const workingHours = [
    { days: 'Monday – Friday', hours: '09:00 AM – 07:00 PM' },
    { days: 'Saturday', hours: '10:00 AM – 05:00 PM' },
    { days: 'Sunday', hours: 'Sunnah Days Only (Special Hours)' }
  ];

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">Contact Us</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            We are Here to Support Your Journey
          </h2>
          <p className="text-slate-600 text-lg font-light leading-relaxed">
            Have questions about wet cupping, side effects, or appointments? Connect with our dedicated healthcare support team instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contactDetails.map((contact, index) => (
              <div
                key={index}
                className={`rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between ${contact.bg}`}
              >
                <div className="space-y-4">
                  <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm">
                    {contact.icon}
                  </div>
                  <div>
                    <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                      {contact.title}
                    </h3>
                    <p className="font-extrabold text-slate-800 text-base leading-relaxed">
                      {contact.value}
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href={contact.actionHref}
                    target={contact.actionHref.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-sm font-bold transition-all px-4 py-2 rounded-xl bg-white shadow-sm hover:shadow-md border border-slate-100 ${
                      contact.title.includes('WhatsApp') 
                        ? 'text-emerald-600 hover:bg-emerald-50' 
                        : 'text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    <span>{contact.actionText}</span>
                    <span className="text-xs">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Working Hours & Map Section */}
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col justify-between shadow-xl shadow-slate-950/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-3xl -z-10" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-blue-400" />
                <h3 className="text-xl font-bold tracking-tight">Clinic Operational Hours</h3>
              </div>
              <p className="text-slate-400 text-sm font-light leading-relaxed">
                Walk-ins are welcome for general queries, but we highly recommend booking an appointment online or via WhatsApp to avoid wait times.
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-800">
                {workingHours.map((row, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-slate-300 font-medium">{row.days}</span>
                    <span className="font-bold text-blue-400 bg-blue-950/50 px-3 py-1 rounded-lg border border-blue-900/40">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Clinic Notice */}
            <div className="mt-8 pt-6 border-t border-slate-800 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">Sunnah Health Notice</span>
              <p className="text-slate-400 text-xs font-light leading-relaxed">
                We perform wet cupping sessions on Sunnah days of each Islamic lunar month (17th, 19th, and 21st). Spots fill quickly.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}