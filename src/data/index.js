import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export const profile = {
  name: "Larissa",
  lastname: "Koussey",
  role: "Développeuse full stack",
  intro:
    "Je conçois des interfaces web avec React et Tailwind CSS, et je les fais vivre avec Laravel. J'ai un faible pour le front-end et pour les produits utiles.",
  location: "Abomey-Calavi, Bénin",
  availability: "Disponible pour des missions",
  email: "larissakousseypro@gmail.com",
  // Déposer le PDF dans public/ puis indiquer son chemin, ex. "/cv-larissa-koussey.pdf".
  // Tant que la valeur est null, le bouton de téléchargement n'apparaît pas.
  cvUrl: null,
};

// `night` : couleur de la page. `light` : couleur du projecteur.
// `x`, `y` : position du projecteur, en % de l'écran (ordinateur). `size` : son échelle.
export const projects = [
  {
    id: "lifesave",
    title: "LifeSave",
    summary:
      "Une application qui anticipe les pénuries de sang par hôpital et par groupe sanguin, et alerte les donneurs compatibles avant la rupture de stock.",
    detail:
      "Quatre espaces selon le rôle, une accessibilité vérifiée automatiquement et plus de 1 200 tests.",
    kind: "Prévention des pénuries de sang",
    tech: ["React", "Tailwind CSS", "Django REST", "PostgreSQL"],
    demoUrl: "https://lifesavesh.netlify.app",
    theme: { night: "#3b0710", light: "#d42a35", x: 70, y: 44, size: 1 },
  },
  {
    id: "marketown",
    title: "MarketOwn",
    summary:
      "Une plateforme avec laquelle les commerçants créent leur boutique en ligne et vendent partout en Afrique.",
    detail:
      "Produits, commandes, livraisons et bénéfices se gèrent au même endroit.",
    kind: "Création de boutiques en ligne",
    tech: ["Intégration web", "Interface responsive", "E-commerce"],
    demoUrl: "https://marketown.olahdn.net",
    theme: { night: "#0a2050", light: "#2a6fe0", x: 82, y: 58, size: 1.15 },
  },
  {
    id: "tototte",
    title: "The French Tototte",
    summary:
      "La page de vente d'une tétine fictive « made in France », fidèle à sa maquette Figma, avec un configurateur et un panier.",
    detail:
      "Sur mobile, le poids de la page est passé d'environ 25 Mo à 3,3 Mo.",
    kind: "Page produit, défi FigmaToCode",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    demoUrl: "https://elegant-fudge-601d7f.netlify.app",
    codeUrl: "https://github.com/carilise/TheFrenchTototte",
    theme: { night: "#47190d", light: "#ee6a45", x: 72, y: 62, size: 0.95 },
  },
  {
    id: "spending",
    title: "Spend.In",
    summary:
      "La page d'accueil d'un outil de gestion des dépenses d'entreprise, intégrée à partir d'un design Figma.",
    kind: "Gestion des dépenses, défi FigmaToCode",
    tech: ["HTML5", "Tailwind CSS"],
    demoUrl: "https://spendin-landing.netlify.app",
    theme: { night: "#1d1347", light: "#7759d9", x: 80, y: 40, size: 1.1 },
  },
  {
    id: "monito",
    title: "Monito Pets",
    summary:
      "Une boutique pour adopter un animal de compagnie : catalogue, fiches et navigation complète, d'après une maquette Figma.",
    kind: "Adoption d'animaux, défi FigmaToCode",
    tech: ["React", "TypeScript", "React Router", "Vitest"],
    demoUrl: "https://monitopetschallenge.netlify.app",
    codeUrl: "https://github.com/carilise/MonitoPetsChallenge3",
    theme: { night: "#06304a", light: "#f0bd5e", x: 72, y: 54, size: 1 },
  },
  {
    id: "larishop",
    title: "Lari SHOP",
    summary:
      "Ma propre boutique en ligne. J'y vends des articles personnalisés : bijoux, cadeaux, textile, gourdes, articles pour bébé.",
    detail:
      "Tenir un commerce m'apprend ce que mes clients attendent d'un site.",
    kind: "Ma boutique d'articles personnalisés",
    tech: ["E-commerce", "Catalogue", "Suivi de commande"],
    demoUrl: "https://laristore.vercel.app",
    theme: { night: "#053c3c", light: "#2bb8b5", x: 78, y: 46, size: 1 },
  },
];

export const experiences = [
  {
    period: "Depuis 2025",
    role: "Développeuse full stack",
    company: "COSIT Bénin",
    description:
      "Développement et maintenance d'applications web, architecture Laravel et optimisation du code, côté serveur comme côté interface.",
  },
  {
    period: "2023 – 2024",
    role: "Développeuse mobile, stage professionnel",
    company: "Révélateur SARL",
    description:
      "Conception de l'application mobile SuccessCo, du prototype à l'intégration de l'interface. Création de sites et de modules d'apprentissage interactifs.",
  },
  {
    period: "2020 – 2023",
    role: "Développeuse web et mobile, stages académiques",
    company: "IWAJU TECH et Technologie SARL",
    description:
      "Prototypage avec Laravel, WordPress, Ionic, Angular et Flutter. Participation à une application pour retrouver les objets perdus.",
  },
];

export const education = [
  {
    title: "Licence en système informatique et logiciel",
    place: "Faucon, 2023",
  },
  {
    title: "Getting Started with DevOps on AWS",
    place: "AWS Training & Certification, septembre 2026",
  },
  {
    title: "Introduction to AI-Driven Development Lifecycle",
    place: "AWS Training & Certification, septembre 2026",
  },
];

export const skills = [
  {
    use: "Construire l'interface",
    items:
      "React, Nuxt, JavaScript, TypeScript, Tailwind CSS, Bootstrap, HTML5, CSS3",
  },
  { use: "Gérer les données et la logique", items: "Laravel" },
  {
    use: "Versionner et mettre en ligne",
    items: "Git, GitHub, Vercel, Netlify",
  },
  {
    use: "Lancer un produit",
    items: "Création et commercialisation de produits numériques",
  },
  { use: "Échanger", items: "Français courant, anglais intermédiaire" },
];

export const contacts = [
  {
    label: "WhatsApp",
    value: "+229 01 53 93 47 71",
    href: "https://wa.me/2290153934771",
    icon: FaWhatsapp,
  },
  {
    label: "LinkedIn",
    value: "larissa-koussey",
    href: "https://bj.linkedin.com/in/larissa-koussey-772109385",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "carilise",
    href: "https://github.com/carilise",
    icon: FaGithub,
  },
];
