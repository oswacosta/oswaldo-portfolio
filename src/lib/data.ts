import {
  CodeXml,
  Server,
  Database,
  GitBranch,
  Github,
  TerminalSquare,
  Palette,
  SwatchBook,
  Braces,
  Flame,
  DatabaseZap,
} from "lucide-react";

export const techStack = [
  {
    name: "Frontend",
    technologies: [
      { name: "HTML5", icon: CodeXml },
      { name: "CSS3", icon: SwatchBook },
      { name: "JavaScript", icon: Braces },
    ],
  },
  {
    name: "Backend",
    technologies: [
      { name: "PHP", icon: Server },
      { name: "Firebase", icon: Flame },
    ],
  },
  {
    name: "Bases de Datos",
    technologies: [
      { name: "MySQL", icon: Database },
      { name: "NoSQL", icon: DatabaseZap },
    ],
  },
  {
    name: "Herramientas",
    technologies: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Github },
      { name: "Terminal", icon: TerminalSquare },
      { name: "UI Design", icon: Palette },
    ],
  },
];

export const projects = [
  {
    title: "🚀 Mindhub Quiz App",
    description: "Aplicación interactiva de cuestionarios diseñada para evaluar conocimientos de forma dinámica.",
    achievement: "Optimización de la manipulación del DOM para una experiencia de usuario fluida sin recargas de página.",
    stack: ["JavaScript", "HTML", "CSS"],
    githubUrl: "https://github.com/oswacosta/mindhub-quiz",
    liveUrl: "https://oswacosta.github.io/mindhub-quiz/",
    imageId: "mindhub-quiz-app",
  },
  {
    title: "🌐 Antares Digital",
    description: "Landing page profesional con un enfoque minimalista y de alta conversión. Totalmente responsiva y optimizada para SEO técnico.",
    achievement: "Estructura semántica perfecta para mejorar la indexación en buscadores.",
    stack: ["HTML5", "CSS3", "Diseño UX/UI"],
    githubUrl: "https://github.com/oswacosta/antares-digital",
    liveUrl: "https://oswacosta.github.io/antares-digital/",
    imageId: "antares-digital",
  },
  {
    title: "📊 Sistema de Facturación PHP",
    description: "Herramienta de gestión administrativa para el control de facturas y registros de clientes. Un proyecto enfocado en la arquitectura de datos y la seguridad.",
    achievement: "Diseño de una base de datos relacional robusta para el manejo de transacciones comerciales.",
    stack: ["PHP", "MySQL"],
    githubUrl: "https://github.com/oswacosta/Facturacion-php",
    imageId: "billing-system",
  },
];
