import { AppointmentButton } from "./appointment-button";

export function CtaSection() {
  return (
    <section className="bg-gradient-to-b from-[#fbfdff] to-[#f8fbff] px-5 py-5 sm:px-8 lg:px-10">
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#fff1e6] via-[#fff8f3] to-[#ffe7d6] px-7 py-8 sm:px-12 lg:flex-row lg:items-center lg:px-12">
        <div className="absolute -left-14 -top-12 h-56 w-56 rounded-full border border-white/80 opacity-80" aria-hidden="true" />
        <div className="relative z-10">
          <h2 className="font-[family-name:var(--font-display)] text-[1.8rem] font-semibold leading-[1.05] sm:text-[2rem] lg:text-[2.2rem] tracking-[-0.03em] text-[#0454a6]">
            Comprenderte también es
            <br />
            <span className="text-[#ff5a1f]">una forma de avanzar</span>
          </h2>
          <p className="mt-3 text-base font-semibold text-[#315a82] lg:text-[1.05rem]">Estamos aquí para acompañarte.</p>
        </div>
        <AppointmentButton className="relative z-10 shrink-0" />
      </div>
    </section>
  );
}
