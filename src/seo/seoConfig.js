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
  telephone: '+91-70589-72300',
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
  telephone: '+91-70589-72300',
  email: 'eistatechofficial@gmail.com',
  priceRange: '$$',
  address: BASE_ADDRESS,
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 21.1458,
    longitude: 79.0882,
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
    title: 'Eistatech Pvt. Ltd. | Parikshan HMS, GeoPunch, IoT & AI Solutions India',
    description:
      'Eistatech Private Limited builds Parikshan Hospital & Diagnostic Management ERP (LIMS/HMS), GeoPunch geo-fencing attendance SaaS, IoT & AI automation, and School Robotics STEM labs in Nagpur, India.',
    keywords:
      'Eistatech Private Limited, Eistatech Pvt. Ltd., Parikshan HMS, Hospital Management Software India, Diagnostic Lab Software, Pathology LIMS Software, GeoPunch Attendance App, IoT Automation Company Nagpur, AI Solutions India, School IoT Robotics STEM Lab',
    ogImage: `${SITE_URL}/Logo.jpeg`,
    ogImageAlt: 'Eistatech Private Limited - Enterprise Software, IoT, AI & Robotics',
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
        makeBreadcrumb([{ name: 'Home', path: '/' }]),
      ],
    },
  },
  product: {
    path: '/product',
    title: 'Products | Parikshan HMS & LIMS ERP, GeoPunch Attendance App — Eistatech',
    description:
      'Explore Parikshan Hospital & Diagnostic Management ERP (trusted by Rainbow Medinova Diagnostic Services) and GeoPunch smart geo-fencing GPS employee attendance SaaS by Eistatech.',
    keywords:
      'Parikshan HMS, Hospital Management System, Diagnostic Center Software, Pathology LIMS, Radiology Reporting Software, Rainbow Medinova Diagnostic Services, GeoPunch, Geo-fencing Attendance System, GPS Employee Tracking App, Field Force Attendance India',
    ogImage: `${SITE_URL}/Gallery/parikshan_dashboard.jpg`,
    ogImageAlt: 'Parikshan Hospital & Diagnostic Management ERP Dashboard',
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
          downloadUrl: 'https://play.google.com/store/apps/details?id=com.eistatech.geopunch',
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
    title: 'Services | Healthcare IT, IoT, AI/ML, Drones & School Robotics Labs — Eistatech',
    description:
      'End-to-end technology services by Eistatech: Healthcare HMS/LIMS development, IoT automation, custom software, AI & ML, cybersecurity, drone engineering, and school IoT & Robotics STEM lab setup.',
    keywords:
      'Healthcare IT Services India, Custom Software Development Nagpur, IoT Integration Company, AI Machine Learning Solutions, Cybersecurity Services, Drone Development India, School Robotics Lab Setup, Arduino ESP32 STEM Curriculum, Industrial Automation Services',
    ogImage: `${SITE_URL}/Gallery/school_robotics.png`,
    ogImageAlt: 'Eistatech School IoT & Robotics STEM Lab and Enterprise Services',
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
  portfolio: {
    path: '/portfolio',
    title: 'Portfolio & Case Studies | Rainbow Medinova HMS & School STEM — Eistatech',
    description:
      'View Eistatech case studies and IoT/AI deployments including Parikshan HMS at Rainbow Medinova Diagnostic Center, School IoT & Robotics STEM labs, Smart City, and Industrial Automation.',
    keywords:
      'Eistatech Portfolio, Rainbow Medinova Diagnostic Center Case Study, Parikshan HMS Deployment, School Robotics STEM Program, Industrial IoT Case Studies, Smart Warehouse Management, Financial RPA, Smart City IoT India',
    ogImage: `${SITE_URL}/Gallery/school_iot_lab.png`,
    ogImageAlt: 'Eistatech Portfolio — School IoT Lab & Rainbow Medinova Parikshan HMS',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'CollectionPage',
          name: 'Eistatech Portfolio & Enterprise Case Studies',
          url: `${SITE_URL}/portfolio`,
          description:
            'Real-world deployments in Healthcare ERP (Rainbow Medinova Diagnostic Center), School IoT & Robotics STEM education, Industrial Automation, and AI Analytics.',
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]),
      ],
    },
  },
  about: {
    path: '/about',
    title: 'About Eistatech Pvt. Ltd. | AI, IoT & Enterprise Software Company Nagpur',
    description:
      'Learn about Eistatech Private Limited, our mission, vision, and journey from IoT prototypes to launching GeoPunch, Parikshan HMS, and school Robotics STEM programs across India.',
    keywords:
      'About Eistatech Private Limited, Eistatech Nagpur, Indian Tech Startup, IoT AI Automation Company, Parikshan HMS Creators, GeoPunch Founders, STEM Education Company India',
    ogImage: `${SITE_URL}/Logo.jpeg`,
    ogImageAlt: 'About Eistatech Private Limited',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'AboutPage',
          name: 'About Eistatech Private Limited',
          url: `${SITE_URL}/about`,
          mainEntity: { '@id': `${SITE_URL}/#organization` },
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
    title: 'Leadership Team | K.D Tiwari, Om Shrikhande & Atharva — Eistatech Pvt. Ltd.',
    description:
      'Meet the leadership team driving Eistatech Private Limited: K.D Tiwari (CEO & Founder), Om Shrikhande (CTO), and Atharva (CFO) building AI, IoT, Healthcare ERP, and STEM innovation.',
    keywords:
      'Eistatech Team, K.D Tiwari CEO Eistatech, Kuldeep Tiwari Eistatech, Om Shrikhande CTO, Atharva CFO, Eistatech Leadership Nagpur',
    ogImage: `${SITE_URL}/Logo.jpeg`,
    ogImageAlt: 'Eistatech Private Limited Leadership Team',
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
    title: 'Contact Eistatech Pvt. Ltd. | Nagpur IT, Parikshan HMS Demo & School Robotics Lab',
    description:
      'Contact Eistatech Private Limited in Nagpur, Maharashtra for Parikshan HMS demos, GeoPunch onboarding, custom AI/IoT software development, or school robotics lab setup. Call +91 70589 72300.',
    keywords:
      'Contact Eistatech, Eistatech Nagpur Address, Parikshan HMS Demo, GeoPunch Support, School Robotics Lab Enquiry, IT Consultancy Nagpur, Katol Road Nagpur Tech Company',
    ogImage: `${SITE_URL}/Logo.jpeg`,
    ogImageAlt: 'Contact Eistatech Private Limited in Nagpur',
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
                text: 'Feel free to reach out via email at eistatechofficial@gmail.com or phone at +91 70589 72300. Our team is happy to answer any questions.',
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
    ogImage: `${SITE_URL}/Logo.jpeg`,
    ogImageAlt: 'Eistatech Private Limited',
    schema: null,
  },
};
