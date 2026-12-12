import { ServiceRow, type ServiceRowData } from "./service-row";

const services: ServiceRowData[] = [
  {
    title: "Consejería psicológica",
    description:
      "Un espacio de orientación y acompañamiento breve, dirigido a comprender situaciones específicas, identificar necesidades y brindar herramientas prácticas que permitan afrontar problemáticas de manera más saludable.",
    points: ["Comunicación asertiva", "Manejo de conflictos", "Regulación emocional", "Toma de decisiones"],
    illustration: "/illustrations/service-vocacional.svg",
    accent: "blue",
  },
  {
    title: "Psicoterapia individual (adolescentes y adultos)",
    description:
      "Un proceso de acompañamiento más profundo y continuo, pensado para comprender y trabajar aquellas dificultades que pueden estar afectando nuestro bienestar, emociones y la forma en la que nos relacionamos con nosotros mismos y con los demás. Buscamos comprender qué hay detrás de lo que sentimos y hacemos, para aprender herramientas, manejar emociones y relacionarnos de una manera más saludable y flexible.",
    points: ["Manejo de ansiedad y estrés", "Autoaceptación incondicional", "Duelo y pérdidas", "Inteligencia emocional"],
    illustration: "/illustrations/service-psicoterapia.svg",
    accent: "orange",
  },
  {
    title: "Espacio de supervisión",
    description:
      "Un espacio de acompañamiento y orientación para profesionales de Psicología que buscan revisar sus casos, resolver dudas y fortalecer su práctica. A través de una mirada reflexiva y colaborativa, se busca comprender mejor a cada paciente y encontrar nuevas estrategias de intervención.",
    points: ["Estrategias de intervención", "Grupos de apoyo", "Fortalecimiento de habilidades", "Red de soporte"],
    illustration: "/illustrations/service-talleres-grupos.svg",
    accent: "blue",
  },
];

export function ServicesListSection() {
  return (
    <section id="servicios" className="relative bg-gradient-to-b from-[#fbfdff] via-[#f8fbff] to-[#fbfdff] px-5 pb-16 pt-6 sm:px-8 lg:px-10 lg:pb-20 lg:pt-8">
      <img
        src="/illustrations/pale-leaf-spray-left.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-16 hidden w-64 max-w-none md:block"
      />
      <img
        src="/illustrations/pale-leaf-spray-right.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 hidden w-64 max-w-none md:block"
      />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-4 sm:gap-5 lg:gap-6">
        {services.map((service) => (
          <ServiceRow key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
