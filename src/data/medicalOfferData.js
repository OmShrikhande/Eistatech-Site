import medicalOfferMockup from '../assets/medical-offer-mockup.jpg';
import medicalClinicShowcase from '../assets/medical-clinic-showcase.jpg';

export const OFFER_PHONE_E164 = '+917820967204';
export const OFFER_PHONE_DISPLAY = '+91 78209 67204';
export const OFFER_DEADLINE_ISO = '2027-01-02T23:59:59+05:30';
export const OFFER_WHATSAPP_URL =
  'https://wa.me/917820967204?text=Hello%20Eistatech%2C%20I%20want%20to%20grab%20the%20Limited%20New%20Year%20%E2%82%B92%2C999%20Medical%20Website%20Offer%20before%202%20January!';

export function getOfferTimeRemaining(targetIso = OFFER_DEADLINE_ISO) {
  const diffMs = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    expired: diffMs === 0,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export const MEDICAL_FIELDS = [
  'Doctors & Specialists',
  'Pharmacies & Medical Stores',
  'Clinics & Polyclinics',
  'Hospitals & Nursing Homes',
  'Pathology & Diagnostic Labs',
  'Dental, Physio & Allied Care',
];

export const OFFER_HIGHLIGHTS = [
  {
    id: 'domain',
    title: '1 Year Free .in Domain',
    shortLabel: '1 Yr Free .in Domain',
    badge: 'FREE',
    detail: 'Verified .in medical domain included for 1 year.',
  },
  {
    id: 'hosting',
    title: '1 Year Free Hosting & SSL',
    shortLabel: '1 Yr Free Hosting + SSL',
    badge: 'HTTPS',
    detail: 'Fast cloud hosting with SSL security for 12 months.',
  },
  {
    id: 'seo-geo',
    title: 'SEO + Local GEO Boost',
    shortLabel: 'SEO + Local GEO Boost',
    badge: 'GOOGLE',
    detail: 'Local Google Search, Maps pin & medical schema.',
  },
  {
    id: 'custom',
    title: '100% Customized Website',
    shortLabel: 'Customized Medical UI',
    badge: 'CUSTOM',
    detail: 'Tailored to your doctors, treatments, or pharmacy.',
  },
  {
    id: 'multilang',
    title: 'Multi-Language Support',
    shortLabel: 'Multi-Language (EN/HI/MR)',
    badge: 'LOCAL',
    detail: 'Patients read in English, Hindi, Marathi & more.',
  },
  {
    id: 'maintenance',
    title: '1 Year Free Maintenance',
    shortLabel: '1 Yr Free Maintenance',
    badge: 'ZERO AMC',
    detail: 'Free timing, photo & menu updates for 1 full year.',
  },
  {
    id: 'gbp',
    title: 'Google Business Profile',
    shortLabel: 'Google Business Profile',
    badge: 'MAPS',
    detail: 'Clinic & pharmacy Google Business listing optimization.',
  },
  {
    id: 'essentials',
    title: 'Mobile Responsive & Essentials',
    shortLabel: 'Mobile-Ready + Extras',
    badge: 'FAST',
    detail: 'Mobile-first layout, gallery, analytics & speed tuning.',
  },
];

export const OFFER_GALLERY = [
  {
    id: 'mockup',
    src: medicalOfferMockup,
    alt: 'Customized responsive medical clinic website on laptop and smartphone with EN/HI multi-language toggle and clinic map pin',
    caption: 'Custom Desktop & Mobile Medical Website + Multi-Language UI',
  },
  {
    id: 'clinic',
    src: medicalClinicShowcase,
    alt: 'Indian doctor reviewing digital clinic appointments inside a modern healthcare reception',
    caption: 'Built Exclusively for Doctors, Pharmacies, Clinics & Labs',
  },
  {
    id: 'lims',
    src: '/projects/parikshan_hms.png',
    alt: 'Eistatech healthcare software engineering preview — Parikshan HMS dashboard',
    caption: 'Engineered by Eistatech — Creators of Parikshan Healthcare ERP',
  },
];

export const OFFER_FAQS = [
  {
    question: 'Who is eligible for the ₹2,999 New Year Website Sale?',
    answer:
      'This New Year special package is exclusively for the medical and healthcare sector: doctors, pharmacies & medical stores, clinics, polyclinics, hospitals, nursing homes, pathology labs, diagnostic centers, and allied care clinics.',
  },
  {
    question: 'What is included inside the ₹2,999 all-inclusive package?',
    answer:
      'You receive a 100% customized mobile-responsive website, 1 year free .in domain, 1 year free cloud hosting with SSL, multi-language support (English, Hindi, Marathi), SEO + Local GEO + Google Business Profile setup, and 1 year of free maintenance.',
  },
  {
    question: 'Are there any hidden hosting or maintenance charges during the first year?',
    answer:
      'No. Both web hosting and 1 year of website maintenance (updating doctor timings, adding festival notices, updating contact details or test lists, and uptime checks) are 100% free during your first year.',
  },
  {
    question: 'How does SEO, GEO & Google Business Profile help my practice?',
    answer:
      'We structure your Schema.org medical markup, local city keywords, Google Business Profile details, and Google Maps pin so patients searching for doctors, clinics, pharmacies, or labs nearby find your .in website directly.',
  },
  {
    question: 'How long does it take to launch our medical website?',
    answer:
      'Once you share your clinic or pharmacy details, doctor profiles, photos, and preferred .in domain name, our team delivers your customized multi-language medical website live within 5–7 business days.',
  },
];

export function isCallingCapableDevice() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const uaMobile = /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent);
  const coarsePointer = window.matchMedia?.('(pointer: coarse)')?.matches;
  return Boolean(uaMobile || coarsePointer);
}

/**
 * Triggers system calling on mobile devices and opens WhatsApp on desktop
 * where no system phone dialer is present.
 */
export function triggerMedicalOfferCall() {
  if (isCallingCapableDevice()) {
    window.location.href = `tel:${OFFER_PHONE_E164}`;
    return 'tel';
  }
  window.open(OFFER_WHATSAPP_URL, '_blank', 'noopener,noreferrer');
  return 'whatsapp';
}
