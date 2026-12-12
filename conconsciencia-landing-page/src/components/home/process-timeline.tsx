import type { ReactNode } from "react";

type ProcessStep = {
  number: number;
  title: string;
  description: string;
  icon: ReactNode;
};

type ProcessTimelineProps = {
  steps: ProcessStep[];
};

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <ol className="relative mx-auto max-w-2xl space-y-7 md:mx-0">
      {steps.map((step, index) => {
        const isWarm = index % 2 === 0;
        const isLast = index === steps.length - 1;

        return (
          <li key={step.number} className="relative grid grid-cols-[2.7rem_4.2rem_1fr] items-start gap-4 md:grid-cols-[4.25rem_5.2rem_1fr] md:gap-5">
            {!isLast && (
              // Connector from this number circle's center to the next one's (the
              // 1.75rem matches space-y-7). Centers: size-10 → 1.25rem, md:size-[3.25rem] → 1.625rem.
              <span
                aria-hidden="true"
                className="absolute left-5 top-5 h-[calc(100%+1.75rem)] w-px -translate-x-1/2 bg-[#b8d5ea] md:left-[1.625rem] md:top-[1.625rem]"
              />
            )}
            <span
              className={`relative z-10 grid size-10 place-items-center rounded-full text-sm font-extrabold text-[#0454a6] shadow-[0_8px_18px_rgba(43,79,118,0.13)] md:size-[3.25rem] ${
                isWarm ? "bg-[#ff8b4f]" : "bg-[#a8cde6]"
              }`}
            >
              {step.number}
            </span>
            <span className="grid size-14 place-items-center rounded-full bg-[#fff9f4] text-[#0454a6] shadow-[0_12px_24px_rgba(43,79,118,0.09)] md:size-[4.25rem]">
              {step.icon}
            </span>
            <div className="pt-1">
              <h3 className="font-[family-name:var(--font-display)] text-[1.22rem] font-bold leading-tight text-[#0454a6]">
                {step.title}
              </h3>
              <p className="mt-1.5 max-w-[31rem] text-[0.94rem] font-semibold leading-6 text-[#315a82]">
                {step.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
