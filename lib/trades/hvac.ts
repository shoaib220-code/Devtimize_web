import type { Trade } from './types';

/**
 * HVAC entry for the multi-trade system. Every paragraph is written for HVAC; nothing is shared with other trades
 * (scripts/trade-overlap.mjs enforces this).
 * Proof: we have no published US HVAC result. Rodriguez HVAC & Remodeling (Los Angeles), Defence Cooling Centre and
 * Fatima Cooling are real builds with no measured results, so they are linked as examples of the work, not claimed as outcomes.
 * Parker (UK electrician) is cited only as a worked example of the SEO method, always labelled a UK result.
 */
export const hvac: Trade = {
  slug: 'hvac',
  updated: '2026-12-21',
  name: 'HVAC contractor',
  plural: 'HVAC contractors',

  home: {
    metaTitle: 'HVAC Marketing: Website, Google & Answered Calls | Devtimize',
    metaDescription:
      'HVAC marketing for contractors: a website with a page for every system and service, a tuned Google Business Profile and an AI receptionist for calls you miss.',
    h1: 'HVAC Marketing: Website, Google Profile and Answered Calls',
    answer:
      'An HVAC company grows when the website, the Google profile and the phone all work during the two seasons that matter: the first heat wave and the first cold snap. We build service pages for each system you install and repair, tune your Google Business Profile, and add an AI receptionist for the calls you miss. The Growth Package starts at $1,500.',
  },

  hub: {
    blurb:
      'HVAC demand arrives in waves. A heat wave or a cold snap sends every phone in the trade ringing at once, and the contractor who answers first wins the job. We build for the rush and for the quiet months between.',
    callPattern: 'No-cooling and no-heat emergencies in the worst weather, replacement quotes in the shoulder seasons and tune-up bookings before summer and winter.',
  },

  painPoints: [
    {
      title: 'The rush overwhelms the phones',
      desc: 'On the hottest day of the year every technician is on a roof or in an attic, and the office line is busy. Callers with a failed system do not wait; they dial the next company on the map.',
    },
    {
      title: 'Repair and replacement need different pages',
      desc: 'Someone searching “AC not cooling” wants a fast repair. Someone searching “new furnace cost” wants information and a quote. One generic services page serves neither.',
    },
    {
      title: 'Pricing fear keeps people from calling',
      desc: 'A system replacement is one of the biggest bills a homeowner faces. Without a price guide or a clear estimate process, they keep shopping rather than book a visit.',
    },
    {
      title: 'Maintenance plans are invisible',
      desc: 'Tune-up and membership plans smooth out the quiet months, but if the website does not explain them, nobody signs up and revenue stays tied to the weather.',
    },
  ],

  callPatterns: {
    emergencies:
      'The urgent calls are a dead air conditioner in a heat wave, no heat in freezing weather, a furnace that smells of gas or smoke, a frozen coil or water leaking from an indoor unit. These callers decide in the first minute, and several of them are worried about safety, not just comfort.',
    seasonality:
      'The calendar drives everything. Spring and early summer bring tune-ups and AC replacements, the first heat wave floods the phones with no-cooling calls, autumn brings furnace checks, and the first cold night brings no-heat emergencies. Winter and the shoulder months are quieter, which is when maintenance plans earn their keep.',
    afterHours:
      'Heating and cooling fail at night and on weekends as often as in business hours. Technicians are often in a crawlspace or on a roof when the phone rings, so a call that goes to voicemail in the peak week is a lost job that other contractors in the area are happy to take.',
  },

  customerSearches: [
    'AC repair near me',
    'furnace repair [town]',
    'emergency HVAC service',
    'AC not cooling',
    'heat pump installation',
    'new air conditioner cost',
    'furnace replacement',
    'HVAC maintenance plan',
  ],

  proof: {
    kind: 'placeholder',
    testimonialPlaceholder: '{{HVAC_TESTIMONIAL_1}}',
    caseStudyPlaceholder: '{{HVAC_CASE_STUDY}}',
  },

  services: {
    /* ------------------------------------------------------------ WEBSITE DESIGN */
    'website-design': {
      metaTitle: 'HVAC Website Design Company | Devtimize',
      metaDescription:
        'HVAC website design for contractors: tap-to-call for no-cooling and no-heat emergencies, a page per system and service, price guides and quote forms. Free audit.',
      h1: 'HVAC Website Design Company That Turns Searches Into Service Calls',
      kicker: 'HVAC websites',
      answer:
        'An HVAC website design company builds a site with a page for each system and service you offer, a call button that stays on screen, visible licences and a quote process that lowers the fear of a big bill. At Devtimize, website projects start from $1,000, and the Growth Package, which adds your Google Business Profile and local SEO, starts at $1,500.',
      sections: [
        {
          question: 'What should an HVAC contractor’s website include?',
          paragraphs: [
            'An HVAC website needs a tap-to-call button, a page for each system and service, your service area, your licences and certifications, and a quote or booking form. Without those, a visitor in a hot house has no reason to pick you over the next result.',
            'The cooling and heating trade has an unusual mix of visitors. One is sweating through a failed system and wants a phone number. The other is planning a replacement months ahead and wants prices, brands and financing information. The page has to handle both.',
          ],
          bullets: [
            '**A call button pinned to the top of every phone screen,** with a separate line for emergencies.',
            '**Your state contractor licence, EPA certification and insurance,** shown near the call button, not hidden in a footer.',
            '**A page per job:** repair, replacement, installation, duct work and maintenance plans each get their own page.',
            '**Photos of your own crews, vans and installs,** so the visitor sees who is coming to the house.',
            '**A short quote form** that asks for the system type, the problem and the postcode.',
          ],
        },
        {
          question: 'How should an HVAC website handle repair and replacement customers?',
          paragraphs: [
            'Give repair and replacement their own pages and their own calls to action. A repair visitor needs speed and a clear arrival window; a replacement visitor needs reassurance, options and a written estimate.',
            'Mixing them forces each visitor to hunt. On a repair page we put the phone number first and explain what happens on arrival. On a replacement page we explain how a sizing and installation visit works and what to expect on the quote, and we lead with the estimate request.',
          ],
        },
        {
          question: 'Which HVAC pages bring the most leads?',
          paragraphs: [
            'Pages for a specific job and a specific place bring the most leads, because customers search that way: “furnace repair” plus their town, or “heat pump installation” plus their county. A general services page cannot compete with a page written for the exact search.',
            'We start with the jobs you want more of and the areas you want to win, then build outward.',
          ],
          bullets: [
            'Emergency AC and furnace repair',
            'AC and furnace replacement',
            'Heat pump and mini-split installation',
            'Duct cleaning and duct repair',
            'Indoor air quality, filters and thermostats',
            'Maintenance plans and seasonal tune-ups',
            'Commercial HVAC, if you do it',
          ],
        },
        {
          question: 'Should an HVAC website show prices?',
          paragraphs: [
            'Yes, where a price can honestly be given: diagnostic fees, tune-up prices and a starting range for common replacements. A visible range filters out buyers who could never afford you and keeps serious ones from walking away out of price fear.',
            'Our Rodriguez HVAC & Remodeling build shows price ranges beside each service, and the contractor chose what to publish. We never publish a figure you have not approved.',
          ],
        },
        {
          question: 'How much does an HVAC website cost?',
          paragraphs: [
            'Our Growth Package starts at $1,500 and covers the website, your Google Business Profile and local SEO for your service area. The price rises with the number of service and town pages, and you get a written quote before any work starts.',
            'A low-risk first step is the free website and Google profile audit, so you can see what is holding you back before you spend anything.',
          ],
        },
        {
          question: 'How does the process work?',
          paragraphs: [
            'It runs in four steps and you see working pages before launch. We audit your current site and profile, agree which services and areas matter most, write and build the pages with you, then launch with Search Console set up and your Google profile matched to the site.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Do I need a website if I get jobs from referrals and a lead service?',
          a: 'Referrals and paid lead services work, but a lead service sells the same enquiry to several companies. A website with a page for each service gives you leads that nobody else shares.',
        },
        {
          q: 'Can the site take quote requests from a phone?',
          a: 'Yes. We build a short mobile form that captures the system type, the problem and the address, and it can accept a photo of the unit so you can quote more accurately.',
        },
        {
          q: 'Can you show my maintenance plans on the site?',
          a: 'Yes, and you should. A plan page explains what is included, what it costs and why it helps, so the quiet months have recurring revenue behind them.',
        },
        {
          q: 'Will it help me show up in Google Maps?',
          a: 'It helps, but map ranking also depends on your Google Business Profile and reviews. The Growth Package covers both, because they work together.',
        },
        {
          q: 'Do you have an HVAC example I can look at?',
          a: 'Yes. See our Rodriguez HVAC & Remodeling site for a Los Angeles contractor. We have no measured results to publish for it, so we show what the site does and let you judge the approach.',
        },
      ],
      table: {
        heading: 'How do HVAC website options compare?',
        intro: 'HVAC companies usually choose among four routes. The figures are typical market ranges for the US, to help you sense-check a quote.',
        headers: ['Option', 'Typical cost (US)', 'Best for', 'Watch out for'],
        rows: [
          ['DIY website builder', 'Roughly $15–$50 a month, plus your time', 'A first simple site for a new company', 'Hard to give each system and service its own page'],
          ['Freelancer', 'Roughly $500–$2,500 one-off', 'A custom look on a modest budget', 'Ask who owns the site and who maintains it'],
          ['Marketing agency', 'Roughly $2,000–$10,000 or more', 'Larger companies wanting a full programme', 'Check the contract length and what is reported'],
          ['Devtimize', 'Websites from $1,000; Growth Package from $1,500', 'Contractors wanting service pages, a tuned profile and local SEO in one project', 'A small studio, so capacity is limited'],
        ],
        note: 'Typical ranges for general comparison only, not quotes. Compare what is included, not just the price.',
      },
      whatYouGet: {
        heading: 'What do you get from Devtimize as an HVAC website design company?',
        intro: 'The site is built around how people search for heating and cooling, not around a generic template.',
        bullets: [
          'A separate page for each service you want more of, such as AC repair, furnace replacement and heat pump installation.',
          'A call button on every screen, with a clear line for no-cooling and no-heat emergencies.',
          'A trust block with your licence, certifications and insurance beside every call button.',
          'Google Business Profile optimization and local SEO in the Growth Package.',
          'A written quote first, and working pages to approve before launch.',
        ],
      },
      cta: {
        heading: 'See what your site is costing you before the next heat wave',
        text: 'Get a free website and Google profile audit. We will show you what nearby HVAC companies do better and what to fix first.',
        label: 'Get a free website & Google profile audit',
      },
    },

    /* --------------------------------------------------------------------- SEO */
    seo: {
      metaTitle: 'HVAC SEO: Rank for “AC Repair Near Me” | Devtimize',
      metaDescription:
        'HVAC SEO for contractors: service and town pages, a tuned Google Business Profile and reviews that put you in the map results before the summer and winter rush.',
      h1: 'HVAC SEO That Gets You Found Before the Heat Wave',
      kicker: 'HVAC SEO',
      answer:
        'HVAC SEO is the work that makes your company appear when someone searches “AC repair near me” or “furnace replacement” in your area. It combines a tuned Google Business Profile, service and town pages, reviews and technical fixes. At Devtimize it is included in the Growth Package from $1,500, and results take months and cannot be guaranteed.',
      sections: [
        {
          question: 'What is HVAC SEO?',
          paragraphs: [
            'HVAC SEO is making your website and Google profile the obvious answer when local customers search for heating and cooling work. It has three parts: the map listing, the pages on your site and the technical health that lets Google read them.',
            'The map listing usually brings the first call, because the top three map results sit above the ordinary links. The pages bring the searches that map listings cannot hold, such as replacement costs and brand comparisons.',
          ],
        },
        {
          question: 'How do I get my HVAC company into the Google Maps results?',
          paragraphs: [
            'Choose the right primary category, list every service, fill in your service area and collect reviews that name the work. Google ranks map listings on relevance, distance and prominence, and the first two you can control with a complete, accurate profile.',
            'Reviews are the third lever. A customer who writes “replaced our furnace on a Saturday” gives Google a service and a timeline in their own words.',
          ],
          bullets: [
            '**Primary category:** pick the one that matches most of your revenue, then add real secondary categories.',
            '**Every service listed** with a short description, including the ones that earn most.',
            '**Service area** limited to the towns you really serve.',
            '**Photos of real jobs, vans and crews,** added regularly.',
            '**A review routine:** ask after each completed job and reply to every review.',
          ],
        },
        {
          question: 'Which pages does HVAC SEO need?',
          paragraphs: [
            'It needs one page for each job and one page for each town you want to win, written with real detail. A page that says only that you do furnace repair in a town gives Google nothing it has not seen on a hundred other sites.',
            'We write pages around what a customer in that place asks: the common failures, how the visit works, what drives the price and how quickly you can arrive.',
          ],
          bullets: [
            'A repair page and a replacement page for both cooling and heating',
            'Heat pump, mini-split and duct work pages',
            'A maintenance plan page',
            'A page for each main town or county, with real local detail',
          ],
        },
        {
          question: 'How long does HVAC SEO take?',
          paragraphs: [
            'Technical fixes are usually picked up within weeks, and ranking gains for competitive searches commonly take two to six months. Nobody can promise a position, and anyone who does is guessing.',
            'Because HVAC demand is seasonal, we aim to have your pages in place before spring and autumn, so Google has time to learn them before the rush.',
          ],
        },
        {
          question: 'Is there proof that your SEO method works?',
          paragraphs: [
            'We do not yet have a published US HVAC result, and we will not invent one. The method has worked on a UK electrician: Parker Electrical Solutions reached page 1 on Google for several core local searches between May and July 2026. That is a UK result, shown here as an example of the method. Read the [full Parker case study](/blog/parker-electrical-solutions-seo-case-study).',
          ],
        },
        {
          question: 'How much does HVAC SEO cost?',
          paragraphs: [
            'Local SEO is included in the Growth Package from $1,500, together with the website and Google Business Profile work. Ongoing SEO beyond that is a month-to-month retainer, scoped after a free audit and quoted in writing.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Can you guarantee my HVAC company will rank first?',
          a: 'No, and nobody honest can. We guarantee a clear diagnosis, fixes you can check in Search Console and honest reporting.',
        },
        {
          q: 'Do I need a new website for SEO?',
          a: 'Not always. If your site is fast and editable we improve it in place. If it is too slow or rigid, rebuilding is usually cheaper than fighting it.',
        },
        {
          q: 'How many town pages should an HVAC company have?',
          a: 'Only as many as you can write real detail for. A few strong pages for your main towns beat dozens of near-identical ones, which Google tends to ignore.',
        },
        {
          q: 'Do reviews really affect HVAC map rankings?',
          a: 'Yes. Review count, ratings and the words customers use all feed prominence and relevance, so a steady review routine is part of the work.',
        },
        {
          q: 'How will I know it is working?',
          a: 'We report impressions, clicks, average position and calls from your Google profile in plain language, so you can check the numbers yourself.',
        },
      ],
      table: {
        heading: 'How do HVAC SEO routes compare?',
        intro: 'Contractors usually pick one of four routes to get found locally.',
        headers: ['Route', 'How it is paid for', 'What you own at the end', 'Watch out for'],
        rows: [
          ['Do it yourself', 'Your time', 'Everything you build', 'Slow, and easy to get categories and pages wrong'],
          ['Pay-per-lead platforms', 'A fee for each lead', 'Nothing; the leads are shared', 'The same enquiry is often sold to several companies'],
          ['Agency retainer', 'Monthly fee, often with a contract', 'Depends on the contract', 'Ask who owns the site and what is reported each month'],
          ['Devtimize Growth Package', 'From $1,500, quoted in writing', 'The site, the pages and your profile', 'A small studio, so capacity is limited'],
        ],
        note: 'General comparison only. Ask any provider what is included and who owns the work.',
      },
      whatYouGet: {
        heading: 'What do you get with Devtimize HVAC SEO?',
        intro: 'We fix the foundations first, then build the pages that answer real searches.',
        bullets: [
          'A free audit of your site and Google profile, with fixes in priority order.',
          'Service and town pages written with real local detail.',
          'Google Business Profile optimization: categories, services, area and photos.',
          'A review routine and reply templates that fit your voice.',
          'Plain-language reporting from Search Console.',
        ],
      },
      cta: {
        heading: 'Get found before the next rush',
        text: 'Ask for a free audit and we will show you where your company stands in the map results and which pages to build first.',
        label: 'Get a free SEO & Google profile audit',
      },
    },

    /* ---------------------------------------------------------- AI RECEPTIONIST */
    'ai-receptionist': {
      metaTitle: 'AI Receptionist for HVAC Companies | Devtimize',
      metaDescription:
        'An AI receptionist for HVAC companies answers no-cooling and no-heat calls day and night, takes the address and problem, books visits and flags urgent jobs.',
      h1: 'AI Receptionist for HVAC Companies: Answer Every Peak-Season Call',
      kicker: 'AI receptionist for HVAC',
      answer:
        'An AI receptionist for an HVAC company answers every call in a natural voice, asks what is wrong and where, takes the caller’s name, number and address, books a visit and flags urgent calls to your mobile. Setup typically costs $1,000 to $3,000 plus $250 to $1,200 a month, depending on call volume, and goes live within about 48 hours.',
      sections: [
        {
          question: 'Can an AI receptionist answer calls for an HVAC company?',
          paragraphs: [
            'Yes. An AI receptionist answers each call, finds out whether it is a repair, a quote or a maintenance booking, takes the caller’s details and either books a visit or passes the job to you. It works best on routine calls and should hand urgent ones to a person quickly.',
            'The value is greatest in the first heat wave or cold snap, when the phones ring faster than the office can answer and callers hang up after a few rings.',
          ],
        },
        {
          question: 'What happens when it is 98 degrees and every line is busy?',
          paragraphs: [
            'An AI receptionist can answer several calls at once, so a caller does not meet a busy signal in the peak week. Each call gets the same questions: what is wrong, where is the property, how urgent is it and what is the best number.',
            'The details reach you in a consistent format, so a dispatcher can schedule the day without retyping notes from voicemail.',
          ],
        },
        {
          question: 'How does an AI receptionist handle emergencies like no heat or a gas smell?',
          paragraphs: [
            'It flags urgent calls to your mobile using rules we agree with you. A no-heat call in freezing weather can be marked urgent, and you decide who is called and how quickly.',
            'It does not diagnose, and it is not a substitute for emergency services. Where a caller describes a gas smell or a fire risk, the configuration should tell them to leave the property and contact the emergency services and the gas provider, and we set that wording with you before launch.',
          ],
        },
        {
          question: 'What does the AI receptionist take from each caller?',
          paragraphs: [
            'It takes the caller’s name, phone number, address and a description of the problem, and it can book an appointment. That gives your team what it needs to dispatch without a second call to ask again.',
          ],
          bullets: [
            'Name and best phone number',
            'Address of the property',
            'System type and what the problem is',
            'How urgent the caller says it is',
            'A booked visit, where you want one',
          ],
        },
        {
          question: 'What does an AI receptionist cost for an HVAC company?',
          paragraphs: [
            'Typically $1,000 to $3,000 for setup and $250 to $1,200 a month, depending on call volume, number of lines and integrations. You get a written quote first, and the missed-call calculator on our site shows what unanswered calls may be costing you.',
          ],
        },
        {
          question: 'How quickly can it be set up?',
          paragraphs: [
            'Setup is typically within about 48 hours of agreeing the scope. Before it takes real calls you can hear a live demo and test it against your own services and hours.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Will callers know they are talking to an AI?',
          a: 'You decide. The receptionist can say it is an automated assistant at the start of the call, and we recommend being open about it.',
        },
        {
          q: 'Can it quote a price for a new system?',
          a: 'It should not. It takes the details and books an estimate visit, because a sensible replacement quote needs someone to look at the home.',
        },
        {
          q: 'Does it replace my office staff?',
          a: 'It covers overflow and after-hours calls so your staff can focus on customers in front of them. Many companies keep staff for the daytime and use it for the rest.',
        },
        {
          q: 'What if the caller wants a person?',
          a: 'It can pass the call or flag it to you straight away, using the rules we agree during setup.',
        },
        {
          q: 'Can I try it before I commit?',
          a: 'Yes. You can hear our live demo first, then we configure a version around your services and hours.',
        },
      ],
      table: {
        heading: 'How does an AI receptionist compare with other ways to answer HVAC calls?',
        intro: 'When the system fails in a heat wave, what happens in the first ten seconds of the call decides who gets the job.',
        headers: ['Option', 'What it costs', 'What the caller gets', 'Where it falls short'],
        rows: [
          ['Voicemail', 'Usually free with your phone plan', 'A beep and a wait', 'Callers with a broken system rarely leave a message'],
          ['Human answering service', 'Typically a monthly plan plus per-call or per-minute charges, varying by provider', 'A person who takes a message, often around the clock', 'Costs rise with call volume, and trade knowledge varies'],
          ['AI receptionist (Devtimize)', '$1,000 to $3,000 setup, $250 to $1,200 a month', 'An immediate answer, questions about the problem and address, and a booked visit or taken details', 'Does not diagnose and is not a substitute for emergency services'],
        ],
        note: 'Typical ranges for general comparison only, not quotes. Compare what is included, not just the price.',
      },
      whatYouGet: {
        heading: 'What do you get with the Devtimize AI receptionist for HVAC?',
        intro: 'We configure it around your services, your area and the way you handle urgent calls.',
        bullets: [
          'It answers every call in a natural voice, day and night.',
          'It asks what the problem is, where the property is and how soon help is needed.',
          'It books appointments and takes the caller’s name, number, address and problem.',
          'It flags urgent calls to your mobile, using rules we agree with you.',
          'Setup within 48 hours of agreeing the scope, and a live demo you can try first.',
        ],
      },
      cta: {
        heading: 'Be the company that answers first',
        text: 'Hear a live demo, then tell us your hours and services and we will quote a setup that fits your call volume.',
        label: 'Book a free demo call',
      },
    },
  },

  related: [
    { label: 'Rodriguez HVAC & Remodeling: Los Angeles contractor website', href: '/projects/rodriguez-hvac-remodeling' },
    { label: 'Defence Cooling Centre: bilingual AC repair website', href: '/projects/defence-cooling-centre' },
    { label: 'Fatima Cooling & Repairing: AC service website', href: '/projects/fatima-cooling-repairing' },
    { label: 'HVAC website design: our industry page', href: '/industries/hvac-websites' },
    { label: 'AI receptionist for HVAC companies: the guide', href: '/blog/ai-receptionist-for-hvac-companies' },
    { label: 'Missed call cost calculator', href: '/missed-call-cost-calculator' },
    { label: 'SEO case study: Parker Electrical Solutions (UK)', href: '/blog/parker-electrical-solutions-seo-case-study' },
  ],
};
