export default {
  meta: { title: "Larissa Koussey, full-stack developer in Benin" },
  nav: {
    label: "Main navigation",
    projects: "Projects",
    skills: "Skills",
    journey: "Experience",
    testimonials: "Testimonials",
    contact: "Contact",
    open: "Open menu",
    close: "Close menu",
    skip: "Skip to content",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    language: "Language",
  },
  hero: {
    role: "Full-stack developer",
    intro:
      "I design web interfaces with React and Tailwind CSS, and bring them to life with Laravel. I have a soft spot for front-end work and useful products.",
    seeProjects: "See my projects",
    contactMe: "Contact me",
    availability: "Available for freelance work, from Abomey-Calavi, Benin.",
    photoAlt:
      "Portrait of Larissa Koussey in a circle of pink light, with a shadow cast on the wall",
  },
  projects: {
    title: "Projects",
    display: "Project display",
    asImages: "As images",
    asList: "As a list",
    goTo: "Go to a project",
    discover: "Explore the project",
    onDesktop: "on a computer",
    onPhone: "on a phone",
    items: {
      lifesave: {
        kind: "Blood shortage prevention",
        summary:
          "An app that predicts blood shortages by hospital and blood type, and alerts compatible donors before stocks run out.",
        tech: ["React", "Tailwind CSS", "Vitest", "Django REST", "PostgreSQL"],
        points: [
          "Four areas based on role: public, donor, hospital and administration.",
          "WCAG 2.2 AA accessibility: automated audits in the tests, keyboard navigation, reduced motion on request.",
          "Protected health data: token kept in memory, no API response cached, access filtered by role.",
          "More than 1,200 automated tests, run continuously with GitHub Actions.",
        ],
        captions: [
          "Needs, by blood type",
          "The test to find out if you can donate",
          "Donation centres",
        ],
      },
      marketown: {
        kind: "Online store builder",
        summary:
          "A platform where merchants create their online store and sell across Africa.",
        tech: ["Web integration", "Responsive interface", "E-commerce"],
        points: [
          "Merchants create their store without technical skills.",
          "Products, orders, deliveries and profits are managed in one place.",
          "The interface adapts to phones, where many merchants run their business.",
        ],
        captions: [
          "One platform to manage everything",
          "Managing from a phone",
          "Help from AI",
        ],
      },
      tototte: {
        kind: "Product page, FigmaToCode challenge",
        summary:
          "The sales page for a fictional “made in France” pacifier, faithful to its Figma design, with a configurator and a cart.",
        tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
        points: [
          "An interactive configurator: finishes, ornaments and packs, with the price updated in real time.",
          "Scroll animations that respect the “reduce motion” setting.",
          "On mobile, page weight went from about 25\u00a0MB to 3.3\u00a0MB.",
        ],
        captions: ["The flavours", "The configurator", "The cart"],
      },
      spending: {
        kind: "Expense management, FigmaToCode challenge",
        summary:
          "The landing page of a business expense tool, built from a Figma design.",
        tech: ["HTML5", "Tailwind CSS"],
        points: [
          "The Figma design is reproduced section by section.",
          "The layout adapts from phones to large screens.",
        ],
        captions: ["The benefits", "The steps", "The time saved"],
      },
      monito: {
        kind: "Pet adoption, FigmaToCode challenge",
        summary:
          "A shop for adopting a pet: catalogue, pet pages and full navigation, based on a Figma design.",
        tech: ["React", "TypeScript", "Tailwind CSS", "React Router", "Vitest"],
        points: [
          "A catalogue, and a detailed page for each pet.",
          "Product cards reused from one page to the next.",
          "Faithful to the design, from phone to computer.",
        ],
        captions: ["The catalogue", "A pet's page", "The call to adopt"],
      },
      larishop: {
        kind: "My personalised gift shop",
        summary:
          "My own online shop. I sell personalised items: jewellery, gifts, clothing, water bottles and baby products.",
        tech: ["E-commerce", "Catalogue", "Order tracking"],
        points: [
          "A catalogue, a cart and order tracking.",
          "Running a shop teaches me what my customers expect from a website.",
        ],
        captions: ["Trending now", "The catalogue", "Order tracking"],
      },
    },
  },
  project: {
    back: "All projects",
    visit: "Open the live site",
    code: "Read the code",
    videoLabel: "Video tour of the site",
    play: "Play the video",
    pause: "Pause",
    about: "What it had to get right",
    tools: "At a glance",
    screens: "The site in pictures",
    next: "Next project",
    notFound: "This page doesn't exist.",
  },
  skills: {
    title: "What I can do",
    text: [
      "Interfaces first, with React and Tailwind CSS.",
      "Laravel, for the data and logic behind the screen.",
      "Then the rest: going live, and selling. I also create and market my own digital products.",
    ],
    languages: "I work in French, and in English at an intermediate level.",
  },
  journey: {
    title: "Experience",
    cv: "Download my CV",
    educationTitle: "Education and certifications",
    experiences: [
      {
        period: "Since 2025",
        role: "Full-stack developer",
        company: "COSIT Bénin",
        description:
          "Building and maintaining web applications, Laravel architecture and code optimisation, on both the server and the interface.",
      },
      {
        period: "2023 – 2024",
        role: "Mobile developer, professional internship",
        company: "Révélateur SARL",
        description:
          "Designed the SuccessCo mobile app, from prototype to interface. Built websites and interactive learning modules.",
      },
      {
        period: "2020 – 2023",
        role: "Web and mobile developer, academic internships",
        company: "IWAJU TECH and Technologie SARL",
        description:
          "Prototyping with Laravel, WordPress, Ionic, Angular and Flutter. Contributed to an app for finding lost items.",
      },
    ],
    education: [
      {
        title: "Bachelor's degree in computer systems and software",
        place: "Faucon, 2023",
      },
      {
        title: "Getting Started with DevOps on AWS",
        place: "AWS Training & Certification, September 2026",
      },
      {
        title: "Introduction to AI-Driven Development Lifecycle",
        place: "AWS Training & Certification, September 2026",
      },
    ],
  },
  testimonials: {
    title: "Testimonials",
    invite: "Have we worked together?",
    inviteText:
      "Tell me in a few words how it went. With your permission, your review will appear here.",
    byWhatsapp: "Write on WhatsApp",
    byEmail: "Send an email",
    message: "Hello Larissa, here is my testimonial for your portfolio: ",
    subject: "Testimonial for your portfolio",
  },
  contact: {
    title: "Let's talk about your project",
    text: "A freelance project, a job or an idea to shape: write to me, in French or English.",
  },
  footer: {
    credit: "Designed and developed by Larissa Koussey",
    sitemap: "Site map",
    top: "Back to top",
  },
};
