import React from 'react';
import { ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const { lang, setLang } = useLanguage();

  const quickLinks = [
    { nameEn: 'Therapeutic Services', nameAr: 'خدمات علاجية', href: '#services' },
    { nameEn: 'About Al-Shifa', nameAr: 'عن الشفاء', href: '#about' },
    { nameEn: 'Safety & Hygiene Standards', nameAr: 'معايير النظافة', href: '#about' },
    { nameEn: 'Book Appointment', nameAr: 'احجز موعد', href: '#booking' },
    { nameEn: 'Get Support', nameAr: 'تواصل معنا', href: '#contact' }
  ];

  const translations = {
    en: {
      navigation: 'Navigation & Care',
      clinicLocation: 'Clinic Location',
      medicalDisclaimerTitle: 'Medical Disclaimer:',
      medicalDisclaimerText:
        'Hijama Therapy, dry cupping, and deep tissue massage are traditional, natural holistic treatments. The information provided on this website is for educational purposes only and is not intended to be a substitute for professional medical advice, diagnosis, treatment, or clinical assessment. Always seek the advice of your qualified general practitioner (GP) or physician with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      ownerLabel: 'Mohamed Fathallah'
    },
    ar: {
      navigation: 'التنقل والخدمات',
      clinicLocation: 'موقع العيادة',
      medicalDisclaimerTitle: 'إخلاء المسؤولية الطبية:',
      medicalDisclaimerText:
        'العلاج بالحجامة والتدليك العميق علاجات تقليدية وطبيعية. المعلومات المعروضة على هذا الموقع لأغراض تعليمية فقط وليست بديلاً عن المشورة الطبية المهنية أو التشخيص أو العلاج. استشر طبيبك المؤهل عند الحاجة.',
      privacyPolicy: 'سياسة الخصوصية',
      termsOfService: 'شروط الخدمة',
      ownerLabel: 'محمد فتح الله'
    }
  } as const;

  const t = translations[lang];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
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
    <footer dir={lang === 'ar' ? 'rtl' : 'ltr'} className="bg-slate-950 text-white pt-20 pb-8 relative overflow-hidden border-t border-slate-900">
      <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-16">

        {/* Language Toggle */}
        <div className="flex justify-end">
          <div className="bg-slate-900 rounded-md p-1 flex items-center gap-2 text-sm">
            <button onClick={() => setLang('en')} className={`px-3 py-1 rounded ${lang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
              EN
            </button>
            <button onClick={() => setLang('ar')} className={`px-3 py-1 rounded ${lang === 'ar' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
              العربية
            </button>
          </div>
        </div>

        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

          {/* Brand Info + Image */}
          <div className="lg:col-span-4 space-y-6 flex flex-col">
            <div className="flex items-center gap-2 group">
              <div className="bg-gradient-to-tr from-blue-600 to-teal-500 text-white p-2 rounded-xl shadow-md">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Al-Shifa <span className="text-blue-400 font-semibold">Hijama</span>
                </span>
                <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Holistic Clinic</p>
              </div>
            </div>

            <p className="text-slate-400 text-sm font-light leading-relaxed">
              {lang === 'en'
                ? 'Experience the highest medical sanitation standards combined with ancestral Sunnah therapeutic expertise. Al-Shifa clinic is committed to natural cellular detoxification, body recovery, and holistic peace.'
                : 'اختبر أعلى معايير التعقيم الطبي مع خبرة علاجية تقليدية. تلتزم عيادة الشفاء بإزالة السموم الطبيعية واستعادة الجسم والسلام الشمولي.'}
            </p>

            <div className="flex items-center gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-900 hover:bg-blue-600 border border-slate-800 text-slate-400 hover:text-white transition-all" title="Facebook">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-900 hover:bg-pink-600 border border-slate-800 text-slate-400 hover:text-white transition-all" title="Instagram">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-900 hover:bg-blue-400 border border-slate-800 text-slate-400 hover:text-white transition-all" title="Twitter">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
            </div>

            {/* Image section for owner/profile */}
            <div className="mt-2 flex items-center gap-3 justify-center lg:justify-start">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/profile-800.webp 800w, /profile-400.webp 400w"
                  sizes="(min-width: 1024px) 96px, (min-width: 640px) 80px, 64px"
                />
                <img
                  src="/profile-800.jpg"
                  srcSet="/profile-800.jpg 800w, /profile-400.jpg 400w"
                  sizes="(min-width: 1024px) 96px, (min-width: 640px) 80px, 64px"
                  alt={t.ownerLabel}
                  loading="lazy"
                  width={96}
                  height={96}
                  className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-full object-cover border-2 border-slate-800"
                />
              </picture>
              <div>
                <p className="text-sm font-semibold">{t.ownerLabel}</p>
                <p className="text-xs text-slate-400 font-light">{lang === 'en' ? 'Clinic Owner' : 'مالك العيادة'}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 lg:col-start-6 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">{t.navigation}</h3>
            <ul className="space-y-3.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-slate-400 hover:text-blue-400 text-sm transition-colors font-light"
                  >
                    {lang === 'en' ? link.nameEn : link.nameAr}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">{t.clinicLocation}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3.5 text-sm">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 font-light leading-relaxed">{lang === 'en' ? '102 Wellness Dr, Suite A, Brooklyn, NY 11201' : '١٠٢ شارع ويلنيس، جناح أ، بروكلين، نيويورك ١١٢٠١'}</span>
              </li>
              <li className="flex items-center gap-3.5 text-sm">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-slate-400 hover:text-blue-400 transition-colors font-light">+1 (234) 567-890</a>
              </li>
              <li className="flex items-center gap-3.5 text-sm">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <a href="mailto:support@alshifahijama.com" className="text-slate-400 hover:text-blue-400 transition-colors font-light">support@alshifahijama.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Medical Disclaimer */}
        <div className="pt-8 border-t border-slate-900">
          <p className="text-slate-500 text-xs font-light leading-relaxed">
            <strong className="text-slate-400 block mb-1 uppercase tracking-wider font-semibold">{t.medicalDisclaimerTitle}</strong>
            {t.medicalDisclaimerText}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="font-light">&copy; {currentYear} Al-Shifa Hijama Clinic. All rights reserved. — {t.ownerLabel}</p>
          <div className="flex gap-6 font-light">
            <a href="#" className="hover:text-blue-400 transition-colors">{t.privacyPolicy}</a>
            <a href="#" className="hover:text-blue-400 transition-colors">{t.termsOfService}</a>
          </div>
        </div>

      </div>
    </footer>
  );
}