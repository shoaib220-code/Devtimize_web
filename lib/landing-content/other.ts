import type { LandingPageData } from '@/lib/landing-pages-data';
import { receptionistKwd, receptionistGbp } from './pricing';

type Override = Partial<LandingPageData>;

/** New page: the "seo troubleshooting service" query had impressions but no matching page. */
export const seoTroubleshooting: LandingPageData = {
  slug: 'seo-troubleshooting',
  metaTitle: 'SEO Troubleshooting Service — Fix Indexing & Traffic Drops',
  metaDescription:
    'SEO troubleshooting service: we diagnose and fix indexing problems, traffic drops, redirect and canonical errors and Search Console warnings. Free health check.',
  breadcrumbLabel: 'SEO Troubleshooting Service',
  ogTitle: 'SEO Troubleshooting Service',
  ogSubtitle: 'Fix indexing problems, traffic drops & Search Console errors',
  kicker: 'SEO Troubleshooting · Indexing · Traffic Drops',
  h1: 'SEO Troubleshooting Service: Fix Indexing Problems and Traffic Drops',
  subheading: 'Find out why Google is not showing your pages — and fix it.',
  answer:
    'An SEO troubleshooting service finds out why Google is not indexing or ranking your pages and fixes the cause. Devtimize starts with a free SEO health check, then quotes the fixes as a one-off project once we know what is wrong, with a written scope and price before any work starts.',
  glance: [
    ['Who it is for', 'Website owners with pages stuck as not indexed, a sudden traffic drop, redirect or canonical errors, or Search Console warnings'],
    ['What is included', 'A free health check, a written diagnosis ordered by impact, fixes implemented or a developer-ready task list, and Search Console validation'],
    ['Price', 'The health check is free. Fixes are quoted as a one-off project after the diagnosis'],
    ['Timeline', 'Technical fixes are usually re-crawled within one to two weeks after validation; ranking recovery depends on the cause'],
    ['How to start', 'Send your site address or Search Console access through the contact page or on WhatsApp'],
  ],
  updated: '2026-12-16',
  painParagraph:
    'Pages stuck on “Discovered – currently not indexed”, rankings that suddenly fell, redirect errors in Search Console — these problems are common, they have specific causes, and most of them can be fixed once someone reads the evidence properly.',
  intro: [
    'Devtimize’s SEO troubleshooting service is for websites that should be performing better in Google but are not. We investigate why — using Google Search Console, a full crawl of your site and a review of how it is built — and then either fix the problem ourselves or give your developer an exact, ordered fix list.',
    'Because we also build websites, we can read the code, not just the report. That matters: most serious SEO problems are technical, and they live in redirects, canonical tags, sitemaps, rendering and page structure.',
  ],
  whatItFixesHeading: 'What We Troubleshoot',
  whatItFixes:
    'Pages Google will not index, sudden traffic drops, redirect and canonical errors, slow mobile pages, broken sitemaps and Search Console warnings — diagnosed with evidence and fixed in order of impact.',
  sections: [
    {
      heading: 'Common SEO problems we diagnose and fix',
      bullets: [
        '**Indexing problems** — “Discovered – currently not indexed”, “Crawled – currently not indexed”, “Duplicate without user-selected canonical”, pages missing from Google entirely.',
        '**Traffic and ranking drops** — separating a genuine algorithm or content problem from a technical break such as a bad deploy, a robots.txt change or accidental noindex tags.',
        '**Redirect and canonical errors** — canonical tags that point at redirecting URLs, redirect chains, www / non-www and trailing-slash duplicates that split your ranking.',
        '**Sitemap problems** — sitemaps that return errors, list the wrong URLs or are not submitted.',
        '**Core Web Vitals and speed** — slow largest-content paint, layout shift and heavy scripts on mobile.',
        '**Search Console errors** — 404s, soft 404s, server errors, blocked resources, structured-data warnings and mobile usability issues.',
        '**Migration fallout** — lost rankings after a redesign, domain change or CMS switch.',
        '**Thin and duplicate content** — pages Google crawls but decides are not worth indexing.',
      ],
    },
    {
      heading: 'A real example: canonicals that pointed at redirects',
      paragraphs: [
        'On a recent audit — of our own website, as it happens — every page declared a canonical URL with a trailing slash, but the server permanently redirected that URL to the version without one. Google was being told “this is the main version” and then sent somewhere else. The result: the same pages appeared in Search Console under several URL variants, impressions were split between www and non-www versions, and dozens of URLs sat in “Page with redirect”.',
        'The fix was small and precise: one canonical helper so every page declares the exact URL it serves, matching sitemap entries, a single permanent redirect hop from the bare domain to www, and internal links normalised. Problems like this are invisible to the eye and obvious in the data — which is why a proper audit pays for itself.',
      ],
    },
    {
      heading: 'How our SEO troubleshooting works',
      steps: [
        { title: 'Free SEO health check', text: 'You give us read access to Search Console (or the site address). We review indexing, errors and performance and tell you what looks wrong, at no cost.' },
        { title: 'Evidence gathering', text: 'We crawl the site, check redirects, canonicals, sitemap, robots rules, rendering and speed, and compare the findings with what Search Console reports.' },
        { title: 'Root-cause diagnosis', text: 'We identify the real causes and separate them from symptoms, ranking each by impact and effort.' },
        { title: 'Fix or hand over', text: 'We implement the fixes directly in your site where we have access, or give your developer a precise, ordered list with the code changes needed.' },
        { title: 'Verify in Search Console', text: 'We resubmit the sitemap, request re-indexing for key pages and use “Validate fix” so Google re-checks the affected URLs.' },
        { title: 'Monitor', text: 'We watch indexed pages, impressions and positions and report back. Indexing gains typically appear within weeks; ranking recovery depends on the cause.' },
      ],
    },
    {
      heading: 'What you get',
      bullets: [
        'A written diagnosis in plain language, ordered by impact.',
        'Fixes implemented, or a developer-ready task list.',
        'Sitemap, canonical and redirect corrections where needed.',
        'Search Console validation requests and a re-check once Google has re-crawled.',
        'A short summary of what changed and what to watch.',
      ],
    },
    {
      heading: 'Pricing',
      paragraphs: [
        'The initial health check is free. After that, troubleshooting is quoted as a one-off project once we know what is wrong — a handful of technical errors is a small job, a migration clean-up is larger. You receive a written scope and price before any work begins, and there is no retainer unless you decide you want ongoing SEO afterwards.',
      ],
    },
    {
      heading: 'Where we work',
      paragraphs: [
        'We troubleshoot SEO for businesses in the UK, Kuwait and beyond. If you want ongoing optimisation after the problems are fixed, see our [SEO services for UK small businesses](/seo-services-uk) and [SEO services in Kuwait](/seo-services-kuwait). If the site itself is the problem, our [web development service](/services/web-development) can rebuild it with SEO built in. For a worked example of the results possible, read the [Parker Electrical Solutions SEO case study](/blog/parker-electrical-solutions-seo-case-study).',
      ],
    },
  ],
  socialProofCaseStudy:
    'Parker Electrical Solutions had a website that was completely invisible in search. We rebuilt the site and applied technical SEO, GEO, and AEO/LLM-based optimization — within about 2 months, they reached page 1 for core local search terms including "electrician southend" and "commercial electrician essex," with more terms like "electrician grays" and "ev charger installation essex" climbing onto page 2 and continuing to rise.',
  costOfInaction:
    'Every week a key page stays out of Google’s index is a week of searches your competitors capture instead — and indexing problems rarely fix themselves.',
  valueStack: [
    'Free SEO health check',
    'Indexing, canonical, redirect and sitemap diagnosis',
    'Traffic-drop investigation with evidence',
    'Core Web Vitals and Search Console error review',
    'Fixes implemented or a developer-ready task list',
    'Validation requests and follow-up re-check',
  ],
  comparisonTable: {
    headers: ['', 'SEO troubleshooting (one-off)', 'Ongoing SEO retainer', 'Doing nothing'],
    rows: [
      ['Finds why pages are not indexed', 'Yes', 'Yes', 'No'],
      ['Fixes technical blockers', 'Yes', 'Yes', 'No'],
      ['Ongoing content and ranking work', 'No — separate decision', 'Yes', 'No'],
      ['Best for', 'A specific problem: drop, errors, migration fallout', 'Competing for ongoing rankings', 'Sites that do not need search traffic'],
      ['Cost', 'Free health check, then a quote for fixes', 'Custom, month-to-month', 'Free, but problems stay'],
    ],
  },
  investmentHeadline: 'Free SEO health check',
  investmentNote:
    'Fixes are quoted as a one-off project once we know what is wrong. Book a call or send us your site address to start.',
  riskReversal: 'No retainer — you decide separately whether you want ongoing SEO afterwards.',
  ctaLabel: 'Get a Free SEO Health Check',
  faqs: [
    { q: 'What is an SEO troubleshooting service?', a: 'It is a focused investigation into why a website is not performing in Google — pages not indexed, traffic dropped, errors in Search Console — followed by fixes or a precise fix list. It differs from ongoing SEO, which is continuous optimisation.' },
    { q: 'Why are my pages “Discovered – currently not indexed” or “Crawled – currently not indexed”?', a: 'Usually because Google found the pages but judged them low priority: thin content, duplicate content, weak internal linking or a crawl budget problem on a young site. The fix depends on which applies, which is what the audit determines.' },
    { q: 'My traffic suddenly dropped. Can you find out why?', a: 'Yes. We compare Search Console data before and after the drop and check for technical breaks — a deploy, robots.txt or noindex change, redirect or canonical errors — as well as content and algorithm causes.' },
    { q: 'How long until Google reflects the fixes?', a: 'Technical fixes are usually re-crawled and re-indexed within one to two weeks after you request validation. Ranking recovery depends on the cause and can take longer.' },
    { q: 'Do you need access to my Google Search Console?', a: 'It helps a great deal. Read-only access is enough for the diagnosis; if you want us to make changes to the site, we also need access to the code or CMS.' },
    { q: 'Do you fix the problems or just report them?', a: 'Both options are available. We are web developers as well as SEOs, so we can implement fixes directly, or hand your developer an exact list.' },
    { q: 'How much does it cost?', a: 'The health check is free. Fixes are quoted as a one-off project after the diagnosis, with a written scope and price before work starts.' },
    { q: 'How do I know whether my problem is technical or a content problem?', a: 'Technical problems show up as errors: redirects, canonicals, blocked pages or a sudden change on a specific date. Content problems show up as pages Google crawls but does not index, or slow decline over months. We check both against Search Console data.' },
    { q: 'Can SEO troubleshooting help after a website redesign or migration?', a: 'Yes. Redesigns often break redirects, canonicals and sitemaps, and rankings can drop within days. We compare the old and new URLs, repair the redirects and ask Google to re-check the affected pages.' },
    { q: 'What do I get at the end of an SEO troubleshooting project?', a: 'A written diagnosis in plain language, the fixes implemented or a task list for your developer, validation requests in Search Console and a short summary of what changed and what to watch.' },
    { q: 'Can you guarantee my rankings will recover?', a: 'No honest provider can guarantee rankings. We guarantee a clear diagnosis, verified fixes and honest reporting of the results.' },
  ],
  internalLinks: [
    { label: 'SEO Services for UK Small Businesses', href: '/seo-services-uk' },
    { label: 'SEO Services in Kuwait', href: '/seo-services-kuwait' },
    { label: 'Web Development Services', href: '/services/web-development' },
  ],
  whatsappText: 'Hi, I saw your SEO troubleshooting service and would like a free SEO health check for my site.',
};

export const dentalUk: Override = {
  breadcrumbLabel: 'AI Receptionist for UK Dental Clinics',
  intro: [
    'Devtimize’s AI receptionist answers every call to your UK dental practice — during the day when the front desk is busy with patients, and in the evenings and weekends when it is closed. It books appointments into your calendar, answers common questions about your services and passes urgent calls to the right person.',
  ],
  sections: [
    {
      heading: 'Why dental practices miss new patients by phone',
      paragraphs: [
        'Front-desk teams are busy checking patients in and out, handling payments and sorting insurance. New-patient calls often arrive at exactly those moments, or after hours when someone is in pain and searching for the nearest practice. A call that goes to voicemail is usually a patient lost to the next practice on Google.',
      ],
    },
    {
      heading: 'What the AI receptionist handles for a dental practice',
      bullets: [
        'New-patient enquiries and appointment booking directly into your calendar.',
        'Common questions about treatments, opening hours and location.',
        'Emergency triage — severe pain or swelling is escalated to your on-call dentist.',
        'Confirmation by SMS or email after every booking.',
        'A transcript and summary of every call for your team.',
      ],
    },
    {
      heading: 'How setup works',
      steps: [
        { title: 'Configure', text: 'We set it up with your treatments, opening hours, calendar rules and emergency policy.' },
        { title: 'Test', text: 'You listen to real test calls and we adjust the wording until it sounds like your practice.' },
        { title: 'Go live', text: 'It starts answering within about 48 hours, and every booking is confirmed by SMS or email so you can check it.' },
      ],
    },
    {
      heading: 'Pricing for UK dental practices',
      paragraphs: [
        'Systems typically range from ' + receptionistGbp.setup + ' one-off setup and ' + receptionistGbp.monthly + ' per month depending on call volume, number of locations and integrations (approximate conversions of our published USD range; exact quote on a call). Month-to-month, no lock-in.',
        'Practices also often need a better website to match: see [dental website design with online booking](/industries/dentist-websites) and our [web development for UK small businesses](/web-development-uk). Read the [AI receptionist overview](/ai-receptionist) or the [guide to AI receptionists for clinics](/blog/ai-receptionist-for-clinics-medical-practices).',
      ],
    },
  ],
};

export const dentalKuwait: Override = {
  breadcrumbLabel: 'AI Receptionist for Dental Clinics in Kuwait',
  intro: [
    'Devtimize’s AI receptionist answers every call to your dental clinic in Kuwait — in Arabic or English — in the evenings, on weekends and around Friday prayer hours when your front desk is closed. It books appointments directly into your calendar, answers common questions and escalates urgent cases to the right person.',
  ],
  sections: [
    {
      heading: 'Why Kuwait dental clinics miss patient calls',
      paragraphs: [
        'Patients in Kuwait City, Salmiya, Hawalli, Farwaniya, Jahra and Ahmadi often call outside normal reception hours or choose the first clinic that answers. A call that rings out is a booking for another clinic.',
      ],
    },
    {
      heading: 'What the AI receptionist handles',
      bullets: [
        'Calls in Arabic and English, so no caller is stuck with a language barrier.',
        'New-patient enquiries and appointment booking directly into your calendar.',
        'Common questions about treatments, hours and location.',
        'Urgent-case escalation to your mobile.',
        'SMS or email confirmation and a full call transcript.',
      ],
    },
    {
      heading: 'Pricing for Kuwait dental clinics',
      paragraphs: [
        'Systems typically range from about ' + receptionistKwd.setup + ' setup and ' + receptionistKwd.monthly + ' per month, depending on call volume, number of locations and integrations. These KWD figures are approximate conversions of our published USD range; you receive an exact quote on a call. Month-to-month, no lock-in.',
        'Clinics often pair the receptionist with a better website — see [website development in Kuwait](/web-development-kuwait) and [dental website design with online booking](/industries/dentist-websites) — and with [SEO services in Kuwait](/seo-services-kuwait) to attract new patients. Read the [AI receptionist overview](/ai-receptionist).',
      ],
    },
  ],
};

export const lawKuwait: Override = {
  metaTitle: 'AI Receptionist for Law Firms in Kuwait | Devtimize',
  metaDescription:
    'AI receptionist for law firms in Kuwait: answers every call in Arabic or English, triages urgent matters and books consultations 24/7. From $1,000 setup.',
  h1: 'AI Receptionist for Law Firms in Kuwait: Answer Every Client Call',
  answer:
    'An AI receptionist for a law firm in Kuwait answers every call in Arabic or English, asks the intake questions, flags urgent matters to your mobile and books consultations into your calendar, day and night. Setup typically costs $1,000 to $3,000 plus $250 to $1,200 a month, depending on call volume and integrations.',
  glance: [
    ['Who it is for', 'Law firms in Kuwait, from solo practitioners to multi-partner firms, that miss intake calls'],
    ['What is included', 'Answering in Arabic and English, intake questions, urgent-matter escalation, consultation booking, call transcripts and summaries'],
    ['Price', 'Typically $1,000 to $3,000 setup and $250 to $1,200 a month (about ' + receptionistKwd.setup + ' setup and ' + receptionistKwd.monthly + ' a month), month-to-month'],
    ['Timeline', 'Set up within about 48 hours of agreeing the scope'],
    ['How to start', 'Book a call on the contact page or on WhatsApp, or try the live demo first'],
  ],
  updated: '2026-12-16',
  breadcrumbLabel: 'Virtual Receptionist for Law Firms in Kuwait',
  intro: [
    'Devtimize’s virtual receptionist answers every call to your law firm in Kuwait — in Arabic or English — qualifies the enquiry, flags urgent matters and books initial consultations into your calendar, day or night.',
  ],
  sections: [
    {
      heading: 'What does an AI receptionist do for a Kuwait law firm?',
      paragraphs: [
        'It acts as your first point of contact when nobody at the firm can pick up. A caller reaches a natural-sounding voice that answers as your firm, in Arabic or English, finds out what the matter is and which practice area it belongs to, and records who is calling and how to reach them. The call ends with a booked consultation or a clear message, not a missed call.',
        'It does not give legal advice and it is not a substitute for your own conflict check. It is set up to capture the details your team needs to run its checks, and to pass sensitive or urgent matters to a person quickly.',
      ],
    },
    {
      heading: 'Who is it for?',
      bullets: [
        'Solo practitioners who cannot answer the phone during hearings or client meetings.',
        'Firms whose lines go quiet outside office hours, or on Fridays and public holidays.',
        'Firms that receive enquiries in both Arabic and English and want every caller treated the same.',
        'Multi-partner firms that want consistent intake across several lines.',
      ],
    },
    {
      heading: 'How the intake flow works for a law firm',
      steps: [
        { title: 'Answer as your firm', text: 'The call is answered with your firm’s name, in Arabic or English depending on the caller.' },
        { title: 'Understand the matter', text: 'It asks what the call is about and maps it to your practice areas.' },
        { title: 'Triage urgency', text: 'Urgent matters are escalated to your mobile immediately.' },
        { title: 'Capture details for your own checks', text: 'It records the caller’s name, contact details and other parties involved so your team can run its own conflict check. It does not give legal advice.' },
        { title: 'Book and summarise', text: 'It books a consultation into your calendar and sends you a transcript and summary.' },
      ],
    },
    {
      heading: 'Pricing for law firms in Kuwait',
      paragraphs: [
        'Systems typically range from about ' + receptionistKwd.setup + ' setup and ' + receptionistKwd.monthly + ' per month depending on call volume, lines and integrations (approximate conversions of our published USD range; exact quote on a call). Month-to-month, no lock-in.',
        'For the UK version of this service, including the comparison with human answering services, see the [virtual receptionist for lawyers (UK)](/ai-receptionist-law-firms-uk). Firms also use our [law firm website design](/industries/lawyer-websites), [website development in Kuwait](/web-development-kuwait) and [SEO services in Kuwait](/seo-services-kuwait). Listen to the [AI receptionist demo](/demo).',
      ],
    },
  ],
};

export const realEstateKuwait: Override = {
  breadcrumbLabel: 'AI Receptionist for Real Estate in Kuwait',
  intro: [
    'Devtimize’s AI receptionist answers every enquiry to your real estate agency in Kuwait — in Arabic or English — at any hour. It qualifies buyers, tenants and sellers, answers questions about listings and books viewings or callbacks directly into your calendar.',
  ],
  sections: [
    {
      heading: 'What it does for a real estate agency',
      bullets: [
        'Answers property enquiries in Arabic and English, including evenings and weekends.',
        'Qualifies the caller: buying, renting or selling, area, budget and timeline.',
        'Books viewings and callbacks into your calendar and confirms by SMS or email.',
        'Passes hot leads to your agents immediately.',
        'Records a transcript and summary of every call.',
      ],
    },
    {
      heading: 'Pricing for real estate agencies in Kuwait',
      paragraphs: [
        'Systems typically range from about ' + receptionistKwd.setup + ' setup and ' + receptionistKwd.monthly + ' per month depending on call volume, number of branches and integrations (approximate conversions of our published USD range; exact quote on a call). Month-to-month, no lock-in.',
        'Agencies also benefit from a fast listings website — see [real estate website design](/industries/real-estate-websites) and [website development in Kuwait](/web-development-kuwait) — and from [SEO services in Kuwait](/seo-services-kuwait) to attract buyers directly. Read the [AI receptionist overview](/ai-receptionist) or listen to the [demo](/demo).',
      ],
    },
  ],
};

export const aiAutomation: Override = {
  breadcrumbLabel: 'AI & Automation Services',
  intro: [
    'Devtimize builds custom AI chatbots, retrieval-augmented (RAG) assistants, trading bots and business automation. If your team repeats the same task every week — answering the same questions, copying data between systems, producing the same reports — we can usually automate it.',
  ],
  sections: [
    {
      heading: 'What we build',
      bullets: [
        '**AI chatbots and assistants** for websites and customer support, grounded in your own content. For phone calls, see [what an AI receptionist costs](/blog/how-much-does-an-ai-receptionist-cost).',
        '**RAG knowledge assistants** that answer from your documents. See our [Chatbot & RAG assistant project](/projects/chatbot-rag).',
        '**Trading and data bots** — see our [trading bot project](/projects/trading-bot).',
        '**Workflow automation** that connects your tools and removes manual data entry.',
        '**AI receptionist** — answers calls and books appointments. See the [AI receptionist](/ai-receptionist).',
      ],
    },
    {
      heading: 'How an automation project runs',
      steps: [
        { title: 'Map the process', text: 'We document the task as it is done today and find where the time goes.' },
        { title: 'Prototype', text: 'We build a working version quickly so you can test it on real data.' },
        { title: 'Integrate and harden', text: 'We connect it to your tools and add checks and fallbacks so it fails safely.' },
        { title: 'Launch and support', text: 'We deploy it, monitor it and adjust it as your process changes.' },
      ],
    },
    {
      heading: 'Where we work',
      paragraphs: [
        'We build AI and automation for clients in Kuwait, the UK and beyond. See the full [AI & Automation service](/services/ai-automation), or talk to us about your use case via the [contact page](/contact).',
      ],
    },
  ],
};

