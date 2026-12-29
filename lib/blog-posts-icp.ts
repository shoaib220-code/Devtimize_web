import type { BlogPost } from './blog-data';
import { glance, table } from './blog-html';

/* Small HTML helpers so every post uses the same typography classes as the rest of the blog. */
const lead = (t: string) => `<p class="text-xl text-text-secondary mb-12 leading-relaxed">${t}</p>`;
const h2 = (t: string) => `<h2 class="font-display text-3xl font-bold text-text-primary mt-16 mb-6">${t}</h2>`;
const p = (t: string) => `<p class="text-text-secondary mb-8 leading-relaxed">${t}</p>`;
const ul = (items: string[]) => `<ul class="list-disc pl-6 text-text-secondary mb-8 space-y-3 leading-relaxed">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const ol = (items: string[]) => `<ol class="list-decimal pl-6 text-text-secondary mb-8 space-y-3 leading-relaxed">${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
const cta = (title: string, text: string, href: string, label: string) =>
  `<div class="bg-acid-cyan/5 border border-acid-cyan/20 p-8 rounded-2xl my-16"><h3 class="font-display text-2xl font-bold text-text-primary mb-4">${title}</h3><p class="text-text-secondary mb-6 leading-relaxed">${text}</p><a href="${href}" class="inline-flex items-center gap-2 text-acid-cyan font-mono text-sm uppercase tracking-widest hover:gap-4 transition-all">${label} →</a></div>`;
const a = (href: string, t: string) => `<a href="${href}" class="text-acid-cyan underline underline-offset-4">${t}</a>`;

const AUTHOR = 'Shoaib Liaqat';

const posts: BlogPost[] = [
  {
    id: '15',
    slug: 'how-much-does-an-ai-receptionist-cost',
    title: 'How Much Does an AI Receptionist Cost in 2026?',
    seoTitle: 'AI Receptionist Cost in 2026: Real Pricing Explained',
    excerpt: 'What an AI receptionist really costs for a small business: setup, monthly fees, what drives the price, and how to judge it against a missed-call loss.',
    metaDescription: 'AI receptionist pricing for small businesses in 2026: typical setup and monthly costs, what changes the price, hidden fees to avoid, and how to work out payback.',
    content: [
      lead('If you run a clinic, a trade business or a restaurant, you have probably seen AI receptionist prices from a few dollars a month to several thousand. Here is what actually sits behind those numbers, so you can compare like with like.'),
      h2('The short answer'),
      p(`For a small business, a properly configured AI receptionist that answers calls, handles real questions and books into your calendar typically costs <strong>$1,000–$3,000 to set up and $250–$1,200 a month</strong> to run, depending on call volume, languages and integrations. That is the range we quote for our own ${a('/ai-receptionist', 'AI receptionist')}. Cheaper tools exist; the difference is usually in setup quality and what happens when a caller goes off-script.`),
      h2('What you are actually paying for'),
      ul([
        '<strong>Setup and configuration.</strong> Loading your services, prices, opening hours, booking rules and the way you want urgent calls handled. This is where most of the quality comes from.',
        '<strong>Call handling.</strong> Voice, speech recognition and the AI model all cost money per minute of conversation. Busy phone lines cost more than quiet ones.',
        '<strong>Integrations.</strong> A calendar is the baseline. Linking a CRM, practice-management software or a ticketing tool adds scope.',
        '<strong>Languages.</strong> Handling English and Arabic callers (important in Kuwait) takes more testing than one language.',
        '<strong>Monitoring and changes.</strong> Someone should read call transcripts in the first weeks and fix the answers that are wrong.',
      ]),
      h2('Why the cheap options often disappoint'),
      p('Self-serve tools at the low end are generic. They answer with a script, struggle with your specific services and rarely book into a real calendar rules set. For a dental practice, a callback message that says “someone will get back to you” is not much better than voicemail. Cost is only half the story: what matters is the share of calls that end in a booking.'),
      h2('Costs to ask about before you sign'),
      ul([
        'Is there a per-minute or per-call overage on top of the monthly fee?',
        'Who writes and updates the knowledge about your business, and is it included?',
        'Can you export call recordings and transcripts, and where are they stored?',
        'What happens to urgent calls (a burst pipe, a patient in pain)? Can it transfer to a human?',
        'Is there a long contract, or can you cancel monthly?',
      ]),
      h2('How to judge whether it pays for itself'),
      p('Take the calls you currently miss, multiply by the share that would have become customers, and multiply by what a customer is worth. Use the same arithmetic as in our guide to ' + a('/blog/how-much-revenue-does-a-missed-call-cost', 'what a missed call costs') + '. If a monthly fee is smaller than the value of two or three recovered jobs, the maths is easy. If you rarely miss calls, an AI receptionist is probably not your first priority and a better website or Google profile may return more.'),
      h2('Where to start'),
      p(`Most businesses begin with after-hours and overflow calls rather than replacing the front desk. That keeps the risk low and shows quickly how many bookings were being lost. You can hear a demo on our ${a('/demo', 'demo page')}, or see sector-specific setups for ${a('/ai-receptionist-dental-clinics-uk', 'UK dental clinics')} and ${a('/ai-receptionist-dental-clinics-kuwait', 'Kuwait dental clinics')}.`),
      p(`For pound figures and an intake walk-through aimed at solicitors, see ${a('/ai-receptionist-law-firms-uk', 'AI call answering for UK law firms')}.`),
      p(`Price is only part of the choice. See how an ${a('/blog/ai-receptionist-vs-answering-service-vs-hiring', 'AI receptionist compares with an answering service and hiring someone')}.`),
      cta('Want an exact quote for your business?', 'Tell us your call volume, hours and booking system and we will price it honestly, including what you do not need.', '/contact', 'Get a quote'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-12-08',
    updated: '2026-12-28',
    category: 'AI Receptionist',
    readTime: '6 min read',
  },
  {
    id: '16',
    slug: 'ai-receptionist-vs-answering-service-vs-hiring',
    title: 'AI Receptionist vs Answering Service vs Hiring a Receptionist',
    seoTitle: 'AI Receptionist vs Answering Service vs Hiring Staff',
    excerpt: 'A straight comparison of the three ways to cover your phones: cost model, strengths, weak spots and which business each one suits.',
    metaDescription: 'Compare an AI receptionist, a live answering service and an in-house receptionist for a small business: cost, coverage, booking ability and when each makes sense.',
    content: [
      lead('There are three realistic ways to stop missing calls: hire someone, outsource to a live answering service, or use an AI receptionist. They solve different problems, and the right answer is often a mix.'),
      h2('Side by side'),
      ul([
        '<strong>In-house receptionist:</strong> best for complex, in-person front-desk work. Fixed salary, covers working hours only, sick days and lunch breaks leave gaps.',
        '<strong>Live answering service:</strong> real people answering for many businesses. Usually priced per minute or per call; good at taking messages, limited at booking and at knowing your services in depth.',
        '<strong>AI receptionist:</strong> answers every call at any hour, books into your calendar and answers service questions from the information you give it. Priced as setup plus a monthly fee; weaker on emotional or highly unusual calls.',
      ]),
      h2('Coverage is the real difference'),
      p('A receptionist works perhaps 40 hours a week. Your phone can ring 168 hours a week. For a trade business that means emergency callouts at night; for a clinic it means patients searching in the evening when they finally have time. Only the answering service and the AI cover those hours, and only the AI does it without a per-call bill that rises as you grow.'),
      h2('What each handles badly'),
      ul([
        '<strong>Receptionist:</strong> overflow when two calls come in at once, and all out-of-hours calls.',
        '<strong>Answering service:</strong> anything beyond taking a message, because the agent is not trained on your prices, rules and diary.',
        '<strong>AI receptionist:</strong> a distressed caller or a request nobody planned for. Good setups transfer to a human or take a callback with the right urgency flag.',
      ]),
      h2('Which suits which business'),
      ul([
        '<strong>Clinics and dental practices:</strong> a human at the desk for patients in the room, an AI for calls during appointments and after hours.',
        '<strong>Electricians, plumbers and HVAC:</strong> the owner is on a ladder when the phone rings; an AI that triages and books is usually the biggest win. See our guide for ' + a('/blog/ai-receptionist-for-hvac-companies', 'HVAC companies') + '.',
        '<strong>Restaurants and salons:</strong> reservations and appointments are repetitive; AI handles the routine and staff handle the guests.',
        '<strong>Law firms and consultancies:</strong> intake needs careful wording and confidentiality checks. Start with after-hours capture.',
      ]),
      h2('A sensible way to decide'),
      ol([
        'Count how many calls you miss in a normal week, including after hours.',
        'Work out what an average new customer is worth to you.',
        'Price each option against that number, not against the cheapest line item.',
        'Start with the option that closes the biggest gap with the least change to your day.',
      ]),
      p(`For most small businesses that is an AI receptionist for after-hours and overflow, with staff focused on the people in front of them. Read ${a('/blog/how-much-does-an-ai-receptionist-cost', 'what an AI receptionist costs')} for the numbers.`),
      p(`Solicitors weighing the same choice can compare the options on our page about a ${a('/ai-receptionist-law-firms-uk', 'virtual receptionist for law firms')}.`),
      cta('Not sure which fits?', 'Tell us how your phones work today and we will say honestly whether an AI receptionist, a service or a hire makes sense.', '/contact', 'Talk to us'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-12-05',
    updated: '2026-12-23',
    category: 'AI Receptionist',
    readTime: '5 min read',
  },
  {
    id: '17',
    slug: 'how-much-revenue-does-a-missed-call-cost',
    title: 'How Much Revenue Does a Missed Call Cost Your Business?',
    seoTitle: 'What a Missed Call Costs a Local Business (Formula)',
    excerpt: 'A simple formula to put a number on your missed calls, with a worked example for a dental clinic, an electrician and a salon.',
    metaDescription: 'Calculate what missed calls cost your local business with a simple formula and worked examples for clinics, trades and salons. Then see how to close the gap.',
    content: [
      lead('Most owners know they miss some calls. Very few know what those calls are worth. The calculation is simple enough to do on the back of an envelope, and the answer usually changes priorities.'),
      h2('The formula'),
      p('<strong>Monthly cost of missed calls = missed calls × share that would have booked × value of a customer.</strong>'),
      ul([
        '<strong>Missed calls:</strong> count calls that went to voicemail or rang out in a typical week from your phone log or provider, then multiply by four.',
        '<strong>Share that would have booked:</strong> for new-enquiry calls this is often between a quarter and a half. Use your own booking rate on answered calls if you know it.',
        '<strong>Value of a customer:</strong> average first job or appointment, or lifetime value if people return.',
      ]),
      h2('Worked examples (illustrative numbers)'),
      p('These are example figures to show the method, not benchmarks. Swap in your own.'),
      ul([
        '<strong>Dental practice:</strong> 20 missed new-patient calls a month, 30% would have booked, a new patient is worth $600 in first-year treatment. 20 × 0.30 × $600 = <strong>$3,600 a month</strong>.',
        '<strong>Electrician:</strong> 15 missed calls a month, 40% would have booked, average job $350. 15 × 0.40 × $350 = <strong>$2,100 a month</strong>.',
        '<strong>Salon:</strong> 30 missed calls a month, 35% would have booked, average visit $60 with regular return. 30 × 0.35 × $60 = <strong>$630 a month</strong> on one visit, far more if they return.',
      ]),
      p('Prefer to plug in your own numbers? Use the ' + a('/missed-call-cost-calculator', 'missed call cost calculator') + '.'),
      h2('Why the real figure is usually higher'),
      p('A caller who reaches voicemail rarely leaves a message; they ring the next business in the search results. You lose the job and the future jobs, and you never see the loss because nothing appears in your records.'),
      h2('Where missed calls actually happen'),
      ul([
        'Lunch breaks and the first and last hour of the day.',
        'While staff are with a patient or customer, or the owner is on a job.',
        'Evenings and weekends, when people have time to book.',
        'Peaks after an advert, a Google Business Profile boost or a seasonal spike.',
      ]),
      h2('Ways to close the gap'),
      ol([
        'Make sure calls from your Google profile and website reach someone: see our ' + a('/blog/google-business-profile-checklist-local-business', 'Google Business Profile checklist') + '.',
        'Cover after-hours and overflow with an ' + a('/ai-receptionist', 'AI receptionist') + ' that books straight into your calendar.',
        'Send an instant text or WhatsApp reply to every missed call so the caller does not go elsewhere.',
        'Review your missed calls weekly. The pattern tells you when you need cover.',
      ]),
      p('You can also run your own figures through the calculator on our AI receptionist page, which uses the same arithmetic.'),
      p(`Heating and cooling firms feel this most in peak season; see ${a('/hvac', 'how we help HVAC contractors')}.`),
      cta('See your number', 'Try the missed-call calculator, then hear how an AI receptionist would have handled those calls.', '/ai-receptionist', 'Open the calculator'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-12-01',
    updated: '2026-12-23',
    category: 'AI Receptionist',
    readTime: '5 min read',
  },
  {
    id: '18',
    slug: 'local-seo-for-electricians',
    title: 'Local SEO for Electricians: What Actually Moves You Up the Map',
    seoTitle: 'Local SEO for Electricians: 9 Steps That Work (2026)',
    excerpt: 'A practical local SEO plan for electricians and other trades, based on the work behind our Parker Electrical Solutions page-1 results.',
    metaDescription: 'Local SEO for electricians in 2026: Google Business Profile, service and town pages, reviews and tracking. Practical steps from a real trade project.',
    content: [
      lead('Electricians win work when they appear for “electrician near me” and “emergency electrician [town]”. Google decides that with three ideas: relevance, distance and prominence. Here is how to influence each of them.'),
      p(`This guide is for doing the work yourself. If you would rather have it done, see how we handle ${a('/electrician/seo', 'SEO for electricians')}.`),
      h2('1. Fix the Google Business Profile first'),
      p(`For most trades this is the biggest lever. Pick the right primary category, add every service you really offer, set accurate hours and service areas, and upload real photos of real jobs. The full list is in our ${a('/blog/google-business-profile-checklist-local-business', 'Google Business Profile checklist')}.`),
      p('For example, a firm that mostly fits EV chargers and replaces consumer units might choose “Electrician” as its primary category, list those two jobs as services with a short description of each, set the postcode districts it really travels to, and add a photo of a finished board from a recent job.'),
      h2('2. Build a page for each core service'),
      p('“Electrical services” on one page cannot rank for everything. Create separate pages for the jobs people search for: EV charger installation, consumer unit upgrades, rewires, EICR reports, emergency callouts and commercial work. Each page needs plain language, the areas you cover, prices or price guides where you can, and one clear way to call.'),
      p('For example, an EV charger page could say which chargers you fit, what a typical home installation involves, what you need to know about the customer’s fuse board and parking, how long the visit takes and which towns you cover, with a photo of your own work and a call button.'),
      h2('3. Add genuine town pages'),
      p('If you cover several towns, a page per town helps, but only if it is useful. Mention local landmarks, typical jobs, real projects and local regulations rather than swapping the town name in a template. Thin duplicate pages can hurt more than they help.'),
      p('For example, a page for one town might describe the kind of housing you work on there, such as older terraces needing rewires, show a job you completed nearby with the customer’s permission, and link to the services people in that town ask you for. If you cannot write anything specific about a town, leave the page out.'),
      h2('4. Earn reviews and reply to all of them'),
      p('Prominence includes reviews. Ask every happy customer the same day, with a direct link. Reply to each review, good or bad, in a professional tone and mention the job type naturally.'),
      p('For example, after finishing a fuse board replacement, text the customer your review link that afternoon. When the review arrives, reply with something like: “Thanks, glad the new consumer unit is in and everything is labelled. Call us if you need anything else.”'),
      h2('5. Keep your name, address and phone consistent'),
      p('Use the same business name, address and number across your website, Google profile and the main directories. Inconsistent details create doubt for search engines and customers.'),
      p('For example, if your Google profile says “Ltd” with a mobile number, your website drops the “Ltd” and an old directory still shows a landline you no longer answer, pick one version and correct the other listings to match it.'),
      h2('6. Make the site fast and easy to call from a phone'),
      p('Most “electrician near me” searches happen on a phone. A tap-to-call button, a short quote form and a page that loads quickly matter more than a clever design.'),
      p(`For example, open your own site on your phone using mobile data. Can you call with one tap without scrolling? Can you send a job request by giving only your name, number and problem? We cover what a trade site needs on our ${a('/electrician/website-design', 'electrician website design')} page.`),
      p(`A fast page does not help if nobody picks up. If calls arrive while you are on a ladder or in a loft, an ${a('/electrician/ai-receptionist', 'AI receptionist for electricians')} can answer, take the caller’s details and book the visit. New to the idea? Read ${a('/blog/what-is-an-ai-receptionist', 'what an AI receptionist is')}.`),
      h2('7. Fix technical problems that hold pages back'),
      p('Broken redirects, duplicate pages competing for the same search, and weak internal linking quietly hold rankings down. These were among the first things we corrected on Parker Electrical Solutions.'),
      p('For example, search Google for your own main service and town. If a different page of yours appears on different days, two pages are probably competing. Choose one, move the useful content onto it, redirect the other and point your internal links at the one you kept.'),
      h2('8. Write for AI answers as well as blue links'),
      p('People increasingly ask assistants “who is a good electrician in Basildon”. Clear, factual pages that answer buyer questions directly are the ones that get quoted. Keep claims specific and verifiable.'),
      p('For example, add a short question and answer to your EICR page: “How often does a rented home need an EICR?” Answer it in the first two sentences, using the current rules for your part of the UK, then give the detail underneath.'),
      h2('9. Track what matters'),
      p('Set up Google Search Console and call tracking. Watch calls, quote requests and map views rather than only traffic, and check rankings in a private window so your own history does not skew them.'),
      p('For example, once a month note your impressions and clicks from Search Console for searches that include your towns, plus how many calls and quote requests came in. Compare month with month, and ask new callers how they found you.'),
      h2('What we did for Parker Electrical Solutions'),
      p('Parker Electrical Solutions, a NICEIC-approved electrician serving Essex and London, came to us with a basic, largely templated website that had very little visibility for its target local searches. The work had three parts:'),
      ul([
        '<strong>Technical SEO fixes:</strong> corrected broken redirects, resolved pages competing for the same search, fixed internal linking and cleaned up indexing issues.',
        '<strong>Town and service pages:</strong> built dedicated local pages for the towns and services the business actually covers.',
        '<strong>Answer-focused content:</strong> structured it to answer buyer questions directly, so search engines and AI answer engines can read and cite it.',
      ]),
      p('Between May and July 2026 they reached page 1 for “commercial electrician Essex”, “electrical services Essex”, “electrical solutions Southend” and “electrician Southend”. “EV charger installation Essex” and “electrician Grays” moved onto page 2. Rankings were checked by hand in private windows and monitored in Search Console. This is one business’s result, not a promise of yours, and the work is ongoing.'),
      '<!-- SCREENSHOT: Search Console performance for Parker Electrical Solutions, May to July 2026 -->',
      '<!-- SCREENSHOT: Search Console queries and average position for the terms above -->',
      h2('What this looks like in practice'),
      p(`Our ${a('/blog/parker-electrical-solutions-seo-case-study', 'Parker Electrical Solutions case study')} shows the full story. See also the ${a('/projects/parker-electrical-solutions', 'project page')}.`),
      p(`To see how we do this as a service, read about ${a('/electrician/seo', 'our electrician SEO work')}, or start at the ${a('/electrician', 'marketing overview for electrical contractors')}.`),
      cta('Want a local SEO plan for your trade business?', 'We will review your site and Google profile and tell you where the biggest gains are, with no jargon.', '/electrician/seo', 'See our SEO services'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-11-26',
    updated: '2026-12-29',
    category: 'Local SEO',
    readTime: '8 min read',
  },
  {
    id: '19',
    slug: 'google-business-profile-checklist-local-business',
    title: 'Google Business Profile Checklist for Local Businesses (2026)',
    seoTitle: 'Google Business Profile Checklist: 12 Fixes for 2026',
    excerpt: 'A 12-point checklist to optimise your Google Business Profile so more local customers find you, call you and book.',
    metaDescription: 'A practical 2026 Google Business Profile checklist for clinics, trades, salons and restaurants: categories, services, photos, reviews, hours and tracking.',
    content: [
      lead('A complete Google Business Profile is verified, uses the right primary category, lists every service, shows accurate hours and real photos, collects and answers reviews, and matches your website exactly. The 12 fixes below take about an hour, cost nothing, and are one of the cheapest ways to get more calls and bookings.'),
      glance([
        ['Who it is for', 'Clinics, trades, salons, restaurants and other businesses customers find on Google Maps'],
        ['Time needed', 'About an hour to work through, then a few minutes a week for reviews, photos and posts'],
        ['Cost', 'Free to do yourself. Profile optimization is part of our Growth Package, from $1,500 with the website and local SEO'],
        ['Where to start', 'Primary category, services and hours, then reviews'],
      ]),
      h2('The checklist'),
      ol([
        '<strong>Claim and verify the profile</strong> so you control the information.',
        '<strong>Choose the right primary category.</strong> It is the strongest signal of what you do. Add secondary categories only if they are true.',
        '<strong>Use your real business name.</strong> Adding keywords to the name breaks Google’s guidelines and risks suspension.',
        '<strong>Add every service</strong> you offer, with a short plain description and prices where possible.',
        '<strong>Set accurate hours</strong>, including holiday hours. A wrong closing time costs you customers and reviews.',
        '<strong>Define your service area</strong> if you travel to customers, using the towns you really cover.',
        '<strong>Add a booking or appointment link</strong> that goes straight to a working page.',
        '<strong>Upload real photos</strong> of the team, premises, work and results, and add more regularly.',
        '<strong>Ask for reviews</strong> from every happy customer using your direct review link, and reply to every one.',
        '<strong>Post updates</strong> such as offers, news or new services so the profile shows recent activity.',
        '<strong>Match your website:</strong> same name, address, phone and services as on the profile.',
        '<strong>Track the result:</strong> watch calls, direction requests and website clicks in the profile insights, and tag the website link so you can see it in analytics.',
      ]),
      h2('Mistakes we see all the time'),
      ul([
        'A call-tracking number that replaces the main number everywhere, which confuses consistency.',
        'Categories that include services you do not provide.',
        'Reviews left unanswered for months.',
        'A website link pointing to a slow or outdated page.',
      ]),
      h2('How we apply this checklist on real builds'),
      p(`We use this list when we build local-service sites. On the Harlow electrician site the Google reviews are shown on the page, next to two ways to call (see ${a('/projects/electrical-instincts-harlow', 'Electrical Instincts')}). On the Birmingham electrician site a review carousel leads the page (see ${a('/projects/starlit-electrical-birmingham', 'Starlit Electrical')}). For our UK search case study, the profile, site and structured data were kept consistent (see ${a('/blog/parker-electrical-solutions-seo-case-study', 'Parker Electrical Solutions')}, a UK result).`),
      p(`For US home-service businesses the same checklist sits inside the Growth Package, together with the website and local SEO. See ${a('/home-service-marketing', 'how we work with home-service businesses')} and the ${a('/blog/how-do-handymen-get-more-calls-from-google-maps', 'Google Maps guide for handymen')}.`),
      h2('Make the calls count'),
      p(`A better profile brings more calls, and more calls are only worth it if somebody answers. If you miss them at lunch or in the evening, read ${a('/blog/how-much-revenue-does-a-missed-call-cost', 'what a missed call costs')}.`),
      h2('Where the profile ends and the website begins'),
      p(`The profile gets you in the results; the website converts. Make sure the page behind the link answers the question the customer had, loads fast and makes calling or booking one tap. For sector examples see our ${a('/industries/dentist-websites', 'dental')}, ${a('/industries/hvac-websites', 'HVAC')} and ${a('/industries/restaurant-websites', 'restaurant')} website pages.`),
      p(`Trade-specific versions of this work are described for ${a('/handyman/seo', 'handyman SEO and Google Maps')} and for ${a('/electrician/seo', 'electricians who want to rank locally')}.`),
      cta('Want us to audit your profile and site?', 'We will check your Google profile, website and local rankings and send you a short list of fixes in priority order.', '/seo-services-uk', 'Request an audit'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-11-20',
    updated: '2026-12-23',
    category: 'Local SEO',
    readTime: '5 min read',
  },
  {
    id: '20',
    slug: 'how-much-does-a-small-business-website-cost',
    title: 'How Much Does a Small Business Website Cost in 2026?',
    seoTitle: 'Small Business Website Cost in 2026 (UK & US Guide)',
    excerpt: 'Realistic website prices for local service businesses in the UK and US: brochure sites, booking sites and custom builds, plus what drives cost up.',
    metaDescription: 'What a small business website costs in 2026: simple brochure sites, sites with booking and SEO, and custom builds. Typical UK and US prices and what changes them.',
    content: [
      lead('A small business website typically costs from about $1,000 for a simple brochure site, $1,000 to $3,000 with local SEO and a booking or enquiry flow, and $1,500 to $5,000 or more for a portal, dashboard or online store. Quotes for the same site differ by up to ten times because they usually cover different things.'),
      glance([
        ['Who it is for', 'Owners comparing quotes for a local-service, clinic, restaurant or shop website'],
        ['Our prices', 'Websites from $1,000. The Growth Package (website, Google Business Profile and local SEO) from $1,500. Maintenance from $100 a month'],
        ['Timeline', 'Agreed in the written quote before work starts'],
        ['How to start', 'Tell us what you do and where; we send a written quote'],
      ]),
      h2('Typical price bands'),
      ul([
        '<strong>Simple brochure website (from $1,000):</strong> a handful of pages, contact details and a form, built on a template or lightweight custom build.',
        '<strong>Service business site with local SEO and booking ($1,000–$3,000):</strong> a page for each service and area, fast loading, call and quote buttons, tracking, and a booking or enquiry flow.',
        '<strong>Custom portal, dashboard or e-commerce ($1,500–$5,000+):</strong> logins, payments, integrations or bespoke features.',
      ]),
      p('Those are the ranges we see for projects we deliver at Devtimize. Agency and freelancer prices in London or New York are often higher for the same scope, and DIY site builders are cheaper up front but cost your time.'),
      h2('What actually drives the price'),
      ul([
        '<strong>Number and type of pages.</strong> A page per service and per town is more work than a five-page site, and it is what wins local searches.',
        '<strong>Content.</strong> Who writes the copy and takes photos? Original content costs more and performs better.',
        '<strong>Booking and integrations.</strong> Calendar sync, payments, CRM or WhatsApp links add scope.',
        '<strong>Languages.</strong> An Arabic and English site with right-to-left layouts takes more design and testing.',
        '<strong>SEO foundations.</strong> Structured data, redirects, speed and clean URLs are invisible but decide whether you are found.',
      ]),
      h2('Ongoing costs to expect'),
      ul([
        'Domain and hosting, typically modest per year.',
        'Maintenance and security updates if you do not want to handle them.',
        'Optional: SEO work, new pages and a Google Business Profile refresh.',
      ]),
      h2('How to compare quotes'),
      ol([
        'Ask what pages are included and who writes the content.',
        'Ask whether the site will be fast on a phone and show you the speed score.',
        'Ask whether SEO basics are included or extra.',
        'Check who owns the site, the code and the domain.',
        'Look at live sites they built, not mock-ups.',
      ]),
      h2('What does the scope look like on real projects?'),
      p('We do not publish a price for each past project, because scope is what sets the price. These examples show how scope differs, so you can match your own needs to a band:'),
      table(['Project', 'What the site does', 'Scope type'], [
        [a('/projects/craving-corner-cafe', 'Craving Corner Café'), 'Tagged menu, seasonal promotions, WhatsApp ordering, table-booking call to action', 'Brochure site with ordering link'],
        [a('/projects/rodriguez-hvac-remodeling', 'Rodriguez HVAC & Remodeling'), 'Service catalogue by trade, price ranges, credentials, free-estimate flow', 'Service business site with lead capture'],
        [a('/projects/parker-electrical-solutions', 'Parker Electrical Solutions'), 'Service and area pages for local SEO, quote form by email, AI chat assistant', 'Service business site with local SEO'],
        [a('/projects/apna-laptop', 'Apna Laptop'), 'Cart, checkout, order tracking, discount codes, admin panel', 'Online store'],
        [a('/projects/gym-membership-portal', 'Iron Ops Gym portal'), 'Email and Google sign-in, secure sessions, membership and attendance', 'Portal'],
      ]),
      p(`For trade-specific prices see our ${a('/blog/how-much-does-an-electrician-website-cost', 'electrician website cost guide')} and ${a('/blog/how-much-does-a-handyman-website-cost', 'handyman website cost guide')}.`),
      h2('Is it worth paying more?'),
      p(`A website that turns 1 in 20 visitors into a call is worth far more than a cheaper one that turns 1 in 100. For a dental practice, a single new patient can cover the cost. For sector detail see our guide on ${a('/blog/how-much-does-dentist-website-cost-uk-us', 'dentist website costs in the US and UK')}.`),
      p(`Pricing a site in the Gulf? See ${a('/web-development-kuwait', 'website development for Kuwait businesses')}. For a legal practice, ${a('/law-firm-marketing', 'marketing a law firm')} usually means budgeting for practice-area pages as well.`),
      cta('Get a fixed price for your site', 'Tell us what you do and where you work and we will quote a clear price with no surprise add-ons.', '/contact', 'Get a quote'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-11-14',
    updated: '2026-12-23',
    category: 'Web Design',
    readTime: '5 min read',
  },
  {
    id: '21',
    slug: 'ai-receptionist-privacy-hipaa-gdpr-questions',
    title: 'AI Receptionist and Privacy: HIPAA, GDPR and What to Ask a Vendor',
    seoTitle: 'AI Receptionist Privacy: HIPAA & GDPR Questions',
    excerpt: 'Questions every clinic, law firm or business should ask before letting an AI answer calls: data storage, recording, consent and who is responsible.',
    metaDescription: 'Before you buy an AI receptionist, ask these privacy questions about HIPAA, UK GDPR and call recording: data storage, consent, retention and vendor agreements.',
    content: [
      lead('A phone call can contain names, health details and legal matters. Before an AI answers yours, you need clear answers about where that information goes. This is a checklist of questions, not legal advice; your compliance lead or solicitor should confirm the final position.'),
      h2('Who is responsible?'),
      p('If you are the business, you are normally the one responsible for the data (the “controller” under UK GDPR). A vendor processes it for you. That means you need the right agreements in place and a vendor willing to sign them.'),
      h2('Questions to ask any AI receptionist vendor'),
      ol([
        '<strong>Where is call data stored,</strong> in which country, and who can access it?',
        '<strong>Is there a data processing agreement?</strong> In the UK and EU this is required. In the US, healthcare providers handling patient information typically need a business associate agreement under HIPAA before a vendor touches it.',
        '<strong>Are calls recorded, and how is the caller told?</strong> Many jurisdictions expect callers to be informed at the start of the call.',
        '<strong>How long are recordings and transcripts kept,</strong> and can you delete them on request?',
        '<strong>Is data used to train the vendor’s models?</strong> You usually want a clear no.',
        '<strong>Which sub-processors are involved</strong> (voice, speech-to-text, AI model providers)?',
        '<strong>What does the AI say when asked something sensitive,</strong> and can it hand over to a human?',
        '<strong>What happens if there is a breach,</strong> and how quickly will you be told?',
      ]),
      h2('Practical ways to reduce risk'),
      ul([
        'Collect only what you need for the booking: name, number, reason, preferred time.',
        'Tell callers they are speaking to an AI and give a way to reach a person.',
        'Keep clinical detail out of the call: let the AI book the appointment, not discuss symptoms.',
        'Start with after-hours calls while you review transcripts and settings.',
        'Review the first weeks of transcripts and tune answers.',
      ]),
      h2('Different markets, different rules'),
      ul([
        '<strong>UK and EU:</strong> UK GDPR and the Data Protection Act. Law firms should also check their regulator’s guidance on confidentiality.',
        '<strong>United States:</strong> HIPAA for covered healthcare providers; state laws on call recording consent vary.',
        '<strong>Kuwait:</strong> check the current data protection requirements that apply to your sector with your adviser.',
      ]),
      p(`We design our ${a('/ai-receptionist', 'AI receptionist')} setups with these questions in mind, but compliance is ultimately yours to confirm. For sector pages see ${a('/ai-receptionist-law-firms-uk', 'law firms in the UK')} and ${a('/ai-receptionist-dental-clinics-uk', 'dental clinics in the UK')}.`),
      p(`If your practice handles legal matters in Britain, our ${a('/ai-receptionist-law-firms-uk', 'AI answering service for UK solicitors')} page sets out the SRA and UK GDPR points to check.`),
      cta('Have a compliance question about your setup?', 'Send us your requirements and we will explain exactly how the receptionist would handle and store call data.', '/contact', 'Ask us'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-11-08',
    updated: '2026-12-23',
    category: 'AI Receptionist',
    readTime: '6 min read',
  },
  {
    id: '22',
    slug: 'do-you-need-a-website-if-you-have-instagram',
    title: 'Do You Need a Website If You Have Instagram? (Salons, Clinics, Restaurants)',
    seoTitle: 'Do You Still Need a Website If You Have Instagram?',
    excerpt: 'Instagram is great for attention but not for being found and booked. What a website does that your social profile cannot, and how to connect them.',
    metaDescription: 'Do salons, clinics and restaurants still need a website with Instagram and WhatsApp? Yes. Here is what a website does that social cannot, and how to link them.',
    content: [
      lead('If your Instagram is busy and customers message you on WhatsApp, a website can feel optional. It is not, and the reason is simple: you do not own your social profile, and most new customers are not searching on it.'),
      h2('What Instagram does well'),
      ul([
        'Shows your work and personality to people who already follow you.',
        'Builds trust through photos, reels and comments.',
        'Lets regulars message you quickly.',
      ]),
      h2('What it cannot do'),
      ul([
        '<strong>Be found on Google.</strong> Someone searching “dentist in Salmiya” or “barber near me” is shown websites and map listings, not Instagram posts, for most local searches.',
        '<strong>Take structured bookings.</strong> DMs are slow, easy to lose and need a human to answer.',
        '<strong>Answer questions fully.</strong> Prices, opening hours, parking, services and policies belong on a page that never changes under your feet.',
        '<strong>Belong to you.</strong> Algorithms change, accounts get restricted. Your website and domain stay yours.',
      ]),
      h2('What a good small-business website does'),
      ul([
        'Ranks for your services and area so new customers find you.',
        'Gives a clear booking or enquiry flow, on a phone, in one or two taps.',
        'Offers WhatsApp click-to-chat with a pre-filled message alongside call and form options.',
        'Shows your best Instagram work in a gallery that you control.',
        'Works in English and Arabic where your customers need both.',
      ]),
      h2('How to connect them'),
      ol([
        'Put your website link in your Instagram bio, pointing to a booking page rather than the home page.',
        'Embed or recreate your best posts on the site as a gallery.',
        'Add a WhatsApp button to every page.',
        'Make your Google Business Profile link to the same booking page. See our ' + a('/blog/google-business-profile-checklist-local-business', 'profile checklist') + '.',
      ]),
      h2('What it costs'),
      p(`A focused service-business site is usually in the $1,000–$3,000 range, with simpler options below that. See ${a('/blog/how-much-does-a-small-business-website-cost', 'how much a small business website costs')}.`),
      p(`If you run a restaurant or salon, our ${a('/industries/restaurant-websites', 'restaurant')} and ${a('/industries/medspa-websites', 'beauty and salon')} website pages show what we build.`),
      p(`Many Kuwait businesses sell mainly through Instagram; if that is you, see what a ${a('/web-development-kuwait', 'bilingual website in Kuwait')} adds.`),
      cta('Turn your followers into bookings', 'We build fast, bilingual, booking-first websites for salons, clinics and restaurants.', '/web-development-kuwait', 'See web development in Kuwait'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-11-02',
    updated: '2026-12-23',
    category: 'Web Design',
    readTime: '4 min read',
  },
  {
    id: '23',
    slug: 'ai-search-local-business-visibility',
    title: 'AI Search and Local Business Visibility: What to Do in 2026',
    seoTitle: 'AI Search & Local Business: How to Get Recommended',
    excerpt: 'Google AI Overviews, ChatGPT and other assistants now recommend local businesses. Here is what helps you get named and what is just noise.',
    metaDescription: 'How AI search and assistants pick local businesses in 2026, and the steps clinics, trades and restaurants can take to be recommended.',
    content: [
      lead('AI assistants recommend local businesses they can describe clearly and find consistent facts about: what you do, where, for whom and roughly what it costs, on your website, your Google Business Profile and in your reviews. Nobody outside the platforms knows the exact rules, so be wary of anyone selling a secret formula, but several fundamentals are clear.'),
      glance([
        ['Who it is for', 'Clinics, trades, restaurants and other local businesses that customers search for by problem and place'],
        ['What helps', 'Direct answer pages, a complete Google Business Profile, service-specific reviews, consistent details, structured data, a fast site'],
        ['Cost', 'Free to start. Our Growth Package (website, Google Business Profile, local SEO) starts from $1,500'],
        ['Guarantees', 'None. Nobody can guarantee being named by an assistant'],
      ]),
      h2('What is really changing'),
      p('For many local searches Google still shows the map results first. AI summaries and assistants add another layer: they pull facts from websites, listings and reviews and name a few businesses. Being clearly described and consistently listed across the web raises your chances.'),
      h2('What helps'),
      ul([
        '<strong>Direct, factual pages.</strong> Say what you do, where, for whom and roughly what it costs, in plain sentences that answer real questions.',
        '<strong>A complete, accurate Google Business Profile.</strong> It is a primary source for local facts.',
        '<strong>Reviews that mention the actual service,</strong> in the words customers use.',
        '<strong>Consistent details</strong> across your site, profile and directories.',
        '<strong>Structured data</strong> on your pages so machines can read your services, hours and location.',
        '<strong>Real expertise and real examples:</strong> case studies, named projects and photos of actual work.',
        '<strong>A fast, crawlable site.</strong> If a page does not load or cannot be read, it cannot be quoted.',
      ]),
      h2('What is mostly noise'),
      ul([
        'Keyword-stuffed pages written for robots.',
        'Hundreds of near-identical town pages.',
        'Promises of guaranteed AI rankings.',
      ]),
      h2('A short plan for a local business'),
      ol([
        'Fix your Google Business Profile using this ' + a('/blog/google-business-profile-checklist-local-business', 'checklist') + '.',
        'Write one clear page per service and per main area, answering the questions customers ask on the phone.',
        'Collect reviews steadily and reply to them.',
        'Add FAQ sections with honest answers, including prices or ranges.',
        'Make sure the site is fast and the phone number is a tap away.',
        'Check how assistants describe you by asking them, then correct gaps in your pages.',
      ]),
      h2('What we saw when we tested our own site'),
      p(`We asked ChatGPT and Google AI Mode questions about our own business and found two things. ChatGPT described Devtimize with an outdated price and the wrong positioning, so we rewrote our core description and made it identical across our homepage, About page, structured data and ${a('/llms.txt', 'llms.txt')}. And the one page Google AI Mode cited was our ${a('/seo-troubleshooting', 'SEO troubleshooting page')}, which opens with a direct answer and real prices. We then rebuilt our key pages the same way, for example the ${a('/blog/how-much-does-a-handyman-website-cost', 'handyman website cost guide')} and the ${a('/blog/how-much-does-an-electrician-website-cost', 'electrician website cost guide')}.`),
      p('That is one small test, not a study, and assistants change their answers over time. Treat it as an example of the method: state the facts plainly, keep them consistent, then check what the assistants say.'),
      h2('Why it matters for results, not vanity'),
      p(`Being recommended only pays if the call or booking works afterwards. Pair visibility with a quick answer, which is where an ${a('/ai-receptionist', 'AI receptionist')} helps. We applied this approach, including answer-focused content, on our ${a('/blog/parker-electrical-solutions-seo-case-study', 'Parker Electrical Solutions case study')}.`),
      p(`Law firms can see how this applies to their practice areas in our ${a('/law-firm-marketing', 'law firm marketing package')}, and businesses in the Gulf in our ${a('/seo-services-kuwait', 'Arabic and English SEO for Kuwait')}.`),
      cta('Want to know how AI describes your business?', 'We will run your business through the main assistants and search results and show you what to fix.', '/seo-services-uk', 'Request a check'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-10-28',
    updated: '2026-12-23',
    category: 'Local SEO',
    readTime: '5 min read',
  },
  {
    id: '25',
    slug: 'ai-receptionist-for-handyman-businesses',
    title: 'Can an AI Receptionist Answer Calls for a Handyman?',
    seoTitle: 'AI Receptionist for Handymen: Never Miss a Job Call',
    excerpt: 'How an AI receptionist can answer calls while you are on a job: what it does well, where it needs a human and what it costs.',
    metaDescription: 'Can an AI receptionist answer calls for a handyman? What it handles, what it should pass to you, typical costs and how to test one before you commit.',
    content: [
      lead('A handyman’s phone rings while both hands are busy. A missed call is often a lost job, because the caller simply rings the next number. An AI receptionist is one way to make sure the call is answered.'),
      h2('The short answer'),
      p('Yes. An AI receptionist can answer calls in a natural voice, ask what the job is and where, check your availability and book a visit or pass the details to you. It works best for routine enquiries. Emergencies and tricky jobs should be passed to you quickly.'),
      h2('What it can do for a handyman'),
      ul([
        'Answer every call, including evenings, weekends and when you are on a ladder.',
        'Ask the questions you would ask: what needs doing, the address, how urgent, whether photos are available.',
        'Give straight answers about services, areas covered and rough price ranges you have approved.',
        'Book a visit or estimate into your calendar, or text you the details.',
        'Pass urgent calls, such as a leak or a broken lock, to your mobile.',
      ]),
      h2('What it should not do'),
      ul([
        'Quote firm prices for jobs it has not seen.',
        'Promise arrival times you have not agreed.',
        'Pretend to be human if asked.',
      ]),
      h2('What it costs'),
      p('For a small business, a properly configured AI receptionist typically costs $1,000–$3,000 to set up and $250–$1,200 a month, depending on call volume, languages and integrations. A solo handyman with modest call volume will usually sit at the lower end. Our ' + a('/blog/how-much-does-an-ai-receptionist-cost', 'AI receptionist cost guide') + ' explains the numbers.'),
      h2('Is it worth it for a one-person business?'),
      p('Estimate how many calls you miss in a week and what an average job is worth. Our ' + a('/blog/how-much-revenue-does-a-missed-call-cost', 'missed call revenue guide') + ' shows the arithmetic. Many handymen start with after-hours and busy-time calls only, which keeps the cost and risk low.'),
      h2('Test before you commit'),
      p('Call a demo and try it with real questions. You can hear one on our ' + a('/demo', 'demo page') + ' or read more about ' + a('/ai-receptionist', 'our AI receptionist') + '. For the website side of the same problem, see our ' + a('/handyman/ai-receptionist', 'AI receptionist for handymen page') + ' and our ' + a('/handyman/website-design', 'handyman website design page') + '.'),
      cta('Want to hear it answer calls for your business?', 'Tell us your services and areas and we will set up a demo that sounds like your business.', '/contact', 'Request a demo'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-12-14',
    updated: '2026-12-16',
    category: 'AI Receptionist',
    readTime: '5 min read',
  },
  {
    id: '26',
    slug: 'how-to-appear-in-google-ai-overviews',
    title: 'How Do You Appear in Google AI Overviews? A Guide for Local Businesses',
    seoTitle: 'How to Appear in Google AI Overviews (Local Business)',
    excerpt: 'What is known about how Google AI Overviews and other assistants choose sources, and the practical steps a local business can take.',
    metaDescription: 'How local businesses can appear in Google AI Overviews and AI assistants: what is known, what helps, what is hype, and a step-by-step plan.',
    content: [
      lead('Everyone wants to know how to appear in Google’s AI Overviews and in assistants such as ChatGPT. The honest answer is that nobody outside the platforms knows the exact rules, but the practical steps are clear.'),
      h2('The short answer'),
      p('There is no special trick. Google’s own guidance says its AI features rely on the same search fundamentals as ordinary results: your pages must be indexed, accessible and genuinely useful. The pages that get cited tend to answer a specific question clearly, come from a business that is clearly identifiable, and are backed by consistent details and real reviews elsewhere.'),
      h2('What helps a local business'),
      ol([
        '<strong>Answer real questions directly.</strong> Put the answer in the first one or two sentences of a page, then add detail. Use the question as a heading.',
        '<strong>Be specific.</strong> “We repair drywall in Sacramento and Elk Grove, usually from $X” is more useful than “quality services”.',
        '<strong>Keep your business details consistent.</strong> Name, address, phone, hours and services should match across your site, Google Business Profile and directories.',
        '<strong>Show real experience.</strong> Case studies, named projects and photos of actual work.',
        '<strong>Earn genuine reviews</strong> that mention the service and area in the customer’s own words.',
        '<strong>Add structured data</strong> (such as LocalBusiness, Service and FAQ markup) so machines can read your details.',
        '<strong>Keep the site fast and crawlable.</strong> A page that cannot be loaded cannot be quoted.',
        '<strong>Keep pages up to date.</strong> Show when content was last updated and fix out-of-date prices and hours.',
      ]),
      h2('What is mostly noise'),
      ul([
        'Promises of guaranteed AI rankings.',
        'Mass-produced pages with the town name swapped.',
        'Keyword stuffing and hidden text.',
      ]),
      h2('How to check where you stand'),
      p('Ask the assistants the questions your customers ask, for example “who is a reliable handyman in your town?” or “how much does a TV mounting cost in your area?”. Note whether you appear, what they say about you and what is wrong or missing. Then fix the pages and listings that feed those answers.'),
      h2('Where to go next'),
      p('Read our broader guide to ' + a('/blog/ai-search-local-business-visibility', 'AI search and local business visibility') + ', fix your profile with the ' + a('/blog/google-business-profile-checklist-local-business', 'Google Business Profile checklist') + ' and see how the same method worked in our ' + a('/blog/parker-electrical-solutions-seo-case-study', 'Parker Electrical Solutions case study') + '. If you run a handyman business, our ' + a('/handyman/seo', 'handyman SEO page') + ' applies it to your trade.'),
      p(`If your customers search in Arabic as well as English, our ${a('/seo-services-kuwait', 'SEO work in Kuwait')} covers both.`),
      cta('Want us to check how AI describes your business?', 'We will ask the main assistants about your business and tell you what to fix, in plain language.', '/contact', 'Get an AI visibility check'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-12-14',
    updated: '2026-12-23',
    category: 'Local SEO',
    readTime: '6 min read',
  },
  {
    id: '27',
    slug: 'what-is-an-ai-receptionist',
    title: 'What Is an AI Receptionist and How Does It Work?',
    seoTitle: 'What Is an AI Receptionist? How It Works Explained',
    excerpt: 'A plain-English explanation of AI receptionists: what they do, how a call is handled, what they cannot do and who they suit.',
    metaDescription: 'What is an AI receptionist? A plain-English guide to how it answers calls, books appointments, hands over to humans and what it costs for small businesses.',
    content: [
      lead('An AI receptionist is software that answers your business phone, talks to callers in a natural voice and handles routine tasks such as answering questions and booking appointments.'),
      h2('The short answer'),
      p('It is a virtual front desk. When someone calls, it picks up, works out what they need, gives accurate answers from information you provide and then books an appointment, takes a message or passes the call to a person.'),
      h2('How a call is handled'),
      ol([
        '<strong>The caller speaks.</strong> Speech recognition turns the voice into text.',
        '<strong>The AI works out the request.</strong> A language model decides whether it is a booking, a question, an emergency or something else.',
        '<strong>It checks your information.</strong> Services, opening hours, prices you have approved and your calendar.',
        '<strong>It responds in a natural voice,</strong> and may ask follow-up questions such as name, address or preferred time.',
        '<strong>It completes the task.</strong> It books the slot, sends you the details or transfers the call.',
      ]),
      h2('What it is good at'),
      ul([
        'Answering every call, day and night.',
        'Routine questions about hours, services and location.',
        'Booking and rescheduling appointments.',
        'Capturing the details of new enquiries.',
      ]),
      h2('What it is not good at'),
      ul([
        'Sensitive or complex conversations that need empathy or judgement.',
        'Anything it has not been given accurate information about.',
        'Replacing a human for emergencies, which should be passed to a person.',
      ]),
      h2('Who it suits'),
      p('Businesses where missing a call means losing a customer: clinics, trades, handymen, law firms and restaurants. See how it applies to ' + a('/blog/ai-receptionist-for-handyman-businesses', 'handymen') + ' (and our ' + a('/handyman/ai-receptionist', 'handyman AI receptionist page') + '), ' + a('/electrician/ai-receptionist', 'electricians') + ', ' + a('/blog/ai-receptionist-for-hvac-companies', 'HVAC companies') + ' and ' + a('/blog/ai-receptionist-for-clinics-medical-practices', 'clinics') + '.'),
      h2('What it costs and how it compares'),
      p('Typical pricing is $1,000–$3,000 to set up and $250–$1,200 a month for a small business; our ' + a('/blog/how-much-does-an-ai-receptionist-cost', 'pricing guide') + ' explains the detail, and ' + a('/blog/ai-receptionist-vs-answering-service-vs-hiring', 'this comparison') + ' sets it against answering services and hiring staff.'),
      cta('Want to hear one answer a call?', 'Try our live demo or ask us to set one up for your business.', '/demo', 'Hear the demo'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-12-14',
    updated: '2026-12-16',
    category: 'AI Receptionist',
    readTime: '5 min read',
  },
  {
    id: '28',
    slug: 'how-to-choose-a-handyman-marketing-agency',
    title: 'How to Choose a Handyman Marketing Agency (Questions to Ask)',
    seoTitle: 'How to Choose a Handyman Marketing Agency',
    excerpt: 'What to ask before you hire someone to build your handyman website and run your local SEO: what you should own, what it costs, red flags and what good reporting looks like.',
    metaDescription: 'How to choose a handyman marketing agency: the questions to ask, typical US price ranges, red flags to avoid and how Devtimize handles each one.',
    content: [
      lead('A good handyman marketing agency gets your phone ringing with the right jobs, and a bad one locks you into a contract for a site you do not own. This guide gives you the questions to ask, the price ranges to expect and the warning signs to watch for.'),
      h2('What should a handyman marketing agency actually do?'),
      p('A handyman marketing agency should make you easy to find on Google and easy to hire once someone lands on your site. In practice that means three things: a website with a page for each job you do, a tuned Google Business Profile, and a way to catch the calls you cannot answer while you are working.'),
      p('Everything else, such as logos, social posts and monthly newsletters, is optional. If a proposal leads with those and says little about your website, your Google profile or your phone, ask why.'),
      h2('What should you own at the end?'),
      p('You should own your domain name, your website files, your Google Business Profile and your analytics accounts. These are the assets that bring you work, and if you cannot take them with you when you leave, you are renting your own business.'),
      ul([
        '<strong>The domain.</strong> It should be registered in your name, with you as the account holder.',
        '<strong>The Google Business Profile.</strong> You should be the owner, with the agency added as a manager.',
        '<strong>Analytics and Search Console.</strong> You should be able to log in and see your own numbers.',
        '<strong>The site itself.</strong> Ask in writing whether you can take the files and move hosts.',
      ]),
      h2('How long should the contract be?'),
      p('Short, or month to month. A long lock-in is a reason to look harder, because an agency that is confident in its results does not need one. Ask what happens if you cancel, what you get to keep and whether there is a fee to leave.'),
      h2('What does a handyman website and local SEO typically cost in the US?'),
      p('Prices vary widely, so treat these as rough market ranges and not quotes. A one-off website for a small trade business commonly falls between about $1,000 and $5,000 depending on how many pages it has. Ongoing local SEO is often sold as a monthly retainer, and monthly fees for small businesses commonly run from a few hundred dollars to a couple of thousand. An AI receptionist is usually a setup fee plus a monthly fee.'),
      p('What matters more than the number is what is included. Ask whether the price covers a page for each job, your Google Business Profile, reviews setup, tracking and changes after launch. Our own published numbers are on the ' + a('/handyman/website-design', 'handyman website design page') + ' (Growth Package from $1,500) and the ' + a('/handyman/ai-receptionist', 'handyman AI receptionist page') + '.'),
      h2('What are the red flags?'),
      ul([
        '<strong>A guaranteed ranking.</strong> Nobody controls Google. Promises of a guaranteed first-page position are a sign to walk away.',
        '<strong>No service pages.</strong> If the plan is a five-page site with one Services page, you will not rank for the individual jobs people search for.',
        '<strong>They keep your accounts.</strong> The domain, profile or analytics are in their name.',
        '<strong>A long contract with no clear deliverables.</strong> You should know what is built and reported each month.',
        '<strong>Fake or unnamed proof.</strong> Be wary of testimonials with no names and results with no source.',
        '<strong>Buying reviews or fake listings.</strong> This can get your Google profile suspended.',
      ]),
      h2('What should reporting look like?'),
      p('Monthly reporting should show calls, text messages and quote requests, which Google searches you appear for and what changed. If a report is mostly charts of impressions and "traffic", ask how that turned into jobs.'),
      h2('How does Devtimize handle these?'),
      p('We build for home-service businesses, and we answer each of these questions in writing before you commit.'),
      ul([
        '<strong>Scope:</strong> a written quote with what is included, before any work starts. The Growth Package starts at $1,500.',
        '<strong>Pages:</strong> one page for each job you want more of, plus pages for areas you really serve. See the ' + a('/blog/how-much-does-a-handyman-website-cost', 'handyman website cost guide') + ' and the ' + a('/blog/how-do-handymen-get-more-calls-from-google-maps', 'Google Maps guide') + '.',
        '<strong>Approval:</strong> you see working pages and approve them before they go live.',
        '<strong>Ranking claims:</strong> we do not promise a position. Our ' + a('/blog/parker-electrical-solutions-seo-case-study', 'Parker Electrical Solutions case study') + ' shows how we measured one UK electrician’s results and what was done.',
        '<strong>Ownership and contract terms:</strong> ask us the ownership and cancellation questions above, and we will answer them in the quote.',
      ]),
      h2('What should you ask in the first call?'),
      ol([
        'Who owns the domain, the Google profile and the analytics when we finish?',
        'What exactly do I get for the price, and what costs extra?',
        'How long is the contract and what happens if I leave?',
        'Can you show me real work, and which of it is a demo or concept?',
        'How will I know it is working, and when do I get the first report?',
      ]),
      p(`You can put these questions to us as well: here is ${a('/handyman', 'what we offer handymen')}.`),
      p(`If ranking on Google is the part you want help with, compare any agency answer with how we describe ${a('/handyman/seo', 'SEO for handyman services')}.`),
      cta('Want these questions answered for your business?', 'Get a free website and Google profile audit and a written quote, so you can compare us against anyone else.', '/handyman/website-design', 'See handyman website design'),
    ].join('\n'),
    author: AUTHOR,
    date: '2026-12-16',
    updated: '2026-12-23',
    category: 'Handyman Marketing',
    readTime: '6 min read',
  },
];

const FAQS: Record<string, { q: string; a: string }[]> = {
  "how-to-choose-a-handyman-marketing-agency": [
    {
      "q": "What should I own when working with a handyman marketing agency?",
      "a": "You should own your domain name, your website files, your Google Business Profile and your analytics accounts, so you can take them with you if you leave."
    },
    {
      "q": "How much does handyman marketing cost in the US?",
      "a": "Prices vary widely. As a rough guide, a one-off small-business website often falls between about $1,000 and $5,000, and monthly local SEO fees commonly run from a few hundred to a couple of thousand dollars. Always ask what is included."
    },
    {
      "q": "Can a marketing agency guarantee a first-page Google ranking?",
      "a": "No. Nobody controls Google's rankings, so a guarantee is a red flag. A good agency explains what it will do and reports what changed."
    },
    {
      "q": "How long should a handyman marketing contract be?",
      "a": "Short or month to month is safest. Ask what happens if you cancel, what you keep and whether there is a fee to leave."
    },
    {
      "q": "What does Devtimize charge for handyman websites?",
      "a": "The Growth Package, which includes the website, Google Business Profile optimization and local SEO, starts at $1,500 and is quoted in writing before any work begins."
    }
  ],
  "how-much-does-an-ai-receptionist-cost": [
    {
      "q": "How much does an AI receptionist cost for a small business?",
      "a": "A properly configured AI receptionist typically costs $1,000–$3,000 to set up and $250–$1,200 a month, depending on call volume, languages and integrations. Very cheap self-serve tools exist but are usually generic and do not book into your calendar reliably."
    },
    {
      "q": "Is there a per-minute fee on top of the monthly price?",
      "a": "It depends on the provider. Ask whether usage beyond a set volume is billed per minute or per call, so a busy month does not surprise you."
    },
    {
      "q": "Can an AI receptionist transfer urgent calls to a person?",
      "a": "Yes, a good setup can flag urgent calls and transfer to a human or take a priority callback. Agree the rules for urgent situations before going live."
    }
  ],
  "ai-receptionist-vs-answering-service-vs-hiring": [
    {
      "q": "Is an AI receptionist better than an answering service?",
      "a": "They suit different needs. An answering service takes messages with a human voice; an AI receptionist can also answer questions about your services and book straight into your calendar, at any hour, without per-call charges that rise with volume."
    },
    {
      "q": "Should an AI receptionist replace my front desk?",
      "a": "For most small businesses it works best alongside staff: AI covers after-hours and overflow calls while people focus on customers in front of them."
    },
    {
      "q": "Which businesses benefit most from an AI receptionist?",
      "a": "Businesses where the owner or staff are often busy when the phone rings, such as clinics, trades, salons and restaurants, benefit most."
    }
  ],
  "how-much-revenue-does-a-missed-call-cost": [
    {
      "q": "How do I calculate the cost of missed calls?",
      "a": "Multiply the number of calls you miss each month by the share that would have booked, then by what a customer is worth to you. Use your own booking rate and average job value rather than industry averages."
    },
    {
      "q": "Do people leave voicemails when you miss their call?",
      "a": "Often they do not. Many callers simply ring the next business in the search results, which is why missed calls are hard to see in your records."
    },
    {
      "q": "What is the quickest way to stop missing calls?",
      "a": "Check that calls from your Google profile and website reach someone, send an instant text reply to missed calls, and cover after-hours and overflow with an AI receptionist."
    }
  ],
  "local-seo-for-electricians": [
    {
      "q": "How do electricians rank in Google Maps?",
      "a": "Google weighs relevance, distance and prominence. Complete your Google Business Profile, choose the right categories, earn and answer reviews, keep your details consistent and have a clear page for each service you offer."
    },
    {
      "q": "Do electricians need a page for every town?",
      "a": "Only for towns you genuinely serve, and only with useful, specific content. Many near-identical pages with the town name swapped do more harm than good."
    },
    {
      "q": "How long does local SEO take to work?",
      "a": "Fixing a Google profile can help within weeks; service pages and technical fixes usually take a few months to show clear ranking changes."
    }
  ],
  "google-business-profile-checklist-local-business": [
    {
      "q": "What is the most important part of a Google Business Profile?",
      "a": "The primary category and an accurate, complete profile: services, hours, service area, photos and a steady flow of reviews that you reply to."
    },
    {
      "q": "Can I add keywords to my business name on Google?",
      "a": "No. The name should match your real-world business name. Adding keywords breaks Google’s guidelines and can get the profile suspended."
    },
    {
      "q": "How often should I update my Google Business Profile?",
      "a": "Add photos and a post regularly, and review hours and services whenever something changes, including holiday hours."
    }
  ],
  "how-much-does-a-small-business-website-cost": [
    {
      "q": "How much does a small business website cost?",
      "a": "Simple brochure sites typically start from $1,000, service business sites with local SEO and booking $1,000–$3,000, and custom portals or e-commerce $1,500–$5,000 or more."
    },
    {
      "q": "Why do website quotes vary so much?",
      "a": "Quotes differ in the number of pages, who writes the content, booking and integrations, languages and SEO foundations. Compare what is included, not only the total."
    },
    {
      "q": "Do I pay ongoing costs for a website?",
      "a": "Expect domain and hosting, plus optional maintenance, security updates and SEO work if you do not want to handle them yourself."
    }
  ],
  "ai-receptionist-privacy-hipaa-gdpr-questions": [
    {
      "q": "Do I need a data processing agreement with an AI receptionist vendor?",
      "a": "Under UK GDPR and EU rules you generally need one with any vendor that processes personal data for you. Confirm the requirement with your own adviser."
    },
    {
      "q": "Does HIPAA apply to an AI receptionist?",
      "a": "If you are a covered healthcare provider in the US and the vendor handles patient information, you typically need a business associate agreement. Ask the vendor and your compliance lead."
    },
    {
      "q": "Should callers be told they are speaking to an AI?",
      "a": "It is good practice and in many places expected. Also tell callers if calls are recorded, and always offer a way to reach a person."
    }
  ],
  "do-you-need-a-website-if-you-have-instagram": [
    {
      "q": "Do I need a website if I have Instagram?",
      "a": "Yes. Most local searches show websites and map listings rather than social posts, a website takes structured bookings, and you own it, unlike a social account."
    },
    {
      "q": "What should I put in my Instagram bio link?",
      "a": "A link to your booking or enquiry page rather than the home page, so interested followers can book in one or two taps."
    },
    {
      "q": "Can a website work in Arabic and English?",
      "a": "Yes. A bilingual site can include right-to-left layouts for Arabic and a WhatsApp click-to-chat button on every page."
    }
  ],
  "ai-search-local-business-visibility": [
    {
      "q": "How do AI assistants choose which local business to recommend?",
      "a": "The exact rules are not public. Clear factual pages, a complete Google Business Profile, consistent details across the web and genuine reviews all raise your chances of being named."
    },
    {
      "q": "Is there a guaranteed way to rank in AI answers?",
      "a": "No. Be wary of anyone promising guaranteed AI rankings; focus on accurate, specific content and a technically sound, fast site."
    },
    {
      "q": "Does traditional local SEO still matter?",
      "a": "Yes. The same foundations (Google Business Profile, reviews, service pages, consistent details) support both map results and AI answers."
    }
  ],
  "ai-receptionist-for-handyman-businesses": [
    {
      "q": "Can an AI receptionist answer calls for a handyman?",
      "a": "Yes. It answers calls, asks what the job is and where, gives approved information about services and areas, then books a visit or sends you the details."
    },
    {
      "q": "How much does an AI receptionist cost for a handyman?",
      "a": "Typically $1,000–$3,000 to set up and $250–$1,200 a month, depending on call volume and integrations. A solo handyman with modest call volume is usually at the lower end."
    },
    {
      "q": "Can an AI receptionist quote prices?",
      "a": "It can share price ranges or starting prices you have approved, but it should not give firm quotes for jobs it has not seen. Firm quotes need photos or a visit."
    },
    {
      "q": "What happens with emergency calls?",
      "a": "Urgent calls such as leaks or lockouts should be flagged and passed to your mobile right away."
    },
    {
      "q": "Do callers know they are talking to an AI?",
      "a": "A good setup does not pretend to be human. It should answer honestly if asked, and many callers simply care that the call is answered and the job gets booked."
    }
  ],
  "how-to-appear-in-google-ai-overviews": [
    {
      "q": "How do I appear in Google AI Overviews?",
      "a": "There is no special trick. Make sure your pages are indexed and useful, answer specific questions directly, keep your business details consistent, show real experience and earn genuine reviews. No one can guarantee a placement."
    },
    {
      "q": "Does structured data help with AI Overviews?",
      "a": "It helps machines understand your business details, but it is not a guarantee. Use accurate LocalBusiness, Service and FAQ markup that matches the visible page."
    },
    {
      "q": "Is SEO still worth doing if AI answers appear first?",
      "a": "Yes. The same foundations (a complete Google Business Profile, service pages, reviews and a fast site) support map results, ordinary results and AI answers."
    },
    {
      "q": "How can I check if AI assistants mention my business?",
      "a": "Ask the main assistants the questions your customers ask, such as who is a reliable provider in your town, and note whether you appear and what they say. Then fix gaps in your pages and listings."
    },
    {
      "q": "Can I pay to appear in AI answers?",
      "a": "Be wary of anyone selling guaranteed AI placement. The platforms decide what to show, so focus on accurate, specific content and a technically sound site."
    }
  ],
  "what-is-an-ai-receptionist": [
    {
      "q": "What is an AI receptionist?",
      "a": "An AI receptionist is software that answers your business phone in a natural voice, understands what callers need and handles routine tasks such as answering questions and booking appointments."
    },
    {
      "q": "How does an AI receptionist work?",
      "a": "It turns the caller’s speech into text, uses a language model to understand the request, checks the business information and calendar you have provided, replies in a natural voice and then books, takes a message or transfers the call."
    },
    {
      "q": "Can an AI receptionist replace a human receptionist?",
      "a": "It can cover routine calls and after-hours cover well, but sensitive or complex situations and emergencies should still go to a person."
    },
    {
      "q": "How much does an AI receptionist cost?",
      "a": "For a small business, typically $1,000–$3,000 to set up and $250–$1,200 a month, depending on call volume, languages and integrations."
    },
    {
      "q": "Which businesses use an AI receptionist?",
      "a": "Businesses where a missed call can mean a lost customer, such as clinics, trades and handymen, law firms, restaurants and real estate agencies."
    }
  ]
};

export const icpPosts: BlogPost[] = posts.map((p) => ({ ...p, faqs: FAQS[p.slug] }));
