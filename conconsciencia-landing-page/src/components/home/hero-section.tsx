import { AppointmentButton } from "./appointment-button";
import {
  DottedCluster,
  HeartTinyIcon,
  LeafSprig,
} from "./home-illustrations";

// Below lg the hero follows the mobile mockup: compact text on top and the
// illustration anchored bottom-right beside the CTA, cropped by the screen edge.
// From lg up it is the two-column desktop layout.
export function HeroSection() {
  return (
    <section id="inicio" className="bg-grain relative isolate overflow-hidden bg-[#fbfdff]">
      <div className="absolute -left-24 top-8 h-96 w-96 rounded-full bg-[#dcebf6]/70 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-16 -top-12 h-60 w-60 rounded-full bg-[#dcebf6]/60 blur-3xl lg:hidden" aria-hidden="true" />
      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#fde8db]/70 blur-3xl lg:bottom-auto lg:right-0 lg:top-20 lg:h-[31rem] lg:w-[31rem]" aria-hidden="true" />
      <div className="absolute left-[44%] top-0 hidden h-52 w-52 rounded-b-full bg-white/70 lg:block" aria-hidden="true" />
      <DottedCluster className="absolute right-10 top-52 hidden w-24 text-[#9cc7e4] lg:block" />

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[20rem] lg:hidden" aria-hidden="true">
        {/* Two-bump cloud: a low round bump on the left, a taller one on the right. */}
        <div className="breathe-soft absolute bottom-6 left-[24%] h-[10rem] w-[10rem] min-[700px]:left-auto min-[700px]:right-[calc(3%+26vw)] min-[700px]:scale-125 min-[700px]:origin-bottom">
          <div className="absolute bottom-0 left-0 h-[6.5rem] w-[6.5rem] rounded-full bg-[#dcebf6]" />
          <div className="absolute bottom-0 right-0 h-[9.5rem] w-[6.75rem] rounded-full bg-[#dcebf6]" />
        </div>
        <LeafSprig className="absolute bottom-10 left-[34%] w-[5.75rem] text-[#8db6dc] min-[700px]:left-auto min-[700px]:right-[calc(3%+29vw)] min-[700px]:w-[7rem]" />
        <img
          src="/illustrations/hero-embrace.svg"
          alt=""
          className="absolute -bottom-6 -right-[5.5rem] w-[14rem] object-contain drop-shadow-[0_20px_30px_rgba(22,72,116,0.12)] sm:right-0 sm:w-[16rem] min-[700px]:right-[3%] min-[700px]:w-[38vw]"
          width="264"
          height="378"
          loading="eager"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pb-[14rem] pt-8 sm:px-8 min-[700px]:pb-[calc(30rem-32vw)] lg:min-h-[41rem] lg:grid-cols-[1.08fr_0.92fr] lg:px-10 lg:pb-20 lg:pt-20">
        <div className="reveal-soft relative z-10 max-w-[46rem]">
          <h1 className="font-(family-name:--font-display) text-[1.8rem] leading-[1.15] tracking-[-0.02em] text-[#0454a6] sm:text-[2.4rem] lg:text-[clamp(3.5rem,5vw,4.65rem)] lg:leading-[0.98] lg:tracking-[-0.04em]">
            Acompañamos tu
            <br />
            <span className="text-[#ff5a1f]">bienestar emocional</span>
            <br />
            con empatía y ConConsciencia.
          </h1>
          <p className="mt-5 max-w-[34rem] min-[700px]:max-lg:max-w-[28rem] text-[0.86rem] font-semibold leading-[1.6rem] text-[#244c78] sm:text-base sm:leading-7 lg:mt-9 lg:text-lg lg:leading-8">
            Lo que te pasa importa. En ConConsciencia te escuchamos sin juicios, te ayudamos a comprenderte y construir nuevas formas de afrontar lo que te resulta difícil.
          </p>
          <div className="mt-6 lg:mt-9">
            <AppointmentButton className="max-lg:gap-2 max-lg:px-5 max-lg:py-3 max-lg:text-[0.88rem]" />
          </div>
          <p className="mt-5 flex items-center gap-1.5 text-[0.66rem] font-bold max-[389px]:max-w-[11rem] text-[#315a82] lg:mt-8 lg:gap-2 lg:text-sm">
            <HeartTinyIcon className="size-3.5 shrink-0 text-[#5f93be] lg:size-5" />
            Espacio seguro, confidencial y personalizado
          </p>
        </div>

        <div className="reveal-soft reveal-delay-1 relative mx-auto hidden min-h-[33rem] w-full max-w-[36rem] items-center justify-center lg:flex">
          {/* Decorations are placed in % of the image box, following the desktop mockup: a blue
              two-bump cloud with a sprig leaning left behind the lower left, and a peach blob
              with a sprig leaning right behind the lower right. The drawing only fills about
              the left 74% and top 90% of hero-embrace.svg, so the numbers are relative to that. */}
          <div className="relative w-[min(58vw,24rem)]">
            <div className="breathe-soft absolute left-[-49%] top-[39%] h-[58%] w-[57%]" aria-hidden="true">
              <div className="absolute bottom-0 left-0 h-[48%] w-[62%] rounded-full bg-[#dcebf6]" />
              <div className="absolute bottom-0 right-0 h-full w-[56%] rounded-full bg-[#dcebf6]" />
            </div>
            <LeafSprig className="absolute left-[-34%] top-[57%] w-[27%] text-[#8db6dc]" />
            <div className="breathe-soft absolute left-[74%] top-[53%] h-[45%] w-[52%] rounded-[50%_50%_40%_45%] bg-[#fde2d5]/90 [animation-delay:1.5s]" aria-hidden="true" />
            <LeafSprig className="absolute left-[73%] top-[52%] w-[36%] -scale-x-100 rotate-[18deg] text-[#a9b6c9]" />
            {/* White ground curve at the drawing's base: cuts the blobs and sprigs in one line. */}
            <div className="absolute left-[-70%] top-[86%] h-[30%] w-[230%] rounded-[50%] bg-[#fbfdff]" aria-hidden="true" />
            <img
              src="/illustrations/hero-embrace.svg"
              alt="Ilustración de dos personas abrazándose con calidez"
              className="relative z-10 w-full object-contain drop-shadow-[0_28px_42px_rgba(22,72,116,0.12)]"
              width="264"
              height="378"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-12 left-1/2 h-28 w-[130vw] -translate-x-1/2 rounded-[50%] bg-[#fbfdff]" aria-hidden="true" />
    </section>
  );
}
