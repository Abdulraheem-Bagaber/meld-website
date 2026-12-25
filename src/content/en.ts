export const en = {
  meta: {
    title: "MELD | AI agents that take on everyday work",
    description: "MELD builds, connects and manages AI agents that answer customers, book appointments and handle repetitive work inside the systems you already use.",
    ogAlt: "MELD: less manual work, more intelligent business.",
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main",
    footerNav: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "home page",
    switchTo: "العربية",
  },
  nav: {
    solutions: "AI in action",
    services: "Services",
    process: "How it works",
    cta: "Let’s talk",
  },
  hero: {
    /** One entry per line */
    title: ["Less manual work.", "More intelligent business."],
    lead: "MELD builds, connects and manages AI agents that take everyday work off your team.",
    secondary: "Explore solutions",
    picture: "A customer’s message travels along one line to an AI agent, which replies that the visit is moved.",
    request: "Can I move my visit to Thursday?",
    reply: "Done. See you Thursday at 4.",
  },
  solutions: {
    title: "What AI can take off your team.",
    items: [
      {
        id: "service",
        name: "Customer service",
        text: "Customers get answers and order updates right away, even after hours.",
      },
      {
        id: "sales",
        name: "Sales and appointments",
        text: "Every buyer gets a quick reply and a booked appointment.",
      },
      {
        id: "operations",
        name: "Daily operations",
        text: "Requests move between your systems by themselves.",
      },
    ],
  },
  services: {
    title: "Start with one service, or hand us the whole job.",
    unsure: "Not sure which one you need?",
    items: [
      { id: "consulting", name: "AI Consulting", text: "Know where AI will save you time before you pay for it." },
      { id: "implementation", name: "AI Agent Implementation", text: "An agent that knows your business and talks your way." },
      { id: "integration", name: "System Integration", text: "AI that works inside the systems you already use." },
      { id: "qa", name: "AI Quality Assurance", text: "Proof that your AI really does what it says." },
      { id: "managed", name: "AI Managed Services", text: "We watch it, fix it and keep improving it." },
    ],
  },
  why: {
    title: "When AI says “done”, it should be done.",
    points: ["Fits your systems", "Checked, not assumed", "Always looked after"],
  },
  process: {
    title: "Four steps, and we do the heavy lifting.",
    steps: [
      { name: "Understand", text: "We learn what slows you down." },
      { name: "Design", text: "We recommend the right solution." },
      { name: "Build and test", text: "We build it and check it works. You approve the launch." },
      { name: "Support", text: "We keep making it better." },
    ],
  },
  faq: {
    title: "Quick answers",
    items: [
      { q: "Do I need to understand the technology?", a: "No. You tell us how your business works, and the technical side is on us." },
      { q: "Will we have to replace our systems?", a: "Usually not. We start with what you have, and tell you early if something can’t be connected." },
      { q: "Does it understand Arabic?", a: "Yes, including Saudi dialects and messages that mix Arabic and English. We try it on realistic examples before launch." },
      { q: "How is the price set?", a: "By the size of the work and the number of systems involved. You get a written quote after we talk." },
    ],
  },
  contact: {
    title: "Let’s make AI work for your business.",
    lead: "Tell us about one task that takes too much of your team’s time.",
    next: "We’ll reply by email, talk it through and suggest where to start.",
    emailUs: "Or write to",
    form: {
      name: "Your name",
      company: "Company",
      email: "Work email",
      service: "What do you need?",
      servicePlaceholder: "Choose a service",
      serviceUnsure: "Not sure yet",
      message: "What takes too much time today?",
      messageHint: "A sentence or two is enough.",
      submit: "Send",
      sending: "Sending",
      privacy: "We’ll use these details only to reply to you.",
      errors: {
        summary: "Please check these fields",
        name: "Enter your name",
        company: "Enter your company name",
        email: "Enter a valid email, like name@company.com",
        service: "Choose a service, or “Not sure yet”",
        message: "Tell us a little more, at least 20 characters",
      },
      success: { title: "Your message was sent.", text: "Thank you, {name}. We’ll reply to {email}.", again: "Send another message" },
      failure: {
        unconfigured: "This form isn’t connected to an inbox yet, so your message was not sent. Your text is still here.",
        rate: "Too many attempts. Wait a few minutes and try again. Your text is still here.",
        generic: "Your message wasn’t sent. Check your connection and try again. Your text is still here.",
      },
    },
  },
  footer: {
    contact: "Contact",
    rights: "All rights reserved.",
  },
  notFound: { title: "This page doesn’t exist.", text: "The address may have changed.", back: "Go to the home page" },
};

export type Dictionary = typeof en;
