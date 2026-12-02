import type { ContentFaq, ContentSection } from '@/lib/content-types';

export interface ServiceContent {
  /** 50–60 chars, keyword first. */
  metaTitle: string;
  intro: string[];
  sections: ContentSection[];
  faqs: ContentFaq[];
  related: { label: string; href: string }[];
}

/**
 * Long-form content for /services/[slug]. Prices are the published USD ranges from
 * lib/services-data.ts; local-currency quotes are given on a call.
 */
export const serviceContent: Record<string, ServiceContent> = {
  'web-development': {
    metaTitle: 'Custom Web Development — Next.js & React | Devtimize',
    intro: [
      'Devtimize builds custom websites, web applications, customer portals and online stores. We write the code ourselves — Next.js, React, Laravel, Flask or .NET Core, depending on the job — so your site is fast, secure and structured for search engines from the first commit.',
      'If you want a site that simply looks like a template, there are cheaper options. If you want one that loads quickly on a phone, ranks on Google and turns visitors into enquiries, that is what we build.',
    ],
    sections: [
      {
        heading: 'What is custom web development?',
        paragraphs: [
          'Custom web development means designing and coding a site specifically for your business rather than filling in a pre-built template. The advantage is control: only the code you need is shipped, the structure can match how customers search, and new features — bookings, payments, logins, integrations — can be added without fighting a theme.',
        ],
      },
      {
        heading: 'Who it is for',
        bullets: [
          'Local-service businesses — trades, clinics, law firms, restaurants — that need more enquiries from Google. See our industry pages for [dental practices](/industries/dentist-websites), [law firms](/industries/lawyer-websites) and [restaurants](/industries/restaurant-websites).',
          'Companies that need a customer or vendor portal, such as our [vendor shipment portal](/projects/vendor-portal).',
          'Retailers who want an online store, such as our [e-commerce platform](/projects/ecommerce-platform).',
          'Startups that need an MVP built properly. Read our guide to the [best tech stack for a SaaS MVP](/blog/best-tech-stack-saas-2026).',
        ],
      },
      {
        heading: 'What you get',
        bullets: [
          'Custom design based on your brand, not a recycled template.',
          'Mobile-first, optimised pages with Core Web Vitals checks.',
          'SEO built in: sitemap, canonical URLs, structured data, clean headings and internal links.',
          'Lead capture — forms, click-to-call, WhatsApp buttons and optional online booking.',
          'Admin tools so you can update content without calling a developer, where the project needs it.',
          'Deployment on modern hosting, launch checks and Google Search Console set-up.',
        ],
      },
      {
        heading: 'Technology we use',
        paragraphs: [
          '**Next.js and React** for fast, search-friendly front ends; **Laravel** and **PHP** for content-heavy and booking sites; **Flask** and **Python** where the project involves data or AI; **ASP.NET Core** for business portals; and **MongoDB, PostgreSQL or MySQL** for data. We pick the stack for the job and explain why, instead of using the same tool for everything.',
        ],
      },
      {
        heading: 'How a web project runs',
        steps: [
          { title: 'Discovery', text: 'We learn your goals, customers and what is wrong with the current site, then recommend a scope.' },
          { title: 'Architecture and content plan', text: 'Page structure, keyword targets and technical approach are agreed before design starts.' },
          { title: 'Design and development', text: 'We build in stages and share working pages for feedback.' },
          { title: 'QA and launch', text: 'Speed, mobile layout, forms, redirects and indexing are tested, then the site goes live and the sitemap is submitted.' },
          { title: 'Support', text: 'Updates and fixes continue under optional [maintenance and support](/services/maintenance).' },
        ],
      },
      {
        heading: 'Pricing',
        paragraphs: [
          'Web projects typically cost between $150 and $5,000 depending on scope. A simple business site sits at the lower end; a bilingual site, online store or customer portal costs more. You receive a written scope and exact price before any work starts. See the market pages for local-currency guides: [website development in Kuwait](/web-development-kuwait) (KWD) and [web development for UK small businesses](/web-development-uk) (GBP).',
        ],
      },
      {
        heading: 'Related work',
        paragraphs: [
          'Examples include the [Parker Electrical Solutions website](/projects/parker-electrical-solutions), which reached page 1 for core local searches (see the [SEO case study](/blog/parker-electrical-solutions-seo-case-study)), the [restaurant website](/projects/restaurant-site) and the [gym membership portal](/projects/gym-membership-portal). Browse all [projects](/projects).',
        ],
      },
    ],
    faqs: [
      { q: 'How long does a website take to build?', a: 'A simple site is usually delivered in one to three weeks. Larger portals and e-commerce builds take longer depending on scope; you get a timeline with your quote.' },
      { q: 'Will you make my site rank on Google?', a: 'We build it so search engines can crawl and understand it — sitemap, canonicals, schema, speed. Rankings depend on competition and content and take time. See our [SEO services](/seo-services-uk) for active help.' },
      { q: 'Do you build in WordPress?', a: 'Our main stacks are Next.js, React, Laravel, Flask and .NET Core. Tell us what you need and we will recommend the right tool.' },
      { q: 'Can you redesign my existing website?', a: 'Yes. We keep content that performs and redirect old URLs to new ones so a redesign does not reset your search visibility.' },
      { q: 'Do I need a maintenance plan?', a: 'It is optional. Monthly [maintenance and support](/services/maintenance) covers updates, fixes and monitoring if you want a regular arrangement.' },
    ],
    related: [
      { label: 'Website development in Kuwait', href: '/web-development-kuwait' },
      { label: 'Web development for UK small businesses', href: '/web-development-uk' },
      { label: 'SEO services in Kuwait', href: '/seo-services-kuwait' },
    ],
  },

  'mobile-desktop': {
    metaTitle: 'Mobile & Desktop App Development — Flutter, WPF | Devtimize',
    intro: [
      'Devtimize builds cross-platform mobile apps with Flutter and desktop software with WPF (C#) and Python. One shared codebase can serve iOS and Android; desktop tools run on Windows with the speed and offline reliability office software needs.',
    ],
    sections: [
      {
        heading: 'What we build',
        bullets: [
          '**Cross-platform mobile apps** for iOS and Android using Flutter — for example our [Event Push App](/projects/event-push-app) with real-time push notifications.',
          '**Windows desktop software** in WPF and C# — for example our [inventory and billing system](/projects/inventory-billing).',
          '**Python desktop tools** with Tkinter or pywebview — such as the [Emotion Detector](/projects/emotion-detector) and the [Aneel Dental Clinic Manager](/projects/aneel-dental-clinic), an offline app for patient records and appointments.',
          'Apps that sync data in real time, work offline and integrate with hardware or third-party APIs.',
        ],
      },
      {
        heading: 'Flutter or native?',
        paragraphs: [
          'For most business apps, one Flutter codebase delivers an iOS and Android app with native-feeling performance at a fraction of the cost of two separate builds. We recommend fully native only where a project needs platform-specific features Flutter cannot reach. Our comparison [Flutter vs React Native in 2026](/blog/flutter-vs-react-native-2026) explains the trade-offs.',
        ],
      },
      {
        heading: 'Who it is for',
        bullets: [
          'Businesses that want a customer-facing app without building two separate apps.',
          'Teams replacing spreadsheets with proper desktop software for inventory, billing or records.',
          'Organisations that need push notifications, offline mode or device integrations.',
        ],
      },
      {
        heading: 'How a mobile or desktop project runs',
        steps: [
          { title: 'UI/UX design', text: 'We design intuitive interfaces for touch or mouse and keyboard, and agree them with you first.' },
          { title: 'Cross-platform build', text: 'Shared logic is written once, with platform-specific parts only where needed.' },
          { title: 'Native optimisation', text: 'We tune performance and behaviour for each platform.' },
          { title: 'Deployment', text: 'We handle App Store and Google Play submission or direct distribution for desktop software.' },
        ],
      },
      {
        heading: 'Pricing',
        paragraphs: [
          'Mobile and desktop projects typically cost between $300 and $4,000 depending on features, platforms and integrations. A focused single-purpose app sits at the lower end; apps with accounts, sync and admin tools cost more. You get a written quote before work begins. Need a website to go with your app? See [web development](/services/web-development).',
        ],
      },
    ],
    faqs: [
      { q: 'Can one app work on both iPhone and Android?', a: 'Yes. With Flutter we build a single codebase that runs on both, with native-feeling performance.' },
      { q: 'Do you build Windows desktop software?', a: 'Yes — WPF and C# for business software, and Python (Tkinter, pywebview) for lighter tools. See our [inventory and billing system](/projects/inventory-billing).' },
      { q: 'Can the app work offline?', a: 'Yes, where the project needs it. Local storage such as SQLite lets apps work without internet and sync later.' },
      { q: 'Do you publish the app to the App Store and Google Play?', a: 'Yes, we manage the submission and release process as part of deployment.' },
      { q: 'How much does an app cost?', a: 'Typically $300–$4,000 depending on scope. You receive a written scope and price before work starts.' },
    ],
    related: [
      { label: 'AI & automation services', href: '/services/ai-automation' },
      { label: 'APIs & integrations', href: '/services/apis-integrations' },
      { label: 'Flutter vs React Native in 2026', href: '/blog/flutter-vs-react-native-2026' },
    ],
  },

  'ai-automation': {
    metaTitle: 'AI & Automation Services — Chatbots, RAG, AI Receptionist',
    intro: [
      'Devtimize builds practical AI: custom chatbots, retrieval-augmented (RAG) assistants, trading bots, workflow automation and an AI receptionist that answers business calls 24/7. We focus on systems that save real hours or capture real revenue, not demos.',
    ],
    sections: [
      {
        heading: 'What we build',
        bullets: [
          '**AI chatbots** for websites and support, grounded in your own information so they answer accurately. See [how much a custom chatbot costs](/blog/how-much-does-chatbot-cost).',
          '**RAG assistants** that search your documents and answer with sources. Our [Chatbot & RAG Assistant project](/projects/chatbot-rag) is an example; [RAG vs fine-tuning](/blog/rag-vs-fine-tuning-chatbots) explains when to use which.',
          '**Trading and data bots** with backtesting and live execution — see the [trading bot project](/projects/trading-bot) and the [Python trading bot guide](/blog/how-to-build-trading-bot-python).',
          '**AI receptionist** that answers calls, qualifies callers and books appointments. See the [AI receptionist](/ai-receptionist), the [demo](/demo), and market pages for [UK law firms](/ai-receptionist-law-firms-uk) and [Kuwait dental clinics](/ai-receptionist-dental-clinics-kuwait).',
          '**Computer vision and NLP** — for example the [Emotion Detector](/projects/emotion-detector), a CNN-based real-time application.',
          '**Workflow automation** connecting your tools and removing manual data entry.',
        ],
      },
      {
        heading: 'Who it is for',
        bullets: [
          'Businesses losing leads because calls or messages go unanswered.',
          'Teams repeating the same manual task every day or week.',
          'Founders who want an AI feature in their product built reliably.',
        ],
      },
      {
        heading: 'How an AI project runs',
        steps: [
          { title: 'Data analysis', text: 'We examine your data and workflow to find where automation will genuinely help.' },
          { title: 'Model selection', text: 'We choose the right approach and models for the job — often a hosted language model with your data attached, not a custom model.' },
          { title: 'Integration', text: 'We connect the system to your calendar, CRM, website or phone line.' },
          { title: 'Monitoring', text: 'We monitor outputs and refine prompts, data and rules over time.' },
        ],
      },
      {
        heading: 'Technology',
        paragraphs: [
          'Python, LangChain, OpenAI and other large-language-model APIs, TensorFlow for vision models and Pandas for data work — combined with Next.js or Flask front ends and standard cloud hosting.',
        ],
      },
      {
        heading: 'Pricing',
        paragraphs: [
          'AI and automation projects typically cost between $500 and $8,000 depending on complexity. The AI receptionist is priced separately as a setup plus a monthly fee; see the [AI receptionist pricing range](/ai-receptionist). For a market-specific guide, see [AI & automation services](/ai-automation-services).',
        ],
      },
    ],
    faqs: [
      { q: 'Is this real AI or just a script?', a: 'It uses large language models and, where appropriate, machine-learning models. We are open about what is AI, what is rules and what is ordinary code, and we only use AI where it helps.' },
      { q: 'Will a chatbot make things up?', a: 'Grounding the model in your own content (RAG) and adding fallbacks greatly reduces wrong answers. We test with real questions before launch and keep refining afterwards.' },
      { q: 'Can the AI receptionist speak Arabic?', a: 'Yes — it handles Arabic and English callers. See the [Kuwait dental clinic page](/ai-receptionist-dental-clinics-kuwait).' },
      { q: 'What does an AI project cost?', a: 'Typically $500–$8,000 depending on scope; the AI receptionist is a setup plus monthly fee. You get a written quote first.' },
      { q: 'Do you build trading bots?', a: 'Yes — with backtesting and live execution. Trading carries financial risk and no bot guarantees profit; we build and test the software, not investment advice.' },
    ],
    related: [
      { label: 'AI receptionist', href: '/ai-receptionist' },
      { label: 'AI automation services', href: '/ai-automation-services' },
      { label: 'Chatbot cost guide', href: '/blog/how-much-does-chatbot-cost' },
    ],
  },

  'apis-integrations': {
    metaTitle: 'API Development & Integration Services (REST, Stripe)',
    intro: [
      'Devtimize designs and builds secure REST and GraphQL APIs and connects your software to the services you rely on — payment gateways, push notifications, CRMs and third-party platforms — so your systems work as one.',
    ],
    sections: [
      {
        heading: 'What we build',
        bullets: [
          'Custom **REST and GraphQL APIs** with clear contracts and documentation.',
          '**Payment integrations** such as Stripe for checkout and subscriptions.',
          '**Notifications and messaging** such as OneSignal push, email and SMS — see the [Event Push App](/projects/event-push-app).',
          '**Webhook architectures** that keep systems in sync in real time.',
          '**Third-party service sync** with CRMs, calendars and AI services such as OpenAI.',
          '**Legacy system bridges** that let older software talk to modern tools.',
        ],
      },
      {
        heading: 'Who it is for',
        bullets: [
          'Businesses whose tools do not talk to each other and rely on manual re-entry.',
          'Products that need payments, notifications or AI added reliably.',
          'Teams that need a clean API so a mobile app and website share one back end — see [mobile and desktop development](/services/mobile-desktop).',
        ],
      },
      {
        heading: 'How an integration project runs',
        steps: [
          { title: 'API design', text: 'We define clear, secure contracts before writing code.' },
          { title: 'Security first', text: 'Authentication, authorisation and encryption are built in from the start.' },
          { title: 'Integration testing', text: 'We test every connection, including failure cases and retries.' },
          { title: 'Documentation', text: 'We deliver guides so your developers and partners can use the API.' },
        ],
      },
      {
        heading: 'Technology and pricing',
        paragraphs: [
          'Node.js, Python, PHP and ASP.NET Core back ends with PostgreSQL and other databases. API and integration projects typically cost between $200 and $3,000 depending on the number and complexity of systems. A written quote comes before any work.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you integrate Stripe or another payment provider?', a: 'Yes. We build checkout, subscription and webhook handling, and confirm the exact provider and flow on the discovery call.' },
      { q: 'Can you connect my existing software to a website or app?', a: 'Usually yes — through an API or a bridge layer, even for older systems. We review the system first and tell you what is feasible.' },
      { q: 'Do you document the APIs you build?', a: 'Yes. Clear documentation is part of the delivery so your team and partners can use it.' },
      { q: 'How much does an integration cost?', a: 'Typically $200–$3,000 depending on scope. You receive a written quote first.' },
    ],
    related: [
      { label: 'Web development services', href: '/services/web-development' },
      { label: 'AI & automation', href: '/services/ai-automation' },
      { label: 'Cloud & DevOps', href: '/services/cloud-devops' },
    ],
  },

  'cloud-devops': {
    metaTitle: 'Cloud & DevOps Services — AWS, Docker, CI/CD | Devtimize',
    intro: [
      'Devtimize sets up and manages the infrastructure behind your software: cloud environments on AWS and similar platforms, Docker containers, automated CI/CD pipelines and deployments to hosts such as Vercel — so releases are fast, repeatable and reliable.',
    ],
    sections: [
      {
        heading: 'What we do',
        bullets: [
          '**Cloud set-up** on AWS, GCP or Azure with sensible security and cost controls.',
          '**Docker containerisation** so the app runs the same everywhere.',
          '**CI/CD pipelines** with GitHub Actions that test and deploy automatically.',
          '**Serverless and managed hosting** such as Vercel for front-end and API workloads.',
          '**Infrastructure as code** with Terraform so environments are reproducible.',
          '**Performance and cost optimisation** to cut latency and cloud bills.',
        ],
      },
      {
        heading: 'Who it is for',
        bullets: [
          'Teams deploying by hand who want automated, low-risk releases.',
          'Products moving from a single server to scalable cloud infrastructure.',
          'Businesses whose site or app is slow, unreliable or expensive to host.',
        ],
      },
      {
        heading: 'How a DevOps project runs',
        steps: [
          { title: 'Audit', text: 'We review current infrastructure, deployments and costs.' },
          { title: 'Environment set-up', text: 'We build secure staging and production environments.' },
          { title: 'Automation', text: 'We automate build, test and deploy so releases need one click or a merge.' },
          { title: 'Optimisation', text: 'We monitor, then reduce latency and cost over time.' },
        ],
      },
      {
        heading: 'Pricing',
        paragraphs: [
          'Cloud and DevOps projects typically cost between $300 and $4,000 depending on the size of the environment and pipeline. A written quote comes first. Pair it with ongoing [maintenance and support](/services/maintenance) for monitoring and updates, or see [web development](/services/web-development) if the application itself also needs work.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you work with AWS, GCP and Azure?', a: 'Yes — we set up and manage environments on all three, and also deploy to platforms like Vercel.' },
      { q: 'What is CI/CD?', a: 'Continuous integration and deployment: every code change is automatically tested and, if it passes, deployed — which makes releases faster and safer.' },
      { q: 'Can you reduce my cloud bill?', a: 'Often. We review resource sizing, unused services and architecture, then optimise.' },
      { q: 'How much does it cost?', a: 'Typically $300–$4,000 depending on scope. You get a written quote first.' },
    ],
    related: [
      { label: 'Maintenance & support', href: '/services/maintenance' },
      { label: 'Web development', href: '/services/web-development' },
      { label: 'SEO troubleshooting', href: '/seo-troubleshooting' },
    ],
  },

  maintenance: {
    metaTitle: 'Website & App Maintenance and Support Plans | Devtimize',
    intro: [
      'Software is never finished. Devtimize’s maintenance and support service keeps your website or app secure, up to date and improving — with bug fixes, security patching, performance tuning and small feature updates under a simple monthly arrangement.',
    ],
    sections: [
      {
        heading: 'What is included',
        bullets: [
          '**Monitoring** of site health and performance.',
          '**Security patching** and dependency updates.',
          '**Bug fixes and troubleshooting** when something breaks.',
          '**Feature iteration and content updates** as your business changes.',
          '**Performance tuning** so pages stay fast.',
          '**SEO health checks** — sitemap, redirects, indexing and Search Console warnings. See [SEO troubleshooting](/seo-troubleshooting).',
        ],
      },
      {
        heading: 'Who it is for',
        bullets: [
          'Businesses whose website or app is live and who want someone responsible for it.',
          'Owners who do not want to hunt for a developer every time something needs changing.',
          'Companies that rely on a system built by Devtimize or another developer.',
        ],
      },
      {
        heading: 'How it works',
        steps: [
          { title: 'Monitoring', text: 'We track system health so problems are spotted early.' },
          { title: 'Update cycle', text: 'Security and feature updates are applied on a schedule.' },
          { title: 'Support desk', text: 'Requests and incidents get fast responses.' },
          { title: 'Review', text: 'We review progress periodically and plan what to improve next.' },
        ],
      },
      {
        heading: 'Pricing',
        paragraphs: [
          'Maintenance plans typically range from $100 to $1,000 per month depending on the size of the system and how much support you need. They are month-to-month. For one-off project work see [web development](/services/web-development), and for new features on an existing app see [mobile and desktop development](/services/mobile-desktop).',
        ],
      },
    ],
    faqs: [
      { q: 'Do I need a maintenance plan?', a: 'It is optional but sensible for any business-critical site or app: unpatched software is the most common cause of security problems and unexpected breakage.' },
      { q: 'Can you maintain a site you did not build?', a: 'Usually yes — we review the code and hosting first and tell you what is realistic.' },
      { q: 'Is it a long-term contract?', a: 'No. Plans are month-to-month.' },
      { q: 'How much does it cost?', a: 'Typically $100–$1,000 per month depending on scope.' },
    ],
    related: [
      { label: 'Web development', href: '/services/web-development' },
      { label: 'Cloud & DevOps', href: '/services/cloud-devops' },
      { label: 'SEO troubleshooting', href: '/seo-troubleshooting' },
    ],
  },
};
