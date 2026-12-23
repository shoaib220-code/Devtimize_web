import type { Trade } from './types';

/**
 * Handyman entry for the trade system. All copy is written for handymen only.
 * There is no published handyman SEO or revenue result yet, so none is claimed:
 * the proof slots are placeholders, and the two concept builds are described as demos.
 */
export const handyman: Trade = {
  slug: 'handyman',
  name: 'Handyman',
  plural: 'Handymen',

  home: {
    metaTitle: 'Handyman Marketing: Website, Google & Calls | Devtimize',
    metaDescription:
      'Marketing for handyman businesses: a website with a page for every job, a tuned Google Business Profile and an AI receptionist for calls you miss.',
    h1: 'Handyman Marketing: Website, Google Profile and Answered Calls',
    answer:
      'A handyman gets more work when three things line up: a website with a page for each job people search for, a Google profile that shows up in the map results, and a phone that gets answered while you are on a ladder. We build and tune all three, and the Growth Package starts at $1,500.',
  },

  hub: {
    blurb:
      'A handyman sells a long list of small jobs, so a single services page loses most of them. We give each job its own page and make sure the phone gets answered.',
    callPattern: 'Lots of small jobs, price-shoppers, weekend and evening enquiries, and busy stretches around moves and holidays.',
  },

  painPoints: [
    {
      title: 'A long list of jobs on one page',
      desc: 'Hanging a TV, patching drywall, assembling a wardrobe and fixing a gate are different searches. One “Services” page cannot rank for all of them, so none of them gets found.',
    },
    {
      title: 'Customers cannot tell what you charge',
      desc: 'Small jobs are bought on price. When a visitor sees no range or starting price, they assume you are expensive and call someone who shows a number.',
    },
    {
      title: 'Angi and Thumbtack sit between you and the customer',
      desc: 'Those platforms sell the same enquiry to several handymen. You compete on price for a lead you paid for, instead of getting calls that are yours alone.',
    },
    {
      title: 'Hard to tell if you cover their area',
      desc: 'A homeowner on the edge of your range wants to know quickly whether you come out to them. If your service area is vague, they do not risk the call.',
    },
  ],

  callPatterns: {
    emergencies:
      'True emergencies are uncommon but they do happen: a pipe weeping under a sink, a front door that will not lock, a window smashed in a storm. The callers want someone to answer and say yes or no, fast.',
    seasonality:
      'The year has a rhythm. Spring brings fences, gates and decks, moves peak in summer and bring punch lists, autumn is touch-up painting and weatherproofing, and the weeks after the holidays are full of flat-pack furniture and TV mounts.',
    afterHours:
      'Most homeowners think about repairs on evenings and weekends, when they are home and looking at the problem. That is also when you are off or on a job, so enquiries stack up unanswered until Monday.',
  },

  customerSearches: [
    'handyman near me',
    'handyman [town]',
    'TV mounting [town]',
    'drywall repair near me',
    'furniture assembly service',
    'ceiling fan installation near me',
    'fence repair [town]',
    'how much does a handyman cost',
  ],

  proof: {
    kind: 'placeholder',
    testimonialPlaceholder: '{{HANDYMAN_TESTIMONIAL_1}}',
    caseStudyPlaceholder: '{{HANDYMAN_CASE_STUDY}}',
  },

  services: {
    /* ------------------------------------------------------------ WEBSITE DESIGN */
    'website-design': {
      metaTitle:
        'Websites & Local SEO for Handymen | Devtimize',
      metaDescription:
        'Who builds websites and local SEO for handymen? Devtimize: a page for every job, a tuned Google profile and click-to-call. Growth Package from $1,500.',
      h1:
        'Who Builds Websites and Local SEO for Handymen?',
      kicker: 'Handyman websites',
      answer:
        'Devtimize builds websites and local SEO for handymen: a page for every job you do, click-to-call buttons, a quote form that takes photos and a tuned Google Business Profile. Website projects start from $1,000, and the Growth Package, which adds the Google profile and local SEO, starts at $1,500, quoted in writing first.',
      sections: [
        {
          question: 'What should a handyman website include?',
          paragraphs: [
            'A handyman website should have a page for each job you do, a tap-to-call and text button, your service area, real photos of your work and a quote form that takes a photo. The rest is polish.',
            'The reason for the list is simple. People do not search for “handyman services”. They search for the thing that is bothering them, so the site has to have a page that matches it.',
          ],
          bullets: [
            '**One page per job:** drywall repair, interior painting, TV mounting, furniture assembly, door and window repair, light and ceiling fan installs, fence and deck repair, small plumbing fixes.',
            '**A call and a text button on every screen,** because plenty of people would rather text a handyman than ring.',
            '**Your service area by town and ZIP code,** so visitors can tell at a glance whether you cover them.',
            '**Before-and-after photos from your own jobs,** not stock images of a toolbox.',
            '**A quote form that accepts a photo** of the broken door or the hole in the wall.',
          ],
        },
        {
          question: 'How do I get customers to see that I am not the expensive option?',
          paragraphs: [
            'Show a starting price or a range for the jobs you can price without seeing them. Small-job customers decide on price quickly, and a number tells them you are in their range before they pick up the phone.',
            'A line such as “TV mounting from $X, more for brick or hidden wires” does the work. We help you pick which jobs get a number and which stay “send us a photo for a quote”, and nothing goes up that you have not approved.',
          ],
        },
        {
          question: 'Does a handyman website need to say what I am licensed for?',
          paragraphs: [
            'Yes, but be careful what you promise, because handyman licensing rules differ from state to state. What a handyman may do without a contractor license, and up to what job value, depends on where you work.',
            'We write each service page around the work you are allowed to do, show your license and insurance where they exist, and never describe a job you should not take on. Check the rules for your state, and tell us what applies so the pages match.',
          ],
        },
        {
          question: 'Why do before-and-after photos matter so much for a handyman?',
          paragraphs: [
            'Before-and-after photos are the closest thing a handyman has to a showroom. Your product is a repair, and a customer cannot judge that from a description, but a patched wall that no one can find the edge of tells the story at once.',
            'We design a gallery that works on a phone, with a slider for the comparison, and label every photo with the job and the town. If you do not have good photos yet, we show you what to take on your next few jobs.',
          ],
        },
        {
          question: 'How is a handyman site different from an electrician or plumber site?',
          paragraphs: [
            'A handyman site is a menu of many small jobs, while a specialist trade site is built around fewer, bigger ones. A handyman has to make a long list easy to scan and each item easy to book, because the average job is small and the customer may have three of them.',
            'It also helps to sell the “list” itself. Plenty of homeowners keep a running list of small fixes and want one person to do them all in a visit, so a page about bundling jobs into one trip can bring in the larger bookings.',
          ],
        },
        {
          question: 'How much does a handyman website cost?',
          paragraphs: [
            'Our Growth Package starts at $1,500 and includes the website, your Google Business Profile and local SEO for your service area. The price depends mostly on how many job pages and area pages you want, and you get a written quote before anything starts.',
            'If you want to see what we would change first, ask for the free website and Google profile audit. We also built two demo handyman sites to show the style: a [scroll-driven concept](/projects/handyman-alive-workshop) and a [conversion-focused Sacramento concept](/projects/handyman-sacramento-concept). They are demos, not client projects.',
          ],
        },
        {
          question: 'What are the steps from start to finish?',
          paragraphs: [
            'There are four steps. We audit your current site and Google profile, agree the jobs and areas you want more of, build the pages and show you working versions before launch, then go live with tracking set up so we can see calls and quote requests.',
          ],
        },
      ],
      faqs: [
        {
          q: 'I already get jobs from Nextdoor and word of mouth. Do I still need a website?',
          a: 'Word of mouth and Nextdoor reach people who already know someone. A website reaches the stranger who types “handyman near me” or “TV mounting” into Google, and gives your referrals somewhere to check you out.',
        },
        {
          q: 'Can customers send me photos of the job?',
          a: 'Yes. The quote form takes a photo, which helps you give a firmer quote and saves a wasted trip for a job that turns out to be bigger than described.',
        },
        {
          q: 'Will the site help me show up in the Google map results?',
          a: 'It helps, but the map results also depend on your Google Business Profile and reviews. That is why the Growth Package covers the profile as well as the site.',
        },
        {
          q: 'How many job pages should I start with?',
          a: 'Start with the jobs you most want more of, usually six to eight. You can add more later as you see which ones bring calls.',
        },
        {
          q: 'Do I have to write the content myself?',
          a: 'No. We write the pages in plain language from a short conversation about how you work, and you approve everything before it goes live.',
        },
        {
          q: 'Can I show my service area if I work from home?',
          a: 'Yes. You can list the towns and ZIP codes you serve without publishing your home address, and the Google profile can be set up the same way.',
        },
      ],
      table: {
        heading: 'Who can build a handyman website and local SEO?',
        intro: 'A handyman has four realistic choices. The ranges are typical for the US and are there to help you compare.',
        headers: ['Who builds it', 'Typical cost (US)', 'Local SEO included?', 'A good fit if'],
        rows: [
          ['You, with a website builder', 'About $15–$50 a month, plus your time', 'Not usually; you do it yourself', 'You have the time and a page or two is enough'],
          ['A freelancer', 'About $500–$2,500 one-off', 'Sometimes; ask what is covered', 'You want a custom look and can manage it yourself afterwards'],
          ['A marketing agency', 'About $2,000–$10,000 or more', 'Often as a monthly service', 'You want a full-service package and have the budget'],
          ['Devtimize', 'Websites from $1,000; Growth Package from $1,500', 'Yes, in the Growth Package', 'You want a page for every job, a tuned Google profile and local SEO together'],
        ],
        note: 'Typical ranges for general comparison only, not quotes. Compare what is included, not just the price.',
      },
      whatYouGet: {
        heading: 'What do you get from Devtimize as a handyman website builder?',
        intro: 'We build for home-service businesses, so the site follows how people search for a handyman.',
        bullets: [
          'A page for every job you want more of, with a plain description, a price guide and photos.',
          'Click-to-call and text buttons on every screen, and a quote form that accepts a photo.',
          'Google Business Profile optimization and local SEO for your service area in the Growth Package.',
          'A written quote first, and working pages for you to approve before launch.',
          'No handyman case study to show yet, so we say so; our two concept builds are demos, not client work.',
        ],
      },
      cta: {
        heading: 'See what your current site is missing',
        text: 'Send us your site and your Google profile and we will tell you which jobs you are not showing up for and what to fix first.',
        label: 'Get a free website & Google profile audit',
      },
    },

    /* --------------------------------------------------------------------- SEO */
    seo: {
      updated: '2026-12-23',
      metaTitle: 'SEO for Handyman Services: Google Maps & Page 1 | Devtimize',
      metaDescription:
        'Handyman SEO for US businesses: Google Business Profile, job pages, reviews and local fixes. From $1,500 with a website, quoted in writing first.',
      h1: 'SEO for Handyman Services That Brings in Local Calls',
      kicker: 'Handyman SEO',
      answer:
        'Handyman SEO is the work that gets you to show up when someone nearby searches for a handyman or for a specific job such as TV mounting. It means a well-built Google profile, a page for each job and area, a steady flow of reviews and a site free of technical problems. It takes months, and no one can promise a rank.',
      sections: [
        {
          question: 'How does a handyman show up in the Google map results?',
          paragraphs: [
            'A handyman shows up in the map results by having a complete Google Business Profile, being close to the searcher and looking trusted through reviews. Google weighs relevance, distance and prominence, and you can only influence two of them.',
            'Start with the primary category, which should be the one that matches what most customers search, then add every job under services. Set your service area, upload real photos and keep your name, phone number and website identical everywhere they appear.',
          ],
        },
        {
          question: 'Can a small handyman outrank Angi, Thumbtack and the big home-improvement stores?',
          paragraphs: [
            'Not for the broadest terms, but yes for the searches that actually bring you work. The big platforms win “handyman” in general, while a local handyman can win “[job] in [town]” and the map results for the area around the shop.',
            'This is why we aim at specific jobs and nearby towns first. A page about patching drywall in a particular town, backed by reviews that mention the job, is something a national site cannot copy.',
          ],
        },
        {
          question: 'What searches should a handyman target?',
          paragraphs: [
            'A handyman should target the job-plus-place searches, since those come from people ready to hire. Examples are “TV mounting near me”, “drywall repair [town]” and “furniture assembly service”, plus the question searches such as “how much does a handyman charge”.',
            'We check who ranks for each one in your area, how strong they are, and pick the order that gives you the quickest wins. Question searches also feed the answers AI assistants give, so we write pages that answer them plainly.',
          ],
        },
        {
          question: 'What does handyman SEO include?',
          paragraphs: [
            'It includes five pieces of work, and they are designed to support one another.',
          ],
          bullets: [
            '**Google Business Profile tuning:** categories, services, service area, photos, questions and posts.',
            '**Job pages:** one for each job, with a straightforward description, a price guide and real photos.',
            '**Area pages:** only for towns you actually serve, each with local detail so they differ from one another.',
            '**Review routine:** a simple message after each job and a reply to every review.',
            '**Technical fixes:** redirects, duplicate pages that compete with each other, internal links and indexing problems.',
          ],
        },
        {
          question: 'What we do in the first 30 days',
          paragraphs: [
            'The first month goes on foundations, in this order. The number of pages depends on the written quote, and 30 days is not long enough to expect competitive rankings.',
          ],
          steps: [
            { title: 'Week 1: audit and plan', text: 'We check your site, your Google profile and who ranks for your jobs, then agree which jobs and towns come first.' },
            { title: 'Week 2: profile and technical fixes', text: 'We tune categories, services, service area and photos, and fix redirects, competing duplicate pages, internal links and indexing problems.' },
            { title: 'Week 3: job and area pages', text: 'We draft pages for the agreed jobs, and for towns you actually serve, for you to check.' },
            { title: 'Week 4: publish and set up reviews', text: 'Approved pages go live, you get a review message with a direct link, and we tell you what changed.' },
          ],
        },
        {
          question: 'Has this worked for a handyman?',
          paragraphs: [
            'We have not published a handyman SEO result yet, so we will not claim one. The closest proof is Parker Electrical Solutions, a UK electrician whose page-1 results between May and July 2026 came from the same method: technical fixes, dedicated service and town pages, and content that answers buyer questions. Read the [full case study](/blog/parker-electrical-solutions-seo-case-study).',
          ],
        },
        {
          question: 'How many reviews do I need before it works?',
          paragraphs: [
            'There is no magic number, and what matters more is that the reviews keep arriving and mention the job. A recent review that says “mounted our TV and hid the wires” helps you for that search more than ten that say “great guy”.',
            'We give you a short text you can send after each job with a direct link, and show you how to reply so that your replies add useful detail as well.',
          ],
        },
        {
          question: 'How long until I see results?',
          paragraphs: [
            'Expect a few months for rankings to move and sooner for the profile. Small fixes such as a corrected category can change your map results within weeks, while competitive searches take longer.',
            'We report on what we changed and what has moved, from Search Console and from checking your rankings in a private window. We do not promise a position, because nobody controls that.',
          ],
        },
        {
          question: 'Handyman SEO checklist you can do yourself',
          paragraphs: [
            'You can do these ten steps without hiring anyone. They take time more than skill.',
          ],
          steps: [
            { title: 'Pick the right primary category', text: 'Choose the one that matches what most customers ask you for, often “Handyman”.' },
            { title: 'List every job as a service', text: 'Drywall repair, TV mounting, furniture assembly and the rest, each named the way customers say it.' },
            { title: 'Set your real service areas', text: 'Add only the towns and ZIP codes you will actually drive to.' },
            { title: 'Match your details everywhere', text: 'Use the same business name, phone number and website on every listing.' },
            { title: 'Add job photos regularly', text: 'Use your own before-and-after shots, taken on the job.' },
            { title: 'Ask for a review after each job', text: 'Send a short text with your direct review link while the customer is still pleased.' },
            { title: 'Reply to every review', text: 'Thank them and mention the job naturally.' },
            { title: 'Make one page for each main job', text: 'Say what you do, where, roughly what it costs and how to book.' },
            { title: 'Test your site on a phone', text: 'Check that it loads quickly and that call and text buttons work with one tap.' },
            { title: 'Set up Google Search Console', text: 'Once a month, look at which searches you appear for and which pages are not indexed.' },
          ],
        },
        {
          question: 'Handyman SEO pricing: what does it cost?',
          paragraphs: [
            'Handyman SEO pricing with us starts at $1,500 for the Growth Package, which includes the website, the Google Business Profile and local SEO for your service area. If you already have a site, begin with the free audit and we will quote only the fixes that matter.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Is SEO better than paying Angi or Thumbtack for leads?',
          a: 'They are different. Paid leads are rented and often shared with other handymen, while SEO builds pages and a profile you own. Many handymen use both while the SEO takes hold.',
        },
        {
          q: 'Which Google category should a handyman choose?',
          a: 'Choose the primary category that matches the work most customers ask for, which for many is “Handyman”, then add related categories and every job as a service. We check this in the audit.',
        },
        {
          q: 'Do I need a page for every town?',
          a: 'Only for towns you really cover, and each page needs its own local detail. Dozens of pages with the town name swapped look thin and can hold the site back.',
        },
        {
          q: 'Will SEO help me get jobs from AI assistants?',
          a: 'It can. Clear pages that answer questions such as what a TV mounting costs, plus consistent details and real reviews, make it easier for assistants to understand and quote you. There are no guarantees.',
        },
        {
          q: 'What if I only want to work in a few ZIP codes?',
          a: 'That is fine, and often best. We aim the profile and pages at those ZIP codes and nearby towns so you attract jobs you want to drive to.',
        },
        {
          q: 'How will I know whether it is working?',
          a: 'You will see calls, text messages and quote requests, plus Search Console data on the searches you appear for. We tell you plainly what moved and what did not.',
        },
      ],
      cta: {
        heading: 'Find the searches you are missing',
        text: 'Get a free audit of your site and Google profile and we will show you the jobs and towns where a competitor is getting your calls.',
        label: 'Get a free website & Google profile audit',
      },
    },

    /* ------------------------------------------------------------ AI RECEPTIONIST */
    'ai-receptionist': {
      metaTitle:
        'AI Receptionist for a Handyman Business | Devtimize',
      metaDescription:
        'An AI receptionist for handymen answers calls while you work, collects the job and address and books estimates. Setup from $1,000.',
      h1:
        'AI Receptionist for a Handyman Business: Never Miss a Job Call',
      kicker: 'Handyman answering service',
      answer:
        'An AI receptionist for a handyman business answers the phone while you work, asks what the job is and where, and books an estimate or takes the details. Setup typically costs $1,000 to $3,000 plus $250 to $1,200 a month, depending on call volume. It flags urgent calls to your mobile.',
      sections: [
        {
          question: 'Can an AI receptionist answer the phone for a handyman?',
          paragraphs: [
            'Yes. It answers in a natural voice, asks the questions you would ask, and books a visit or takes the details for you. We set it up around your jobs, your area and the way you like to quote.',
            'It fits a handyman well because the calls are short and similar: what needs doing, where, and when. It is not a replacement for you on the day, and it should not guess at a price for a job it cannot see.',
          ],
        },
        {
          question: 'What does it ask a caller?',
          paragraphs: [
            'It asks what the job is, the address or ZIP code, how soon they need it and whether they can send a photo. Those four answers are what you need to decide whether the job is worth a visit.',
          ],
          bullets: [
            'The job: mounting a TV, patching a hole, fixing a door that sticks.',
            'The location, so you can see at a glance whether it is in your area.',
            'The timing: this week, no rush, or urgent.',
            'A name and a callback number, so you can reply from your phone.',
          ],
        },
        {
          question: 'What about people who only want to know the price?',
          paragraphs: [
            'It can quote the starting prices and ranges you approve, and tell the caller what changes the final price. Price-shoppers are a big share of handyman calls, and answering them clearly keeps the serious ones on the line.',
            'It will not give a firm quote for work it has not seen. For anything that needs a look, it offers to book an estimate or to take a photo, so the caller feels looked after and you are not stuck with a number you did not agree.',
          ],
        },
        {
          question: 'Will it stop me wasting time on jobs outside my area?',
          paragraphs: [
            'It helps, because every call comes with the address or ZIP code attached. You can see at a glance whether a job is inside your area and skip the ones that are not, before you spend time on a callback.',
            'You decide the edges. If you will travel for a bigger job, tell us and we set the questions to match.',
          ],
        },
        {
          question: 'What happens when something urgent comes in?',
          paragraphs: [
            'Urgent calls are flagged and passed to your mobile straight away. We agree in advance which jobs count as urgent, for example a leak under a sink, a door that will not lock or storm damage.',
          ],
        },
        {
          question: 'How much does an AI receptionist cost for a handyman?',
          paragraphs: [
            'Setup typically costs $1,000 to $3,000 with monthly fees from $250 to $1,200, depending on how many calls you get and what it connects to. A one-person handyman business with modest call volume tends to be at the lower end.',
            'To test it cheaply, you could start with evenings and weekends only, when you are least able to answer. See the [cost guide](/blog/how-much-does-an-ai-receptionist-cost) and the [handyman-specific guide](/blog/ai-receptionist-for-handyman-businesses).',
          ],
        },
        {
          question: 'Can I try it before I buy?',
          paragraphs: [
            'Yes, you can talk to the live demo on the [demo page](/demo) and then tell us your jobs and areas so we can tune a version to your business.',
          ],
        },
      ],
      faqs: [
        {
          q: 'I am a one-man business. Is an AI receptionist overkill?',
          a: 'It depends on how many calls you lose. Write down the calls you miss in a week and what an average job pays, then compare it with the monthly fee. Our [missed-call guide](/blog/how-much-revenue-does-a-missed-call-cost) walks through the sums.',
        },
        {
          q: 'What do I get after each call?',
          a: 'You get the caller’s name, number, address and the job. We confirm exactly how the details reach you when we scope the setup.',
        },
        {
          q: 'Can it book estimates?',
          a: 'Yes, it books appointments. We confirm how bookings reach you when we scope the setup.',
        },
        {
          q: 'What if a caller asks for a person?',
          a: 'It takes a message or passes the call on, following the rule we set. It does not trap anyone in the conversation.',
        },
        {
          q: 'Does it work in the evening and on Sundays?',
          a: 'Yes. It answers whenever the phone rings, and you decide which calls alert you right away and which wait for morning.',
        },
        {
          q: 'How quickly can it be set up?',
          a: 'We aim to have it running within 48 hours of agreeing the scope. The exact timing depends on what it needs to connect to.',
        },
      ],
      table: {
        heading: 'How does an AI receptionist compare with voicemail and a human answering service?',
        intro: 'Handyman calls are short and price-driven, and the caller will ring the next name on the list if yours goes unanswered.',
        headers: ['Option', 'What it costs', 'What the caller gets', 'Limits'],
        rows: [
          ['Voicemail', 'Usually free with your phone plan', 'A recording and a wait', 'Many callers hang up and ring another handyman'],
          ['Human answering service', 'Typically a monthly plan plus per-minute or per-call charges, varying by provider', 'A person who takes a message', 'Charges grow with call volume, and knowledge of your jobs varies'],
          ['AI receptionist (Devtimize)', '$1,000 to $3,000 setup, $250 to $1,200 a month', 'An immediate answer, questions about the job and address, a booked estimate or taken details', 'Does not replace you on site, and will not quote a job it cannot see'],
        ],
        note: 'Typical ranges for general comparison only, not quotes. Compare what is included, not just the price.',
      },
      whatYouGet: {
        heading: 'What do you get with the Devtimize AI receptionist for handymen?',
        intro: 'It is set up around your jobs, your area and how you like to quote.',
        bullets: [
          'It answers every call in a natural voice, including evenings and weekends.',
          'It asks what the job is, the address and how soon, and takes the caller’s name and number.',
          'It books appointments, and quotes only the starting prices and ranges you approve.',
          'It flags urgent calls to your mobile, using rules we agree with you.',
          'Setup within 48 hours of agreeing the scope, and a live demo you can try first.',
        ],
      },
      cta: {
        heading: 'Stop letting jobs go to the next handyman',
        text: 'Hear the live demo, then tell us your hours and the jobs you take and we will quote a setup that fits your call volume.',
        label: 'Book a free demo call',
      },
    },
  },

  related: [
    { label: 'Missed call cost calculator', href: '/missed-call-cost-calculator' },
    { label: 'How much does a handyman website cost?', href: '/blog/how-much-does-a-handyman-website-cost' },
    { label: 'How do handymen get more calls from Google Maps?', href: '/blog/how-do-handymen-get-more-calls-from-google-maps' },
    { label: 'How to choose a handyman marketing agency', href: '/blog/how-to-choose-a-handyman-marketing-agency' },
    { label: 'Can an AI receptionist answer calls for a handyman?', href: '/blog/ai-receptionist-for-handyman-businesses' },
    { label: 'Concept build: The Workshop', href: '/projects/handyman-alive-workshop' },
    { label: 'Concept build: Sacramento', href: '/projects/handyman-sacramento-concept' },
  ],
};
