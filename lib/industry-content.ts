import type { ContentFaq, ContentSection } from '@/lib/content-types';
import type { SiteLink } from '@/lib/related-links';

export interface IndustryPage {
  slug: string;
  /** 50–60 chars, keyword first. */
  metaTitle: string;
  /** 140–155 chars. */
  metaDescription: string;
  ogTitle: string;
  ogSubtitle: string;
  breadcrumbLabel: string;
  kicker: string;
  h1: string;
  subheading: string;
  lead: string;
  painHeading: string;
  painPoints: { title: string; desc: string }[];
  featuresHeading: string;
  features: { title: string; desc: string }[];
  sections: ContentSection[];
  faqs: ContentFaq[];
  related: SiteLink[];
  ctaHeading: string;
  ctaText: string;
  /** 40-60 word direct answer shown first, in plain HTML. */
  answer?: string;
  /** At-a-glance rows: who it is for, what is included, price, timeline, how to start. */
  glance?: [string, string][];
  /** ISO date of the last substantive edit; shown with the author byline. */
  updated?: string;
}

const AI_REC: SiteLink = { label: 'AI receptionist for local businesses', href: '/ai-receptionist' };
const WEB_UK: SiteLink = { label: 'Web development for UK small businesses', href: '/web-development-uk' };
const WEB_KW: SiteLink = { label: 'Website development in Kuwait', href: '/web-development-kuwait' };
const SEO_UK: SiteLink = { label: 'SEO services for UK small businesses', href: '/seo-services-uk' };
const SEO_KW: SiteLink = { label: 'SEO services in Kuwait', href: '/seo-services-kuwait' };
const PARKER: SiteLink = { label: 'SEO case study: Parker Electrical Solutions', href: '/blog/parker-electrical-solutions-seo-case-study' };

export const industryPages: IndustryPage[] = [
  /* ------------------------------------------------------------------ DENTAL */
  {
    slug: 'dentist-websites',
    metaTitle: 'Dental Website Design Company: Booking-System Integration',
    metaDescription:
      'How to choose a dental website design company for booking-system integration: Dentally, Exact, Pearl and custom options, what to ask, and our prices.',
    answer:
      'The best dental website design company for booking-system integration is one that has connected your specific practice-management system and tells you honestly what that vendor allows. Devtimize builds dental websites with treatment pages, local SEO and a booking route for Dentally, Exact, Pearl, scheduling tools or a custom form, usually within $1,000 to $5,000.',
    glance: [
      ['Who it is for', 'UK and Kuwait dental practices that want patients to book online and rank for the treatments they offer'],
      ['What is included', 'A page for each treatment, a booking route connected to your system where the vendor allows it, dentist profiles, reviews, local SEO and privacy-conscious forms'],
      ['Price', 'Dental websites usually fall within our $1,000–$5,000 web range, quoted in writing before work starts'],
      ['Timeline', 'Typically one to four weeks, depending on the treatment pages and the booking integration'],
      ['How to start', 'Book a free call on the contact page or on WhatsApp'],
    ],
    updated: '2026-12-23',
    ogTitle: 'Dental Website Design',
    ogSubtitle: 'With booking-system integration',
    breadcrumbLabel: 'Dental Website Design',
    kicker: 'Dental Practices',
    h1: 'Dental Website Design Company with Booking-System Integration',
    subheading: 'Turn visitors into booked patients.',
    lead:
      'A new patient is worth far more than a single appointment. We design and build dental practice websites that make booking effortless, earn trust at first glance and rank for the treatments you want to be known for — and we connect them to the booking system your reception team already uses wherever that is possible.',
    painHeading: 'What is costing your practice new patients',
    painPoints: [
      { title: 'Booking means picking up the phone', desc: 'If the only option is “call us”, patients who find you at 10pm book with the practice that lets them do it online.' },
      { title: 'An outdated design', desc: 'Patients judge clinical quality by what they see. A dated, slow or broken mobile site signals dated care.' },
      { title: 'Not found for treatments', desc: 'Without a dedicated page for implants, whitening or orthodontics, Google has nothing to show when someone searches for them.' },
    ],
    featuresHeading: 'What a dental website needs',
    features: [
      { title: 'Online appointment booking', desc: 'A clear booking route on every page, connected to your practice system where the vendor allows it.' },
      { title: 'A page for every treatment', desc: 'Dedicated pages for implants, whitening, orthodontics and more, each targeting its own search terms.' },
      { title: 'Dentist profiles and credentials', desc: 'Photos, registration details and experience, so patients know who will treat them.' },
      { title: 'Patient reviews', desc: 'Genuine reviews displayed prominently to build trust, with structured data where it is allowed.' },
      { title: 'Privacy-conscious forms', desc: 'Contact and enquiry forms designed with UK GDPR (or your local data-protection rules) in mind.' },
      { title: 'AI receptionist add-on', desc: 'After-hours calls answered and booked into your calendar. See the [AI receptionist](/ai-receptionist).' },
    ],
    sections: [
      {
        heading: 'Booking-system integrations for dental websites',
        paragraphs: [
          'The best dental website is useless if bookings made on it do not reach your reception team’s diary. How tightly a site can connect to a practice-management system depends on what that vendor offers: some provide an embeddable online-booking widget, some a partner API, and some neither. We check what is possible with your vendor before quoting, so nobody promises a live two-way sync that the software does not support.',
          'These are the options we work with:',
        ],
        table: {
          headers: ['Booking route', 'How it usually works', 'Best for'],
          rows: [
            ['Dentally', 'Cloud practice-management software popular in UK practices. We embed its online-booking route and, where the partner API allows, connect enquiries to it.', 'UK practices already on Dentally'],
            ['Software of Excellence (Exact, Pearl)', 'Established UK dental systems. Integration depends on the booking tools and partner access the vendor provides; we confirm what is available before committing.', 'Practices on Exact or Pearl'],
            ['Calendly or similar scheduling tools', 'Embedded scheduling on the site for consultations and check-ups, with email confirmations. Quick to launch and low cost.', 'Smaller practices and new-patient consultations'],
            ['Custom booking form', 'A bespoke request form that sends structured details to your team by email or into your system via API.', 'Practices whose software has no public booking option'],
            ['AI receptionist', 'Callers are answered and booked into your calendar by our [AI receptionist](/ai-receptionist), 24/7.', 'Practices that miss calls out of hours'],
          ],
        },
      },
      {
        heading: 'How do dental website design companies compare?',
        paragraphs: [
          'Practices usually choose between four kinds of provider. These are typical market ranges for general comparison, not quotes, and any provider may differ. For add-ons and running costs, see [what a dental website costs](/blog/how-much-does-dentist-website-cost-uk-us).',
        ],
        table: {
          headers: ['Provider', 'Typical cost', 'Strength', 'Watch out for'],
          rows: [
            ['DIY website builder', 'Roughly $15–$50 a month, plus your time', 'Fast and cheap for a basic site', 'Little or no practice-system integration, and generic treatment pages'],
            ['Freelancer', 'Roughly $500–$2,500 one-off', 'A custom look on a modest budget', 'Ask which booking systems they have actually connected'],
            ['Dental-marketing agency', 'Roughly $2,000–$10,000 or more, often with a monthly fee', 'Dental-specific templates and marketing packages', 'Long contracts, and sites you may not own at the end'],
            ['Devtimize', 'Websites typically $1,000–$5,000, quoted in writing first', 'Treatment pages, local SEO and a booking route built together, with honest limits on integrations', 'A small studio, so capacity is limited'],
          ],
        },
      },
      {
        heading: 'What to look for in a dental website design company',
        bullets: [
          '**Dental-specific pages and structure,** not a generic business template: treatment pages, team pages, fees and finance information, and new-patient guidance.',
          '**Honesty about integrations.** Ask exactly which practice-management systems they have connected, how, and what happens if the vendor changes its API.',
          '**Local SEO built in** — location and treatment pages, structured data and Google Business Profile guidance.',
          '**Speed and mobile performance,** because most patients search on a phone.',
          '**Compliance awareness** — regulator advertising rules, consent and data-protection wording for forms. Have your compliance lead approve the final copy.',
          '**Real examples and clear pricing,** not just screenshots. See our [projects](/projects), including the [Aneel Dental Clinic Manager](/projects/aneel-dental-clinic).',
          '**You own the result,** with a clear handover and a plan for updates.',
        ],
      },
      {
        heading: 'Local SEO for dental practices',
        paragraphs: [
          'Patients search by treatment and place: “dentist in Chelmsford”, “emergency dentist near me”, “Invisalign Salmiya”. We build one page per treatment and per area you serve, add Dentist and LocalBusiness-style structured data, keep your name, address and phone number consistent everywhere and set up Search Console so you can see what is working. For the technical details, see our [SEO services for UK small businesses](/seo-services-uk) and [SEO services in Kuwait](/seo-services-kuwait).',
        ],
      },
      {
        heading: 'Pages we build for a dental practice',
        bullets: [
          'Home, About the practice and Meet the team.',
          'A page for each treatment — implants, whitening, orthodontics, check-ups, emergency care.',
          'New-patient information, fees and finance options.',
          'Contact, directions and opening hours with a map.',
          'Patient reviews and before-and-after results where consent allows.',
          'A blog or guides section answering common dental questions.',
        ],
      },
      {
        heading: 'Answer every call: the AI receptionist add-on',
        paragraphs: [
          'A website brings patients to the front door; the phone is where many still make the decision. Our [AI receptionist](/ai-receptionist) answers calls 24/7, books appointments, answers common questions and escalates dental emergencies. Market pages: [UK dental clinics](/ai-receptionist-dental-clinics-uk) and [Kuwait dental clinics](/ai-receptionist-dental-clinics-kuwait). For typical costs, read [how much a dentist website costs in the US and UK](/blog/how-much-does-dentist-website-cost-uk-us).',
        ],
      },
      {
        heading: 'What do you get from Devtimize?',
        bullets: [
          '**A page for every treatment** you want to be known for, each written for its own search terms.',
          '**A booking route that fits your system:** an embedded booking tool, a partner connection where the vendor allows it, or a bespoke request form. We confirm what is available before committing.',
          '**Local SEO built in:** location and treatment pages, structured data, speed and Google Business Profile guidance.',
          '**Forms designed with data protection in mind,** for you and your compliance lead to approve.',
          '**An optional [AI receptionist](/ai-receptionist)** for calls you cannot answer.',
          '**A written quote first,** and working pages to approve before launch.',
        ],
      },
      {
        heading: 'Process and pricing',
        paragraphs: [
          'We start with a free call about your practice, then agree the pages, booking route and timeline. Dental websites usually fall within our web-development range of $1,000–$5,000 depending on the number of treatment pages and the integration needed; you receive a written quote before any work starts. See [web development for UK small businesses](/web-development-uk) or [website development in Kuwait](/web-development-kuwait) for local-currency guides.',
        ],
      },
    ],
    faqs: [
      { q: 'Can my dental website connect to my practice-management software?', a: 'Often, but it depends on the vendor. Some systems offer an embeddable booking widget or a partner API; others do not. We confirm what is possible with your vendor before quoting.' },
      { q: 'Do you integrate with Dentally, Exact or Pearl?', a: 'We work through the booking tools and partner access each vendor provides. We will tell you honestly what is available for your system rather than promise a sync it cannot support.' },
      { q: 'How long does a dental website take?', a: 'Typically one to four weeks, depending on how many treatment pages and which booking integration you need.' },
      { q: 'Will it help me rank for “dentist near me”?', a: 'It is built for it — treatment and location pages, structured data and speed — but rankings depend on competition and take time. See our [SEO case study](/blog/parker-electrical-solutions-seo-case-study) for a local-business example.' },
      { q: 'Is the site compliant with data-protection rules?', a: 'We design forms and consent wording with UK GDPR in mind, but compliance is your responsibility as the data controller; have your compliance lead review the final wording.' },
      { q: 'Which dental website design company is best for booking-system integration?', a: 'The best fit is the company that has connected your specific system and is honest about what the vendor allows. Ask which systems they have integrated, how, and what happens if the vendor changes its API. We tell you what is possible for your system before you commit.' },
      { q: 'How much does a dental website with online booking cost?', a: 'Dental websites usually fall within our $1,000–$5,000 web range, depending on the number of treatment pages and the booking integration. You receive a written quote before any work starts.' },
      { q: 'Can the site take bookings in Arabic and English?', a: 'Yes — bilingual sites with right-to-left layouts can be built for Kuwait practices.' },
    ],
    related: [WEB_UK, WEB_KW, AI_REC, { label: 'AI receptionist for UK dental clinics', href: '/ai-receptionist-dental-clinics-uk' }, SEO_UK],
    ctaHeading: 'Your next patients are searching right now',
    ctaText: 'Book a free call and we will tell you what would make the biggest difference to your practice’s website.',
  },

  /* ------------------------------------------------------------------ LAWYER */
  {
    slug: 'lawyer-websites',
    metaTitle: 'Law Firm Website Design That Wins Client Enquiries',
    metaDescription:
      'Law firm website design with practice-area pages, secure intake forms and local SEO. Built for solicitors and attorneys in the UK and Kuwait. Get a free quote.',
    ogTitle: 'Law Firm Website Design',
    ogSubtitle: 'Practice-area pages, intake and local SEO',
    breadcrumbLabel: 'Law Firm Website Design',
    kicker: 'Law Firms',
    h1: 'Law Firm Website Design That Wins Client Enquiries',
    subheading: 'Look like the firm they should trust — and be easy to contact.',
    lead:
      'People searching for a solicitor or attorney are often stressed, comparing a handful of firms in minutes. Your website has to look credible, answer “can you help with my problem?” and make the next step obvious. We build law firm websites around exactly that.',
    painHeading: 'Why law firm websites lose enquiries',
    painPoints: [
      { title: 'One generic “services” page', desc: 'A single page listing every area of law gives Google nothing specific to rank, and gives clients no reason to believe you handle their kind of matter.' },
      { title: 'A weak first impression', desc: 'Slow loading, stock photos and vague copy undermine the trust clients need before they pick up the phone.' },
      { title: 'No way to enquire out of hours', desc: 'Many people research legal problems in the evening. A site with only office-hours phone contact misses them.' },
    ],
    featuresHeading: 'What a law firm website needs',
    features: [
      { title: 'A page per practice area', desc: 'Family, conveyancing, employment, immigration, criminal defence — each its own page with its own search intent.' },
      { title: 'Solicitor and attorney profiles', desc: 'Credentials, experience and photos so clients see the person behind the firm.' },
      { title: 'Confidential enquiry forms', desc: 'Short, secure intake forms with clear wording about what to share and how data is handled.' },
      { title: 'Clear regulatory information', desc: 'The regulatory details, complaints and pricing-transparency information your regulator expects, placed where visitors can find it.' },
      { title: 'Legal-services structured data', desc: 'Schema that tells Google what you practise and where you operate.' },
      { title: 'AI receptionist add-on', desc: 'Every call answered and consultation booked, day or night. See the [virtual receptionist for UK law firms](/ai-receptionist-law-firms-uk).' },
    ],
    sections: [
      {
        heading: 'Practice-area pages that rank',
        paragraphs: [
          'Clients search for the problem, not the firm: “divorce solicitor Leeds”, “employment lawyer Kuwait”, “conveyancing quote”. We plan one page for each practice area and, where relevant, each location, with a clear explanation of the process, typical timescales, what to bring to a first meeting and honest information about costs. This is what earns rankings and what makes a worried visitor feel understood.',
        ],
      },
      {
        heading: 'Intake that respects confidentiality',
        bullets: [
          'Enquiry forms ask only for what is needed to route the matter — name, contact details, practice area and a short summary.',
          'Clear wording tells visitors not to include sensitive detail in a first message and explains how their data is used.',
          'Submissions go to the right fee-earner or inbox, with an automatic acknowledgement.',
          'Privacy notices and consent wording are included, for your compliance lead to approve.',
        ],
      },
      {
        heading: 'Rules to keep in mind',
        paragraphs: [
          'Law firm marketing is regulated. In England and Wales, for example, the SRA expects transparency about prices, regulatory status and complaints; other jurisdictions have their own rules on advertising and client solicitation. We build the places for that information and the structure around it, but the content must be approved by your compliance officer. This is general information, not legal advice.',
        ],
      },
      {
        heading: 'Local SEO for law firms',
        paragraphs: [
          'We create practice-area and location pages, add LegalService structured data, keep your firm’s details consistent across directories and help you collect genuine client reviews where your rules allow. See our [SEO services for UK small businesses](/seo-services-uk) and [SEO services in Kuwait](/seo-services-kuwait), and read the [SEO case study](/blog/parker-electrical-solutions-seo-case-study) for how a local business reached page 1.',
        ],
      },
      {
        heading: 'Answering the phone: the AI receptionist',
        paragraphs: [
          'A missed call is often a client calling the next firm. Our [AI receptionist](/ai-receptionist) answers every call, triages urgency and books consultations. See the [virtual receptionist for law firms in the UK](/ai-receptionist-law-firms-uk) and [in Kuwait](/ai-receptionist-law-firms-kuwait), or hear it on the [demo](/demo).',
        ],
      },
      {
        heading: 'Process and pricing',
        paragraphs: [
          'We start with a free call, agree the practice areas and pages, build in stages and launch with Search Console set up. Law firm websites usually fall within our $1,000–$5,000 web range depending on the number of practice areas and features; you receive a written quote first. See [web development for UK small businesses](/web-development-uk) and [website development in Kuwait](/web-development-kuwait).',
        ],
      },
    ],
    faqs: [
      { q: 'How many practice-area pages should a law firm website have?', a: 'One for each area you want to win work in, because each page can target its own search terms. We usually recommend starting with your three to six most profitable areas and expanding.' },
      { q: 'Can the website take confidential enquiries?', a: 'Yes. We build short intake forms with clear wording and routing, and encourage visitors not to include sensitive detail in a first message. Your compliance lead should approve the final wording.' },
      { q: 'Can you handle regulatory disclosures?', a: 'We build the footer and page sections for regulatory status, complaints and pricing information. The content itself must come from and be approved by your firm.' },
      { q: 'Will the site help me rank for my practice areas?', a: 'It is built for it, but rankings depend on competition and time. We target specific practice-area and location searches and set up Search Console so you can track progress.' },
      { q: 'Can you add a receptionist for calls?', a: 'Yes — our [AI receptionist](/ai-receptionist) answers calls, triages urgent matters and books consultations.' },
    ],
    related: [{ label: 'Law firm marketing: website, SEO and AI receptionist', href: '/law-firm-marketing' }, { label: 'Virtual receptionist for UK law firms', href: '/ai-receptionist-law-firms-uk' }, { label: 'Virtual receptionist for law firms in Kuwait', href: '/ai-receptionist-law-firms-kuwait' }, WEB_UK, SEO_UK, PARKER],
    ctaHeading: 'Win the client before they call the next firm',
    ctaText: 'Book a free call and we will review your site against what your future clients actually search for.',
  },

  /* ------------------------------------------------------------- REAL ESTATE */
  {
    slug: 'real-estate-websites',
    metaTitle: 'Real Estate Website Design with Listings & Lead Capture',
    metaDescription:
      'Real estate website design with fast property listings, area pages and lead capture for agencies in Kuwait and the UK. See features, SEO tips and get a quote.',
    ogTitle: 'Real Estate Website Design',
    ogSubtitle: 'Listings, area pages & lead capture',
    breadcrumbLabel: 'Real Estate Website Design',
    kicker: 'Real Estate',
    h1: 'Real Estate Website Design with Listings and Lead Capture',
    subheading: 'Make buyers and landlords call you, not the portal.',
    lead:
      'Property portals send you enquiries but keep the relationship. A good agency website gives buyers, tenants and landlords a reason to come to you directly — fast listings, useful area guides, instant valuation requests and a clear way to book a viewing.',
    painHeading: 'Why agency websites get ignored',
    painPoints: [
      { title: 'Slow, heavy listing pages', desc: 'Image-heavy property pages that take ten seconds to load on a phone lose the visitor before the first photo appears.' },
      { title: 'Nothing the portals do not already offer', desc: 'If your site is just a list of properties, buyers have no reason to use it instead of the big portals.' },
      { title: 'Leads vanish after hours', desc: 'Serious buyers browse and call in the evening and at weekends, when the office is closed.' },
    ],
    featuresHeading: 'What a real estate website needs',
    features: [
      { title: 'Fast, filterable listings', desc: 'Search by area, price, bedrooms and type, with optimised images that load quickly on mobile.' },
      { title: 'One page per property', desc: 'Each listing gets its own indexable page with photos, features, floor plans and a clear enquiry button.' },
      { title: 'Area and neighbourhood guides', desc: 'Content on schools, transport and prices that ranks for “property in [area]” searches.' },
      { title: 'Valuation and landlord forms', desc: 'High-value lead forms for sellers and landlords, which portals rarely give you.' },
      { title: 'Viewing booking', desc: 'Let visitors request or book a viewing in a couple of taps, including by WhatsApp.' },
      { title: 'AI receptionist add-on', desc: 'Property enquiries answered and viewings booked around the clock. See the [AI receptionist for real estate in Kuwait](/ai-receptionist-real-estate-kuwait).' },
    ],
    sections: [
      {
        heading: 'Listings: manual, feed or CRM',
        paragraphs: [
          'How listings reach the site depends on how you run the agency. We can build a simple admin where staff add properties, or connect to a listing feed from your CRM or property software where the vendor provides one. We confirm what is available with your system before quoting, so you know whether listings will update automatically or by hand.',
        ],
        table: {
          headers: ['Approach', 'How it works', 'Best for'],
          rows: [
            ['Admin panel', 'Staff add and edit listings in a simple dashboard on the site.', 'Small agencies with modest stock'],
            ['Feed or CRM sync', 'Listings pulled from your property software’s feed or API where available.', 'Agencies already managing stock in a CRM'],
            ['Hybrid', 'Feed for the bulk, admin panel for featured or off-market listings.', 'Agencies that want control over what is highlighted'],
          ],
        },
      },
      {
        heading: 'Local SEO for estate and letting agents',
        paragraphs: [
          'Buyers search by area and property type: “3 bedroom house Southend”, “apartments for rent Salmiya”. We build area pages and property-type pages, give each listing its own URL, add structured data and keep the sitemap current as listings come and go. Done well, this lets the agency rank for the area itself, not just for its brand. See [SEO services for UK small businesses](/seo-services-uk) and [SEO services in Kuwait](/seo-services-kuwait).',
        ],
      },
      {
        heading: 'Lead capture that works at 10pm',
        bullets: [
          'Click-to-WhatsApp and click-to-call buttons on every listing.',
          'A valuation form for sellers and a landlord enquiry form.',
          'Automatic confirmation to the visitor and instant notification to the right agent.',
          'An [AI receptionist](/ai-receptionist) so phone enquiries after hours are answered and viewings booked.',
        ],
      },
      {
        heading: 'Bilingual sites for Kuwait',
        paragraphs: [
          'In Kuwait, buyers and tenants search in Arabic and English. We build bilingual sites with right-to-left layouts, translated listing pages and keyword planning for both languages. See [website development in Kuwait](/web-development-kuwait) and the [AI receptionist for real estate in Kuwait](/ai-receptionist-real-estate-kuwait).',
        ],
      },
      {
        heading: 'Process and pricing',
        paragraphs: [
          'We begin with a free call about your stock, how listings are managed and who you want to attract. Real estate sites usually fall within our $1,000–$5,000 web range depending on listing volume and integrations; you receive a written quote first. See [web development for UK small businesses](/web-development-uk) for GBP guidance.',
        ],
      },
    ],
    faqs: [
      { q: 'Can my website show my listings automatically?', a: 'Often, if your CRM or property software provides a feed or API. If not, we build a simple admin so staff can add listings. We confirm which applies before quoting.' },
      { q: 'Will each property have its own page?', a: 'Yes — each listing gets its own indexable page so it can be found directly on Google.' },
      { q: 'Can the site be in Arabic and English?', a: 'Yes. We build bilingual sites with right-to-left layouts for Kuwait agencies.' },
      { q: 'Why have a website if I list on the portals?', a: 'Portals own the customer relationship. Your own site builds your brand, captures valuation and landlord leads the portals do not send you, and lets buyers contact you directly.' },
      { q: 'Can WhatsApp enquiries be built in?', a: 'Yes, with click-to-chat buttons carrying the property details in the message.' },
    ],
    related: [WEB_KW, WEB_UK, { label: 'AI receptionist for real estate in Kuwait', href: '/ai-receptionist-real-estate-kuwait' }, SEO_KW, AI_REC],
    ctaHeading: 'Get the next buyer to contact you directly',
    ctaText: 'Book a free call and we will show you how your agency can win enquiries the portals never send.',
  },

  /* -------------------------------------------------------------- RESTAURANT */
  {
    slug: 'restaurant-websites',
    metaTitle: 'Restaurant Website Design: Menus, Bookings & Orders',
    metaDescription:
      'Restaurant website design with mobile menus, table bookings and online ordering links, built to rank locally. See features, SEO tips and projects. Free quote.',
    ogTitle: 'Restaurant Website Design',
    ogSubtitle: 'Menus, bookings & online ordering',
    breadcrumbLabel: 'Restaurant Website Design',
    kicker: 'Restaurants & Cafés',
    h1: 'Restaurant Website Design That Takes Bookings and Orders',
    answer:
      'A restaurant website should show the menu as fast mobile web pages, let a diner book a table or order in one tap, and keep hours and address accurate. Devtimize builds restaurant websites from $1,000, quoted in writing first, with WhatsApp ordering, table booking and local SEO.',
    glance: [
      ['Who it is for', 'Restaurants, cafés and takeaways that want more direct bookings and orders instead of paying delivery-app commission'],
      ['What is included', 'A web menu (not a PDF), table booking or WhatsApp ordering, location and hours, photography, local SEO and structured data'],
      ['Price', 'Websites from $1,000; restaurant sites usually sit within our $1,000–$5,000 web range depending on ordering and booking features, quoted in writing first'],
      ['Timeline', 'Agreed in the written quote before work starts'],
      ['How to start', 'Book a free call on the contact page or message us on WhatsApp'],
    ],
    updated: '2026-12-16',
    subheading: 'Hungry people decide in seconds. Make it easy to say yes.',
    lead:
      'Most restaurant searches happen on a phone, minutes before someone decides where to eat. A fast mobile menu, a clear booking button and accurate opening hours do more for your restaurant than any amount of design flair. We build sites that do those jobs first and look great doing it.',
    painHeading: 'Why restaurant sites lose diners',
    painPoints: [
      { title: 'The menu is a PDF', desc: 'PDF menus are slow, hard to read on a phone and invisible to Google. Diners leave.' },
      { title: 'No booking or order button', desc: 'If reserving a table or ordering means hunting for a phone number, a competitor one tap away wins.' },
      { title: 'Wrong hours and details', desc: 'Outdated opening hours or an old address erode trust and generate bad reviews.' },
    ],
    featuresHeading: 'What a restaurant website needs',
    features: [
      { title: 'Mobile-first HTML menu', desc: 'A fast, readable menu that is searchable and shows dishes, prices and dietary tags.' },
      { title: 'Table booking', desc: 'A reservation widget or form that notifies your team instantly.' },
      { title: 'Online ordering links', desc: 'Clear links to your ordering channel — your own, or the delivery platforms you use.' },
      { title: 'Photography and story', desc: 'Strong imagery and a short story that gives people a reason to choose you.' },
      { title: 'Location, hours and directions', desc: 'Accurate details with a map and click-to-call, kept consistent with your Google listing.' },
      { title: 'Restaurant structured data', desc: 'Schema so Google can show your cuisine, hours, menu and reviews.' },
    ],
    sections: [
      {
        heading: 'Menus that rank and convert',
        paragraphs: [
          'A menu built as proper web pages — not a PDF or an image — can rank for the dishes you sell, loads in a fraction of a second and updates in minutes. We structure menus with categories, prices and dietary information, and add menu structured data so Google can understand them.',
        ],
      },
      {
        heading: 'Bookings and ordering',
        bullets: [
          '**Table reservations** through an embedded reservation tool or a simple booking form that alerts your team by email or WhatsApp.',
          '**Online ordering** via your own ordering flow or clear links to the delivery apps you use — we confirm which route suits your volume.',
          '**Event and group enquiries** with a short form for parties and private dining.',
        ],
      },
      {
        heading: 'Local SEO for restaurants',
        paragraphs: [
          'Diners search for “best shawarma near me”, “Italian restaurant Chelmsford” or “brunch Salmiya”. We keep your name, address, phone number and hours consistent with your Google Business Profile, build pages for your cuisine and signature dishes and add structured data. For the full approach see our [SEO services for UK small businesses](/seo-services-uk) and [SEO services in Kuwait](/seo-services-kuwait), and read [why every restaurant in the US and UK needs a professional website in 2026](/blog/why-restaurants-need-professional-website-2026).',
        ],
      },
      {
        heading: 'Which ordering route fits your restaurant?',
        paragraphs: [
          'The right route depends on how your diners already talk to you. These are the routes we build, with the projects where each one is used.',
        ],
        table: {
          headers: ['Route', 'How it works', 'Where we used it'],
          rows: [
            ['WhatsApp ordering', 'A tap on a menu item or deal opens a pre-filled WhatsApp message to the kitchen. No account, no app, and no commission.', '[Shawarma Channel](/projects/shawarma-channel-lahore) for direct orders; [Craving Corner Café](/projects/craving-corner-cafe) for takeaway orders'],
            ['WhatsApp table reservation', 'A one-tap message with the date and party size, handled by staff without a phone queue.', '[The Farm House Restaurant](/projects/farm-house-restaurant), including seasonal buffet bookings'],
            ['Booking form or widget', 'A short form or embedded tool that alerts your team by email or WhatsApp.', 'Suited to sit-down restaurants taking planned bookings'],
            ['Links to delivery platforms', 'Clear links to the apps you already use, kept in line with your Google listing.', 'Where order volume already runs through those platforms'],
          ],
        },
      },
      {
        heading: 'What do you get with Devtimize?',
        bullets: [
          '**A menu built as web pages** with categories, prices and tags such as Bestseller, Spicy or New, so first-time visitors know what to order.',
          '**One-tap ordering or booking** that fits how your diners already message you.',
          '**Seasonal sections** for events such as Ramadan Iftar platters or a seasonal buffet, so you do not need a redesign each year.',
          '**Accurate location, hours and parking details,** kept consistent with your Google Business Profile.',
          '**A written quote first,** and working pages to approve before launch.',
        ],
      },
      {
        heading: 'Restaurant websites we have built',
        paragraphs: [
          'These are real builds. We have not been given measured results for them, so we do not claim any. See our [restaurant website project](/projects/restaurant-site), [The Farm House Restaurant](/projects/farm-house-restaurant), [Craving Corner Café](/projects/craving-corner-cafe), [Pizza Mahal](/projects/pizza-mahal) and [Shawarma Channel](/projects/shawarma-channel-lahore). The case study [We built a restaurant website that started getting online reservations](/blog/restaurant-website-that-books-reservations) explains what changed.',
        ],
      },
      {
        heading: 'Process and pricing',
        paragraphs: [
          'We start with a free call, plan the menu structure and booking route, build in stages and launch with Search Console set up. Restaurant sites usually fall within our $1,000–$5,000 web range depending on ordering and booking features; you receive a written quote first. See [website development in Kuwait](/web-development-kuwait) and [web development for UK small businesses](/web-development-uk).',
        ],
      },
    ],
    faqs: [
      { q: 'Should my menu be a PDF?', a: 'No. A PDF menu is slow on phones and does not rank. A proper web menu loads instantly, is searchable and is easy to update.' },
      { q: 'Can the site take table bookings?', a: 'Yes — through an embedded reservation tool or a booking form that alerts your team. We choose the route that fits how you run the floor.' },
      { q: 'Can I take online orders?', a: 'Yes. We can build ordering into the site or link clearly to the platforms you already use. We recommend the option that suits your order volume and fees.' },
      { q: 'Will it help me show up for “restaurant near me”?', a: 'Yes — accurate details, local pages and structured data all help, though rankings depend on competition and take time.' },
      { q: 'Can the site be bilingual?', a: 'Yes — for example English and Arabic with right-to-left layouts.' },
      { q: 'How much does a restaurant website cost?', a: 'Our websites start from $1,000. A restaurant site with a web menu, booking or WhatsApp ordering and local SEO usually sits within our $1,000–$5,000 range. You get a written quote before work starts.' },
      { q: 'Why use WhatsApp ordering instead of a delivery app?', a: 'Orders go straight to your kitchen with no commission and you keep the customer relationship. It suits businesses whose diners already message them. If most of your volume already comes through delivery apps, we link to them clearly instead.' },
      { q: 'Do you have results from your restaurant websites?', a: 'We have not been given measured results for these projects, so we do not publish any. We show what each site does so you can judge the approach.' },
    ],
    related: [WEB_KW, WEB_UK, SEO_UK, { label: 'Restaurant case study', href: '/blog/restaurant-website-that-books-reservations' }],
    ctaHeading: 'Fill more tables from your own website',
    ctaText: 'Book a free call and we will review your current site and suggest the fastest wins.',
  },

  /* -------------------------------------------------------------------- HVAC */
  {
    slug: 'hvac-websites',
    metaTitle: 'HVAC Website Design: Service Areas, Quotes & Calls',
    metaDescription:
      'HVAC website design for heating, cooling and air-conditioning contractors: emergency call buttons, service-area pages and quote forms that bring in jobs.',
    ogTitle: 'HVAC Website Design',
    ogSubtitle: 'Emergency calls, service areas & quotes',
    breadcrumbLabel: 'HVAC Website Design',
    kicker: 'HVAC & Air Conditioning',
    h1: 'HVAC Website Design That Generates Service Calls',
    answer:
      'An HVAC website should put a call button on every screen, give each service and each area its own page, show licences and insurance, and make a quote request quick on a phone. Devtimize builds HVAC sites from $1,000, and US contractors can add Google Business Profile and local SEO in the Growth Package from $1,500.',
    glance: [
      ['Who it is for', 'HVAC, heating, cooling and air-conditioning contractors that want more service calls and quote requests'],
      ['What is included', 'Click-to-call, service pages, service-area pages, a quote or booking form, credentials and reviews, and local SEO'],
      ['Price', 'Websites from $1,000; HVAC sites usually sit within our $1,000–$5,000 web range. The Growth Package (website, Google Business Profile, local SEO) starts from $1,500'],
      ['Timeline', 'Agreed in the written quote before work starts'],
      ['How to start', 'Book a free call on the contact page or message us on WhatsApp'],
    ],
    updated: '2026-12-29',
    subheading: 'When the heating or AC fails, customers call the first contractor they can reach.',
    lead:
      'HVAC enquiries are urgent and seasonal: a boiler fails in January, an air-conditioner stops in July. People pick whoever shows up on the map and answers. We build HVAC contractor websites for that moment — big click-to-call buttons, clear service areas and quote forms that work from a phone in a basement.',
    painHeading: 'Why HVAC contractors lose jobs online',
    painPoints: [
      { title: 'Calls go to voicemail', desc: 'Engineers are on roofs and in lofts. An unanswered emergency call is gone to the next name on the list in minutes.' },
      { title: 'No service-area pages', desc: 'Google cannot tell you cover Brentwood or Hawalli unless a page says so.' },
      { title: 'Trust is unclear', desc: 'Homeowners want to see licences, gas-safe or equivalent registration, insurance and reviews before inviting someone in.' },
    ],
    featuresHeading: 'What an HVAC website needs',
    features: [
      { title: 'Sticky click-to-call', desc: 'A call button always on screen on mobile, with a clear emergency option.' },
      { title: 'Service pages', desc: 'Separate pages for installation, repair, servicing and maintenance contracts for each system type.' },
      { title: 'Service-area pages', desc: 'A page for each town or district you cover, with real local detail.' },
      { title: 'Quote and booking form', desc: 'A short form capturing system type, fault and postcode so you can price and schedule quickly.' },
      { title: 'Credentials and reviews', desc: 'Registrations, insurance and genuine reviews placed where visitors look for them.' },
      { title: 'Seasonal landing pages', desc: 'Pages for winter boiler checks or summer AC servicing to capture seasonal search spikes.' },
    ],
    sections: [
      {
        heading: 'What do HVAC websites we have built include?',
        paragraphs: [
          'Three of our projects show different parts of the job. We have not been given measured results for them, so we describe what each does rather than claim an outcome.',
        ],
        table: {
          headers: ['Project', 'Business', 'What the site does'],
          rows: [
            ['[Rodriguez HVAC & Remodeling](/projects/rodriguez-hvac-remodeling)', 'Los Angeles HVAC and remodeling contractor', 'Services grouped by trade, transparent price ranges, licence and insurance showcase, free-estimate request flow, click-to-call on mobile'],
            ['[Defence Cooling Centre](/projects/defence-cooling-centre)', 'AC repair and used-appliance business, Faisalabad', 'Bilingual English and Urdu site, doorstep repair booking, sell-your-appliance valuation flow with photos, WhatsApp and call hotline'],
            ['[Fatima Cooling & Repairing](/projects/fatima-cooling-repairing)', 'AC service company, Lahore', 'Separate inverter and conventional AC pages, quick booking for repair, service and gas refill, AI booking assistant in Urdu and English'],
          ],
        },
      },
      {
        heading: 'What do you get with Devtimize?',
        bullets: [
          '**A call button that stays on screen on mobile,** with a clear emergency option.',
          '**A page for each service and each area you cover,** written with real local detail rather than copied text.',
          '**Credentials and reviews where visitors look for them,** such as licences, insurance and Google reviews.',
          '**A short quote form** that captures system type, fault and location.',
          '**A written quote first,** and working pages to approve before launch.',
        ],
      },
      {
        heading: 'Capturing emergency searches',
        paragraphs: [
          '“Boiler not working”, “AC not cooling”, “emergency heating engineer” are searches with immediate intent. Pages that load instantly, show a phone number at the top and say plainly which areas you cover convert far better than general “about us” copy. We structure the site so emergency visitors reach a phone call in one tap.',
        ],
      },
      {
        heading: 'Booking and job-management tools',
        paragraphs: [
          'If you use a scheduling or job-management tool, we connect the site’s quote and booking form to it where the tool offers an embed or API — otherwise requests arrive by email and WhatsApp in a consistent format so nothing is retyped. We confirm what your tool supports before quoting.',
        ],
      },
      {
        heading: 'Service-area SEO',
        paragraphs: [
          'Customers search “[service] + [town]”. We build a page per area you serve, each with genuine local detail rather than copy-pasted text, and add LocalBusiness-style structured data. The same approach took an electrical contractor to page 1 for its core local searches — see the [case study](/blog/parker-electrical-solutions-seo-case-study).',
        ],
      },
      {
        heading: 'Never miss an emergency call: the AI receptionist',
        paragraphs: [
          'The calls that matter most arrive when your team is busy. Our [AI receptionist](/ai-receptionist) answers every call, collects the fault and address, flags emergencies to your mobile and books a visit. See [how it compares with an answering service or hiring](/blog/ai-receptionist-vs-answering-service-vs-hiring), or read [how HVAC companies are using AI receptionists to stop missing emergency calls](/blog/ai-receptionist-for-hvac-companies).',
        ],
      },
      {
        heading: 'Process and pricing',
        paragraphs: [
          'We begin with a free call about your services and the areas you cover, build in stages and launch with Search Console set up. HVAC sites usually fall within our $1,000–$5,000 web range depending on the number of service and area pages; you receive a written quote first. See [web development for UK small businesses](/web-development-uk) and [our related project, Rodriguez HVAC & Remodeling](/projects/rodriguez-hvac-remodeling).',
        ],
      },
    ],
    faqs: [
      { q: 'What pages does an HVAC contractor’s website need?', a: 'Service pages (installation, repair, servicing), a page for each area covered, a quote or booking form, credentials and reviews, and an emergency contact route.' },
      { q: 'Can customers request a quote from their phone?', a: 'Yes — a short mobile-friendly form captures system type, fault and location so you can respond quickly.' },
      { q: 'Will the site help me rank in nearby towns?', a: 'Service-area pages are designed for exactly that, though rankings depend on competition and take time.' },
      { q: 'Can you connect the form to my scheduling software?', a: 'Where the software offers an embed or API, yes. Otherwise leads arrive by email and WhatsApp in a structured format. We confirm before quoting.' },
      { q: 'Can missed calls be handled automatically?', a: 'Yes — our [AI receptionist](/ai-receptionist) answers calls, flags emergencies and books visits.' },
      { q: 'How much does an HVAC website cost?', a: 'Our websites start from $1,000 and HVAC sites usually sit within our $1,000–$5,000 range, depending on how many service and area pages you need. For US contractors the Growth Package, which adds Google Business Profile and local SEO, starts from $1,500. You get a written quote first.' },
      { q: 'Can the site show price ranges?', a: 'Yes. Our Rodriguez HVAC & Remodeling site shows transparent price ranges next to each service. Showing a range filters out unsuitable enquiries and builds trust, though it is your decision what to publish.' },
    ],
    related: [{ label: 'HVAC marketing: website, SEO and AI receptionist', href: '/hvac' }, AI_REC, { label: 'HVAC AI receptionist article', href: '/blog/ai-receptionist-for-hvac-companies' }, WEB_UK, SEO_UK, PARKER],
    ctaHeading: 'Be the contractor who answers first',
    ctaText: 'Book a free call and we will show you how your website can bring in more service calls.',
  },

  /* ----------------------------------------------------------------- PLUMBER */
  {
    slug: 'plumber-websites',
    updated: '2026-12-29',
    metaTitle: 'Plumber Website Design — Emergency Calls & Local SEO',
    metaDescription:
      'Plumber website design built for emergency call-outs: tap-to-call, service-area pages, trust badges and local SEO that puts you on the map. Free quote.',
    ogTitle: 'Plumber Website Design',
    ogSubtitle: 'Emergency call-outs & local SEO',
    breadcrumbLabel: 'Plumber Website Design',
    kicker: 'Plumbers',
    h1: 'Plumber Website Design for Emergency Call-Outs and Local SEO',
    subheading: 'A burst pipe does not wait for office hours.',
    lead:
      'Plumbing customers search in a panic — a leak, a blocked drain, no hot water — and ring the first tradesperson who looks trustworthy and available. A plumber’s website should make that decision easy: your number, your coverage and your credibility, instantly.',
    painHeading: 'What costs plumbers jobs online',
    painPoints: [
      { title: 'Hidden phone number', desc: 'If a visitor has to scroll for your number, they will tap the next result.' },
      { title: 'No proof you are reliable', desc: 'Panicked homeowners look for reviews, registration and a clear price guide before choosing.' },
      { title: 'One page for all areas', desc: 'Listing every town in a single footer line gives Google no reason to show you for any of them.' },
    ],
    featuresHeading: 'What a plumber’s website needs',
    features: [
      { title: 'Tap-to-call and WhatsApp', desc: 'Large buttons on every page, with 24-hour call-out highlighted if you offer it.' },
      { title: 'Service pages by problem', desc: 'Blocked drains, leaks, boiler repairs, bathroom fitting — each with its own page and keywords.' },
      { title: 'Service-area pages', desc: 'A page per town with local detail, so you appear in “plumber in [town]” searches.' },
      { title: 'Trust signals', desc: 'Registrations, insurance, guarantees and real customer reviews near every call-to-action.' },
      { title: 'Price guidance', desc: 'Call-out fees and typical job ranges, which build trust and filter out poor-fit enquiries.' },
      { title: 'Photo-based quotes', desc: 'Let customers upload a photo of the problem to get a faster, more accurate quote.' },
    ],
    sections: [
      {
        heading: 'Winning “plumber near me” searches',
        paragraphs: [
          'Most plumbing searches are local and mobile. Google decides who to show using your site, your Google Business Profile and your reviews. We make the site’s side as strong as possible: a page per service and per area, consistent business details, fast mobile loading and LocalBusiness-style structured data. We also advise on collecting reviews, which strongly influence who gets the call.',
        ],
      },
      {
        heading: 'Emergency vs planned work',
        bullets: [
          '**Emergency visitors** need a phone number, proof you are available and reassurance — nothing else. We design the top of every page for them.',
          '**Planned-work visitors** (bathroom fitting, boiler replacement) compare quotes, so they get galleries, price guidance and a quote form.',
        ],
      },
      {
        heading: 'Do not lose the call you cannot answer',
        paragraphs: [
          'You cannot answer the phone with your head under a sink. The [AI receptionist](/ai-receptionist) answers every call, captures the problem and address, flags true emergencies to your mobile and books a visit — so a missed call does not become a lost job. Compare [an AI receptionist with an answering service or hiring](/blog/ai-receptionist-vs-answering-service-vs-hiring). If you take handyman jobs too, see the [AI receptionist for handyman businesses](/handyman/ai-receptionist).',
        ],
      },
      {
        heading: 'Related examples',
        paragraphs: [
          'The same local-SEO method lifted an electrician to page 1 — see the [Parker Electrical Solutions case study](/blog/parker-electrical-solutions-seo-case-study) — and we build similar trade sites such as [Fix UK Electricians](/projects/fix-uk-electricians) and [Starlit Electrical](/projects/starlit-electrical-birmingham).',
        ],
      },
      {
        heading: 'Process and pricing',
        paragraphs: [
          'We start with a free call about your services and areas, build in stages and launch with Search Console set up. Plumber sites usually fall within our $1,000–$5,000 web range depending on the number of pages and features; you get a written quote first. See [web development for UK small businesses](/web-development-uk) and [SEO services for UK small businesses](/seo-services-uk).',
        ],
      },
    ],
    faqs: [
      { q: 'How can my website help me get emergency calls?', a: 'By putting a tap-to-call button at the top of every page, showing your coverage clearly and loading instantly on a phone.' },
      { q: 'Do I need a page for every town I cover?', a: 'A page for each area you genuinely serve helps you rank in those areas. We write each with local detail so they are not duplicate copy.' },
      { q: 'Can customers send photos of the problem?', a: 'Yes — an optional photo upload on the quote form helps you quote accurately.' },
      { q: 'Will it help me rank above bigger competitors?', a: 'Local trades can compete well with strong local pages, speed and reviews, as our [case study](/blog/parker-electrical-solutions-seo-case-study) shows, but rankings take time.' },
      { q: 'Can missed calls be answered automatically?', a: 'Yes — our [AI receptionist](/ai-receptionist) answers, takes details and books visits.' },
    ],
    related: [AI_REC, WEB_UK, SEO_UK, PARKER],
    ctaHeading: 'Be the plumber they ring first',
    ctaText: 'Book a free call and we will suggest the quickest improvements to your website and local search presence.',
  },

  /* ----------------------------------------------------------------- ROOFING */
  {
    slug: 'roofing-websites',
    updated: '2026-12-29',
    metaTitle: 'Roofing Website Design That Wins Quotes & Repair Jobs',
    metaDescription:
      'Roofing website design with project galleries, storm-damage enquiry forms, photo quotes and local SEO to win more roof repair and replacement jobs. Free quote.',
    ogTitle: 'Roofing Website Design',
    ogSubtitle: 'Galleries, photo quotes & local SEO',
    breadcrumbLabel: 'Roofing Website Design',
    kicker: 'Roofing Contractors',
    h1: 'Roofing Website Design That Wins Quotes and Repair Jobs',
    subheading: 'A roof is a big decision. Prove you are the right roofer before they call.',
    lead:
      'Homeowners spend thousands on a roof and are wary of rogue traders. They look for proof — real completed jobs, reviews, insurance and clear process — before they request a quote. Roofing websites that show that proof win the job; those that do not get ignored.',
    painHeading: 'Why roofing websites lose quotes',
    painPoints: [
      { title: 'No proof of completed work', desc: 'Stock photos tell visitors nothing. Real before-and-after galleries are the single strongest trust signal.' },
      { title: 'Slow quote process', desc: 'If getting a quote means a call during working hours, people request one from whoever makes it easier.' },
      { title: 'Storm damage goes elsewhere', desc: 'After bad weather, searches spike. Without an urgent-repair page you miss the surge.' },
    ],
    featuresHeading: 'What a roofing website needs',
    features: [
      { title: 'Project galleries', desc: 'Before-and-after photos organised by job type, with location and roof type in the caption.' },
      { title: 'Photo-based quote form', desc: 'Visitors upload photos and the postcode so you can give an informed first response.' },
      { title: 'Emergency repair page', desc: 'A dedicated page for leaks and storm damage with a prominent call button.' },
      { title: 'Roof-type service pages', desc: 'Pages for flat roofs, tiled roofs, slate, guttering and fascias, each ranking for its own searches.' },
      { title: 'Accreditation and insurance', desc: 'Trade memberships, guarantees and insurance displayed clearly.' },
      { title: 'Review integration', desc: 'Genuine reviews next to every quote button.' },
    ],
    sections: [
      {
        heading: 'Trust is the product',
        paragraphs: [
          'Roofing customers cannot inspect the work themselves, so they judge by evidence. We build the site around that: galleries from real jobs, a clear explanation of how a roofing job runs from survey to completion, details of guarantees and insurance, and visible reviews. This is both what converts visitors and what earns the “experience, expertise and trust” signals Google looks for.',
        ],
      },
      {
        heading: 'Quote forms that qualify enquiries',
        bullets: [
          'Ask for postcode, roof type, the problem and optional photos — enough to respond usefully.',
          'Send the enquiry straight to your phone by email or WhatsApp.',
          'Automatically acknowledge the visitor so they do not request quotes from three other firms in the meantime.',
        ],
      },
      {
        heading: 'Local and seasonal SEO',
        paragraphs: [
          'Roofing search is local and weather-driven. We create service pages per roof type and per area, plus a storm-damage page ready for the next surge. Combined with consistent business listings and reviews, that is how local contractors compete with national firms. See [SEO services for UK small businesses](/seo-services-uk) and the [Parker Electrical Solutions case study](/blog/parker-electrical-solutions-seo-case-study) for a local-trade example.',
        ],
      },
      {
        heading: 'Answer the call on the roof',
        paragraphs: [
          'You cannot take calls while on a roof. The [AI receptionist](/ai-receptionist) answers, collects the details and books surveys, so a missed call does not become a lost job. Read [what an AI receptionist is](/blog/what-is-an-ai-receptionist).',
        ],
      },
      {
        heading: 'Process and pricing',
        paragraphs: [
          'We start with a free call about your services, areas and best past jobs, build in stages and launch with Search Console set up. Roofing sites usually fall within our $1,000–$5,000 web range depending on gallery and page count; you receive a written quote first. See [web development for UK small businesses](/web-development-uk).',
        ],
      },
    ],
    faqs: [
      { q: 'What should a roofing website show?', a: 'Real completed jobs with before-and-after photos, services by roof type, your areas, accreditations, insurance, reviews and an easy quote route.' },
      { q: 'Can customers send photos for a quote?', a: 'Yes — a photo upload on the quote form lets you give a more informed first response.' },
      { q: 'Can I rank for storm damage searches?', a: 'A dedicated emergency repair page, local detail and fast loading help, though rankings depend on competition and take time.' },
      { q: 'Do I need pages for different roof types?', a: 'Yes — flat, tiled, slate and guttering searches are different, and each page can rank for its own terms.' },
      { q: 'Can calls be handled while my team is on site?', a: 'Yes — our [AI receptionist](/ai-receptionist) answers, takes details and books surveys.' },
    ],
    related: [AI_REC, WEB_UK, SEO_UK, PARKER],
    ctaHeading: 'Win the job before they call anyone else',
    ctaText: 'Book a free call and we will show you what your site needs to turn roof searches into surveys.',
  },

  /* ------------------------------------------------------------------ MEDSPA */
  {
    slug: 'medspa-websites',
    metaTitle: 'Med Spa Website Design That Books Consultations',
    metaDescription:
      'Med spa website design with treatment pages, consultation booking, membership options and local SEO — built to look premium and convert visitors to clients.',
    ogTitle: 'Med Spa Website Design',
    ogSubtitle: 'Treatment pages & consultation booking',
    breadcrumbLabel: 'Med Spa Website Design',
    kicker: 'Med Spas & Aesthetic Clinics',
    h1: 'Med Spa Website Design That Books Consultations',
    subheading: 'Premium treatments need a premium first impression.',
    lead:
      'Aesthetic clients choose with their eyes and their instincts. They want to see a clinic that looks clean, professional and safe, understand each treatment and book a consultation without friction. Your website is the front door of the clinic — it has to be as polished as the treatment room.',
    painHeading: 'Why med spa sites lose bookings',
    painPoints: [
      { title: 'A treatment menu that overwhelms', desc: 'A long list of services on one page leaves visitors unsure where to start and gives Google nothing to rank.' },
      { title: 'No clear consultation route', desc: 'If booking a consultation takes more than a few taps, many prospects drift away.' },
      { title: 'Weak trust signals', desc: 'Clients want to know who is treating them, what their qualifications are and what results look like.' },
    ],
    featuresHeading: 'What a med spa website needs',
    features: [
      { title: 'A page for every treatment', desc: 'Detailed pages covering what it is, who it suits, what to expect, downtime and aftercare.' },
      { title: 'Consultation booking', desc: 'A simple route to book, connected to your booking platform where it provides an embed or API.' },
      { title: 'Practitioner profiles', desc: 'Qualifications and experience that reassure clients.' },
      { title: 'Results gallery', desc: 'Before-and-after images used with client consent and in line with advertising rules.' },
      { title: 'Memberships and offers', desc: 'Pages for packages and memberships to encourage repeat visits.' },
      { title: 'Elegant, fast design', desc: 'A premium look that still loads quickly on a phone.' },
    ],
    sections: [
      {
        heading: 'Treatment pages that educate and rank',
        paragraphs: [
          'People research aesthetic treatments carefully before booking: “how long does lip filler last”, “laser hair removal aftercare”, “hydrafacial near me”. A detailed, honest page for each treatment answers those questions, ranks for them and builds the confidence that turns reading into booking. We plan the page structure around the treatments that matter most to your business.',
        ],
      },
      {
        heading: 'Advertising rules and consent',
        paragraphs: [
          'Aesthetic marketing is closely regulated in many countries — particularly around prescription-only treatments, before-and-after images and claims about results. We build galleries and treatment pages with sensible structure, but your clinic remains responsible for compliance; have your clinical lead or compliance adviser review all claims and imagery. This is general information, not legal or medical advice.',
        ],
      },
      {
        heading: 'Bookings, memberships and follow-up',
        bullets: [
          'Consultation booking embedded in the site, or a request form routed to your team.',
          'Membership and package pages with a clear next step.',
          'Automatic confirmation to the client and instant notification to reception.',
          'An optional [AI receptionist](/ai-receptionist) that answers enquiry calls and books consultations out of hours.',
        ],
      },
      {
        heading: 'Local SEO for aesthetic clinics',
        paragraphs: [
          'We target treatment-plus-location searches, keep your business details consistent, add structured data and advise on gathering genuine reviews. See [SEO services for UK small businesses](/seo-services-uk) and [SEO services in Kuwait](/seo-services-kuwait) for the underlying approach.',
        ],
      },
      {
        heading: 'Process and pricing',
        paragraphs: [
          'We start with a free call about your treatments and brand, build in stages and launch with Search Console set up. Med spa sites usually fall within our $1,000–$5,000 web range depending on the number of treatments and integrations; you get a written quote first. See [web development for UK small businesses](/web-development-uk) and [website development in Kuwait](/web-development-kuwait).',
        ],
      },
    ],
    faqs: [
      { q: 'How many treatment pages should I have?', a: 'One for each treatment you want to be known for. Start with your most popular and most profitable and add more over time.' },
      { q: 'Can clients book consultations online?', a: 'Yes — through an embedded booking tool or a request form routed to your team. We confirm what your booking platform supports before quoting.' },
      { q: 'Can you show before-and-after photos?', a: 'Yes, with client consent and in line with the advertising rules that apply to your clinic. Your compliance adviser should approve the images and claims.' },
      { q: 'Will the site look premium on mobile?', a: 'Yes. We design mobile-first so the site feels polished and loads quickly on a phone.' },
      { q: 'Can you answer enquiry calls out of hours?', a: 'Yes — with our [AI receptionist](/ai-receptionist).' },
    ],
    related: [AI_REC, WEB_UK, WEB_KW, SEO_UK],
    ctaHeading: 'Fill your consultation diary',
    ctaText: 'Book a free call and we will show you how your site can turn treatment searches into consultations.',
  },
];

export function getIndustryPage(slug: string): IndustryPage {
  const page = industryPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Industry page not found: ${slug}`);
  return page;
}
