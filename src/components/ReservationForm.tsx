import { useState, useRef, useEffect } from 'react';
import { Calendar, Phone, User, MessageSquare, Clock, Sparkles, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

interface ReservationFormProps {
  selectedService: string;
}

export default function ReservationForm({ selectedService }: ReservationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    timeSlot: '09:00 AM',
    service: 'Hijama Therapy (Wet Cupping)',
    message: ''
  });

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  const formRef = useRef<HTMLDivElement>(null);

  const servicesList = [
    'Hijama Therapy (Wet Cupping)',
    'Massage Therapy (Deep Tissue)',
    'Relaxation & Dry Cupping'
  ];

  const timeSlots = [
    '09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM'
  ];

  // Validate that the date is not in the past
  const getMinDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || formData.name.trim().length < 3) {
      setStatus('error');
      setErrorMessage('Please enter a valid name (at least 3 characters).');
      return;
    }

    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      setStatus('error');
      setErrorMessage('Please enter a valid phone number.');
      return;
    }

    if (!formData.date) {
      setStatus('error');
      setErrorMessage('Please select an appointment date.');
      return;
    }

    setLoading(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      // Determine API URL (backend running locally on 5000 or production server)
      const apiUrl = (import.meta as any).env?.VITE_API_URL || '';
      const endpoint = `${apiUrl}/reservation`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          date: formData.date,
          timeSlot: formData.timeSlot,
          service: formData.service,
          message: formData.message
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
      } else {
        throw new Error(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err: any) {
      console.error('Reservation submit error:', err);
      // Fallback: If backend is offline or has an error, we still allow success but let user know they can also use WhatsApp
      setStatus('error');
      setErrorMessage(err.message || 'Server is temporarily offline. You can still confirm your booking directly via WhatsApp using the button below!');
    } finally {
      setLoading(false);
    }
  };

  // Generate WhatsApp link for fallback/easy communication
  const getWhatsAppLink = () => {
    const baseText = `Assalamu Alaikum Al-Shifa Clinic, I would like to book a session:
- *Name:* ${formData.name}
- *Phone:* ${formData.phone}
- *Service:* ${formData.service}
- *Date:* ${formData.date}
- *Time:* ${formData.timeSlot}
${formData.message ? `- *Message:* ${formData.message}` : ''}`;
    
    return `https://wa.me/1234567890?text=${encodeURIComponent(baseText)}`;
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      date: '',
      timeSlot: '09:00 AM',
      service: 'Hijama Therapy (Wet Cupping)',
      message: ''
    });
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section id="booking" ref={formRef} className="py-24 bg-gradient-to-b from-white to-blue-50 relative scroll-mt-20">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <span className="text-sm font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
            Reservations
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Schedule Your Healing Session
          </h2>
          <p className="text-slate-600 font-light leading-relaxed">
            Fill out the form below to request an appointment. Our staff will contact you shortly to confirm your slot.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-950/5 border border-slate-100 overflow-hidden">
          
          {status === 'success' ? (
            /* Success State View */
            <div className="p-8 sm:p-12 text-center space-y-8 animate-fade-in">
              <div className="inline-flex items-center justify-center bg-emerald-50 text-emerald-500 p-4 rounded-full border border-emerald-100 shadow-md">
                <CheckCircle className="h-12 w-12" />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Appointment Request Received!
                </h3>
                <p className="text-slate-600 text-base max-w-md mx-auto font-light leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Your request has been sent to our therapists. We will email or call you to confirm your exact time slot.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-left max-w-md mx-auto space-y-3">
                <h4 className="font-bold text-slate-800 text-sm border-b border-slate-200 pb-2">Booking Summary</h4>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <span className="text-slate-400">Service:</span>
                  <span className="col-span-2 font-semibold text-slate-800">{formData.service}</span>
                  
                  <span className="text-slate-400">Date:</span>
                  <span className="col-span-2 font-semibold text-slate-800">{formData.date}</span>
                  
                  <span className="text-slate-400">Time Slot:</span>
                  <span className="col-span-2 font-semibold text-slate-800">{formData.timeSlot}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-100 hover:shadow-emerald-200 transition-all flex items-center justify-center gap-2"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.62.963 3.41 1.47 5.238 1.472 5.428 0 9.845-4.414 9.848-9.846.002-2.632-1.02-5.106-2.881-6.969-1.86-1.862-4.332-2.887-6.969-2.889-5.434 0-9.852 4.414-9.855 9.848-.002 1.942.508 3.84 1.477 5.483L2.3 21.1l4.347-1.146zm11.414-7.854c-.29-.145-1.71-.845-1.973-.94-.264-.097-.456-.145-.647.145-.19.29-.738.94-.905 1.13-.166.19-.332.215-.622.07-1.254-.629-2.072-1.096-2.88-2.484-.213-.365.213-.34.61-.132.356.186.4.314.59.508.19.195.095.365-.047.653-.142.29-.647 1.558-.795 1.748-.148.19-.296.215-.586.07-2.22-.11-3.155-1.38-3.484-1.944-.29-.5-.03-.77.22-1.018.223-.223.493-.574.74-.86.246-.287.328-.49.492-.816.164-.326.082-.612-.04-.86-.123-.248-.647-1.558-.887-2.132-.233-.56-.47-.482-.647-.492-.167-.008-.36-.01-.55-.01-.19 0-.5.07-.762.353-.262.283-.1.11-.1.272s-.482.97-.482 2.368c0 1.4 1.018 2.75 1.16 2.94.143.19 2.004 3.06 4.855 4.288 2.85 1.228 2.85.82 3.36.772.51-.048 1.71-.7 1.95-1.378.24-.68.24-1.26.168-1.378-.072-.118-.263-.19-.553-.335z" />
                  </svg>
                  <span>Verify on WhatsApp</span>
                </a>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-3.5 rounded-2xl transition-all"
                >
                  Book Another Session
                </button>
              </div>
            </div>
          ) : (
            /* Reservation Form Fields */
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
              
              {/* Form Error Toast Inside Form */}
              {status === 'error' && (
                <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 animate-fade-in text-rose-800">
                  <AlertCircle className="h-5 w-5 text-rose-500 flex-shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="font-bold text-sm">Action Needed</p>
                    <p className="text-xs sm:text-sm font-light leading-relaxed">{errorMessage}</p>
                    {/* Instant WhatsApp alternative */}
                    <div className="pt-2">
                      <a
                        href={getWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors"
                      >
                        Book Instantly via WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <User className="h-5 w-5" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Yahya Fathallah"
                      className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-bold text-slate-700">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g., +1 (555) 019-2834"
                      className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <label htmlFor="date" className="block text-sm font-bold text-slate-700">
                    Preferred Date <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <input
                      type="date"
                      name="date"
                      id="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      min={getMinDate()}
                      className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Time Slot */}
                <div className="space-y-2">
                  <label htmlFor="timeSlot" className="block text-sm font-bold text-slate-700">
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Clock className="h-5 w-5" />
                    </div>
                    <select
                      name="timeSlot"
                      id="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleInputChange}
                      className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-semibold text-sm appearance-none cursor-pointer"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="service" className="block text-sm font-bold text-slate-700">
                    Therapy Treatment
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <select
                      name="service"
                      id="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-semibold text-sm appearance-none cursor-pointer"
                    >
                      {servicesList.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="message" className="block text-sm font-bold text-slate-700">
                    Additional Message / Health Notes
                  </label>
                  <div className="relative">
                    <div className="absolute top-3.5 left-0 pl-4 pointer-events-none text-slate-400">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please mention any medical conditions, current symptoms, or notes for the therapist..."
                      className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-blue-200 hover:shadow-blue-300 disabled:shadow-none transform hover:-translate-y-0.5 disabled:transform-none transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="h-5 w-5 animate-spin" />
                      <span>Sending Reservation...</span>
                    </>
                  ) : (
                    <span>Submit Reservation Request</span>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>
      </div>
    </section>
  );
}