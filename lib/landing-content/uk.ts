import type { LandingPageData } from '@/lib/landing-pages-data';
import { gbp, webGbp, WEB_USD } from './pricing';

type Override = Partial<LandingPageData>;

export const seoUk: Override = {
  metaTitle: 'SEO Services for UK Small Businesses: What You Get',
  metaDescription:
    'SEO services for UK small businesses: free audit, technical fixes, local SEO and content, with a written quote. See what is included and a UK case study.',
  answer:
    'SEO for a UK small business means fixing what stops Google finding your site, then building local pages and reviews so you show up in your area. We start with a free audit and send a written quote. A website with local SEO and Google Business Profile setup starts from $1,500, about ' + gbp(1500) + '.',
  glance: [
    ['Who it is for', 'UK electricians, plumbers, roofers, dental practices, law firms, restaurants and other local service businesses'],
    ['What is included', 'Technical audit and fixes, local SEO and town pages, on-page rewrites, schema, internal linking and Search Console reporting'],
    ['Price', 'Free audit first, then a written quote. A website with local SEO and Google Business Profile setup (the Growth Package) starts from $1,500, about ' + gbp(1500) + '. Ongoing SEO is a month-to-month retainer, scoped after the audit'],
    ['Timeline', 'Technical fixes are usually re-crawled within a few weeks; competitive rankings commonly take two to six months'],
    ['How to start', 'Book a call on the contact page or message us on WhatsApp for the free audit'],
  ],
  updated: '2026-12-28',
  breadcrumbLabel: 'SEO Services for UK Small Businesses',
  ogTitle: 'SEO Services for UK Small Businesses',
  ogSubtitle: 'Technical SEO, local SEO and content that ranks',
  kicker: 'SEO · United Kingdom',
  h1: 'SEO Services for UK Small Businesses: What You Get and What It Costs',
  subheading: 'Invisible on Google is a fixable problem.',
  painParagraph: 'When someone in your town searches for an electrician, a dentist or a solicitor, Google shows a map and a short list of local firms. If your site cannot be crawled properly or has no page for that service and town, you are not on it.',
  whatItFixesHeading: 'What we fix for UK businesses',
  whatItFixes: 'The faults that stop a British local business showing for searches such as “electrician Southend”: redirects and indexing problems first, then a page for each service and town you really cover.',
  socialProofCaseStudy: 'Parker Electrical Solutions is a NICEIC-approved electrician serving Essex and London. Between May and July 2026 they reached page 1 for several core local searches.',
  hideBlocks: ['costOfInaction', 'comparison'],
  intro: [
    'Devtimize provides SEO services for UK small businesses that win work locally: electricians, plumbers, roofers, dental practices, law firms and restaurants. Our UK proof is an electrical contractor in Essex, so this page shows what we did for them and how it applies to you.',
  ],
  sections: [
    {
      heading: 'Proof from a UK business: Parker Electrical Solutions',
      paragraphs: [
        'Parker Electrical Solutions, a NICEIC-approved electrician serving Essex and London, came to us with a basic, largely templated website that had very little visibility for searches such as “electrician Essex” or their service towns.',
        'Between May and July 2026 they reached page 1 for “commercial electrician Essex”, “electrical services Essex”, “electrical solutions Southend” and “electrician Southend”. “EV charger installation Essex” and “electrician Grays” moved on to page 2. We checked positions with incognito searches and monitored performance in Search Console. The work is ongoing, and one result is not a promise of yours.',
        'Read the [full SEO case study](/blog/parker-electrical-solutions-seo-case-study) or see the [Parker Electrical Solutions project](/projects/parker-electrical-solutions).',
      ],
    },
    {
      heading: 'What we did for them, and what it means for your business',
      steps: [
        { title: 'Technical faults first', text: 'Their broken redirects, weak internal linking and indexing problems were quietly holding the site back. We look for the same faults on yours in the free audit.' },
        { title: 'One page, one search', text: 'Similar pages were competing with each other. We give each service a single page, so a plumber’s boiler page and bathroom page stop fighting over the same term.' },
        { title: 'Pages for real towns', text: 'We built pages for the towns and services Parker actually covers. For you that might be a catchment around Chelmsford, Leeds or a few postcode districts, never places you do not serve.' },
        { title: 'Answers buyers can quote', text: 'Content was structured to answer the questions buyers ask, in a form that search engines and AI assistants can read.' },
      ],
    },
    {
      heading: 'What matters in UK local search',
      bullets: [
        '**Your Google Business Profile.** For “near me” searches it is often seen before your website, so categories, service areas, photos and reviews need attention.',
        '**Consistent details.** Your trading name, address and phone number should match across Google, Yell, Checkatrade or whichever directories your customers use.',
        '**Trade accreditations.** If you hold NICEIC, Gas Safe or a similar registration, say so plainly on the pages where customers decide.',
        '**Regulated wording.** Dental practices and law firms have advertising rules to follow, so claims on those pages need your compliance lead’s approval.',
        '**British spelling and search terms.** People search for “emergency electrician”, “boiler repair” and “solicitor”, not the American equivalents.',
      ],
    },
    {
      heading: 'SEO pricing for UK small businesses',
      paragraphs: [
        'A website with local SEO and Google Business Profile setup, our Growth Package, starts from $1,500, about ' + gbp(1500) + '. Fixing an existing site is quoted after a free audit, because a few technical errors and a campaign across many towns are very different jobs.',
        'Pound figures are conversions of our published US dollar prices, and your written quote confirms the amount before any work starts. Ongoing SEO is month-to-month.',
      ],
    },
    {
      heading: 'Which option fits your business?',
      table: {
        headers: ['Your situation', 'What we would suggest', 'How it is priced'],
        rows: [
          ['A sole trader with a simple site and time to spare', 'Do the basics yourself using our guides', 'Free'],
          ['A site that exists but barely shows on Google', 'A free audit, then a one-off fix', 'Quoted after the audit'],
          ['A firm covering several towns or services', 'Monthly work on pages, reviews and reporting', 'Month-to-month, quoted after the audit'],
          ['A slow or rigid site you cannot edit', 'A rebuild with local SEO built in', 'Growth Package from $1,500, about ' + gbp(1500)],
        ],
      },
    },
    {
      heading: 'Sectors we work with in the UK',
      bullets: [
        'Trades: see [electrician SEO](/electrician/seo), [plumber websites](/industries/plumber-websites), [roofing websites](/industries/roofing-websites) and [HVAC websites](/industries/hvac-websites).',
        'Dental practices: see [dental website design with online booking](/industries/dentist-websites).',
        'Law firms: see [law firm websites](/industries/lawyer-websites) and the [virtual receptionist for UK law firms](/ai-receptionist-law-firms-uk).',
        'Restaurants: see [restaurant websites](/industries/restaurant-websites).',
      ],
    },
    {
      heading: 'Need a new website, or has something broken?',
      paragraphs: [
        'If your site is too slow to optimise, see [web development for UK small businesses](/web-development-uk). If traffic has dropped or pages have vanished from Google, our [SEO troubleshooting service](/seo-troubleshooting) finds the cause.',
      ],
    },
  ],
  valueStack: [
    'A free audit of your site and Search Console data',
    'Redirect, indexing and internal-link repairs',
    'A page for each service and town you cover',
    'Google Business Profile guidance and a review routine',
    'Schema, titles and copy written in British English',
    'Reports on clicks, impressions and positions',
  ],
  riskReversal: 'No long tie-in: the fix is a one-off, and any retainer is month-to-month.',
  investmentHeadline: 'Free audit first, then a fixed quote',
  investmentNote:
    'SEO is priced after the audit because it depends on what is broken and how competitive your market is. Book a call for a free audit and an exact quote.',
  faqs: [
    { q: 'How much does SEO cost for a UK small business?', a: 'Our Growth Package, a website with local SEO and Google Business Profile setup, starts from $1,500, about ' + gbp(1500) + '. A fix to an existing site is quoted in writing after a free audit.' },
    { q: 'Can you show a UK result?', a: 'Yes. Parker Electrical Solutions, an electrician in Essex, reached page 1 for several local searches between May and July 2026. The [case study](/blog/parker-electrical-solutions-seo-case-study) sets out what we changed.' },
    { q: 'Do I need a new website to rank on Google?', a: 'Not always. A site that is quick and editable can usually be fixed where it is. If it is too rigid for that, a rebuild is often cheaper than working around it.' },
    { q: 'How long before a local business sees movement?', a: 'Technical fixes are often re-crawled within a few weeks. Competitive town and service searches commonly take two to six months, and longer in large cities.' },
    { q: 'Can you guarantee a number one ranking?', a: 'No. Nobody controls Google’s results. We can show you what we changed and what has moved.' },
    { q: 'I only cover a few towns. Is SEO still worth it?', a: 'Often more so. A tight area gives you fewer pages to build and clearer searches to aim at, and we only write pages for places you really serve.' },
    { q: 'Do you work with businesses in other countries?', a: 'Yes, including [businesses in Kuwait](/seo-services-kuwait) and the United States.' },
  ],
  whatsappText: 'Hi, I saw your SEO services for UK small businesses page and would like a free SEO audit.',
};

export const webUk: Override = {
  metaTitle: 'Web Development Agency for UK Small Businesses',
  metaDescription:
    'Web development for UK small businesses: fast, mobile-first websites, portals and online stores with SEO built in. Custom code, clear pricing. Free quote.',
  breadcrumbLabel: 'Web Development for UK Small Businesses',
  ogTitle: 'Web Development for UK Small Businesses',
  ogSubtitle: 'Fast, custom websites with SEO built in',
  kicker: 'Web Development · United Kingdom',
  h1: 'Web Development for UK Small Businesses',
  subheading: 'A slow website costs you customers before they call.',
  intro: [
    'Devtimize is a web development agency that builds custom websites, web apps and online stores for UK small businesses. Every site is mobile-first, fast, and structured so Google can find and rank it — because a beautiful site that nobody finds does not pay for itself.',
    'We write the code ourselves instead of reskinning a template, so your site stays light, secure and easy to extend. Whether you are a trade business that needs enquiries, a clinic that needs online booking, or a company that needs a customer portal, you work directly with the person building it.',
  ],
  sections: [
    {
      heading: 'What our web development service includes',
      bullets: [
        '**Custom design and build** using Next.js, React, Laravel, Flask or .NET Core — whichever fits the job.',
        '**Mobile-first performance** with optimised images and Core Web Vitals checks.',
        '**SEO built in** — sitemap, canonical URLs, structured data and clean headings from day one. See our [SEO services for UK small businesses](/seo-services-uk).',
        '**Lead capture** — contact forms, click-to-call and WhatsApp buttons, plus optional online booking.',
        '**Online stores and portals** for selling online or giving customers a login area.',
        '**Optional AI features** — a website chatbot or an [AI receptionist](/ai-receptionist) that answers calls and books appointments.',
        '**Hosting, launch and handover,** with optional monthly [maintenance and support](/services/maintenance).',
      ],
    },
    {
      heading: 'Web development pricing for UK small businesses',
      paragraphs: [
        'Prices depend on scope. As a guide, our web projects run from about ' + webGbp + ': a straightforward business website at the lower end, a larger portal or e-commerce platform at the upper end. These figures are converted from our published USD range, and you receive an exact written quote before any work begins.',
      ],
      table: {
        headers: ['Project type', 'What it usually includes', 'Typical range'],
        rows: [
          ['Business website', 'Several pages, contact form, click-to-call, basic SEO', `from about ${gbp(WEB_USD.low)}`],
          ['Local-service site with town pages', 'Service and area pages, schema, internal linking', 'Scoped on the call'],
          ['Online store', 'Catalogue, cart, payments, order management', 'Scoped on the call'],
          ['Portal or dashboard', 'Customer logins, data views, admin tools', `up to about ${gbp(WEB_USD.high)}`],
        ],
      },
    },
    {
      heading: 'Our process',
      steps: [
        { title: 'Discovery call', text: 'We learn how your business gets customers today, what an ideal enquiry looks like and what is not working on the current site.' },
        { title: 'Site structure and content plan', text: 'We plan the pages and the keyword each will target before any design starts.' },
        { title: 'Design and build', text: 'Clean, on-brand design, built in stages with working pages shared for feedback.' },
        { title: 'Test and launch', text: 'Speed, mobile layout, forms, redirects and Search Console are checked; the sitemap is submitted to Google.' },
        { title: 'Support', text: 'We fix issues and make updates after launch; ongoing support is available monthly if you want it.' },
      ],
    },
    {
      heading: 'Websites we have built for UK businesses',
      paragraphs: [
        'See the work: [Parker Electrical Solutions](/projects/parker-electrical-solutions) (Essex, now on page 1 for its core local searches), [Starlit Electrical Birmingham](/projects/starlit-electrical-birmingham), [Fix UK Electricians](/projects/fix-uk-electricians) and [Electrical Instincts Harlow](/projects/electrical-instincts-harlow). Browse the full [project portfolio](/projects) or read how we [took a site from invisible to page 1](/blog/parker-electrical-solutions-seo-case-study).',
      ],
    },
    {
      heading: 'Industries we build for',
      bullets: [
        'Trades — [plumber websites](/industries/plumber-websites), [roofing websites](/industries/roofing-websites) and [HVAC websites](/industries/hvac-websites).',
        'Dental practices — [dental website design with online booking](/industries/dentist-websites).',
        'Law firms — [law firm websites](/industries/lawyer-websites) and the [virtual receptionist for UK law firms](/ai-receptionist-law-firms-uk).',
        'Restaurants — [restaurant websites that take bookings](/industries/restaurant-websites).',
      ],
    },
    {
      heading: 'Why UK small businesses choose Devtimize',
      bullets: [
        '**Custom code, not a template** — lighter, faster and easier to grow.',
        '**SEO from the first line of code** — the same team that builds the site fixes the technical problems that stop sites ranking.',
        '**Direct access to the founder** — replies within 24 hours by email or WhatsApp.',
        '**Clear pricing** — you know the scope and price before you commit.',
        '**Also available in Kuwait** — see [website development in Kuwait](/web-development-kuwait).',
      ],
    },
  ],
  valueStack: [
    'Custom, mobile-first design and development',
    'SEO-ready architecture: sitemap, canonicals, schema',
    'Contact forms, click-to-call and WhatsApp buttons',
    'Optional online booking or e-commerce',
    'Optional AI chatbot or AI receptionist',
    'Launch checks and optional monthly support',
  ],
  investmentHeadline: webGbp,
  investmentNote:
    'Approximate, depending on scope — converted from our published USD range. Book a call for your exact quote in GBP.',
  faqs: [
    { q: 'How much does a website cost for a UK small business?', a: 'Our web projects run from about ' + webGbp + ' depending on scope. A straightforward business website sits at the lower end; online stores, portals and bespoke features cost more. You receive an exact written quote before work begins.' },
    { q: 'How long does it take to build a website?', a: 'A simple site is usually delivered in one to three weeks. Larger portals and e-commerce platforms take longer depending on scope.' },
    { q: 'Will my new website rank on Google?', a: 'We build with search in mind and submit the site to Google at launch, but rankings depend on competition and take time. For active help see our [SEO services for UK small businesses](/seo-services-uk).' },
    { q: 'Can you redesign my existing website without losing my rankings?', a: 'Yes. We map old URLs to new ones with permanent redirects and keep the content that already performs, so a rebuild improves rather than resets your search visibility.' },
    { q: 'Do you build online booking and e-commerce?', a: 'Yes — booking flows and online stores with payments. Specific integrations and payment providers are confirmed on the discovery call.' },
    { q: 'What happens if I need changes after launch?', a: 'Our [maintenance and support](/services/maintenance) service covers updates, bug fixes and new features, with monthly plans available.' },
    { q: 'Can you build the site around my existing branding?', a: 'Yes. We build around your logo, colours and tone rather than forcing a generic template.' },
  ],
  whatsappText: 'Hi, I saw your web development for UK small businesses page and would like a quote.',
};

const LAW_TABLE = {
  headers: ['', 'AI receptionist', 'Human answering service', 'Voicemail'],
  rows: [
    ['Typical monthly cost', 'About £200 to £950 ($250 to $1,200), plus a one-off setup of about £800 to £2,350 ($1,000 to $3,000). Approximate; exact quote on a call', 'Usually per minute or per call, so the bill rises with call volume — get written quotes', 'Free'],
    ['Hours covered', '24/7, including evenings, weekends and bank holidays', 'Depends on the plan; out-of-hours cover often costs more', '24/7, but nobody answers'],
    ['Intake quality', 'Asks the same structured questions every time and records a transcript of each call', 'Depends on the agent and the script; may not know your practice areas', 'An unstructured message, if the caller leaves one'],
    ['Booking a consultation', 'Books directly into your calendar and sends a confirmation', 'Usually takes a message for you to follow up', 'No'],
    ['Handles several calls at once', 'Yes', 'Limited by staffing', 'Yes, but no live answer'],
    ['GDPR and confidentiality', 'You remain the data controller; agree disclosure, retention and access settings and a data processing agreement', 'Third-party staff handle client details; a data processing agreement is still needed', 'Messages sit on your phone provider’s systems with limited controls'],
  ],
};

export const lawFirmsUk: Override = {
  metaTitle: 'AI Answering Service & Virtual Receptionist for UK Law Firms',
  metaDescription:
    'An AI virtual receptionist for UK solicitors. Answers calls 24/7, takes intake details, flags urgent matters and books consultations. See pricing and a live demo.',
  breadcrumbLabel: 'Virtual Receptionist for Lawyers (UK)',
  ogTitle: 'Virtual Receptionist for Lawyers',
  ogSubtitle: 'UK law firms — answer every call, 24/7',
  kicker: 'Virtual Receptionist · Law Firms · UK',
  h1: 'AI Answering Service and Virtual Receptionist for UK Law Firms',
  heroDemoLink: true,
  // The comparison table and the pricing section already cover both of these on this page.
  hideBlocks: ['costOfInaction', 'comparison'],
  subheading: 'A missed call is a client calling the next law firm.',
  answer:
    'An AI receptionist for a UK law firm is a virtual receptionist for lawyers that answers every call in a natural voice, asks the intake questions, flags urgent matters and books consultations into your calendar, 24/7. Setup typically costs about £800 to £2,350 ($1,000 to $3,000), then £200 to £950 ($250 to $1,200) a month.',
  glance: [
    ['Who it is for', 'Solo practitioners and multi-partner UK law firms that miss intake calls while in meetings or out of hours'],
    ['What is included', 'Natural-voice call answering, intake questions, urgent-matter escalation, consultation booking, a transcript and summary of every call'],
    ['Price', 'Setup about £800 to £2,350 ($1,000 to $3,000); monthly about £200 to £950 ($250 to $1,200). Depends on call volume, lines and integrations'],
    ['Timeline', 'Set up within about 48 hours of agreeing the scope'],
    ['How to start', 'Book a call on the contact page or on WhatsApp, or try the live demo first'],
  ],
  updated: '2026-12-23',
  intro: [
    'Devtimize provides an AI virtual receptionist for lawyers and UK law firms. It answers every inbound call in a natural voice, asks the right intake questions, flags urgent matters for immediate attention and books initial consultations straight into your calendar — including evenings, weekends and while you are in court or with another client.',
    'A prospective client who reaches voicemail rarely leaves a message; they call the next firm on the list. This service is built so that does not happen. It works for solo practitioners and multi-partner firms alike.',
  ],
  sections: [
    {
      heading: 'What is a virtual receptionist for lawyers?',
      paragraphs: [
        'A virtual receptionist for lawyers is a service that answers your firm’s calls without a person sitting at your front desk. Traditionally that meant an outsourced human answering service that took messages. A modern virtual receptionist uses AI to hold a real conversation: it greets the caller as your firm, finds out what the matter is about, collects contact details, checks how urgent it is, and books a consultation.',
        'The difference from voicemail is that the caller gets a live answer, and the difference from a basic message-taking service is that the call ends with a booked appointment and a written summary for your team rather than a note to chase. It does not give legal advice — it is configured to capture the enquiry and hand it to you.',
      ],
    },
    {
      heading: 'AI answering service or live virtual receptionist: which suits your firm?',
      paragraphs: [
        'It depends mostly on who rings you and what they need in the first two minutes. An AI answering service suits firms whose missed calls are largely new enquiries, out-of-hours calls and overflow, where the job is to answer at once, take the details and arrange a consultation.',
        'A live human receptionist or answering service is the better choice when many callers are distressed, for example after an arrest, a bereavement or a family breakdown, when conversations are complex or wander, or when your clients expect to speak to a person. A person can judge tone, reassure and use discretion in a way an automated assistant should not be relied on to do.',
        'Some firms use both: their own staff or a human service for sensitive work in office hours, and AI for overflow, evenings and weekends, with urgent calls passed straight to a solicitor. If you are unsure, listen to the [demo](/demo) and imagine your most difficult caller on the line.',
      ],
    },
    {
      heading: 'AI receptionist vs human answering service vs voicemail',
      paragraphs: ['How the three options compare for a UK law firm:'],
      table: LAW_TABLE,
    },
    {
      heading: 'How legal call intake works',
      paragraphs: ['Every call follows the same structured flow, tailored to your firm’s practice areas:'],
      steps: [
        { title: 'Greet as your firm', text: 'The call is answered with your firm’s name. You can choose to have it state that the caller is speaking to an automated assistant.' },
        { title: 'Identify the matter', text: 'It asks what the call is about and maps it to your practice areas — for example family, conveyancing, employment, wills and probate, or criminal defence.' },
        { title: 'Triage urgency', text: 'Time-critical situations (for example an arrest, a court deadline or an imminent hearing) are escalated to your mobile or on-call solicitor immediately rather than waiting in a queue.' },
        { title: 'Collect conflict-check details', text: 'It records the caller’s full name, contact details and the names of other parties involved, so your team can run its own conflict check before accepting instructions. The receptionist does not run the check itself.' },
        { title: 'Book a consultation', text: 'It offers appointment slots from your calendar, books the consultation and sends a confirmation by SMS or email.' },
        { title: 'Hand over a summary', text: 'You receive a transcript and summary of every call, so nobody has to ask the caller to repeat themselves.' },
      ],
    },
    {
      heading: 'Confidentiality, SRA and GDPR considerations',
      paragraphs: [
        'Law firms carry a duty of confidentiality to clients and prospective clients, and calls routinely contain sensitive information. Before using any call-handling service, firms should consider the following. This is general information, not legal advice — check the position with your firm’s COLP, compliance officer or data protection lead.',
      ],
      bullets: [
        '**Confidentiality.** SRA-regulated firms must keep client affairs confidential. A receptionist service should only collect what is needed to progress the enquiry, and callers should not be pushed to give detailed case facts on a first call.',
        '**You remain the data controller.** Under UK GDPR your firm decides why and how caller data is used. Put a data processing agreement in place with any provider that handles it.',
        '**Transparency.** Tell callers how their data is used and, if calls are recorded or transcribed, say so — typically in the greeting and in your privacy notice.',
        '**Data minimisation and retention.** Agree what is stored, for how long, who can access it and how it is deleted.',
        '**No legal advice by the receptionist.** The assistant is configured to capture enquiries, not to advise, which keeps professional responsibility with your solicitors.',
      ],
    },
    {
      heading: 'What it costs',
      paragraphs: [
        'Setup is about £800 to £2,350 ($1,000 to $3,000) and the monthly fee is about £200 to £950 ($250 to $1,200), depending on call volume, number of lines or locations and integrations. The pound figures are approximate conversions of our published US dollar range, and we give you an exact written quote on a call. It is month-to-month with no long-term lock-in.',
        'For perspective, a single new client engagement is often worth thousands of pounds; missing even one or two intake calls a month can cost more than the service.',
      ],
    },
    {
      heading: 'Who it is for',
      bullets: [
        'Solo solicitors and small firms who cannot staff a front desk all day.',
        'Firms that miss calls while in court, in meetings or at client appointments.',
        'Practices that want evening and weekend enquiries captured instead of lost.',
        'Larger firms that want overflow cover when reception is busy.',
      ],
    },
    {
      heading: 'See it in action',
      paragraphs: [
        'Listen to a real call on our [AI receptionist demo](/demo), read the [AI receptionist overview](/ai-receptionist), or see the [complete 2026 guide to AI receptionists for small business](/blog/ai-receptionist-for-small-business-2026-guide). If your firm also needs a better website, see our [law firm website design](/industries/lawyer-websites) service. Practising in Kuwait? See the [virtual receptionist for law firms in Kuwait](/ai-receptionist-law-firms-kuwait).',
      ],
    },
  ],
  comparisonTable: LAW_TABLE,
  valueStack: [
    '24/7 intake answering, including nights, weekends and bank holidays',
    'Structured intake questions tailored to your practice areas',
    'Urgent-matter escalation to your mobile',
    'Consultation booking directly into your calendar',
    'Full call transcripts and summaries for every enquiry',
    'Confidential message handling for sensitive calls',
  ],
  investmentHeadline: 'Setup about £800 to £2,350 · £200 to £950 a month',
  investmentNote:
    'In US dollars: $1,000 to $3,000 setup and $250 to $1,200 a month. Pound figures are approximate and depend on call volume, lines and integrations. Book a call for your exact quote.',
  faqs: [
    { q: 'What is a virtual receptionist for lawyers?', a: 'A service that answers your firm’s calls without a person at the front desk. Ours uses AI to hold a natural conversation, collect intake details, triage urgency and book consultations into your calendar, then sends you a transcript and summary.' },
    { q: 'Does the AI give legal advice?', a: 'No. It is configured to capture the enquiry and pass it to your team, not to advise. Professional responsibility stays with your solicitors.' },
    { q: 'Is it suitable for a UK law firm regulated by the SRA?', a: 'It can be used alongside your existing compliance arrangements, but you should check the position with your COLP or compliance officer. Key points are confidentiality, UK GDPR (you remain data controller, with a data processing agreement) and telling callers how their information is used.' },
    { q: 'Can it handle urgent matters?', a: 'Yes. Urgent calls — for example an arrest or an imminent hearing — are escalated to your mobile or on-call solicitor immediately rather than waiting in a queue.' },
    { q: 'Does it do conflict checks?', a: 'It collects the names and details your team needs to run a conflict check, but it does not run the check itself. Your firm decides whether to accept instructions.' },
    { q: 'How is it different from an answering service?', a: 'A human answering service typically takes a message and bills per minute or per call. This answers instantly, asks structured intake questions, books the consultation directly and costs a predictable monthly amount.' },
    { q: 'Can I cancel anytime?', a: 'Yes — it is month-to-month with no long-term lock-in.' },
    { q: 'Does it work for solo practitioners as well as larger firms?', a: 'Yes. The same system scales from a solo practice to a multi-partner firm.' },
  ],
  whatsappText: 'Hi, I saw your virtual receptionist for lawyers page and would like to talk about it for our firm.',
};
