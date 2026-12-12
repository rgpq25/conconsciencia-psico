import { AppointmentButton } from "./appointment-button";
import { SectionHeading } from "./section-heading";

export function AboutSection() {
  return (
    <section className="bg-gradient-to-b from-[#fbfdff] via-[#f8fbff] to-[#fbfdff] px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-[2.3rem] bg-white/40 px-6 py-8 shadow-[0_20px_60px_rgba(46,86,125,0.05)] sm:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-14 lg:py-10">
        <div>
          <img
            src="/illustrations/about-team.svg"
            alt="Ilustración del equipo de ConConsciencia"
            className="mx-auto w-full max-w-[22rem] object-contain md:max-w-[30rem]"
            width="420"
            height="405"
            loading="lazy"
          />
        </div>
        <div>
          <SectionHeading title="Conoce más sobre nosotros" align="left" className="max-w-xl" />
          <div className="mt-7 max-w-[40rem] space-y-5 text-[1rem] font-semibold leading-8 text-[#315a82]">
            <p>
              Somos un equipo de profesionales comprometidos con acompañarte desde la empatía, el respeto y la consciencia.
            </p>
            <p>
              Creemos que el cambio comienza cuando podemos detenernos, tomamos consciencia de lo que nos sucede y comprendemos cómo nuestros pensamientos influyen en nuestras emociones y comportamientos.
            </p>
            <p>
              Nuestro propósito es brindarte un espacio seguro para explorar lo que estás viviendo, adquirir nuevas herramientas y construir cambios que sean significativos para ti.
            </p>
          </div>
          <AppointmentButton
            className="mt-8 px-8"
            label="Conoce más sobre nosotros"
            variant="arrow"
            href="/quienes-somos"
          />
        </div>
      </div>
    </section>
  );
}
