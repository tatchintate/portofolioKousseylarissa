export default {
  meta: { title: "Larissa Koussey, développeuse full stack au Bénin" },
  nav: {
    label: "Navigation principale",
    projects: "Projets",
    skills: "Compétences",
    journey: "Parcours",
    testimonials: "Témoignages",
    contact: "Contact",
    open: "Ouvrir le menu",
    close: "Fermer le menu",
    skip: "Aller au contenu",
    toLight: "Passer en mode clair",
    toDark: "Passer en mode sombre",
    language: "Langue",
  },
  hero: {
    role: "Développeuse full stack",
    intro:
      "Je conçois des interfaces web avec React et Tailwind CSS, et je les fais vivre avec Laravel. J'ai un faible pour le front-end et pour les produits utiles.",
    seeProjects: "Voir mes projets",
    contactMe: "Me contacter",
    availability: "Disponible pour des missions, depuis Abomey-Calavi, Bénin.",
    photoAlt:
      "Portrait de Larissa Koussey dans un cercle de lumière rose, son ombre projetée sur le mur",
  },
  projects: {
    title: "Projets",
    display: "Affichage des projets",
    asImages: "En images",
    asList: "En liste",
    goTo: "Aller à un projet",
    discover: "Découvrir le projet",
    onDesktop: "sur ordinateur",
    onPhone: "sur téléphone",
    items: {
      lifesave: {
        kind: "Prévention des pénuries de sang",
        summary:
          "Une application qui anticipe les pénuries de sang par hôpital et par groupe sanguin, et alerte les donneurs compatibles avant la rupture de stock.",
        tech: ["React", "Tailwind CSS", "Vitest", "Django REST", "PostgreSQL"],
        points: [
          "Quatre espaces selon le rôle : public, donneur, hôpital et administration.",
          "Accessibilité WCAG 2.2 AA : audit automatisé dans les tests, navigation au clavier, animations réduites sur demande.",
          "Données de santé protégées : jeton gardé en mémoire, aucune réponse de l'API mise en cache, accès filtrés selon le rôle.",
          "Plus de 1\u00a0200\u00a0tests automatisés, lancés en continu avec GitHub Actions.",
        ],
        captions: [
          "Les besoins, groupe par groupe",
          "Le test pour savoir si l'on peut donner",
          "Les points de collecte",
        ],
      },
      marketown: {
        kind: "Création de boutiques en ligne",
        summary:
          "Une plateforme avec laquelle les commerçants créent leur boutique en ligne et vendent partout en Afrique.",
        tech: ["Intégration web", "Interface responsive", "E-commerce"],
        points: [
          "Un commerçant crée sa boutique sans compétence technique.",
          "Produits, commandes, livraisons et bénéfices se gèrent au même endroit.",
          "L'interface s'adapte au téléphone, d'où beaucoup de commerçants gèrent leur activité.",
        ],
        captions: [
          "Une plateforme pour tout gérer",
          "La gestion depuis un téléphone",
          "L'aide de l'IA",
        ],
      },
      tototte: {
        kind: "Page produit, défi FigmaToCode",
        summary:
          "La page de vente d'une tétine fictive «\u00a0made in France\u00a0», fidèle à sa maquette Figma, avec un configurateur et un panier.",
        tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
        points: [
          "Un configurateur interactif : finitions, ornements et packs, avec le prix mis à jour en temps réel.",
          "Des animations au défilement qui respectent le réglage «\u00a0réduire les animations\u00a0».",
          "Sur mobile, le poids de la page est passé d'environ 25\u00a0Mo à 3,3\u00a0Mo.",
        ],
        captions: ["Les saveurs", "Le configurateur", "Le panier"],
      },
      spending: {
        kind: "Gestion des dépenses, défi FigmaToCode",
        summary:
          "La page d'accueil d'un outil de gestion des dépenses d'entreprise, intégrée à partir d'un design Figma.",
        tech: ["HTML5", "Tailwind CSS"],
        points: [
          "Le design Figma est reproduit section par section.",
          "La mise en page s'adapte du téléphone au grand écran.",
        ],
        captions: ["Les avantages", "Les étapes", "Le gain de temps"],
      },
      monito: {
        kind: "Adoption d'animaux, défi FigmaToCode",
        summary:
          "Une boutique pour adopter un animal de compagnie\u00a0: catalogue, fiches et navigation complète, d'après une maquette Figma.",
        tech: ["React", "TypeScript", "Tailwind CSS", "React Router", "Vitest"],
        points: [
          "Un catalogue et une fiche détaillée pour chaque animal.",
          "Des cartes produits réutilisables d'une page à l'autre.",
          "Une intégration fidèle à la maquette, du téléphone à l'ordinateur.",
        ],
        captions: ["Le catalogue", "La fiche d'un animal", "L'appel à l'adoption"],
      },
      larishop: {
        kind: "Ma boutique d'articles personnalisés",
        summary:
          "Ma propre boutique en ligne. J'y vends des articles personnalisés\u00a0: bijoux, cadeaux, textile, gourdes, articles pour bébé.",
        tech: ["E-commerce", "Catalogue", "Suivi de commande"],
        points: [
          "Un catalogue, un panier et un suivi de commande.",
          "Tenir un commerce m'apprend ce que mes clients attendent d'un site.",
        ],
        captions: ["Les tendances du moment", "Le catalogue", "Le suivi de commande"],
      },
    },
  },
  project: {
    back: "Tous les projets",
    visit: "Ouvrir le site en ligne",
    code: "Lire le code",
    videoLabel: "Visite filmée du site",
    play: "Lire la vidéo",
    pause: "Mettre en pause",
    about: "Ce qu'il fallait réussir",
    tools: "En bref",
    screens: "Le site en images",
    next: "Projet suivant",
    notFound: "Cette page n'existe pas.",
  },
  skills: {
    title: "Ce que je sais faire",
    text: [
      "Des interfaces, avant tout, avec React et Tailwind CSS.",
      "Laravel, pour les données et la logique derrière l'écran.",
      "Et la suite\u00a0: mettre en ligne, puis vendre. Je crée et commercialise aussi mes propres produits numériques.",
    ],
    languages: "Je travaille en français, et en anglais à un niveau intermédiaire.",
  },
  journey: {
    title: "Parcours",
    cv: "Télécharger mon CV",
    educationTitle: "Formation et certifications",
    experiences: [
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
    ],
    education: [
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
    ],
  },
  testimonials: {
    title: "Témoignages",
    invite: "Nous avons travaillé ensemble\u00a0?",
    inviteText:
      "Racontez en quelques mots comment ça s'est passé. Avec votre accord, votre avis paraîtra ici.",
    byWhatsapp: "Écrire sur WhatsApp",
    byEmail: "Envoyer un email",
    message: "Bonjour Larissa, voici mon témoignage pour votre portfolio : ",
    subject: "Témoignage pour votre portfolio",
  },
  contact: {
    title: "Parlons de votre projet",
    text: "Une mission, un poste ou une idée à cadrer\u00a0: écrivez-moi, en français ou en anglais.",
  },
  footer: {
    credit: "Conçu et développé par Larissa Koussey",
    sitemap: "Plan du site",
    top: "Revenir en haut",
  },
};
