import { CalendarIcon } from "./home-illustrations";

type AppointmentButtonProps = {
  className?: string;
  label?: string;
  variant?: "calendar" | "arrow";
  href?: string;
};

export function AppointmentButton({
  className = "",
  label = "Agenda tu sesión",
  variant = "calendar",
  href = "/#contacto",
}: AppointmentButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#ff5a1f] px-6 py-3 text-[0.95rem] font-extrabold text-white shadow-[0_12px_24px_rgba(255,90,31,0.26)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ff6c36] ${className}`}
    >
      {variant === "calendar" ? <CalendarIcon className="size-[1.1rem]" /> : null}
      {label}
      {variant === "arrow" ? <span aria-hidden="true">→</span> : null}
    </a>
  );
}
