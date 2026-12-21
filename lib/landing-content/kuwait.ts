import type { LandingPageData } from '@/lib/landing-pages-data';
import { receptionistKwd, webKwd, kwd, WEB_USD } from './pricing';

type Override = Partial<LandingPageData>;

/**
 * Long-form content for the Kuwait money pages. Merged over the base entries in
 * lib/landing-pages-data.ts. Only claims we can stand behind: no invented clients,
 * stats or reviews. Items needing real data carry a TODO(Shoaib) comment.
 */
export const seoKuwait: Override = {
  metaTitle: 'SEO Services in Kuwait: Arabic & English Local SEO',
  metaDescription:
    'SEO services in Kuwait: free audit, technical fixes, Arabic and English keywords, local SEO and content, with a written quote. See what is included and a case study.',
  answer:
    'SEO services in Kuwait fix what stops Google finding your site, then build Arabic and English pages and local signals so you show up for Kuwait searches. Devtimize starts with a free audit and a written quote. Websites start from about ' + kwd(WEB_USD.low) + '; ongoing SEO is a month-to-month retainer scoped after the audit.',
  glance: [
    ['Who it is for', 'Kuwait clinics, law firms, real estate agencies, restaurants and other local businesses that want to be found on Google'],
    ['What is included', 'Technical audit and fixes, Arabic and English keyword planning, on-page rewrites, schema, local SEO and Search Console reporting'],
    ['Price', 'Free audit first, then a written quote. Our simplest websites start from about ' + kwd(WEB_USD.low) + '. Ongoing SEO is a month-to-month retainer, scoped after the audit'],
    ['Timeline', 'Technical fixes are usually re-crawled within a few weeks; competitive rankings commonly take two to six months'],
    ['How to start', 'Book a call on the contact page or message us on WhatsApp for the free audit'],
  ],
  updated: '2026-12-22',
  breadcrumbLabel: 'SEO Services in Kuwait',
  ogTitle: 'SEO Services in Kuwait',
  ogSubtitle: 'SEO company for local growth — Arabic & English',
  kicker: 'SEO Company · Kuwait',
  h1: 'SEO Services in Kuwait That Get You Found on Google',
  subheading: 'Invisible on Google is a fixable problem.',
  intro: [
    'Devtimize is an SEO company that works with businesses across Kuwait — Kuwait City, Salmiya, Hawalli, Farwaniya, Jahra and Ahmadi — to fix the technical problems that keep their websites off page one, and to build the content and local signals that move them up.',
    'Most Kuwait business websites are not weak because of a lack of effort. They are weak because of fixable issues: a sitemap Google cannot read, duplicate versions of the same page, slow mobile loading, no structured data, and pages written for no particular search. We find those issues in a free audit and tell you plainly what is worth fixing first.',
  ],
  sections: [
    {
      heading: 'What our SEO services in Kuwait include',
      paragraphs: [
        'Every engagement starts with an audit and ends with measurable changes in Google Search Console — not a PDF of generic advice. Depending on what your site needs, the work covers:',
      ],
      bullets: [
        '**Technical SEO audit and fixes** — crawl and indexing problems, canonical and redirect errors, broken sitemaps, duplicate content, and Core Web Vitals (speed) on mobile.',
        '**Keyword research in Arabic and English** — what Kuwait customers actually type, including mixed-language searches and area names such as Salmiya or Hawalli.',
        '**On-page SEO** — titles, headings, meta descriptions and page copy matched to the search intent of each page.',
        '**Structured data (schema)** — Organization, LocalBusiness-style, Service, FAQ and breadcrumb markup so Google understands what you offer and where.',
        '**Local SEO** — consistent business details across directories, review strategy, and location pages for the areas you serve.',
        '**Content that earns rankings** — service pages and articles that answer real customer questions, written to be genuinely useful rather than keyword-stuffed.',
        '**Reporting you can read** — clicks, impressions, average position and indexed pages from Google Search Console, in plain language.',
      ],
    },
    {
      heading: 'Why most Kuwait business websites do not rank',
      paragraphs: [
        'When we audit sites, the same handful of problems appear again and again. None of them need a bigger advertising budget — they need someone to look at how the site is actually built.',
      ],
      bullets: [
        '**Google is split across duplicate URLs.** The same page can exist with and without www, with and without a trailing slash, or on http and https. Each version competes with the others and ranking signals are diluted.',
        '**The sitemap is missing, broken or lists the wrong addresses.** Google then discovers pages slowly, or never.',
        '**Pages are too thin.** A service page with a hundred words and no detail gives Google no reason to rank it above a competitor with a real explanation.',
        '**Headings contain no keywords.** A clever headline is fine, but the page still has to say plainly what it is about.',
        '**Slow mobile pages.** Most Kuwait searches happen on phones; heavy images and scripts push visitors away before the page loads.',
        '**No structured data and few internal links,** so Google cannot tell which pages matter most.',
      ],
    },
    {
      heading: 'Our SEO process, step by step',
      steps: [
        { title: 'Free audit', text: 'We review your site, Search Console data and competitors, and send a short list of what is holding you back, ordered by impact.' },
        { title: 'Technical fixes first', text: 'Canonicals, redirects, sitemap, indexing and speed are corrected before anything else, because content cannot rank on a site Google cannot crawl cleanly.' },
        { title: 'Keyword and page plan', text: 'We map each important service or area to one page and one primary keyword, in Arabic and English where it matters, so your pages stop competing with each other.' },
        { title: 'On-page and content upgrades', text: 'Titles, headings, copy, schema and internal links are rewritten or added. Thin pages are expanded into pages worth ranking.' },
        { title: 'Local signals', text: 'We tidy your business listings and reviews and add location content for the areas you serve.' },
        { title: 'Measure and iterate', text: 'We track indexed pages, impressions, clicks and positions in Search Console and adjust. Rankings take weeks to months to move; indexing improvements show much sooner.' },
      ],
    },
    {
      heading: 'SEO in Arabic and English',
      paragraphs: [
        'Kuwait is a bilingual market, and customers search in both languages — sometimes in the same query. We plan keywords for both, decide which pages need an Arabic version and which do not, and build Arabic pages properly (right-to-left layout, correct language tags, translated rather than machine-pasted copy) instead of bolting on a translation widget. If a page does not have a real Arabic version, we do not pretend it does.',
        'If you also need a new or faster site, see our [website development in Kuwait](/web-development-kuwait) service — SEO is much easier when it is built in from the start.',
      ],
    },
    {
      heading: 'Which kind of SEO does your Kuwait business need?',
      paragraphs: ['The right option depends on where your site is today. None of these figures are quotes; we give those in writing after the free audit.'],
      table: {
        headers: ['', 'One-off audit and fix', 'Monthly retainer', 'New website with SEO built in'],
        rows: [
          ['Best for', 'A site with clear technical faults', 'Competing for many services or areas, in Arabic and English', 'Sites too slow or rigid to optimise'],
          ['What changes', 'Canonicals, sitemap, indexing, titles, schema', 'New pages, content, reviews and reporting each month', 'Structure, speed and Arabic pages from day one'],
          ['How long', 'Weeks to fix; rankings take months', 'Two to six months to see competitive gains', 'Launch, then rankings build'],
          ['How it is priced with us', 'Quoted after the free audit', 'Month-to-month, quoted after the audit', 'From about ' + kwd(WEB_USD.low) + ', quoted in writing'],
        ],
      },
    },
    {
      heading: 'Industries we work with in Kuwait',
      paragraphs: [
        'SEO works differently for a clinic than for a law firm or a property agency. We tailor the keywords, page types and local signals to the business:',
      ],
      bullets: [
        'Dental and medical clinics — see [dental website design with booking](/industries/dentist-websites) and the [AI receptionist for dental clinics in Kuwait](/ai-receptionist-dental-clinics-kuwait).',
        'Law firms — see the [virtual receptionist for law firms in Kuwait](/ai-receptionist-law-firms-kuwait) and [law firm website design](/industries/lawyer-websites).',
        'Real estate agencies — see the [AI receptionist for real estate in Kuwait](/ai-receptionist-real-estate-kuwait) and [real estate website design](/industries/real-estate-websites).',
        'Restaurants, trades and service businesses — see [restaurant websites](/industries/restaurant-websites) and our other [industry pages](/services).',
      ],
    },
    {
      heading: 'SEO pricing in Kuwait',
      paragraphs: [
        'We do not publish a fixed SEO price, because the right price depends on what is actually broken. A site with a handful of technical errors is a small, one-off project; a competitive market with many pages to build is an ongoing retainer. The free audit tells you which one you are.',
        'What drives the quote: the size of the site, how many technical issues there are, how competitive your keywords are, and whether you need Arabic pages. A one-off fix is a project you pay for once; retainers are month-to-month. For reference, our simplest web projects start from about ' + kwd(WEB_USD.low) + ', and you always get a written scope and price before work begins.',
      ],
    },
    {
      heading: 'Why Devtimize',
      bullets: [
        '**Proof on a real site.** We took Parker Electrical Solutions from invisible to page 1 for core local searches within about two months — read the [full SEO case study](/blog/parker-electrical-solutions-seo-case-study).',
        '**We build as well as optimise.** Technical SEO problems usually live in the code. Because we develop websites ourselves, we fix the cause, not just report it. See our [web development services](/services/web-development).',
        '**Honest expectations.** No one can guarantee a number one ranking. We promise clear diagnosis, fixes you can verify in Search Console, and straight answers.',
        '**Direct access.** You deal with the founder, by WhatsApp or email, and get a reply within 24 hours.',
        '**Troubleshooting when something breaks.** If your traffic dropped or pages disappeared from Google, see our [SEO troubleshooting service](/seo-troubleshooting).',
      ],
    },
  ],
  valueStack: [
    'Free SEO audit and prioritised fix list',
    'Technical fixes: canonicals, redirects, sitemap, indexing',
    'Arabic and English keyword planning',
    'Page rewrites, schema and internal linking',
    'Local SEO for Kuwait City, Salmiya, Hawalli, Farwaniya, Jahra and Ahmadi',
    'Plain-language Search Console reporting',
  ],
  investmentHeadline: 'Free audit first, then a fixed quote',
  investmentNote:
    'SEO is priced after the audit because it depends on what is broken and how competitive your market is. Book a call for a free audit and an exact quote.',
  faqs: [
    { q: 'How much do SEO services in Kuwait cost?', a: 'It depends on the size of your site and what is wrong with it. A one-off technical fix is a small project; ongoing SEO is a monthly retainer. We do the audit for free, then send a written scope and price. For context, our simplest web projects start from about ' + kwd(WEB_USD.low) + '.' },
    { q: 'What does local SEO include for a clinic, law firm or agency in Kuwait?', a: 'Pages for each service and area you cover, consistent business details, a tuned Google Business Profile, structured data and a review routine, in Arabic and English where it pays off. See our [AI receptionist for dental clinics in Kuwait](/ai-receptionist-dental-clinics-kuwait) and [law firm website design](/industries/lawyer-websites) pages for sector detail.' },
    { q: 'How will I know the SEO is working?', a: 'We report indexed pages, impressions, clicks and average position from Google Search Console in plain language, so you can check the numbers yourself.' },
    { q: 'How long does SEO take to work in Kuwait?', a: 'Technical fixes are usually re-crawled and re-indexed within a few weeks. Ranking improvements for competitive keywords commonly take two to six months, and longer in crowded markets. Anyone promising page-one results in days is not being honest.' },
    { q: 'Do you do Arabic SEO?', a: 'Yes. We research keywords in Arabic and English, and where an Arabic page is worth having we build it properly with right-to-left layout and translated copy. We will tell you honestly which pages need it.' },
    { q: 'Is SEO better than Google Ads for my business?', a: 'They do different jobs. Ads bring traffic immediately but stop when you stop paying; SEO takes longer but compounds. Many Kuwait businesses use ads for quick leads while SEO builds in the background. We can advise on the mix after seeing your site.' },
    { q: 'Can you guarantee a first-page ranking?', a: 'No, and no honest SEO provider can. We guarantee the work — a clear diagnosis, verified fixes and regular reporting — and we show the results in Search Console. Our Parker Electrical Solutions case study shows what is achievable.' },
    { q: 'Do I need a new website to do SEO?', a: 'Not always. Many sites can be fixed in place. If the site is slow, built on a rigid template or cannot be edited, a rebuild may be cheaper than patching — we will tell you which applies. See [website development in Kuwait](/web-development-kuwait).' },
    { q: 'My traffic dropped or pages vanished from Google. Can you help?', a: 'Yes — that is what our [SEO troubleshooting service](/seo-troubleshooting) is for: indexing problems, redirect and canonical errors, penalties and Search Console warnings.' },
  ],
  whatsappText: 'Hi, I saw your SEO services in Kuwait page and would like a free SEO audit.',
};

export const webKuwait: Override = {
  metaTitle: 'Website Development in Kuwait — Fast, Bilingual Sites',
  metaDescription:
    'Website development in Kuwait: fast, mobile-first, Arabic and English sites built to generate enquiries. Custom code, built-in SEO. Get a free quote.',
  breadcrumbLabel: 'Website Development in Kuwait',
  ogTitle: 'Website Development in Kuwait',
  ogSubtitle: 'Fast, bilingual, built to generate leads',
  kicker: 'Web Development · Kuwait',
  h1: 'Website Development in Kuwait for Businesses That Want Leads',
  subheading: 'A slow website costs you customers before they call.',
  intro: [
    'Devtimize builds custom websites, web portals and online stores for businesses in Kuwait — from clinics in Salmiya and agencies in Kuwait City to shops in Hawalli, Farwaniya, Jahra and Ahmadi. Every site is built to load fast on a phone, to be found on Google, and to turn visitors into calls, WhatsApp messages and bookings.',
    'We write the code ourselves rather than dropping your content into a generic template. That means no unnecessary bloat, clean structure for search engines, and a site that can grow with your business — new pages, new languages, bookings, payments and automation.',
  ],
  sections: [
    {
      heading: 'What is included in our website development in Kuwait',
      bullets: [
        '**Custom design and development** with Next.js, React, Laravel, Flask or .NET Core, chosen for what your project actually needs.',
        '**Mobile-first, fast pages** — optimised images, clean code and Core Web Vitals checks, because most Kuwait visitors arrive on a phone.',
        '**Arabic and English support** — bilingual content with right-to-left layouts where required, built properly rather than machine-translated.',
        '**Built-in SEO** — sitemap, canonical URLs, structured data, clean headings and internal links from day one. See our [SEO services in Kuwait](/seo-services-kuwait).',
        '**Lead capture** — contact forms, WhatsApp click-to-chat buttons and optional online booking, so visitors can reach you the way they prefer.',
        '**Optional AI chatbot or receptionist** — answer questions on the site and capture leads around the clock. See the [AI receptionist](/ai-receptionist).',
        '**E-commerce and portals** when you need to sell online or give customers a login area.',
        '**Hosting, launch and handover** on modern infrastructure, plus optional monthly [maintenance and support](/services/maintenance).',
      ],
    },
    {
      heading: 'Our website development process',
      steps: [
        { title: 'Discovery call', text: 'We learn what your business sells, who your customers are and what a good enquiry looks like. You get a recommendation and a scope on the call or shortly after.' },
        { title: 'Structure and content plan', text: 'We decide the pages, the keywords each one targets and the languages you need, so the site is planned for search before any design is drawn.' },
        { title: 'Design', text: 'Clean, on-brand layouts built around your logo, colours and photography — not a recycled template.' },
        { title: 'Build and review', text: 'We build in stages and share working pages, so you can give feedback early and avoid a surprise at the end.' },
        { title: 'Test and launch', text: 'Speed, mobile, forms, redirects and Search Console are checked before and after launch, and the sitemap is submitted to Google.' },
        { title: 'Support', text: 'After launch we fix issues and make updates. Ongoing support is available monthly if you want it.' },
      ],
    },
    {
      heading: 'Website pricing in Kuwait (approximate, in KWD)',
      paragraphs: [
        'Prices depend on scope. As a guide, our web projects range from about ' + webKwd + ', with a simple brochure-style site at the lower end and a larger portal, bilingual site or e-commerce platform at the upper end. These KWD figures are converted from our published USD range and are confirmed in your written quote.',
      ],
      table: {
        headers: ['Project type', 'What it usually includes', 'Typical range'],
        rows: [
          ['Simple business website', 'A handful of pages, contact form, WhatsApp button, basic SEO', `from about ${kwd(WEB_USD.low)}`],
          ['Bilingual (Arabic + English) site', 'Right-to-left layouts, translated pages, language switcher', 'Scoped on the call'],
          ['E-commerce store', 'Catalogue, cart, payments, order management', 'Scoped on the call'],
          ['Portal or dashboard', 'Customer logins, data views, admin tools', `up to about ${kwd(WEB_USD.high)}`],
        ],
      },
    },
    {
      heading: 'Why businesses in Kuwait choose Devtimize',
      bullets: [
        '**Bilingual-ready builds** — Arabic and English sites with proper right-to-left support.',
        '**SEO built into the code** — the same team that builds the site fixes the technical issues that stop sites ranking. Our [Parker Electrical Solutions case study](/blog/parker-electrical-solutions-seo-case-study) shows the result.',
        '**WhatsApp and AI-ready** — click-to-chat on every page, and an optional [AI receptionist](/ai-receptionist) that answers calls and books appointments, including in Arabic.',
        '**Speed** — lightweight, mobile-first pages instead of heavy templates.',
        '**One accountable person** — you work directly with the founder and get a reply within 24 hours.',
      ],
    },
    {
      heading: 'Industries we build for in Kuwait',
      bullets: [
        'Clinics and dentists — [dental website design with booking](/industries/dentist-websites) and the [AI receptionist for dental clinics in Kuwait](/ai-receptionist-dental-clinics-kuwait).',
        'Law firms — [law firm websites](/industries/lawyer-websites) and a [virtual receptionist for law firms in Kuwait](/ai-receptionist-law-firms-kuwait).',
        'Real estate — [real estate websites](/industries/real-estate-websites) and the [AI receptionist for real estate in Kuwait](/ai-receptionist-real-estate-kuwait).',
        'Restaurants and cafés — [restaurant websites](/industries/restaurant-websites), such as our [restaurant website project](/projects/restaurant-site).',
      ],
    },
    {
      heading: 'Websites we have built',
      paragraphs: [
        'See the work behind the claims: the [restaurant website project](/projects/restaurant-site), the [e-commerce platform](/projects/ecommerce-platform), and the [Parker Electrical Solutions website](/projects/parker-electrical-solutions), which now ranks on page 1 for its core local searches. Browse the full [project portfolio](/projects).',
      ],
    },
  ],
  valueStack: [
    'Custom, mobile-first design and development',
    'Arabic and English support with right-to-left layouts',
    'SEO-ready architecture: sitemap, canonicals, schema',
    'WhatsApp click-to-chat and lead forms',
    'Optional AI chatbot or AI receptionist',
    'Launch checks and optional monthly support',
  ],
  investmentHeadline: webKwd,
  investmentNote:
    'Approximate, depending on scope — converted from our published USD range. Book a call for your exact quote in KWD.',
  faqs: [
    { q: 'How much does website development cost in Kuwait?', a: 'Our projects range from about ' + webKwd + ' depending on scope. A simple business website sits at the lower end; a bilingual site, online store or customer portal costs more. You get a written scope and price before any work starts.' },
    { q: 'How long does it take to build a website?', a: 'A simple site is usually delivered in one to three weeks. Larger portals, bilingual builds and e-commerce platforms take longer depending on scope — we give a timeline with the quote.' },
    { q: 'Can you build my website in Arabic and English?', a: 'Yes. We build bilingual sites with right-to-left layouts, translated pages and a language switcher, and plan the SEO for both languages.' },
    { q: 'Will my website show up on Google?', a: 'We build with search in mind — clean structure, fast pages, sitemap, schema and the right headings — and we submit the site to Google at launch. Rankings depend on competition and take time; see our [SEO services in Kuwait](/seo-services-kuwait) if you want active help.' },
    { q: 'Can customers contact me on WhatsApp from the site?', a: 'Yes. We add WhatsApp click-to-chat buttons with a pre-filled message, alongside call and form options.' },
    { q: 'Do you build online stores and booking systems?', a: 'Yes. We build e-commerce stores with payments and order management, and booking or appointment flows. Specific payment gateways and integrations are confirmed on the discovery call.' },
    { q: 'What happens after the website launches?', a: 'We fix issues and handle updates. If you want a regular arrangement, monthly [maintenance and support](/services/maintenance) is available.' },
    { q: 'Do I own the website and the code?', a: 'Ownership, hosting and handover details are agreed in writing in the project scope before any work starts, so there are no surprises.' },
  ],
  whatsappText: 'Hi, I saw your website development in Kuwait page and would like a quote.',
};

// Exported so the AI-receptionist Kuwait pages can reuse the same KWD wording.
export { receptionistKwd };
