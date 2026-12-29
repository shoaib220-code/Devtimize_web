import type { Trade } from './types';

/**
 * DRAFT for review. Not imported by any route yet, so nothing here is live.
 * Facts about Parker Electrical Solutions come only from the published case study
 * (/blog/parker-electrical-solutions-seo-case-study) and project page (/projects/parker-electrical-solutions).
 * Parker is a UK business (Essex and London); it is cited as a worked example of the method, not as a US result.
 */
export const electrician: Trade = {
  slug: 'electrician',
  name: 'Electrician',
  plural: 'Electricians',

  home: {
    metaTitle: 'Electrician Marketing: Website, Google & Calls | Devtimize',
    metaDescription:
      'Marketing for electricians: a website with a page for every job, a tuned Google Business Profile and an AI receptionist for calls you cannot answer.',
    h1: 'Electrician Marketing: Website, Google Profile and Answered Calls',
    answer:
      'An electrician gets more work when the website, the Google profile and the phone all do their job: pages for each service people search for, a profile that appears in the map results, and calls answered while you are inside a panel. We build all three, and the Growth Package starts at $1,500.',
  },

  hub: {
    blurb:
      'Electrical work mixes urgency with trust. People call at 2am with a dead panel, and they also take weeks to compare quotes for an EV charger. We build for both.',
    callPattern: 'Emergency call-outs at night, planned installs in the day, and a spike whenever a storm takes the power out.',
  },

  painPoints: [
    {
      title: 'The emergency caller moves on in seconds',
      desc: 'Someone with no power or a burning smell near an outlet is not reading your About page. If your number is not on screen and tappable, they call the next electrician.',
    },
    {
      title: 'One page for every kind of job',
      desc: 'A single “Services” page cannot rank for EV charger installs, panel upgrades, ceiling fans and emergency repairs at the same time. Each needs its own page.',
    },
    {
      title: 'Nothing proves you are licensed',
      desc: 'Homeowners are letting you into their walls and their fuse box. If your license, insurance and real job photos are missing, they hesitate or choose someone who shows them.',
    },
    {
      title: 'The lead directories take the margin',
      desc: 'Pay-per-lead platforms sell the same enquiry to several electricians. Your own site and your Google profile are the only leads you do not share.',
    },
  ],

  callPatterns: {
    emergencies:
      'Real emergencies are rare but decisive: tripping breakers that will not reset, a hot or buzzing panel, a dead outlet after a surge, or no power on one side of the house. These callers want a human voice or a fast reply, and they decide in the first minute.',
    seasonality:
      'Demand moves with the weather and the calendar. Storms and outages bring generator and surge-protection calls, summer heat brings overloaded circuits and AC-related work, autumn brings holiday lighting and outdoor outlets, and new EV owners ask about chargers all year.',
    afterHours:
      'Electrical problems do not wait for office hours. Evening and weekend calls are common, and you are often inside a panel or up a ladder when the phone rings, which is exactly when a call goes unanswered.',
  },

  customerSearches: [
    'electrician near me',
    'emergency electrician [town]',
    'EV charger installation near me',
    'electrical panel upgrade',
    'ceiling fan installation',
    'outlet not working',
    'whole house surge protector',
    'licensed electrician [town]',
  ],

  proof: {
    kind: 'case-study',
    caseStudy: {
      title: 'Parker Electrical Solutions: SEO case study',
      href: '/blog/parker-electrical-solutions-seo-case-study',
      summary:
        'Parker Electrical Solutions, a NICEIC-approved electrician serving Essex and London in the UK, reached page 1 on Google for several core local searches between May and July 2026, including “commercial electrician Essex” and “electrician Southend”. The work covered technical SEO fixes, dedicated service and town pages, and content written to answer buyer questions directly. The project is ongoing.',
    },
    testimonialPlaceholder: '{{ELECTRICIAN_TESTIMONIAL_1}}',
  },

  services: {
    /* ------------------------------------------------------------ WEBSITE DESIGN */
    'website-design': {
      metaTitle:
        'Electrician Website Design Company | Devtimize',
      metaDescription:
        'Electrician website design built for emergency calls and EV charger and panel upgrade leads: tap-to-call, a page per service, fast on phones. Free audit.',
      h1:
        'Electrician Website Design Company That Gets the Phone Ringing',
      kicker: 'Electrician websites',
      answer:
        'An electrician website design company builds a site with a separate page for each job people search for, your number on every screen and visible proof that you are licensed and insured. At Devtimize, website projects start from $1,000, and the Growth Package, which adds your Google Business Profile and local SEO, starts at $1,500.',
      sections: [
        {
          question: 'What should an electrician’s website include?',
          paragraphs: [
            'An electrician’s website needs five things: a tap-to-call number, one page per service, the areas you cover, proof of your license and insurance, and a short quote form. If any of those is missing, you are handing jobs to the electrician who has them.',
            'Each one has a reason. The number is for the person standing in a dark kitchen. The service pages are for the person comparing quotes for a panel upgrade. The license and insurance are for the person deciding whether to let you into their walls.',
          ],
          bullets: [
            '**Click-to-call on every screen,** pinned to the top of a phone so it never scrolls away.',
            '**Your license number and insurance,** shown plainly, not buried in a footer.',
            '**Real photos of real work:** panels you tidied, chargers you mounted, not stock images of a hard hat.',
            '**A quote form with four fields or fewer,** because nobody fills out twelve fields with the lights off.',
            '**The towns you cover,** named, so visitors and Google know you serve them.',
          ],
        },
        {
          question: 'How is an electrician’s website different from a plumber’s or a handyman’s?',
          paragraphs: [
            'An electrician’s site has to carry more trust than most trades, because fire and shock are real fears. A leaking tap is annoying; a hot outlet is frightening, and that changes what a visitor needs to see before they ring.',
            'It also has two kinds of visitor on the same page. The emergency caller needs a number and reassurance in five seconds. The planned-work buyer, thinking about an EV charger or a service upgrade, wants detail, examples and a clear next step. We design the top of each page for the first and the rest for the second.',
          ],
        },
        {
          question: 'Which pages bring an electrician the most leads?',
          paragraphs: [
            'Individual service pages bring the most leads, because people search for the specific job, not for “electrical services”. A page called EV charger installation can match someone searching for exactly that; a general services page cannot.',
            'For most electricians the pages worth building first are the jobs that are both common and well paid. We decide the order with you, based on what you want more of.',
          ],
          bullets: [
            'EV charger installation',
            'Electrical panel and service upgrades',
            'Emergency electrical repair',
            'Outlets, switches and GFCI protection',
            'Ceiling fans, lighting and outdoor lighting',
            'Whole-house surge protection and generator hookups',
            'Commercial and tenant work, if you do it',
          ],
        },
        {
          question: 'Should an electrician put prices on the website?',
          paragraphs: [
            'Yes, for standard jobs, give a starting price or a range and say what changes it. Showing prices filters out people who were never going to hire you and builds trust with the ones who were.',
            'You do not need a price list for everything. A line such as “ceiling fan installation from $X, more if we need to run new wiring” is enough. We help you work out which jobs are safe to price and which are better as “call for a quote”, and we never publish a figure you have not approved.',
          ],
        },
        {
          question: 'How fast does an electrician’s website need to load?',
          paragraphs: [
            'It should load fast enough that the call button appears before the visitor’s thumb moves. Google treats a largest-content paint under 2.5 seconds as good, and phone connections in a basement or a car are slower than your office wifi.',
            'We build with lightweight pages, compressed real photos and no heavy scripts, then test on a phone, not just a desktop.',
          ],
        },
        {
          question: 'How much does an electrician website cost?',
          paragraphs: [
            'Our Growth Package starts at $1,500 and covers the website, your Google Business Profile and local SEO for your service area. The price rises with the number of service and town pages, and you get a written quote before any work starts.',
            'A low-risk way to start is the free website and Google profile audit, so you can see what is holding you back before spending anything.',
          ],
        },
        {
          question: 'How does the process work?',
          paragraphs: [
            'It runs in four steps, and you see working pages before launch. First we audit your current site and Google profile and agree which jobs you want more of. Then we plan the pages, write them with you, build them, and launch with Search Console set up so we can watch what happens.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Do I need a website if I already get work from referrals and Facebook?',
          a: 'Referrals and Facebook are good, but neither shows up when a stranger searches “electrician near me”. A website with a page for each job gives you a way to be found by people who have never heard of you.',
        },
        {
          q: 'Can customers request a quote from their phone?',
          a: 'Yes. We build a short quote form that works on a phone and can accept a photo of the panel or the job, so you can quote more accurately before you drive out.',
        },
        {
          q: 'Will the website help me appear on Google Maps?',
          a: 'It helps, but the map ranking also depends on your Google Business Profile and reviews. Our Growth Package covers the profile as well as the site, because the two work together.',
        },
        {
          q: 'How long does it take to build an electrician website?',
          a: 'It depends on the number of pages. A focused site with your main services is usually quicker than one with many town pages; we give you a timeline in the written quote.',
        },
        {
          q: 'Can I show my license and insurance on the site?',
          a: 'Yes, and you should. We add your license number, insurance and any manufacturer or charger-installer certifications you hold, near every call button. We only show credentials you confirm are current.',
        },
        {
          q: 'Do you build EV charger pages?',
          a: 'Yes. EV charger installation is a search with real intent behind it, so it gets its own page covering what you install, how the process works and what affects the price.',
        },
      ],
      table: {
        heading: 'How do electrician website options compare?',
        intro: 'Electricians usually choose between four routes. The figures are typical market ranges for the US, so use them to sense-check a quote.',
        headers: ['Option', 'Typical cost (US)', 'Best for', 'Watch out for'],
        rows: [
          ['DIY website builder', 'Roughly $15–$50 a month, plus your time', 'A first simple site while you are starting out', 'Hard to build a separate page for every electrical service'],
          ['Freelancer', 'Roughly $500–$2,500 one-off', 'A custom look on a modest budget', 'Ask who owns the site and who fixes it later'],
          ['Marketing agency', 'Roughly $2,000–$10,000 or more', 'Larger firms that want a full marketing package', 'Check the contract length and what gets reported'],
          ['Devtimize', 'Websites from $1,000; Growth Package from $1,500', 'Electricians who want service pages, a tuned Google profile and local SEO in one project', 'A small studio, so capacity is limited'],
        ],
        note: 'Typical ranges for general comparison only, not quotes. Compare what is included, not just the price.',
      },
      whatYouGet: {
        heading: 'What do you get from Devtimize as an electrician website design company?',
        intro: 'The site is built around the jobs an electrician is searched for, not around a generic template.',
        bullets: [
          'A separate page for each service you want more of, such as panel upgrades, EV chargers, rewiring and emergency call-outs.',
          'A tap-to-call button on every screen and a clear line for emergencies.',
          'A trust block with your licence, insurance and any approvals you hold, where you hold them.',
          'Google Business Profile optimization and local SEO in the Growth Package, so the site and the profile agree.',
          'A written quote first, and working pages for you to approve before launch.',
        ],
      },
      cta: {
        heading: 'Find out what your site is costing you',
        text: 'Get a free website and Google profile audit. We will show you what electricians near you are doing better and what to fix first.',
        label: 'Get a free website & Google profile audit',
      },
    },

    /* --------------------------------------------------------------------- SEO */
    seo: {
      updated: '2026-12-29',
      metaTitle: 'SEO for Electricians: Google Maps & Local Rankings | Devtimize',
      metaDescription:
        'SEO for electricians: Google Business Profile, service and town pages, reviews and technical fixes, with a UK case study. No position is guaranteed.',
      h1: 'Electrician SEO That Puts You in Front of Local Searches',
      kicker: 'Electrician SEO',
      answer:
        'SEO for electricians is the work that makes your business show up when someone nearby searches for an electrician. It combines a complete Google Business Profile, a separate page for each service and town, steady reviews and a technically clean site. It is slow, honest work, and nobody can guarantee a position.',
      sections: [
        {
          question: 'How do electricians show up in Google Maps?',
          paragraphs: [
            'Google decides who appears in the map results using relevance, distance and prominence. Relevance is how well your profile and site match the search, distance is how close you are to the searcher, and prominence is how well known and trusted you look, mostly through reviews and mentions.',
            'You cannot change where your shop is, so the work is on the other two. Pick the right primary category, list every service you really do, add real photos, set your service area and keep your details identical everywhere. Then give Google a reason to trust you with reviews that mention the job and the town.',
          ],
        },
        {
          question: 'Which searches matter most for an electrician?',
          paragraphs: [
            'The searches that matter most are the ones that end in a phone call: “emergency electrician [town]”, “electrician near me” and specific jobs such as EV charger installation or panel upgrade. They are less common than broad terms and far more valuable.',
            'We map the searches in your area, check who is ranking, and decide which ones you can realistically win first. A new electrician in a crowded city may start with specific jobs and nearby towns before going after the biggest term.',
          ],
        },
        {
          question: 'What does SEO for electricians include?',
          paragraphs: [
            'It includes five pieces of work that fit together. None of them is a trick, and skipping one weakens the others.',
          ],
          bullets: [
            '**Google Business Profile:** categories, services, hours, service area, photos and posts, kept accurate.',
            '**Service pages:** one page per job, written in plain language with real detail.',
            '**Town pages:** only for towns you really cover, with local specifics so they are not copies of each other.',
            '**Reviews:** a simple routine for asking after every job and replying to every review.',
            '**Technical clean-up:** broken redirects, pages competing for the same search, weak internal links and indexing problems.',
          ],
        },
        {
          question: 'Has this worked for an electrician before?',
          paragraphs: [
            'Yes. Parker Electrical Solutions, a NICEIC-approved electrician serving Essex and London in the UK, went from very little visibility to page 1 for several core local searches between May and July 2026, including “commercial electrician Essex” and “electrician Southend”.',
            'The work was technical SEO fixes, dedicated service and town pages, and content written to answer buyer questions directly. Rankings were checked by hand in private windows and monitored in Search Console, and the project is ongoing. Read the [full case study](/blog/parker-electrical-solutions-seo-case-study). It is a UK example, and results in the US depend on your area and competition.',
          ],
        },
        {
          question: 'How long does electrician SEO take?',
          paragraphs: [
            'Expect months, not days. Parker’s page-1 results arrived over a period of about three months, between May and July 2026, and we are still building on them. A fix to a broken redirect can show up quickly, but trust and reviews build slowly.',
            'Anyone promising page 1 in a week is selling something. We tell you what we have changed, what we are watching and what has moved, using Search Console data.',
          ],
        },
        {
          question: 'Can you guarantee me the top spot on Google?',
          paragraphs: [
            'No, and nobody honest can. Google controls the results, and your competitors are working too. What we can promise is the work: a clean profile, strong pages, a review routine and honest reporting on what moves.',
          ],
        },
        {
          question: 'How is this different from paying for leads on a directory?',
          paragraphs: [
            'Directory leads are rented and shared, while SEO builds something you own. A paid lead is often sent to several electricians at once, so you pay to race them. A page that ranks keeps sending calls to you without a per-lead fee.',
          ],
        },
        {
          question: 'What does electrician SEO cost?',
          paragraphs: [
            'Our Growth Package starts at $1,500 and includes the website, Google Business Profile optimization and local SEO for your service area. If you already have a site, we start with a free audit and quote the fixes that matter.',
          ],
        },
      ],
      faqs: [
        {
          q: 'How do I get more reviews as an electrician?',
          a: 'Ask the same day, while the job is fresh, and send a direct link by text. Reply to every review, and mention the type of job and the town naturally in your replies.',
        },
        {
          q: 'Do I need a page for every town I serve?',
          a: 'Only for towns you genuinely cover, and each needs local detail. Many near-identical pages with the town name swapped can do more harm than good.',
        },
        {
          q: 'Will SEO help with EV charger and panel upgrade jobs?',
          a: 'Yes. Those are specific searches with a clear buying intent, and a dedicated page for each is one of the most effective things an electrician can add.',
        },
        {
          q: 'Can I do my own Google Business Profile?',
          a: 'You can. The common mistakes are the wrong primary category, missing services and inconsistent details, which a short audit usually finds.',
        },
        {
          q: 'How will I know it is working?',
          a: 'Through calls, quote requests and map views, plus Search Console data on the searches you appear for. We check rankings in a private window so your own history does not skew them.',
        },
        {
          q: 'Does SEO help me appear in AI answers too?',
          a: 'It can. Clear pages that answer buyer questions directly, consistent business details and genuine reviews make you easier for search engines and AI assistants to understand and cite. Nobody can guarantee a placement.',
        },
      ],
      cta: {
        heading: 'See where you stand in your area',
        text: 'Get a free website and Google profile audit. We will show you the searches you are missing and the quickest fixes.',
        label: 'Get a free website & Google profile audit',
      },
    },

    /* ------------------------------------------------------------ AI RECEPTIONIST */
    'ai-receptionist': {
      metaTitle:
        'Electrician Answering Service: AI Receptionist | Devtimize',
      metaDescription:
        'An AI receptionist for electricians answers every call, takes job details and flags emergencies to your phone. Setup from $1,000. Hear a live demo.',
      h1:
        'AI Receptionist for Electricians: A 24/7 Electrician Answering Service',
      kicker: 'Electrician answering service',
      answer:
        'An AI receptionist for electricians is a 24/7 answering service that picks up your business line, finds out the problem and the address, books a visit or takes a message, and flags urgent calls to your mobile. Setup typically costs $1,000 to $3,000 plus $250 to $1,200 a month, depending on call volume.',
      sections: [
        {
          question: 'Can an AI receptionist answer calls for an electrician?',
          paragraphs: [
            'Yes. It answers in a natural voice, asks the questions you would ask, and either books the visit or sends you the details. The setup is built around your services, your service area and your rules for what counts as urgent.',
            'It works best on routine calls: quote requests, EV charger enquiries, outlets that stopped working and appointment bookings. It does not diagnose faults or give firm prices over the phone.',
          ],
        },
        {
          question: 'What happens when someone calls with an electrical emergency?',
          paragraphs: [
            'Urgent calls are flagged and passed to your mobile straight away. We agree with you what counts as urgent, so a call about a hot panel or a total outage reaches you instead of waiting for morning.',
            'For urgent but not dangerous situations, such as a dead panel or no power on half the house, it collects the address, the symptoms and a callback number and passes them on immediately, so you decide whether to go.',
          ],
        },
        {
          question: 'Why do electricians miss so many calls?',
          paragraphs: [
            'Electricians miss calls because the work makes answering impossible. You are inside a panel, on a roof, working near live equipment or driving between jobs, and picking up is either unsafe or rude to the customer in front of you.',
            'The calls that slip past are often the valuable ones: the evening caller comparing three electricians for a panel upgrade, or the storm-night caller who rings down the list until someone answers. A missed call becomes a lost job because the next electrician picks up.',
          ],
        },
        {
          question: 'Will it cope with storms, outages and busy seasons?',
          paragraphs: [
            'Yes, this is where it earns its keep. When a storm knocks out power, a dozen people ring at once, and a person can only take one call at a time. The receptionist answers all of them, sorts the urgent from the routine and gives you a clean list.',
            'It also handles the quieter seasonal waves: summer overload calls, holiday lighting and outdoor outlet enquiries in autumn, and a steady flow of EV charger questions through the year.',
          ],
        },
        {
          question: 'What can an AI receptionist not do for an electrician?',
          paragraphs: [
            'It cannot give a firm quote without seeing the job, promise an arrival time you have not agreed, or judge whether a situation is safe. Those stay with you.',
            'We configure it to say so plainly: it offers a visit and never invents a price or a diagnosis. If a caller asks to speak to a person, it takes a message or passes the call on.',
          ],
        },
        {
          question: 'How much does an AI receptionist for an electrician cost?',
          paragraphs: [
            'Setup typically costs $1,000 to $3,000, and monthly fees run $250 to $1,200 depending on call volume and what it connects to. A solo electrician with modest call volume usually sits at the lower end. We give an exact quote after a short call about your hours and how many calls you get.',
            'A low-risk way to start is with after-hours and busy-time calls only, so you see how many jobs were slipping away before committing further. Read our [cost guide](/blog/how-much-does-an-ai-receptionist-cost) for what drives the price.',
          ],
        },
        {
          question: 'Can I hear it before I commit?',
          paragraphs: [
            'Yes. Try the live voice demo on our [demo page](/demo) or on the [AI receptionist page](/ai-receptionist), then tell us your services and areas and we will set up a version that sounds like your business.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Will callers know they are talking to an AI?',
          a: 'It does not pretend to be a person and answers honestly if asked. In practice, callers mostly care that someone picks up, understands the problem and the job gets booked.',
        },
        {
          q: 'Can it book appointments for me?',
          a: 'Yes. It books appointments and takes the caller’s name, number, address and the problem. We confirm exactly how bookings reach you when we scope the setup.',
        },
        {
          q: 'What if I am already on a call or on a job?',
          a: 'That is the main use. Every call is answered, so you are never choosing between the customer in front of you and the one on the phone.',
        },
        {
          q: 'Does it work after hours and on weekends?',
          a: 'Yes. It answers around the clock, and we set the rules with you for which calls alert you straight away and which wait until morning.',
        },
        {
          q: 'What if a caller wants to talk to a person?',
          a: 'It takes a message or passes the call on, depending on the rules we set with you. It never keeps a caller stuck talking to it.',
        },
        {
          q: 'Is it worth it for a one-person electrician?',
          a: 'It can be, if you miss calls that would have become jobs. Count the calls you miss in a week and multiply by what an average job is worth, using our [missed-call revenue guide](/blog/how-much-revenue-does-a-missed-call-cost).',
        },
      ],
      table: {
        heading: 'How does an AI receptionist compare with voicemail and a human answering service?',
        intro: 'When a customer is standing next to a dead panel, what happens in the first ten seconds of the call decides who gets the job.',
        headers: ['Option', 'What it costs', 'What the caller gets', 'Where it falls short'],
        rows: [
          ['Voicemail', 'Usually free with your phone plan', 'A beep and a wait', 'A caller with an electrical problem rarely leaves a message'],
          ['Human answering service', 'Typically a monthly plan plus per-call or per-minute charges, varying by provider', 'A person who takes a message, often around the clock', 'Cost rises with call volume, and knowledge of electrical jobs varies'],
          ['AI receptionist (Devtimize)', '$1,000 to $3,000 setup, $250 to $1,200 a month', 'An immediate answer, questions about the problem and address, a booked visit or taken details', 'Not a replacement for emergency services, and it will not diagnose or quote a fault'],
        ],
        note: 'Typical ranges for general comparison only, not quotes. Compare what is included, not just the price.',
      },
      whatYouGet: {
        heading: 'What do you get with the Devtimize AI receptionist for electricians?',
        intro: 'We configure it around your services, your area and the way you handle urgent calls.',
        bullets: [
          'It answers every call in a natural voice, day and night.',
          'It asks what the problem is, where it is and how soon the caller needs help.',
          'It books appointments and takes the caller’s name, number, address and problem.',
          'It flags urgent calls to your mobile, using rules we agree with you.',
          'Setup within 48 hours of agreeing the scope, and a live demo you can try first.',
        ],
      },
      cta: {
        heading: 'Stop losing jobs to voicemail',
        text: 'Hear a live demo, then tell us your hours and services and we will quote a setup that fits your call volume.',
        label: 'Book a free demo call',
      },
    },
  },

  related: [
    { label: 'Electrical Instincts: Harlow electrician website', href: '/projects/electrical-instincts-harlow' },
    { label: 'Starlit Electrical: Birmingham electrician website', href: '/projects/starlit-electrical-birmingham' },
    { label: 'Fix UK Electricians: 24-hour emergency website', href: '/projects/fix-uk-electricians' },
    { label: 'Parker Electrical Solutions: project page', href: '/projects/parker-electrical-solutions' },
    { label: 'Missed call cost calculator', href: '/missed-call-cost-calculator' },
    { label: 'How much does an electrician website cost?', href: '/blog/how-much-does-an-electrician-website-cost' },
    { label: 'SEO case study: Parker Electrical Solutions', href: '/blog/parker-electrical-solutions-seo-case-study' },
    { label: 'Local SEO for electricians', href: '/blog/local-seo-for-electricians' },
    { label: 'Parker Electrical Solutions project', href: '/projects/parker-electrical-solutions' },
  ],
};
