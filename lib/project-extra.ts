/**
 * Extra case-study copy for the project pages, layered over lib/projects-data.ts and lib/project-content.ts.
 * Rules: only facts that already exist in the project data, plus plain reasoning about why a design choice fits
 * that kind of business. No client quotes, no metrics, no results. Where a measured result is missing the page
 * shows nothing live; {{PROJECT_RESULT_<slug>}} is the slot to fill (it only renders in development).
 */
export interface ProjectExtra {
  /** Unique <title> without the brand suffix. */
  title: string;
  h1: string;
  /** 140-155 chars, unique per project. */
  metaDescription: string;
  imageAlt: string;
  /** Who the business is and what its customers need. */
  context: string[];
  /** Specific design decisions and why they fit. */
  decisions: { title: string; text: string }[];
  /** One sentence per feature, in the same order as project.features. */
  featureNotes: string[];
  stackNote: string;
  outcomeNote: string;
}

const NO_RESULTS = 'We have not been given measured results (enquiries, bookings or sales) for this project, so none are claimed here.';

export const projectExtra: Record<string, ProjectExtra> = {
  'adil-art-studio': {
    title: 'Fine Art Studio Website with Certificate Check',
    h1: 'Aadil Bhai Fine Art Studio: A Collector-Ready Art Storefront',
    metaDescription: 'Case study: a fine-art studio and academy website with online certificate-of-authenticity verification, an AI art advisor and four-currency pricing.',
    imageAlt: 'Homepage of the Aadil Bhai Fine Art Studio website showing ready masterpieces and the custom commission option',
    context: [
      'Aadil Bhai Fine Art Studio is a hand-painted fine art studio and academy. It sells ready-made original paintings, takes custom commissions and teaches art classes. Its buyers are collectors and gift-givers who often live in different countries, so they cannot stand in front of a canvas and judge it for themselves.',
      'That makes trust the main job of the website. A visitor deciding on an original painting wants three answers quickly: is it genuine, what does it cost in my currency, and how do I commission something of my own.',
    ],
    decisions: [
      { title: 'Make authenticity checkable, not just claimed', text: 'Every piece ships with a serialized Certificate of Authenticity, and the site lets a buyer verify a certificate online. A claim of authenticity is easy to make; a lookup anyone can run is harder to fake.' },
      { title: 'Show prices in the buyer’s currency', text: 'Pricing appears in PKR, USD, AED and GBP. Overseas collectors compare a price against what they know, and a converted figure removes one reason to leave and ask.' },
      { title: 'Give questions somewhere to go', text: 'An AI Art Advisor answers questions about pricing and proof of process, so a buyer gets an answer at any hour without waiting for the studio.' },
      { title: 'Keep ordering one step away', text: 'The gallery, the commission flow and the classes all lead to direct WhatsApp ordering, which suits a studio that already talks to its buyers one to one.' },
    ],
    featureNotes: [
      'Ready pieces and custom work sit side by side, so a visitor can buy now or ask for something made.',
      'A serial number on the certificate can be checked on the site to confirm the painting is genuine.',
      'The advisor handles first questions about price and how the work is made.',
      'Four currencies cover the studio’s local and overseas buyers.',
      'Art academy classes and WhatsApp ordering share the same simple route to the studio.',
    ],
    stackNote: 'The front end is React with TypeScript and Tailwind CSS, with an Express back end and Gemini AI behind the advisor. A server layer is the normal way to keep an AI service key out of the browser, and typed components keep a gallery with many pieces predictable to maintain.',
    outcomeNote: NO_RESULTS,
  },

  'aneel-dental-clinic': {
    title: 'Offline Dental Clinic Management App for Windows',
    h1: 'Aneel Dental Clinic Manager: An Offline Practice App',
    metaDescription: 'Case study: an offline Windows app for a dental clinic with patient records, appointments, payments, PDF reports and one-click backup, built in Python.',
    imageAlt: 'Dashboard of the Aneel Dental Clinic Manager Windows app showing patient records and appointments',
    context: [
      'Aneel Dental Clinic ran its daily work on paper registers: who was booked, what treatment a patient had and what they had paid. Paper works until a record is needed fast, a page is lost or a month of payments has to be added up.',
      'The clinic also could not count on a steady internet connection, so a cloud tool that stops working when the line drops would have created a new problem. The requirement was software that works on the clinic’s own computer, every day.',
    ],
    decisions: [
      { title: 'Run fully offline', text: 'Everything is stored in a local SQLite database on the clinic’s computer. Opening a record never depends on the internet, which is the point for a front desk that cannot stop when the connection does.' },
      { title: 'Ship it as a Windows executable', text: 'The app is packaged as a normal Windows program, so staff open it like any other application rather than starting a server or visiting a web address.' },
      { title: 'Protect the data with one-click backup and restore', text: 'Patient and payment records are the clinic’s most valuable data. A single backup and restore action is easier to use regularly than a manual file copy.' },
      { title: 'Print and export what the clinic already needs', text: 'PDF printouts and Excel export mean records can be handed to a patient or checked in a spreadsheet without retyping.' },
    ],
    featureNotes: [
      'Each patient has one record with their medical history and visits.',
      'Appointments are scheduled in the app and reminders help staff follow up.',
      'Visit charges and payments are tracked against the patient.',
      'Printable reports and spreadsheet export replace manual copying.',
      'Backup and restore protect the database in one action.',
    ],
    stackNote: 'The app uses Python and Flask for the logic, SQLite for storage, pywebview to show the interface as a desktop window and ReportLab to produce PDFs. That combination keeps everything on one machine with no database server to install or maintain.',
    outcomeNote: 'The clinic’s staff now run records, appointments and payments from one offline program instead of paper registers. ' + NO_RESULTS,
  },

  'apna-laptop': {
    title: 'Laptop Store Website with Order Tracking',
    h1: 'Apna Laptop Store: A Verified Laptop Shop With Order Tracking',
    metaDescription: 'Case study: an online laptop store with fixed prices, checkout, order tracking, loyalty points and a Firebase admin panel the owner runs without a developer.',
    imageAlt: 'Product listing page of the Apna Laptop store website showing fixed-price verified laptops',
    context: [
      'Apna Laptop is a laptop dealer in Nankana Sahib. It sells checked stock at fixed prices, and before the website most of its sales moved through chat and phone calls. That works for regular customers, but it gives a new buyer no way to see what is in stock, what it costs or where their order is.',
      'The store needed to feel safe to buy from and easy for the owner to run. Laptops are a considered purchase, so the site also had to help a buyer decide, not just list products.',
    ],
    decisions: [
      { title: 'Fixed prices on checked stock', text: 'The catalogue is a curated hub of verified, fixed-price laptops. A single honest price and a checked condition remove the haggling that makes buying used or refurbished equipment stressful.' },
      { title: 'Give buyers tools to decide', text: 'A price calculator, a laptop finder quiz and an upgrade advisor help someone who does not know specifications choose a laptop that fits their use.' },
      { title: 'Make orders trackable', text: 'Order tracking, discount codes and loyalty points give customers a reason to come back and to trust the shop between payment and delivery.' },
      { title: 'Put the owner in control', text: 'A Firebase-backed admin panel runs inventory, orders and customers, so the owner can change stock and prices without calling a developer.' },
    ],
    featureNotes: [
      'Cart and checkout sit on top of the fixed-price, verified catalogue.',
      'Tracking, discount codes and loyalty points cover the time after purchase.',
      'Three buyer tools help a customer choose or upgrade a laptop.',
      'The AI order assistant understands Roman Urdu as well as English.',
      'The admin panel manages stock, orders and customers in one place.',
    ],
    stackNote: 'The store is built with React, TypeScript and Tailwind CSS, with Firebase for data and the admin panel and Gemini AI for the order assistant. A hosted backend like Firebase suits a small shop because there is no server for the owner to look after.',
    outcomeNote: 'The business moved from chat-and-phone sales to a store with orders it can track and manage. ' + NO_RESULTS,
  },

  'craving-corner-cafe': {
    title: 'Café Website with WhatsApp Ordering (Faisalabad)',
    h1: 'Craving Corner Café: A Menu-Led Site With WhatsApp Ordering',
    metaDescription: 'Case study: a Faisalabad café website with a tagged menu, Ramadan Iftar platter promotions, table booking and WhatsApp ordering, built with Next.js.',
    imageAlt: 'Menu section of the Craving Corner Café website with bestseller, spicy and new tags on the dishes',
    context: [
      'Craving Corner is a café in Faisalabad serving burgers, sandwiches and desi favorites, for dine-in and for delivery. It is a growing local business, and most of its customers find it through word of mouth and social media.',
      'What it needed online was simple: show the food well, make it easy to order or book a table, and handle the seasonal rush of Ramadan without rebuilding the site each year.',
    ],
    decisions: [
      { title: 'Lead with the menu', text: 'People visit a café site to see the food and prices. The menu is the main content, and dishes are tagged Bestseller, Spicy or New so a first-time visitor can choose quickly.' },
      { title: 'Build the seasonal promotion in', text: 'Iftar platter promotions are a dedicated section, so the café can feature its Ramadan offers during the busiest weeks without a redesign.' },
      { title: 'Order where customers already chat', text: 'Orders go through WhatsApp, which most customers already use. That avoids asking people to create an account and keeps the café talking to the customer directly.' },
      { title: 'Cover both ways of eating', text: 'A table-booking call to action serves dine-in guests, while the WhatsApp flow serves takeaway and delivery.' },
    ],
    featureNotes: [
      'Seasonal Iftar platters are promoted in their own section.',
      'A WhatsApp button turns a menu choice into an order message.',
      'Tags on the menu point newcomers to what to try first.',
      'A table-booking call to action serves dine-in guests.',
      'Location and hours answer the most common question before a call.',
    ],
    stackNote: 'The site uses Next.js with TypeScript and Tailwind CSS. Next.js pages are pre-rendered, which keeps a menu site fast on a phone connection, and Tailwind keeps the styling consistent across the menu, promotions and contact sections.',
    outcomeNote: 'The café has a branded way to take both dine-in bookings and WhatsApp takeaway orders. ' + NO_RESULTS,
  },

  'defence-cooling-centre': {
    title: 'AC Repair Website in Urdu & English (Faisalabad)',
    h1: 'Defence Cooling Centre: A Bilingual AC Repair and Buy-Back Site',
    metaDescription: 'Case study: a bilingual English and Urdu website for an AC repair and used-appliance business with doorstep booking, buy-back valuation and an AI price bot.',
    imageAlt: 'Homepage of the Defence Cooling Centre website with doorstep AC repair booking and a sell-your-appliance option',
    context: [
      'Defence Cooling Centre is an HVAC repair and used-appliance buy-and-sell business in Faisalabad. Its work comes from two kinds of customers: people whose air conditioner has failed and who want a technician at their door, and people with an old appliance they want to sell.',
      'The business had grown by word of mouth. The website had to give both groups an obvious next step and work for customers who read Urdu as comfortably as English, usually on a phone and often in a hurry in the summer heat.',
    ],
    decisions: [
      { title: 'Two goals, two clear paths', text: 'Repair customers and appliance sellers want different things, so the site gives each its own route: doorstep repair booking, and a valuation flow that collects photos of the appliance.' },
      { title: 'Be bilingual from the start', text: 'The site works in English and Urdu, so a customer is not forced to use the language they find harder when they are describing a problem.' },
      { title: 'Answer first questions with an assistant', text: 'An AI price and service bot handles early questions in Urdu and English, and falls back to local answers when it is offline, so a visitor is never left with an error.' },
      { title: 'Make contact one tap', text: 'A WhatsApp and call hotline sits on every screen, because a customer with a broken air conditioner wants to talk, not to fill in a long form.' },
    ],
    featureNotes: [
      'Repair booking is built for customers who want a technician at the door.',
      'Sellers photograph the appliance and get a buy-back valuation.',
      'Used AC listings let the business show what it has for sale.',
      'The bot answers price and service questions in Urdu and English.',
      'One tap opens WhatsApp or a call from any screen.',
    ],
    stackNote: 'The site is built with React, TypeScript, Tailwind CSS and Framer Motion, with Gemini AI for the assistant. Keeping the assistant’s local fallback in the front end means the page stays useful even when the AI service cannot be reached.',
    outcomeNote: 'The business now has a site that serves both repair customers and appliance sellers. ' + NO_RESULTS,
  },

  'dream-beauty-saloon': {
    title: 'Beauty Salon Website with an AI Style Quiz',
    h1: 'Dream Beauty Saloon: An Editorial Site With an AI Style Quiz',
    metaDescription: 'Case study: a Pretoria braiding and beauty studio website with an AI style quiz, pricing menu, booking call to action and beauty journal, built with Next.js.',
    imageAlt: 'Editorial homepage of the Dream Beauty Saloon website with the AI style quiz call to action',
    context: [
      'Dream Beauty Saloon is a braiding, weave and beauty studio in Pretoria. In this business the first decision is the hardest: a client often does not know which service or style to book, and picking wrong costs hours and money.',
      'The studio wanted an online presence that looked like a high-fashion brand, not a price list, and that helped a visitor decide before booking.',
    ],
    decisions: [
      { title: 'Help clients choose before they book', text: 'An AI-powered style quiz matches a visitor to a service. It turns an indecisive browse into a specific booking, which is easier for both the client and the studio to plan.' },
      { title: 'Design like a magazine', text: 'The high-fashion editorial look positions the studio as a premium destination and makes the photography, not the interface, the star.' },
      { title: 'Be open about prices', text: 'A service pricing menu shows what each style costs, so the client is not surprised and the studio answers fewer price questions by message.' },
      { title: 'Keep content fresh with a journal', text: 'A beauty journal gives the studio a place to publish style ideas and care advice that can also attract search visitors.' },
    ],
    featureNotes: [
      'The quiz asks about the look a visitor wants and suggests a matching service.',
      'The pricing menu sets expectations before the booking step.',
      'A booking call to action sits where the quiz result lands.',
      'The journal and blog section support style and care content.',
      'The editorial design carries the premium positioning throughout.',
    ],
    stackNote: 'The site is built with Next.js, TypeScript, Tailwind CSS and Framer Motion. Framer Motion supplies the polished transitions an editorial design relies on, and Next.js keeps the pages quick to load on a phone.',
    outcomeNote: 'The studio has a premium-looking site that guides visitors toward a booking. ' + NO_RESULTS,
  },

  'electrical-instincts-harlow': {
    title: 'Harlow Electrician Website with Fast Callback Form',
    h1: 'Electrical Instincts: A Fast-Callback Website for a Harlow Electrician',
    metaDescription: 'Case study: a Harlow electrician website with a two-field callback form, Google reviews, WhatsApp and call buttons and local SEO structure, built with Next.js.',
    imageAlt: 'Homepage of the Electrical Instincts website with the two-field callback form and Google review stars',
    context: [
      'Electrical Instincts is a one-man electrical business in Harlow, Essex, with a five-star Google reputation. For a sole trader the website has one job: turn that reputation into calls from homeowners who need an electrician and want to be sure they are choosing a good one.',
      'A sole trader is often up a ladder when the phone rings, so the site also has to let a customer ask for a callback instead of waiting on hold or giving up.',
    ],
    decisions: [
      { title: 'Cut the form to two fields', text: 'The callback form asks for the minimum. Every extra field loses some customers, and a homeowner with a fault wants to be rung back quickly, not to write a message.' },
      { title: 'Put the reputation first', text: 'The Google reviews showcase sits where a visitor decides. For a tradesperson a visible, specific review often settles the choice.' },
      { title: 'Offer three ways to get in touch', text: 'WhatsApp, a direct call and the callback form let each customer choose how they want to make contact.' },
      { title: 'Say plainly he is available 24/7', text: 'The 24/7 availability messaging speaks to the customer who searches at night, and the page is structured for local search so it can be found for electrician searches in the area.' },
    ],
    featureNotes: [
      'Two fields (name and number) are enough to start a callback.',
      'Reviews are shown on the page so a visitor can check the reputation.',
      'Direct WhatsApp and call buttons give a customer an immediate option.',
      '24/7 availability messaging reassures people with urgent faults.',
      'The page structure is prepared for local search.',
    ],
    stackNote: 'The site uses Next.js, TypeScript and Tailwind CSS. Pre-rendered Next.js pages load quickly on a phone, which matters for a customer searching in a hurry.',
    outcomeNote: 'The result is a polished local brand for a one-man business. ' + NO_RESULTS + ' See the [Parker Electrical Solutions case study](/blog/parker-electrical-solutions-seo-case-study) for a measured SEO example.',
  },

  'farm-house-restaurant': {
    title: 'BBQ Restaurant Website with WhatsApp Reservations',
    h1: 'The Farm House Restaurant: A Menu-First Site for a GT Road Landmark',
    metaDescription: 'Case study: a BBQ, karahi and steak restaurant website in Dina, Jhelum with WhatsApp table reservations, seasonal buffet promotions and location details.',
    imageAlt: 'Menu showcase on The Farm House Restaurant website with BBQ and karahi dishes and a WhatsApp reservation button',
    context: [
      'The Farm House is a high-volume BBQ, karahi and steak restaurant in Dina, Jhelum, on the GT Road, known for Shinwari dishes. It serves a lot of travellers and families, many of whom arrive in groups and decide quickly where to stop.',
      'The restaurant wanted more table reservations and seasonal buffet bookings without depending on phone calls at its busiest hours.',
    ],
    decisions: [
      { title: 'Let the food do the selling', text: 'A signature menu showcase leads the site, because a hungry visitor decides by the dishes and the look of the food.' },
      { title: 'Reserve through WhatsApp', text: 'A one-tap WhatsApp reservation avoids a busy phone line and is already how many customers talk to businesses.' },
      { title: 'Feature the seasonal buffet', text: 'Seasonal buffet promotions get their own space, which helps the restaurant fill larger group bookings.' },
      { title: 'Answer the travellers’ questions', text: 'Location, hours and parking information is on the page, because a driver on the GT Road needs to know how to find the place and where to park.' },
    ],
    featureNotes: [
      'A WhatsApp message sets up a table without a call.',
      'Seasonal buffets are promoted for group bookings.',
      'The signature menu shows what the restaurant is known for.',
      'The Google rating gives first-time visitors a reason to trust it.',
      'Location, hours and parking help travellers plan the stop.',
    ],
    stackNote: 'The site uses Next.js, TypeScript and Tailwind CSS. A pre-rendered, image-heavy menu loads quickly on a mobile connection, which is how most visitors reach a roadside restaurant.',
    outcomeNote: 'The site gives the restaurant a digital presence and a direct WhatsApp reservation route. ' + NO_RESULTS,
  },

  'fatima-cooling-repairing': {
    title: 'AC Repair Website with AI Booking (Lahore)',
    h1: 'Fatima Cooling & Repairing: A Doorstep AC Service Site for Lahore',
    metaDescription: 'Case study: a Lahore AC repair website with inverter and conventional service pages, quick booking, WhatsApp, and an AI booking assistant in Urdu and English.',
    imageAlt: 'Homepage of the Fatima Cooling & Repairing website with quick booking options for AC repair, service and gas refill',
    context: [
      'Fatima Cooling & Repairing Center is an AC service company in Lahore. It repairs, services, installs and gas-charges both inverter and non-inverter air conditioners, at the customer’s door.',
      'An AC breakdown in a Lahore summer is urgent, so customers search on their phone and want to book in a minute. The business needed a site that made booking as easy as sending a message.',
    ],
    decisions: [
      { title: 'Separate inverter and conventional AC pages', text: 'The two types are repaired differently, and customers search for them by name. Dedicated pages let each customer see that the business handles their unit.' },
      { title: 'Offer quick booking by job type', text: 'Repair, Service and Gas Refill are one-tap choices, so a customer does not have to describe the problem from scratch.' },
      { title: 'Add an assistant that speaks both languages', text: 'The AI AC booking assistant works in Urdu and English, so a customer can book in the language they use at home.' },
      { title: 'Show where the service goes', text: 'Lahore service areas and technician booking are listed, which answers whether the business covers the customer’s area.' },
    ],
    featureNotes: [
      'Separate pages explain inverter and conventional AC service.',
      'Repair, service and gas refill can be booked in a few taps.',
      'The assistant helps a customer book in Urdu or English.',
      'Service areas tell customers whether they are covered.',
      'Click-to-call and WhatsApp give two instant ways to book.',
    ],
    stackNote: 'The site is built with React, TypeScript, Tailwind CSS and Framer Motion, with an Express back end for the booking assistant. The server layer keeps the assistant’s service credentials out of the browser.',
    outcomeNote: 'The business has a mobile-first booking path for doorstep service across Lahore. ' + NO_RESULTS,
  },

  'fix-uk-electricians': {
    title: '24-Hour Emergency Electrician Website (Birmingham)',
    h1: 'Fix UK Electricians: A 24-Hour Emergency Site for Birmingham',
    metaDescription: 'Case study: a Birmingham 24-hour emergency electrician website with EICR booking, service pages, a verified review wall, WhatsApp and call buttons, in Next.js.',
    imageAlt: 'Homepage of the Fix UK Electricians website with the 24-hour emergency call-out button and five-star reviews',
    context: [
      'Fix UK Electricians is a round-the-clock electrical company in Birmingham. Its work has two very different sides: urgent callouts that cannot wait, and planned jobs such as EICR electrical safety certificates.',
      'A website for that mix has to serve a worried customer at midnight and a landlord who wants a certificate booked for next week, from the same pages.',
    ],
    decisions: [
      { title: 'Put urgency first', text: 'A 24-hour emergency callout button leads the page, because someone with a power fault needs a number to call before anything else.' },
      { title: 'Make planned work bookable', text: 'EICR certificate booking gives landlords and homeowners a clear way to arrange scheduled work, separate from emergencies.' },
      { title: 'Give every service its own page', text: 'A grid of services with detail pages gives each job a place to rank and a place to explain itself.' },
      { title: 'Let customers speak for the business', text: 'A wall of verified five-star reviews does the persuading, and the page records a perfect score across 38 verified customers.' },
    ],
    featureNotes: [
      'The emergency button is the first thing a visitor sees.',
      'EICR certificates can be booked ahead of time.',
      'Detail pages explain each electrical service.',
      'The review wall shows verified customer feedback.',
      'WhatsApp and direct-call buttons keep contact to one tap.',
    ],
    stackNote: 'The site is built with Next.js, TypeScript and Tailwind CSS. Static, pre-rendered pages suit a service catalogue that is read far more than it is updated, and they load fast on mobile.',
    outcomeNote: 'The site builds round-the-clock urgency into the brand and reinforces it with the business’s review record. ' + NO_RESULTS,
  },

  'gym-membership-portal': {
    title: 'Gym Member Portal with Google Sign-In',
    h1: 'Iron Ops Gym Member Portal: Secure Sign-In and Attendance',
    metaDescription: 'Case study: a members-only gym portal with email and Google sign-in, secure sessions, password recovery and membership and attendance tracking, in Next.js.',
    imageAlt: 'Sign-in screen of the Iron Ops Gym members portal with email and Google login options',
    context: [
      'Iron Ops Gym is a gym management platform. Members need a place to sign in and see their own membership and attendance without asking the front desk, and the gym needs to be sure that only the right person sees a member’s information.',
      'This project is the members-only front door to that larger system. It is a portal, not a marketing site, so the work is about sign-in, security and clarity.',
    ],
    decisions: [
      { title: 'Offer email and Google sign-in', text: 'Many people prefer not to create another password. Google sign-in makes joining easier, and email sign-in covers those who do not want to use it.' },
      { title: 'Treat sessions as a security feature', text: 'Secure session management keeps a member signed in safely and signed out when they should be, which protects personal and attendance data.' },
      { title: 'Plan for forgotten passwords', text: 'A password recovery flow is built in, because locked-out members otherwise end up asking staff for help.' },
      { title: 'Design for the phone', text: 'The portal is responsive, because members are most likely to check attendance from a phone at the gym.' },
    ],
    featureNotes: [
      'Google OAuth lets members sign in with an existing account.',
      'Membership status and attendance are tracked in one view.',
      'Sessions are managed securely between visits.',
      'Members can recover access without contacting staff.',
      'The layout works on a phone as well as a desktop.',
    ],
    stackNote: 'The portal is built with Next.js, TypeScript and Tailwind CSS, with authentication and session management as the core of the build. Next.js lets the sign-in pages and the member area live in one codebase.',
    outcomeNote: 'It is the secure front door to a larger gym management system. ' + NO_RESULTS,
  },

  'hector-the-barber': {
    title: 'Mobile Barber Website with an AI Grooming Advisor',
    h1: 'Hector The Barber: A Brand Site for the Barber Bus Near USC',
    metaDescription: 'Case study: a mobile barbershop website for a barber bus near USC with a pricing menu, online booking, Google reviews and an AI grooming advisor.',
    imageAlt: 'Homepage of the Hector The Barber website showing the barber bus and the service pricing menu',
    context: [
      'Hector The Barber runs a barbershop on wheels: an iconic Barber Bus parked near USC in Los Angeles. The business is as much a story as a service, and no customer will find another like it.',
      'The website had to tell that story, show what a cut costs and let someone book, in that order, on a phone.',
    ],
    decisions: [
      { title: 'Lead with the brand', text: 'The bus is the hook. The site is built around it, so a visitor remembers the business and not just a price.' },
      { title: 'Show the full price list', text: 'A complete service and pricing menu removes the question that stops people from booking, which is how much it will cost.' },
      { title: 'Recommend a style before the chair', text: 'An AI grooming advisor suggests a style to a visitor, which gives a nervous first-time customer something to ask for.' },
      { title: 'Keep booking visible', text: 'An online booking call to action and Google review integration give the visitor a reason to trust the business and a way to act.' },
    ],
    featureNotes: [
      'The advisor recommends a look before the customer arrives.',
      'The menu lists each service with its price.',
      'The booking call to action is repeated through the page.',
      'Google reviews add outside proof.',
      'The Barber Bus story makes the brand memorable.',
    ],
    stackNote: 'The site is built with Next.js, TypeScript and Tailwind CSS. Pre-rendered pages load quickly on a phone, which is how people near USC are most likely to look for a barber.',
    outcomeNote: 'It turns a one-of-a-kind mobile barbershop into a memorable digital brand with an AI-assisted route to booking. ' + NO_RESULTS,
  },

  'maha-fragrances': {
    title: 'Perfume Store Website with a Guided Scent Finder',
    h1: 'Maha Fragrances: A Luxury Perfume Storefront With a Scent Finder',
    metaDescription: 'Case study: a luxury perfume storefront for a Pakistani brand with a guided scent finder, notes library, English and Urdu journal and cash-on-delivery cart.',
    imageAlt: 'Dark editorial storefront of the Maha Fragrances website showing the four-fragrance catalogue',
    context: [
      'Maha Fragrances is a Pakistani perfume brand with a four-fragrance catalogue. Perfume is hard to sell online because the customer cannot smell the product, so the site has to build desire and confidence with words, design and guidance.',
      'The brand wanted a storefront that felt as luxurious as its product, in both English and Urdu, and a shop that the team can update without a developer.',
    ],
    decisions: [
      { title: 'Help shoppers find a scent without smelling it', text: 'A guided scent finder, fragrance families and a notes library let a buyer understand what a perfume is like and choose with more confidence.' },
      { title: 'Look like the product', text: 'The dark, editorial design gives the brand the quiet, premium feel of its perfume.' },
      { title: 'Write in two languages', text: 'The journal is published in English and Urdu, so the brand’s story reaches both audiences.' },
      { title: 'Make the shop easy to run', text: 'Prices, delivery estimates and brand details are managed from simple config files, so routine changes are quick and low-risk.' },
    ],
    featureNotes: [
      'The finder narrows the choice by fragrance family.',
      'The notes library explains what each scent contains.',
      'The cart supports cash on delivery across Pakistan.',
      'A free-delivery message encourages a larger order.',
      'The catalogue and brand details are simple to edit.',
    ],
    stackNote: 'The storefront is built with React, TypeScript, Tailwind CSS and Framer Motion. Motion gives the editorial pages their slow, deliberate feel, and a config-file catalogue keeps a small range easy to maintain.',
    outcomeNote: 'The brand has a premium, story-led storefront that matches its product. ' + NO_RESULTS,
  },

  'mbc-friseur-berlin': {
    title: 'German Barber Website with an AI Style Consultant',
    h1: 'MBC Friseur Berlin: An Editorial Barber Site in German',
    metaDescription: 'Case study: a German-language luxury barber website for Berlin-Charlottenburg with an editorial design, heritage story, booking flow and AI style consultant.',
    imageAlt: 'German-language homepage of the MBC Friseur Berlin website with an editorial serif design and booking button',
    context: [
      'MBC Friseur is a master barber in Berlin-Charlottenburg. A shop like this sells craft and heritage as much as a haircut, and its customers expect the website to reflect that.',
      'The site had to be in German, feel premium and make it simple to book a visit.',
    ],
    decisions: [
      { title: 'Use an editorial serif design', text: 'The serif typography and calm layout signal tradition and care, which suits a barber who sells craft.' },
      { title: 'Tell the heritage story', text: 'A heritage story section and a team showcase put a face and a history to the shop, which is what people pay for in a premium barber.' },
      { title: 'Build booking into the brand', text: 'An integrated booking flow means a visitor who is convinced can book without leaving the experience.' },
      { title: 'Help with the choice of cut', text: 'An AI style consultant helps a visitor choose a cut before they book, which makes the first visit easier.' },
    ],
    featureNotes: [
      'The design uses an editorial serif look with heritage storytelling.',
      'Booking is part of the page, not an afterthought.',
      'The consultant suggests styles before an appointment.',
      'Services and a portfolio show the quality of the work.',
      'All content is written in German.',
    ],
    stackNote: 'The site uses React, TypeScript and Vite, with Gemini AI for the consultant. Vite builds quickly and produces a lightweight front end, which suits a single-brand site with a handful of sections.',
    outcomeNote: 'The shop is positioned as a premium Berlin destination with a booking path built into the brand experience. ' + NO_RESULTS,
  },

  'parker-electrical-solutions': {
    title: 'Electrician Website & Local SEO Case Study (Essex)',
    h1: 'Parker Electrical Solutions: A Search-Ready Electrician Website',
    metaDescription: 'Case study: an Essex and London NICEIC-approved electrician website built for local SEO, with service and area pages, quote emails and an AI chat assistant.',
    imageAlt: 'Homepage of the Parker Electrical Solutions website with the 24/7 emergency call banner and NICEIC trust badge',
    context: [
      'Parker Electrical Solutions Ltd is an NICEIC-approved electrical contractor serving Essex and Greater London in the UK. Before this project its website was effectively invisible in search, so homeowners and businesses looking for an electrician could not find it.',
      'The aim was a professional site that could be found for local searches and would send emergency calls and quote requests straight to the contractor.',
    ],
    decisions: [
      { title: 'Build service and area pages', text: 'A separate page for each service and each area gives Google a specific page to show for a specific search, which is the basis of local SEO.' },
      { title: 'Show the credentials', text: 'A project gallery and trust badges give a visitor proof before they call, alongside the contractor’s NICEIC approval.' },
      { title: 'Deliver quotes by email', text: 'Quote requests are sent straight to the owner by email, so no enquiry sits unread in a form.' },
      { title: 'Keep emergencies one tap away', text: 'A 24/7 emergency call-out banner and an AI chat assistant for common questions cover customers at any hour.' },
    ],
    featureNotes: [
      'Each service and area has its own page for local searches.',
      'The quote form sends details to the owner by email.',
      'The assistant handles common questions.',
      'The emergency banner makes a call-out easy to request.',
      'The gallery and badges show the quality and approvals.',
    ],
    stackNote: 'The site is built with React, TypeScript, Tailwind CSS and Express, with Gemini AI for the chat assistant and SendGrid for quote emails. SendGrid handles reliable delivery of each quote request to the owner.',
    outcomeNote: 'The site is search-ready and routes emergency calls and quote requests to the contractor. For the measured search results, read the [full SEO case study](/blog/parker-electrical-solutions-seo-case-study); that is a UK result.',
  },

  'rodriguez-hvac-remodeling': {
    title: 'HVAC & Remodeling Website with Price Ranges (LA)',
    h1: 'Rodriguez HVAC & Remodeling: A Credibility-First Contractor Site',
    metaDescription: 'Case study: a Los Angeles HVAC and remodeling contractor website with trade-grouped services, transparent price ranges, credentials and a free-estimate flow.',
    imageAlt: 'Homepage of the Rodriguez HVAC & Remodeling website with licensing badges and the free estimate request button',
    context: [
      'Rodriguez HVAC Services is a Los Angeles contractor with 17 years of experience in HVAC and home remodeling. A business with a wide service range risks looking like a generic listing, and homeowners hiring for a big job want to know who they are letting into the house.',
      'The site needed to build credibility, make the range of services easy to browse and lead every path to a free written estimate.',
    ],
    decisions: [
      { title: 'Organize services by trade', text: 'Grouping the service catalogue by trade specialization lets a homeowner find their kind of job and shows the depth of the business.' },
      { title: 'Show price ranges', text: 'Transparent price ranges tell a homeowner what to expect before they call, which filters out surprise and builds trust.' },
      { title: 'Put credentials up front', text: 'A licensing and insurance showcase answers the first question a homeowner asks of a contractor.' },
      { title: 'Lead everything to an estimate', text: 'An instant estimate request flow and click-to-call on mobile turn a visit into a request for a written estimate.' },
    ],
    featureNotes: [
      'Services are grouped by trade, with price ranges shown.',
      'Visitors can request an estimate without a phone call.',
      'Licence and insurance details are shown prominently.',
      'A project portfolio and trust statistics support the claims.',
      'Click-to-call is built for mobile.',
    ],
    stackNote: 'The site uses Next.js, TypeScript and Tailwind CSS. A static, pre-rendered catalogue is quick on mobile, which is where homeowners search for a contractor. See our [HVAC website design page](/industries/hvac-websites) for how we apply this to HVAC businesses.',
    outcomeNote: 'It replaces a generic contractor listing with a credibility-driven site that routes homeowners to a written estimate request. ' + NO_RESULTS,
  },

  'shawarma-channel-lahore': {
    title: 'Fast-Food Ordering Website with WhatsApp Orders',
    h1: 'Shawarma Channel: A Direct-Ordering Site for a Lahore Rolls Kitchen',
    metaDescription: 'Case study: a Lahore shawarma and paratha rolls ordering website with combo deals, category menus and direct WhatsApp ordering that avoids delivery app fees.',
    imageAlt: 'Deal cards and combo bundles on the Shawarma Channel ordering website for the Lahore rolls kitchen',
    context: [
      'Shawarma Channel is a Lahore kitchen selling shawarma and paratha rolls. A business like this lives on volume and deals, and every order that comes through a third-party delivery app carries a commission that eats into the margin.',
      'The goal was a direct channel the kitchen controls, where a customer can browse deals and place an order on a phone in a minute.',
    ],
    decisions: [
      { title: 'Order directly on WhatsApp', text: 'WhatsApp ordering routes sales straight to the kitchen, so the business keeps the margin that a delivery app would take.' },
      { title: 'Make deals the centre', text: 'Combo bundles and promotional deal cards are what fast-food customers respond to, so they sit at the front of the page.' },
      { title: 'Browse by category', text: 'Category-based menu browsing lets a customer find rolls, sides or drinks quickly instead of scrolling a long list.' },
      { title: 'Design for the thumb', text: 'A mobile-first ordering flow reflects how most customers order, with a phone in one hand.' },
    ],
    featureNotes: [
      'Orders arrive on WhatsApp, directly with the kitchen.',
      'Combo bundles encourage a bigger order.',
      'Categories make the menu quick to scan.',
      'Deal cards highlight current promotions.',
      'The ordering flow is designed for a phone.',
    ],
    stackNote: 'The site is built with Next.js, TypeScript and Tailwind CSS. A fast, pre-rendered menu matters when customers are hungry and impatient, and it avoids the complexity of a full online-payments system when WhatsApp handles the order.',
    outcomeNote: 'The brand has a direct ordering channel that avoids third-party commissions. ' + NO_RESULTS,
  },

  'skardu-treks-tours': {
    title: 'Tour Operator Website with an AI Trip Planner',
    h1: 'Skardu Treks & Tours: A Travel Booking Site With an AI Trip Planner',
    metaDescription: 'Case study: a Skardu tour operator website with tiered packages, an interactive day-by-day itinerary, an AI trip-planning assistant and WhatsApp booking.',
    imageAlt: 'Homepage of the Skardu Treks & Tours website showing a mountain valley and the tiered tour packages',
    context: [
      'Skardu Treks & Tours is a local operator running private five-day tours of the Skardu valleys in northern Pakistan. Travellers choosing a tour want to see the route, the price and what they get before they commit to a trip.',
      'The operator wanted bookings to come to it directly instead of through third-party travel platforms, and a site that looked as good as the landscape it sells.',
    ],
    decisions: [
      { title: 'Show the trip day by day', text: 'An interactive itinerary explorer lets a traveller see what each of the five days involves, which makes an expensive trip feel concrete.' },
      { title: 'Present clear package tiers', text: 'Standard to Executive packages with prices let visitors choose a level without having to ask.' },
      { title: 'Plan with an assistant', text: 'An AI trip-planning assistant called Baltoro AI answers questions about the trip and helps a traveller shape a plan.' },
      { title: 'Book on WhatsApp', text: 'An instant WhatsApp booking flow ends the visit with a conversation, which is how many travellers prefer to arrange a trip.' },
    ],
    featureNotes: [
      'The assistant helps visitors plan a trip.',
      'The itinerary explorer breaks the tour into days.',
      'Packages run from Standard to Executive.',
      'WhatsApp turns interest into a booking conversation.',
      'Testimonials and a gallery add proof and atmosphere.',
    ],
    stackNote: 'The site uses Next.js, TypeScript, Tailwind CSS and Framer Motion. Motion and large photography carry a visual travel site, and pre-rendered Next.js pages keep it quick for visitors browsing on mobile.',
    outcomeNote: 'It gives the operator a premium digital storefront that turns visitors into direct WhatsApp bookings. ' + NO_RESULTS,
  },

  'starlit-electrical-birmingham': {
    title: 'Birmingham Electrician Website with Review Carousel',
    h1: 'Starlit Electrical: A Review-Led Website for a Birmingham Electrician',
    metaDescription: 'Case study: a Birmingham 24/7 electrician website with a Google review carousel, EICR to rewiring service catalogue, free quote form and local trust badges.',
    imageAlt: 'Homepage of the Starlit Electrical website with the Google review carousel and the 24/7 emergency button',
    context: [
      'Starlit Electrical is a 24/7 electrical services company in Birmingham with a perfect Google rating. The firm covers a wide range of work, from EICR certificates to full rewiring.',
      'People searching in an emergency or comparing electricians want to see quickly that the firm is trusted and handles their kind of job. The site presents that reputation and the full range clearly.',
    ],
    decisions: [
      { title: 'Let the reviews lead', text: 'A Google review carousel puts the firm’s reputation in front of every visitor, which for an electrician is often the deciding factor.' },
      { title: 'List the whole service range', text: 'A full service catalogue, from EICR certificates to rewiring, shows that the firm can handle both small and large jobs.' },
      { title: 'Make urgent contact immediate', text: 'A 24/7 emergency call button serves the customer with a fault right now.' },
      { title: 'Offer a low-pressure option', text: 'A free quote request form serves the customer who is planning a job, and local trust badges add reassurance.' },
    ],
    featureNotes: [
      'An emergency button is always within reach.',
      'The catalogue covers certificates, repairs and rewiring.',
      'The carousel shows Google reviews in rotation.',
      'The free quote form suits planned work.',
      'Local trust badges back up the firm’s credentials.',
    ],
    stackNote: 'The site is built with Next.js, TypeScript and Tailwind CSS. Static, pre-rendered pages are quick for emergency searches on a phone, and suit a service catalogue that changes rarely.',
    outcomeNote: 'It positions a Birmingham electrician as a trusted 24/7 local expert with a review-driven landing experience. ' + NO_RESULTS,
  },
};

export function getProjectExtra(slug: string): ProjectExtra | undefined {
  return projectExtra[slug];
}
