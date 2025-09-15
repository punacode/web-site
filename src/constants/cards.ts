import  ServiceCard  from "@/types/services.types";
const services: ServiceCard[] = [
  {
    name: "Desarrollo de software",
    img: "/icons/software-icon.png",
    hoverImg: "/icons/software-icon-hover.png",
    description:
      "Desarrollamos software personalizado que se adapta a las necesidades reales de tu emprendimiento.",
    labels: [
      "Automatización de tareas",
      "Aplicaciones móviles",
      "Aplicaciones de escritorio",
    ],
  },
  {
    name: "Diseño gráfico",
    img: "/icons/design-icon.png",
    hoverImg: "/icons/design-icon-hover.png",
    description:
      "Creamos identidades visuales que transmiten confianza y profesionalismo.",
    labels: ["Diseño UI/UX", "Branding", "Diseño Web"],
  },
  {
    name: "Marketing y SEO",
    img: "/icons/marketing-icon.png",
    hoverImg: "/icons/marketing-icon-hover.png",
    description:
      "Con estrategias de marketing digital, llevamos tu negocio a crecer más allá de lo que imaginabas.",
    labels: [
      "Creación de contenido",
      "Campaña de publicidad",
      "Posicionamiento",
    ],
  },
  {
    name: "Community Managment",
    img: "/icons/cm-icon.png",
    hoverImg: "/icons/cm-icon-hover.png",
    description: "Damos voz a tu emprendimiento en redes sociales para que conecte con las personas que más importan.",
    labels: ["Atención digital", "Estrategias de crecimiento", "Análisis de métricas"]
  },
  {
    name: "Desarrollo Web",
    img: "/icons/web-icon.png",
    hoverImg: "/icons/web-icon-hover.png",
    description: "Construimos páginas web que trabajan por tu negocio día y noche, generando confianza y nuevas oportunidades.",
    labels: ["E-commerce", "Sitio web", "Diseño responsive"]
  },
];

export default services;
