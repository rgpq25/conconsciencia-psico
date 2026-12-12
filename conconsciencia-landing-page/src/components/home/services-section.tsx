import type { ReactNode } from "react";
import { CouchIcon, HeadHeartIcon } from "./home-illustrations";
import { SectionHeading } from "./section-heading";
import { ServiceCard } from "./service-card";

type Service = {
  title: string;
  description: string;
  icon: ReactNode;
  tone: "blue" | "peach";
};

const services: Service[] = [
  {
    title: "Consejería psicológica",
    description: "Un espacio de orientación y acompañamiento breve para comprender situaciones específicas.",
    icon: <HeadHeartIcon className="size-9 md:size-20" />,
    tone: "blue",
  },
  {
    title: "Psicoterapia",
    description:
      "Un proceso más profundo y continuo orientado a generar cambios y trabajar dificultades emocionales, cognitivas y conductuales.",
    icon: <CouchIcon className="size-9 md:size-20" />,
    tone: "peach",
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="relative bg-gradient-to-b from-[#fbfdff] via-[#f8fbff] to-[#fbfdff] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
      <SectionHeading title="Nuestros servicios" />
      <div className="relative z-10 mx-auto mt-9 grid max-w-3xl gap-3 sm:grid-cols-2 md:gap-6">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
