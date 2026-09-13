import { ChevronRightIcon } from "../home/home-illustrations";
import { CheckBadgeIcon } from "./services-illustrations";

export type ServiceRowData = {
  title: string;
  description: string;
  points: string[];
  illustration: string;
  accent: "blue" | "orange";
};

const accentClasses = {
  blue: {
    title: "text-[#0454a6]",
    check: "text-[#0454a6]",
    box: "bg-[#eef5fb]",
    verMas: "text-[#0454a6] hover:text-[#ff5a1f]",
  },
  orange: {
    title: "text-[#ff5a1f]",
    check: "text-[#ff5a1f]",
    box: "bg-[#fff3ea]",
    verMas: "text-[#ff5a1f] hover:text-[#0454a6]",
  },
} as const;

export function ServiceRow({ title, description, points, illustration, accent }: ServiceRowData) {
  const tone = accentClasses[accent];

  return (
    <article className="soft-card-shadow relative flex gap-4 rounded-[1.75rem] border border-white/80 bg-white/95 px-4 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:items-center lg:gap-8 lg:rounded-[2rem] lg:px-8 lg:py-7">
      <img
        src={illustration}
        alt=""
        aria-hidden="true"
        className="h-28 w-28 shrink-0 rounded-2xl object-contain sm:h-32 sm:w-32 lg:h-36 lg:w-52"
        width="208"
        height="152"
        loading="lazy"
      />

      <div className="min-w-0 flex-1">
        <h3 className={`font-(family-name:--font-display) text-[1.15rem] font-bold leading-tight sm:text-[1.3rem] ${tone.title}`}>
          {title}
        </h3>
        <p className="mt-2 text-[0.88rem] leading-6 text-[#315a82] sm:mt-3 sm:text-[0.95rem] sm:leading-7 lg:max-w-xl">
          {description}
        </p>

        <a
          href="/#contacto"
          className={`mt-3 inline-flex items-center gap-2 text-sm font-extrabold sm:mt-4 lg:hidden ${tone.verMas}`}
        >
          Ver más <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className={`hidden shrink-0 rounded-2xl px-6 py-5 lg:block lg:w-72 ${tone.box}`}>
        <p className={`text-xs font-extrabold uppercase tracking-wide ${tone.title}`}>Puntos destacados</p>
        <ul className="mt-3 space-y-2.5">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2.5 text-[0.9rem] font-semibold text-[#315a82]">
              <CheckBadgeIcon className={`size-4 shrink-0 ${tone.check}`} />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <ChevronRightIcon
        aria-hidden="true"
        className="absolute right-4 top-1/2 hidden size-5 -translate-y-1/2 text-[#b7cbe0] sm:block lg:hidden"
      />
    </article>
  );
}
