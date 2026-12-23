import {
  FaBullhorn,
  FaCode,
  FaDesktop,
  FaEnvelope,
  FaGithub,
  FaLaptopCode,
  FaLinkedin,
  FaPenNib,
  FaShieldAlt,
  FaShoppingBag,
  FaStore,
  FaTools,
  FaVideo,
  FaWhatsapp,
} from "react-icons/fa";
import {
  SiBootstrap,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiNetlify,
  SiNuxt,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import en from "./en.js";
import fr from "./fr.js";

/** Textes du site, par langue. fr.js et en.js doivent garder la même structure. */
export const texts = { fr, en };

export const profile = {
  name: "Larissa",
  lastname: "Koussey",
  email: "larissakousseypro@gmail.com",
  // Déposer le PDF dans public/ puis indiquer son chemin, ex. "/cv-larissa-koussey.pdf".
  // Tant que la valeur est null, le bouton de téléchargement n'apparaît pas.
  cvUrl: null,
};

/** Sections du menu et du pied de page. `text` renvoie à `nav` dans fr.js et en.js. */
export const sections = [
  { id: "apropos", text: "about" },
  { id: "competences", text: "skills" },
  { id: "projets", text: "projects" },
  { id: "services", text: "services" },
  { id: "parcours", text: "journey" },
  { id: "temoignages", text: "testimonials" },
  { id: "contact", text: "contact" },
];

// Disques de la section « Ce que je sais faire ».
// `size` : l, m ou s, selon la place de l'outil dans mon travail.
// `wide` et `tall` : position du centre en % (ordinateur, mobile). Sans `color`, le disque suit le thème.
export const skills = [
  {
    name: "React",
    icon: SiReact,
    size: "l",
    color: "#5cc8ee",
    ink: "var(--dark)",
    wide: [68.6, 81.1],
    tall: [21.7, 85.7],
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    size: "l",
    color: "#2bb8b5",
    ink: "var(--dark)",
    wide: [15.5, 54.1],
    tall: [52.8, 15.7],
  },
  {
    name: "Laravel",
    icon: SiLaravel,
    size: "l",
    color: "#d42a35",
    ink: "#fff",
    wide: [56.8, 18.9],
    tall: [53.1, 45.2],
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    size: "m",
    color: "#f0bd5e",
    ink: "var(--dark)",
    wide: [84.5, 19.6],
    tall: [84.5, 81.6],
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    size: "m",
    color: "#2a6fe0",
    ink: "#fff",
    wide: [89, 58.5],
    tall: [21.0, 31.4],
  },
  {
    name: "Nuxt",
    icon: SiNuxt,
    size: "m",
    color: "#4fcf9a",
    ink: "var(--dark)",
    wide: [54.1, 52.5],
    tall: [84.5, 59.7],
  },
  {
    name: "Git",
    icon: SiGit,
    size: "m",
    color: "#ee6a45",
    ink: "var(--dark)",
    wide: [23.4, 86.5],
    tall: [15.5, 10.3],
  },
  {
    name: "GitHub",
    icon: SiGithub,
    size: "m",
    wide: [11, 20.6],
    tall: [56.9, 70.7],
  },
  {
    name: "Bootstrap",
    icon: SiBootstrap,
    size: "s",
    color: "#7759d9",
    ink: "#fff",
    wide: [31.5, 16.6],
    tall: [57.6, 90.1],
  },
  {
    name: "HTML5",
    icon: SiHtml5,
    size: "s",
    color: "#f58a5e",
    ink: "var(--dark)",
    wide: [37.9, 68.4],
    tall: [86.4, 22.9],
  },
  {
    name: "CSS3",
    icon: SiCss,
    size: "s",
    color: "#b39cf5",
    ink: "var(--dark)",
    wide: [73.1, 42.2],
    tall: [30.1, 62.9],
  },
  {
    name: "Vercel",
    icon: SiVercel,
    size: "s",
    wide: [44.2, 89.5],
    tall: [87.5, 40.3],
  },
  {
    name: "Netlify",
    icon: SiNetlify,
    size: "s",
    color: "#8fe0d6",
    ink: "var(--dark)",
    wide: [37, 38],
    tall: [12.5, 50.0],
  },
];

// Textes : `services.items.<id>`. `project` : la réalisation donnée en exemple.
export const services = [
  { id: "app", icon: FaLaptopCode, project: "lifesave" },
  { id: "shop", icon: FaStore, project: "marketown" },
  { id: "figma", icon: FaPenNib, project: "tototte" },
  { id: "landing", icon: FaDesktop, project: "spending" },
  { id: "care", icon: FaTools },
];

export const aboutIcons = {
  code: FaCode,
  content: FaVideo,
  shop: FaShoppingBag,
  security: FaShieldAlt,
  marketing: FaBullhorn,
};

// Textes de chaque projet : `projects.items.<id>` dans fr.js et en.js.
// theme : `night` et `day` = couleur de la page en mode sombre et clair,
// `light` = couleur du projecteur, `x` et `y` = sa position en % de l'écran, `size` = son échelle.
export const projects = [
  {
    id: "lifesave",
    title: "LifeSave",
    demoUrl: "https://lifesavesh.netlify.app",
    theme: { night: "#3b0710", day: "#fbdcdd", light: "#d42a35", x: 88, y: 27, size: 0.62 },
  },
  {
    id: "marketown",
    title: "MarketOwn",
    demoUrl: "https://marketown.olahdn.net",
    theme: { night: "#0a2050", day: "#d9e6fd", light: "#2a6fe0", x: 60, y: 74, size: 0.7 },
  },
  {
    id: "tototte",
    title: "The French Tototte",
    demoUrl: "https://elegant-fudge-601d7f.netlify.app",
    codeUrl: "https://github.com/carilise/TheFrenchTototte",
    theme: { night: "#47190d", day: "#fde0d5", light: "#ee6a45", x: 62, y: 25, size: 0.58 },
  },
  {
    id: "spending",
    title: "Spend.In",
    demoUrl: "https://spendin-landing.netlify.app",
    theme: { night: "#1d1347", day: "#e5defa", light: "#7759d9", x: 88, y: 72, size: 0.72 },
  },
  {
    id: "monito",
    title: "Monito Pets",
    demoUrl: "https://monitopetschallenge.netlify.app",
    codeUrl: "https://github.com/carilise/MonitoPetsChallenge3",
    theme: { night: "#06304a", day: "#fdefd0", light: "#f0bd5e", x: 74, y: 22, size: 0.66 },
  },
  {
    id: "larishop",
    title: "Lari SHOP",
    demoUrl: "https://laristore.vercel.app",
    theme: { night: "#053c3c", day: "#d2f1ef", light: "#2bb8b5", x: 60, y: 72, size: 0.6 },
  },
];

// Vrais témoignages uniquement. Tant que la liste est vide, la section invite à en laisser un.
// Chaque avis reste dans sa langue d'origine : { name: "Prénom Nom", role: "Poste", lang: "fr", quote: "…" }
export const testimonials = [];

const whatsapp = "https://wa.me/2290153934771";

export const contacts = [
  {
    label: "WhatsApp",
    value: "+229 01 53 93 47 71",
    href: whatsapp,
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

export const emailContact = {
  label: "Email",
  href: `mailto:${profile.email}`,
  icon: FaEnvelope,
};

export const mailUrl = (subject, body = "") =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const whatsappUrl = (message) =>
  `${whatsapp}?text=${encodeURIComponent(message)}`;
