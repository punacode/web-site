import { Project } from "@/types/projects.types";

// 5 projects max

const projects : Project[] = [
  {
    id: 0,
    name: "Academía Lumina",
    description:
      "Brindamos formación en distintas aplicaciones y programas, tanto de celular como de computadora, para que domines la tecnología a tu ritmo virtual y presencial.",
      labels: ["Herramientas digitales", "Aplicaciones Móviles", "Programas de PC"],
    img: "/images/lumina-2.png"
  },
  {
    id: 1,
    name: "Proyecto 2",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
    img: "/images/projects-placeholder.png"
  },
  
];

export default projects;