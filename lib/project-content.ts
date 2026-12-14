import type { SiteLink } from '@/lib/related-links';

/**
 * Case-study copy layered over lib/projects-data.ts. Everything here is derived from
 * what the project data already states — no invented clients, numbers or reviews.
 *
 * Every project page is indexable. An entry may set `indexable: false` to give a page
 * noindex,follow and drop it from the sitemap if it ever turns out too thin.
 * TODO(Shoaib): for any project where you have real results (traffic, enquiries,
 * time saved, revenue), add them to `results` below.
 */
export interface ProjectContent {
  clientType: string;
  location?: string;
  problem: string;
  approach: string;
  /** 140–155 chars. */
  metaDescription: string;
  related: SiteLink[];
  /** Verified results only. Leave empty if none are confirmed. */
  results?: string[];
  indexable?: boolean;
}

const WEB: SiteLink = { label: 'Web development services', href: '/services/web-development' };
const AI: SiteLink = { label: 'AI & automation services', href: '/services/ai-automation' };
const MOBILE: SiteLink = { label: 'Mobile & desktop app development', href: '/services/mobile-desktop' };
const APIS: SiteLink = { label: 'APIs & integrations', href: '/services/apis-integrations' };
const REST: SiteLink = { label: 'Restaurant website design', href: '/industries/restaurant-websites' };
const HVAC: SiteLink = { label: 'HVAC website design', href: '/industries/hvac-websites' };
const SEO_UK: SiteLink = { label: 'SEO services for UK small businesses', href: '/seo-services-uk' };
const PARKER_CS: SiteLink = { label: 'SEO case study: Parker Electrical Solutions', href: '/blog/parker-electrical-solutions-seo-case-study' };

export const projectContent: Record<string, ProjectContent> = {
  'trading-bot': {
    clientType: 'Private investor',
    problem: 'Manually watching markets and executing trades was slow and error-prone, and there was no reliable way to test a strategy on historical data before risking money.',
    approach: 'We built a Python system that processes market data, runs strategies through a backtesting engine against historical prices, and then executes the same logic live through a broker API with stop-loss and risk rules. A dashboard reports performance.',
    metaDescription: 'Python trading bot with backtesting on historical data, live API execution, stop-loss risk rules and a performance dashboard, built by Devtimize.',
    related: [AI],
  },
  'chatbot-rag': {
    clientType: 'Technology company',
    problem: 'Customers and staff could not quickly find answers buried in private documentation, and a generic chatbot would have guessed instead of citing the company’s own material.',
    approach: 'We built a retrieval-augmented (RAG) assistant: documents are ingested into a vector database, the assistant retrieves the relevant passages for each question and answers from them, and it embeds on a website.',
    metaDescription: 'RAG chatbot built with Python, LangChain and OpenAI that answers from a company’s private documents using vector search, embedded on its website.',
    related: [AI, { label: 'AI automation services', href: '/ai-automation-services' }],
  },
  'restaurant-site': {
    clientType: 'Restaurant',
    problem: 'The restaurant needed one place for its menu, table reservations and takeout orders, instead of managing them across calls and messages.',
    approach: 'We built a Laravel site with a dynamic menu managed from an admin dashboard, online table reservations and a takeout ordering flow, all responsive on mobile.',
    metaDescription: 'Restaurant website built with Laravel: dynamic menu management, online table reservations, takeout ordering and an admin dashboard for orders.',
    related: [REST, WEB],
  },
  'ecommerce-platform': {
    clientType: 'Fashion retailer',
    problem: 'The retailer needed an online store that could handle high traffic, let shoppers filter products easily and give staff control of stock and sales.',
    approach: 'We built a MERN-stack store with advanced product filtering, a secure multi-step checkout, order history for customers and an admin panel for inventory and sales analytics.',
    metaDescription: 'E-commerce platform built on the MERN stack with product filtering, secure checkout, customer order history and an admin panel for inventory and sales.',
    related: [WEB, { label: 'Website development in Kuwait', href: '/web-development-kuwait' }],
  },
  'event-push-app': {
    clientType: 'University event team',
    problem: 'Event organisers needed a reliable way to reach attendees with timely updates and to let them view schedules without a connection.',
    approach: 'We built a Flutter app for iOS and Android that lets organisers send targeted push notifications through OneSignal, with real-time schedule updates and offline access.',
    metaDescription: 'Flutter event app for iOS and Android with targeted OneSignal push notifications, real-time schedule updates and offline access for attendees.',
    related: [MOBILE, APIS],
  },
  'emotion-detector': {
    clientType: 'Research lab',
    problem: 'The lab needed a way to detect faces and classify emotions from a live camera feed on an ordinary desktop, without sending video to the cloud.',
    approach: 'We trained a convolutional neural network with TensorFlow and wrapped it in a Tkinter desktop app that detects faces and classifies seven emotional states in real time, processing everything locally.',
    metaDescription: 'Desktop emotion detection app using a TensorFlow CNN to detect faces and classify seven emotions in real time, with all processing kept local.',
    related: [AI, MOBILE],
  },
  'vendor-portal': {
    clientType: 'Logistics company',
    problem: 'Shipment details from vendors arrived by email and spreadsheet, making tracking and reporting slow and inconsistent.',
    approach: 'We built a .NET MVC portal on SQL Server and Azure where vendors onboard, log shipments and track delivery status, with role-based access and automated PDF reports.',
    metaDescription: 'B2B vendor shipment portal built with .NET MVC, SQL Server and Azure: vendor onboarding, shipment tracking, role-based access and PDF reports.',
    related: [WEB, APIS],
  },
  'inventory-billing': {
    clientType: 'Retail business',
    problem: 'A retail shop needed fast stock lookups and invoices that kept working when the internet went down.',
    approach: 'We built a WPF and C# desktop application with a local SQLite database: quick inventory search, automated invoicing, low-stock alerts and sales and tax reports.',
    metaDescription: 'Offline-first inventory and billing desktop app built with WPF, C# and SQLite: fast stock search, invoicing, low-stock alerts and tax reporting.',
    related: [MOBILE],
  },
  'skardu-treks-tours': {
    clientType: 'Tour operator',
    location: 'Skardu, Pakistan',
    problem: 'A local tour operator needed a site that showed its private 5-day valley tours clearly and turned interest into direct bookings rather than lost enquiries.',
    approach: 'We built a Next.js travel site with tiered package pricing, an interactive day-by-day itinerary explorer, an AI trip-planning assistant and a WhatsApp booking flow.',
    metaDescription: 'Travel website for a Skardu tour operator: tiered package pricing, day-by-day itinerary explorer, AI trip planner and instant WhatsApp booking.',
    related: [WEB, { label: 'Website development in Kuwait', href: '/web-development-kuwait' }],
  },
  'rodriguez-hvac-remodeling': {
    clientType: 'HVAC and remodeling contractor',
    location: 'Los Angeles, USA',
    problem: 'A long-established contractor with a wide service range needed a site that built credibility and made it easy to request a written estimate.',
    approach: 'We organised the service catalogue by trade specialisation, added transparent price ranges, licence and insurance credentials, a portfolio and an instant estimate-request flow with click-to-call on mobile.',
    metaDescription: 'Contractor website for an LA HVAC and remodeling business: service catalogue with price ranges, credentials, portfolio and instant estimate requests.',
    related: [HVAC, WEB],
  },
  'gym-membership-portal': {
    clientType: 'Gym management platform',
    problem: 'Gym members needed a secure place to sign in and check their membership and attendance without contacting the front desk.',
    approach: 'We built a members-only portal in Next.js with email and Google sign-in, secure session management, password recovery and a membership and attendance view.',
    metaDescription: 'Members-only gym portal built in Next.js: Google and email sign-in, secure sessions, password recovery and membership and attendance tracking.',
    related: [WEB, APIS],
  },
  'electrical-instincts-harlow': {
    clientType: 'Electrician',
    location: 'Harlow, Essex, UK',
    problem: 'A sole-trader electrician with a five-star Google reputation needed a site that turned that reputation into callback requests from local homeowners.',
    approach: 'We built a fast local landing site with a two-field instant callback form, a Google reviews showcase, direct WhatsApp and call buttons, 24/7 availability messaging and local SEO structure.',
    metaDescription: 'Local lead-generation website for a Harlow electrician: instant two-field callback form, Google reviews showcase, WhatsApp and call buttons, local SEO.',
    related: [SEO_UK, PARKER_CS, { label: 'Web development for UK small businesses', href: '/web-development-uk' }],
  },
  'farm-house-restaurant': {
    clientType: 'Restaurant',
    location: 'Dina, Jhelum, Pakistan',
    problem: 'A high-volume BBQ and karahi restaurant wanted more table reservations and buffet bookings without relying on phone calls.',
    approach: 'We built a menu-forward site with a signature menu showcase, seasonal buffet promotions, Google rating proof, location and parking information, and one-tap WhatsApp table reservations.',
    metaDescription: 'Menu-led restaurant website for a BBQ and karahi house in Jhelum: WhatsApp table reservations, seasonal buffet promotions and Google rating proof.',
    related: [REST, WEB],
  },
  'shawarma-channel-lahore': {
    clientType: 'Fast-food brand',
    location: 'Lahore, Pakistan',
    problem: 'A shawarma and rolls kitchen was paying third-party delivery apps for orders it wanted to take directly.',
    approach: 'We built a deal-driven ordering site with combo bundles, category menu browsing, promotional deal cards and a mobile-first WhatsApp ordering flow that routes sales straight to the kitchen.',
    metaDescription: 'Fast-food ordering website for a Lahore shawarma brand: combo deal bundles, category menu and direct WhatsApp ordering to avoid delivery-app fees.',
    related: [REST, WEB],
  },
  'craving-corner-cafe': {
    clientType: 'Café',
    location: 'Faisalabad, Pakistan',
    problem: 'A dine-in and delivery café needed an appetising menu site that also handled seasonal Ramadan promotions and orders.',
    approach: 'We built a warm, menu-led site with tagged highlights (bestseller, spicy, new), Iftar platter promotions, WhatsApp ordering, a table-booking call to action and location and hours.',
    metaDescription: 'Café website for a Faisalabad dine-in and delivery spot: tagged menu highlights, Ramadan Iftar promotions, WhatsApp ordering and table-booking CTA.',
    related: [REST, WEB],
  },
  'starlit-electrical-birmingham': {
    clientType: 'Electrical services company',
    location: 'Birmingham, UK',
    problem: 'A 24/7 electrical firm with a perfect Google rating needed that reputation and its full range of services presented clearly to people searching in an emergency.',
    approach: 'We built a trust-led site with a 24/7 emergency call button, a full service catalogue from EICR certificates to rewiring, a Google review carousel, a free-quote form and local trust badges.',
    metaDescription: 'Website for a 24/7 Birmingham electrician: emergency call button, full service catalogue from EICR to rewiring, Google reviews and free-quote form.',
    related: [SEO_UK, PARKER_CS, { label: 'Web development for UK small businesses', href: '/web-development-uk' }],
  },
  'fix-uk-electricians': {
    clientType: 'Electrical trade business',
    location: 'Birmingham, UK',
    problem: 'A round-the-clock electrical company needed a site that converted urgent searches into calls and also booked planned work such as EICR certificates.',
    approach: 'We paired urgent-response messaging with a grid of service pages, EICR certificate booking, a wall of verified reviews and WhatsApp and direct-call buttons.',
    metaDescription: 'Emergency electrician website for a Birmingham trade business: 24-hour call-out button, EICR booking, service pages, verified reviews and WhatsApp.',
    related: [SEO_UK, PARKER_CS, { label: 'Web development for UK small businesses', href: '/web-development-uk' }],
  },
  'dream-beauty-saloon': {
    clientType: 'Beauty studio',
    location: 'Pretoria, South Africa',
    problem: 'A braiding and beauty studio wanted a high-fashion online presence that helped visitors choose a service before booking.',
    approach: 'We built an editorial-style Next.js site with an AI-powered style quiz that matches visitors to a service, a pricing menu, a booking call to action and a beauty journal.',
    metaDescription: 'Editorial booking website for a Pretoria beauty studio with an AI style quiz that matches visitors to services, a pricing menu and journal.',
    related: [WEB, AI],
  },
  'hector-the-barber': {
    clientType: 'Mobile barbershop',
    location: 'Los Angeles, USA',
    problem: 'A distinctive “barber bus” near USC needed a site that told its story and helped customers book a cut.',
    approach: 'We built a brand-forward site with a full pricing menu, online booking call to action, Google review integration and an AI grooming advisor that recommends a style before the customer sits down.',
    metaDescription: 'Brand website for a mobile barbershop near USC: storytelling design, pricing menu, online booking and an AI grooming advisor that suggests a style.',
    related: [WEB, AI],
  },
  'pizza-mahal': {
    clientType: 'Fast-food brand',
    location: 'Pakistan',
    problem: 'A pizza brand wanted to shorten the path from browsing the menu to placing an order.',
    approach: 'We built an ordering site around an interactive pizza customiser with live pricing, bestseller highlights and ratings, category browsing and a mobile-optimised storefront.',
    metaDescription: 'Pizza ordering website with an interactive pizza customiser, live pricing, bestseller highlights and a mobile-optimised storefront for a Pakistani brand.',
    related: [REST, WEB],
  },
  'adil-art-studio': {
    clientType: 'Fine art studio and academy',
    problem: 'Selling original paintings online requires trust: buyers need proof that each piece is authentic and a way to ask about pricing and commissions.',
    approach: 'We built a storefront with a masterpieces gallery, a custom-commission flow, serialised online certificate verification, multi-currency pricing and an AI art advisor chat assistant.',
    metaDescription: 'Fine-art storefront with online certificate-of-authenticity verification, multi-currency pricing, custom commissions and an AI art advisor chat.',
    related: [WEB, AI],
  },
  'apna-laptop': {
    clientType: 'Laptop dealer',
    location: 'Nankana Sahib, Pakistan',
    problem: 'A laptop dealer needed a trustworthy online store for checked, fixed-price stock, with order tracking and a way to run inventory without spreadsheets.',
    approach: 'We built a store with cart and checkout, order tracking, discount codes and loyalty points, buyer tools such as a laptop finder quiz and price calculator, an AI order assistant and a Firebase admin panel.',
    metaDescription: 'Online laptop store with cart, order tracking, loyalty points, a laptop finder quiz, an AI order assistant and a Firebase-backed admin panel.',
    related: [WEB, APIS],
  },
  'defence-cooling-centre': {
    clientType: 'AC repair and used-appliance business',
    location: 'Faisalabad, Pakistan',
    problem: 'The business wanted two things from its site: bookings for doorstep AC repairs and photos for instant buy-back valuations of old appliances.',
    approach: 'We built a bilingual English and Urdu site with repair booking, a sell-your-appliance valuation flow, used AC listings, an AI price and service bot and a one-tap WhatsApp and call hotline.',
    metaDescription: 'Bilingual English-Urdu website for an AC repair business: doorstep booking, appliance buy-back valuation flow, used AC listings and an AI price bot.',
    related: [HVAC, WEB],
  },
  'fatima-cooling-repairing': {
    clientType: 'AC service company',
    location: 'Lahore, Pakistan',
    problem: 'An AC service company needed a site that made booking repairs, servicing and gas refills as easy as sending a message.',
    approach: 'We built a conversion-focused site with separate inverter and conventional service pages, quick service booking, service-area information, click-to-call and WhatsApp booking, and an AI booking assistant in Urdu and English.',
    metaDescription: 'AC repair website for Lahore with inverter and conventional service pages, quick booking, WhatsApp and call buttons and an Urdu-English AI booking bot.',
    related: [HVAC, WEB],
  },
  'parker-electrical-solutions': {
    clientType: 'NICEIC-approved electrical contractor',
    location: 'Essex and Greater London, UK',
    problem: 'The contractor’s website was effectively invisible in search, so local homeowners and businesses could not find it when they needed an electrician.',
    approach: 'We rebuilt the site for local search with service and area pages, a project gallery and trust badges, a 24/7 emergency call banner, quote requests delivered by email and an AI chat assistant.',
    metaDescription: 'Local-SEO website for an Essex electrician: service and area pages, quote emails, emergency call banner and AI chat. Now on page 1 for core searches.',
    related: [PARKER_CS, SEO_UK, { label: 'Web development for UK small businesses', href: '/web-development-uk' }],
    results: [
      'Reached page 1 on Google for core local searches including “electrician southend” and “commercial electrician essex” within about two months of the rebuild and SEO work.',
      'More terms, such as “electrician grays” and “ev charger installation essex”, climbed onto page 2 and continued to rise.',
    ],
  },
  'mbc-friseur-berlin': {
    clientType: 'Barber',
    location: 'Berlin-Charlottenburg, Germany',
    problem: 'A master barber wanted a premium German-language site that reflected the shop’s heritage and made booking simple.',
    approach: 'We designed an editorial serif brand site with a heritage story, team showcase, services and portfolio, an integrated booking flow and an AI style consultant.',
    metaDescription: 'German-language luxury barber website for Berlin-Charlottenburg: editorial design, heritage storytelling, booking flow and an AI style consultant.',
    related: [WEB, AI],
  },
  'maha-fragrances': {
    clientType: 'Perfume brand',
    location: 'Pakistan',
    problem: 'A perfume brand needed a storefront that felt luxurious and helped shoppers find a scent they would like without smelling it first.',
    approach: 'We built a dark editorial storefront with a guided scent finder, fragrance families and a notes library, a journal in English and Urdu, and cash-on-delivery cart logic managed from simple config files.',
    metaDescription: 'Luxury perfume storefront with a guided scent finder, notes library, English-Urdu journal and cash-on-delivery cart for a Pakistani fragrance brand.',
    related: [WEB],
  },
  'stay-strong-gym': {
    clientType: 'Fitness club',
    location: 'Pakistan',
    problem: 'A gym wanted a fast, simple site whose main job was to turn visitors into free-session bookings.',
    approach: 'We built a lightweight single-page site with a bold hero, services and trainer sections, member reviews, location details and a free-session call to action.',
    metaDescription: 'Lightweight single-page gym website with a free-session booking call to action, trainers, services, member reviews and location details.',
    related: [WEB],
  },
  'rising-star-of-islam': {
    clientType: 'Islamic education institute',
    problem: 'An Islamic school needed a polished site that explained its mission, programmes and admissions process to prospective parents.',
    approach: 'We built a responsive site with programme and admission information, mission, values and facilities sections, an animated preloader and clear Apply Now and Contact calls to action.',
    metaDescription: 'Admissions website for an Islamic school: programme and admission information, mission and facilities, Apply Now and Contact calls to action.',
    related: [WEB],
  },
  'aneel-dental-clinic': {
    clientType: 'Dental clinic',
    problem: 'A dental clinic needed to keep patient records, appointments and payments organised and keep working when the internet was down.',
    approach: 'We built an offline Windows desktop app with Python, Flask and SQLite: patient records and history, appointment scheduling, visit charges and payments, PDF printouts, Excel export and one-click backup and restore.',
    metaDescription: 'Offline Windows clinic-management app for a dentist: patient records, appointments, payments, PDF and Excel reports and one-click backup and restore.',
    related: [MOBILE, { label: 'Dental website design with booking', href: '/industries/dentist-websites' }],
  },
  'handyman-alive-workshop': {
    clientType: 'Handyman business (concept)',
    problem: 'Most handyman websites look alike: a list of services and a phone number. We wanted to show an owner what a site that people remember, and enquire from, could feel like.',
    approach: 'We built an interactive demo in Next.js and GSAP: a house that gets repaired as you scroll, a pegboard of services, a pinned blueprint of a job, an instant estimate builder and a service-area map. All content lives in one config file so the site can be rebranded for a new business quickly, and all sample data is labelled as sample.',
    metaDescription: 'Concept website for handyman businesses: a scroll-driven house that fixes itself, pegboard services, blueprint job walkthrough and instant estimate builder.',
    related: [{ label: 'Web development services', href: '/services/web-development' }, { label: 'Handyman website design', href: '/industries/handyman-websites' }],
  },
  'handyman-sacramento-concept': {
    clientType: 'Handyman business (concept)',
    location: 'Sacramento, California, USA',
    problem: 'A local handyman with strong reviews needed a site that turns searches such as "TV mounting Sacramento" into phone calls and quote requests.',
    approach: 'We built a conversion-focused one-pager with call and quote buttons, a page per service, service-area coverage, a quote form, FAQs and LocalBusiness structured data. Photos are stock and review slots are left for the owner to fill, so nothing is invented.',
    metaDescription: 'Concept website for a Sacramento handyman: call and quote buttons, a page for each service, service areas, FAQs and local business structured data.',
    related: [{ label: 'Web development services', href: '/services/web-development' }, { label: 'Handyman website design', href: '/industries/handyman-websites' }],
  },
};

export function getProjectContent(slug: string): ProjectContent | undefined {
  return projectContent[slug];
}
