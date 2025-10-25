import  ServiceCard  from "@/types/services.types";
const services: ServiceCard[] = [
  {
    name: "Trabajos digitales",
    img: "/icons/presentation-icon.png",
    hoverImg: "/icons/presentation-icon-hover.png",
    description:
      "Creamos propuestas y documentos digitales con diseño profesional adaptado a tus necesidades.",
    labels: [
      "Proyectos emprendedores y educativos",
      "Presentaciones y propuestas",
      "Documentación digital",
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
    name: "Tarjetas Web para eventos",
    img: "/icons/card-icon.png",
    hoverImg: "/icons/card-icon-hover.png",
    description:
      "Diseñamos tarjetas digitales interactivas para tus momentos más importantes.",
    labels: [
      "Casamientos",
      "Cumpleaños",
      "Bautismo y otros",
    ],
  },
  {
    name: "Community Managment",
    img: "/icons/cm-icon.png",
    hoverImg: "/icons/cm-icon-hover.png",
    description: "Damos voz a tu emprendimiento en redes sociales para que conecte con las personas.",
    labels: ["Atención digital", "Estrategias de crecimiento", "Análisis de métricas"]
  },
  {
    name: "Software orientado a Web",
    img: "/icons/web-icon.png",
    hoverImg: "/icons/web-icon-hover.png",
    description: "Desarrollamos software personalizado que se adapta a las necesidades reales de tu emprendimiento.",
    labels: ["E-commerce", "App movil", "Diseño responsive"]
  },
];

export default services;
