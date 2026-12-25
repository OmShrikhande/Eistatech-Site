export const SITE_URL = 'https://eistatech.in';
export const SITE_NAME = 'Eistatech Private Limited';

const BASE_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '52HQ+PQ4, Katol Rd, Vrindavan Colony',
  addressLocality: 'Nagpur',
  addressRegion: 'Maharashtra',
  postalCode: '440013',
  addressCountry: 'IN',
};

const CONTACT_POINTS = [
  {
    '@type': 'ContactPoint',
    telephone: '+91-78209-67204',
    contactType: 'sales',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi', 'Marathi'],
  },
  {
    '@type': 'ContactPoint',
    telephone: '+91-70589-72300',
    contactType: 'customer support',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi', 'Marathi'],
  },
];

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Eistatech Private Limited',
  alternateName: ['Eistatech Pvt. Ltd.', 'Eistatech', 'Eistatech Pvt Ltd'],
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/Logo.jpeg`,
  },
  image: `${SITE_URL}/Logo.jpeg`,
  email: 'eistatechofficial@gmail.com',
  telephone: '+91-7820967204',
  contactPoint: CONTACT_POINTS,
  foundingDate: '2025',
  address: BASE_ADDRESS,
  areaServed: [
    { '@type': 'City', name: 'Nagpur' },
    { '@type': 'State', name: 'Maharashtra' },
    { '@type': 'Country', name: 'India' },
  ],
  knowsAbout: [
    'Hospital Management Software',
    'Pathology Lab Information Management System',
    'Custom Medical & Clinic Website Development',
    'Healthcare SEO & Local GEO Optimization',
    'Geo-fencing Employee Attendance Software',
    'Internet of Things (IoT) Automation',
    'Artificial Intelligence & Machine Learning',
    'School Robotics & IoT STEM Education',
    'Drone Development',
    'Custom Enterprise Software Development',
  ],
  sameAs: [
    'https://www.linkedin.com/company/eistatech',
    'https://www.instagram.com/eista_tech',
  ],
};

const LOCAL_BUSINESS_SCHEMA = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#localbusiness`,
  name: 'Eistatech Private Limited',
  url: SITE_URL,
  image: `${SITE_URL}/Logo.jpeg`,
  telephone: '+91-7820967204',
  email: 'eistatechofficial@gmail.com',
  priceRange: '$$',
  address: BASE_ADDRESS,
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 21.17943234270712,
    longitude: 79.03944823930253,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '10:00',
      closes: '16:00',
    },
  ],
};

function makeBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const seoPages = {
  home: {
    path: '/',
    title: 'Eistatech Pvt. Ltd. | Parikshan HMS, GeoPunch & AI',
    description:
      'Eistatech Pvt. Ltd. builds Parikshan Hospital ERP, GeoPunch attendance SaaS, IoT automation & School Robotics labs.',
    keywords:
      'Eistatech Private Limited, Eistatech Pvt. Ltd., Medical Website ₹2999 New Year Sale, Clinic Website Design India, Hospital Website with .in Domain, Parikshan HMS, Hospital Management Software India, Diagnostic Lab Software, Pathology LIMS Software, GeoPunch Attendance App, IoT Automation Company Nagpur, AI Solutions India, School IoT Robotics STEM Lab',
    ogImage: `${SITE_URL}/og/og-home.jpg`,
    ogImageAlt: 'Eistatech Pvt. Ltd. — Smart Software, IoT & AI Solutions',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        LOCAL_BUSINESS_SCHEMA,
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: SITE_URL,
          name: 'Eistatech Private Limited',
          publisher: { '@id': `${SITE_URL}/#organization` },
          inLanguage: 'en-IN',
        },
        {
          '@type': 'Offer',
          name: 'New Year 2027 Medical Website Sale — ₹2,999 Complete Pack',
          url: `${SITE_URL}/medical-website-offer`,
          price: '2999',
          priceCurrency: 'INR',
          priceValidUntil: '2027-01-02',
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${SITE_URL}/#organization` },
        },
        makeBreadcrumb([{ name: 'Home', path: '/' }]),
      ],
    },
  },
  product: {
    path: '/product',
    title: 'Parikshan HMS & GeoPunch Attendance | Eistatech',
    description:
      'Explore Parikshan Hospital & Diagnostic LIMS ERP (Rainbow Medinova partner) and GeoPunch GPS attendance SaaS.',
    keywords:
      'Parikshan HMS, Hospital Management System, Diagnostic Center Software, Pathology LIMS, Radiology Reporting Software, Rainbow Medinova Diagnostic Services, GeoPunch, Geo-fencing Attendance System, GPS Employee Tracking App, Field Force Attendance India',
    ogImage: `${SITE_URL}/og/og-product.jpg`,
    ogImageAlt: 'Parikshan HMS & GeoPunch Attendance App by Eistatech Pvt. Ltd.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'SoftwareApplication',
          name: 'Parikshan — Hospital & Diagnostic Management ERP (HMS & LIMS)',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Windows, Desktop, PostgreSQL',
          url: `${SITE_URL}/product`,
          image: `${SITE_URL}/Gallery/parikshan_dashboard.jpg`,
          creator: { '@id': `${SITE_URL}/#organization` },
          description:
            'Enterprise Hospital and Diagnostic Management Software unifying pathology LIMS, barcode sample workflows, radiology reporting, NABH-compliant PDF reports, GST billing, and doctor referral accounting.',
          featureList:
            'Pathology LIMS, Sample Barcode Tracking, Radiology Reporting, Instant NABH PDF Reports, Automated OPD/IPD Billing, Doctor Referral Commission Ledgers',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'GeoPunch — Smart Geo-Fencing Attendance System',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Android, iOS, Web',
          url: `${SITE_URL}/product`,
          image: `${SITE_URL}/Gallery/GeoPunch.png`,
          downloadUrl: 'https://play.google.com/store/apps/details?id=in.geopunch.attendance',
          creator: { '@id': `${SITE_URL}/#organization` },
          description:
            'SaaS geo-fencing attendance and field workforce management app with live selfie verification, offline sync, fake GPS detection, and payroll-ready analytics.',
          featureList:
            'Geo-fencing Check-in, Live Selfie Verification, Fake GPS Prevention, Field Visit Tracking, Offline Sync, Payroll Reports',
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/product' },
        ]),
      ],
    },
  },
  services: {
    path: '/services',
    title: 'Healthcare IT, IoT, AI & Robotics | Eistatech',
    description:
      'Healthcare HMS/LIMS, custom software, AI/ML, drones & School IoT Robotics STEM labs by Eistatech in Nagpur, India.',
    keywords:
      'Healthcare IT Services India, Custom Software Development Nagpur, IoT Integration Company, AI Machine Learning Solutions, Cybersecurity Services, Drone Development India, School Robotics Lab Setup, Arduino ESP32 STEM Curriculum, Industrial Automation Services',
    ogImage: `${SITE_URL}/og/og-services.jpg`,
    ogImageAlt: 'Healthcare IT, AI, IoT & School Robotics Labs by Eistatech',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'Service',
          serviceType: 'Enterprise Software, Healthcare IT, IoT, AI/ML & School STEM Lab Setup',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: 'India',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Eistatech Technology & STEM Services',
            itemListElement: [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Healthcare IT & Hospital Software (HMS / LIS)' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'IoT Integration & Smart Automation' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Web & Mobile Software Development' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Data Analytics, AI & Machine Learning Solutions' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cybersecurity Solutions' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Autonomous Drone Development & Prototyping' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'School IoT & Robotics STEM Curriculum & Lab Setup' } },
            ],
          },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]),
      ],
    },
  },
  medicalOffer: {
    path: '/medical-website-offer',
    title: 'Medical Website in ₹2,999 | Clinic & Lab Offer | Eistatech',
    description:
      'New Year 2027 Sale: Custom multi-language website for doctors, clinics, pharmacies, hospitals & labs in ₹2,999 with 1-yr .in domain, hosting, SEO & GEO.',
    keywords:
      'Medical Website 2999, Medical Website ₹2999, Clinic Website Design India, Doctor Website 2999, Pharmacy Website Design India, Medical Store Website, Hospital Website Package Nagpur, Nursing Home Website India, Pathology Lab Website Design, Diagnostic Center Website .in Domain, Dental Clinic Website India, Physiotherapy Clinic Website, Multi Language Medical Website Hindi Marathi, Healthcare SEO GEO Optimization, Google Business Profile for Doctors, Free Hosting Clinic Website India, Clinic Website Development Nagpur Maharashtra',
    ogImage: `${SITE_URL}/og/medical-website-offer.jpg`,
    ogImageWidth: '1344',
    ogImageHeight: '756',
    ogImageAlt: 'New Year Sale: Custom Multi-Language Medical Website for ₹2,999 with Free .in Domain, Hosting, SEO & GEO by Eistatech',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        LOCAL_BUSINESS_SCHEMA,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/medical-website-offer#webpage`,
          url: `${SITE_URL}/medical-website-offer`,
          name: 'Medical Website in ₹2,999 | New Year Sale · .in Domain, SEO & GEO | Eistatech',
          description:
            'New Year 2027 Medical Website Sale — Custom multi-language clinic, doctor, pharmacy, hospital & pathology lab website for ₹2,999 with 1-year free .in domain, hosting, SEO/GEO & free maintenance.',
          inLanguage: 'en-IN',
          datePublished: '2026-12-25',
          dateModified: '2026-12-25',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/medical-website-offer#service` },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/og/medical-website-offer.jpg`,
            width: 1344,
            height: 756,
          },
        },
        {
          '@type': 'Service',
          '@id': `${SITE_URL}/medical-website-offer#service`,
          name: 'New Year Medical Website Package (Doctors, Clinics, Pharmacies, Hospitals & Labs)',
          serviceType: 'Customized Multi-Language Medical Website Development',
          provider: { '@id': `${SITE_URL}/#organization` },
          image: [
            `${SITE_URL}/og/medical-website-offer.jpg`,
            `${SITE_URL}/og/medical-clinic-showcase.jpg`,
          ],
          areaServed: [
            { '@type': 'City', name: 'Nagpur' },
            { '@type': 'State', name: 'Maharashtra' },
            { '@type': 'Country', name: 'India' },
          ],
          audience: {
            '@type': 'MedicalAudience',
            audienceType:
              'Doctors, Specialists, Pharmacies, Medical Stores, Clinics, Polyclinics, Hospitals, Nursing Homes, Pathology & Diagnostic Labs, Dental & Physiotherapy Clinics',
          },
          availableLanguage: ['English', 'Hindi', 'Marathi'],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: '₹2,999 Medical Website All-Inclusive Package',
            itemListElement: [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '1 Year Free .in Domain' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '1 Year Free Cloud Hosting & SSL' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Healthcare SEO & Local GEO Boost' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '100% Customized Medical Website UI' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Multi-Language Support (English, Hindi, Marathi)' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '1 Year Free Website Maintenance' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Business Profile & Maps Optimization' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobile-First Responsive Speed Tuning' } },
            ],
          },
          offers: {
            '@type': 'Offer',
            name: 'New Year 2027 Medical Website Sale — ₹2,999 Complete Pack',
            price: '2999',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            priceValidUntil: '2027-01-02',
            eligibleRegion: { '@type': 'Country', name: 'IN' },
            url: `${SITE_URL}/medical-website-offer`,
            description:
              'All-inclusive customized medical website for doctors, pharmacies, clinics, hospitals, and pathology labs: 1 year free .in domain, 1 year free cloud hosting & SSL, SEO + local GEO boost, Google Business Profile optimization, multi-language support (EN/HI/MR), and 1 year free maintenance.',
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Who is eligible for the ₹2,999 New Year Website Sale?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'This New Year special package is exclusively for the medical and healthcare sector: doctors, pharmacies & medical stores, clinics, polyclinics, hospitals, nursing homes, pathology labs, diagnostic centers, and allied care clinics.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is included inside the ₹2,999 all-inclusive package?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You receive a 100% customized mobile-responsive website, 1 year free .in domain, 1 year free cloud hosting with SSL, multi-language support (English, Hindi, Marathi), SEO + Local GEO + Google Business Profile setup, and 1 year of free maintenance.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are there any hidden hosting or maintenance charges during the first year?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. Both web hosting and 1 year of website maintenance (updating doctor timings, adding festival notices, updating contact details or test lists, and uptime checks) are 100% free during your first year.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does SEO, GEO & Google Business Profile help my practice?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We structure your Schema.org medical markup, local city keywords, Google Business Profile details, and Google Maps pin so patients searching for doctors, clinics, pharmacies, or labs nearby find your .in website directly.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to launch our medical website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Once you share your clinic or pharmacy details, doctor profiles, photos, and preferred .in domain name, our team delivers your customized multi-language medical website live within 5–7 business days.',
              },
            },
          ],
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Medical Website ₹2,999 Offer', path: '/medical-website-offer' },
        ]),
      ],
    },
  },
  partners: {
    path: '/partners',
    title: 'Partners & Investors | Eistatech Private Limited',
    description:
      'Become a technology partner, channel reseller, school STEM affiliate, or strategic investor with Eistatech Pvt. Ltd.',
    keywords:
      'Eistatech Partners, Eistatech Investors, Parikshan HMS Reseller, GeoPunch Channel Partner, School Robotics Lab Partner, Tech Startup Investment Nagpur India',
    ogImage: `${SITE_URL}/og/og-home.jpg`,
    ogImageAlt: 'Partner & Invest with Eistatech Private Limited',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'WebPage',
          name: 'Partners & Investors — Eistatech Private Limited',
          url: `${SITE_URL}/partners`,
          description:
            'Strategic partnership and investor relations opportunities across Parikshan HMS, GeoPunch, Drishti AI, Viscous Fleet Tracker, and School STEM Robotics labs.',
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Partners & Investors', path: '/partners' },
        ]),
      ],
    },
  },
  about: {
    path: '/about',
    title: 'About Eistatech Pvt. Ltd. | Full Form, Story & Journey',
    description:
      'EISTATECH stands for Evolution . Innovation . Smart . Transformation . Automation. Explore our story and Nagpur IT journey.',
    keywords:
      'Eistatech full form, EISTATECH full form, Evolution Innovation Smart Transformation Automation, what does Eistatech stand for, About Eistatech Private Limited, Eistatech Nagpur, Indian Tech Startup, IoT AI Automation Company',
    ogImage: `${SITE_URL}/og/og-home.jpg`,
    ogImageAlt: 'About Eistatech Pvt. Ltd. — Evolution . Innovation . Smart . Transformation . Automation',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'AboutPage',
          name: 'About Eistatech Private Limited — Evolution . Innovation . Smart . Transformation . Automation',
          url: `${SITE_URL}/about`,
          description:
            'EISTATECH stands for Evolution . Innovation . Smart . Transformation . Automation. Founded in Nagpur, Eistatech Private Limited builds Parikshan HMS, GeoPunch, IoT, AI/ML, and School STEM Robotics labs.',
          mainEntity: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is the full form of EISTATECH?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'EISTATECH stands for Evolution . Innovation . Smart . Transformation . Automation. Eistatech Private Limited is an enterprise software, healthcare HMS, IoT, AI/ML, and school robotics technology company in Nagpur, India.',
              },
            },
            {
              '@type': 'Question',
              name: 'What does Eistatech Private Limited stand for?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Eistatech stands for Evolution Innovation Smart Transformation Automation, reflecting its focus on Parikshan Hospital & Diagnostic ERP, GeoPunch attendance SaaS, IoT automation, AI/ML, and School STEM Robotics.',
              },
            },
          ],
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]),
      ],
    },
  },
  team: {
    path: '/team',
    title: 'Leadership Team | Eistatech Pvt. Ltd. Nagpur',
    description:
      'Meet Eistatech Pvt. Ltd. leaders K.D Tiwari (CEO), Om Shrikhande (CTO) & Atharva (CFO) driving AI & IoT innovation.',
    keywords:
      'Eistatech Team, K.D Tiwari CEO Eistatech, Kuldeep Tiwari Eistatech, Om Shrikhande CTO, Atharva CFO, Eistatech Leadership Nagpur',
    ogImage: `${SITE_URL}/og/og-home.jpg`,
    ogImageAlt: 'Eistatech Pvt. Ltd. Leadership Team',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'Person',
          name: 'K.D Tiwari',
          jobTitle: 'CEO & Founder',
          worksFor: { '@id': `${SITE_URL}/#organization` },
          email: 'kdkuldeeptiwari26@gmail.com',
          sameAs: ['https://www.linkedin.com/in/kuldeep-tiwari-959a3028a'],
        },
        {
          '@type': 'Person',
          name: 'Om Shrikhande',
          jobTitle: 'Chief Technology Officer (CTO)',
          worksFor: { '@id': `${SITE_URL}/#organization` },
          email: 'omshrikhande73@gmail.com',
          url: 'https://omshrikhande.netlify.app',
        },
        {
          '@type': 'Person',
          name: 'Atharva',
          jobTitle: 'Chief Financial Officer (CFO)',
          worksFor: { '@id': `${SITE_URL}/#organization` },
          email: 'atharva.chavhan1@gmail.com',
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Team', path: '/team' },
        ]),
      ],
    },
  },
  contact: {
    path: '/contact',
    title: 'Contact Eistatech Pvt. Ltd. | Book a Live Demo',
    description:
      'Contact Eistatech Pvt. Ltd. in Nagpur for Parikshan HMS demos, GeoPunch or School Robotics labs. Call +91 7820967204.',
    keywords:
      'Contact Eistatech, Eistatech Nagpur Address, Parikshan HMS Demo, GeoPunch Support, School Robotics Lab Enquiry, IT Consultancy Nagpur, Katol Road Nagpur Tech Company',
    ogImage: `${SITE_URL}/og/og-home.jpg`,
    ogImageAlt: 'Contact Eistatech Pvt. Ltd. in Nagpur, India',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        LOCAL_BUSINESS_SCHEMA,
        {
          '@type': 'ContactPage',
          name: 'Contact Eistatech Private Limited',
          url: `${SITE_URL}/contact`,
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is the typical response time?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We typically respond to software, IoT, Parikshan HMS, and school robotics lab inquiries within 24-48 business hours.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you provide free consultations?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes! We offer a free 30-minute consultation to discuss your project requirements, live product demos, and how Eistatech can help.',
              },
            },
            {
              '@type': 'Question',
              name: 'What if I have questions before contacting?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Feel free to reach out via email at eistatechofficial@gmail.com or phone at +91 7820967204. Our team is happy to answer any questions.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I schedule a call directly?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely! After submitting the contact form, our team will reach out to schedule a convenient demo or consultation call.',
              },
            },
          ],
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ],
    },
  },
  notFound: {
    path: '/404',
    title: 'Page Not Found | Eistatech Private Limited',
    description: 'The requested page could not be found on Eistatech Private Limited.',
    keywords: 'Eistatech, 404',
    robots: 'noindex, follow',
    ogImage: `${SITE_URL}/og/og-home.jpg`,
    ogImageAlt: 'Eistatech Private Limited',
    schema: null,
  },
};
