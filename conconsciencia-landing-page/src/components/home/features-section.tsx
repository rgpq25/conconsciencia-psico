import { SectionHeading } from "./section-heading";

export function FeaturesSection() {
  return (
    <section className="relative bg-[#fbfdff] px-5 pb-[4.5rem] pt-6 sm:px-8 lg:px-10 lg:pb-24">
      <img
        src="/illustrations/pale-leaf-spray-left.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden w-72 max-w-none md:block"
      />
      <img
        src="/illustrations/pale-leaf-spray-right.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden w-72 max-w-none md:block"
      />
      <SectionHeading
        title="¿Qué hacemos?"
        subtitle="Somos un centro psicológico comprometido con tu bienestar emocional. Te ofrecemos un espacio seguro para acompañarte y brindarte herramientas que te permitan convertirte en tu propio terapeuta."
        className="max-w-3xl"
      />
      <div className="reveal-soft relative z-10 mx-auto mt-6 max-w-4xl">
        <div className="absolute -inset-3 rounded-[2.5rem] bg-[#dcebf6]/60 blur-xl" aria-hidden="true" />
        <img
          src="/photos/home-team.png"
          alt="El equipo de ConConsciencia"
          className="relative aspect-[2/1] w-full rounded-[2rem] object-cover object-[50%_20%] shadow-[0_28px_42px_rgba(22,72,116,0.12)]"
          width="600"
          height="399"
          loading="lazy"
        />
      </div>
    </section>
  );
}
