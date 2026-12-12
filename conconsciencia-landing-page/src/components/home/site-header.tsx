import { useState } from "react";
import { AppointmentButton } from "./appointment-button";
import { CloseIcon, MenuIcon } from "./home-illustrations";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/#contacto", label: "Contacto" },
];

type SiteHeaderProps = {
  currentPath?: string;
};

// Static builds emit "/quienes-somos/" (trailing slash) for the page's own
// canonical path while dev serves whatever was requested, e.g. no trailing
// slash - normalize both sides before comparing so the active state doesn't
// depend on that.
function normalizePath(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

export function SiteHeader({ currentPath = "/" }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const normalizedCurrentPath = normalizePath(currentPath);

  return (
    <header className="sticky top-0 z-50 border-b border-[#d9e6f2]/80 bg-white/92 shadow-[0_8px_28px_rgba(43,79,118,0.08)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-[6.7rem] lg:px-10">
        <a
          href="/"
          className="flex items-center gap-2.5 rounded-2xl focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#ff8b62]"
          aria-label="ConConsciencia Centro Psicológico"
        >
          <img
            src="/branding/logo-icon.png"
            alt=""
            className="h-[3.25rem] w-[3.25rem] object-contain sm:h-16 sm:w-16 lg:h-[4.65rem] lg:w-[4.65rem]"
            width="928"
            height="928"
          />
          <img
            src="/branding/logo-text.png"
            alt="ConConsciencia Centro Psicológico"
            className="h-auto w-[9.7rem] object-contain sm:w-[12.2rem] lg:w-[13.6rem]"
            width="778"
            height="156"
          />
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          <nav
            className="flex items-center gap-9 text-[0.92rem] font-semibold text-[#0454a6]"
            aria-label="Navegación principal"
          >
            {navItems.map((item) => {
              const isActive = normalizePath(item.href) === normalizedCurrentPath;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-1.5 py-2 transition duration-300 hover:text-[#ff5a1f] ${
                    isActive
                      ? "text-[#ff5a1f] after:absolute after:-bottom-1 after:left-1/2 after:h-[2px] after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-[#ff5a1f]"
                      : ""
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href="/#contacto"
            className="inline-flex items-center justify-center rounded-full bg-[#ff5a1f] whitespace-nowrap px-6 py-3 text-[0.95rem] font-extrabold text-white shadow-[0_12px_24px_rgba(255,90,31,0.26)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ff6c36]"
          >
            Agenda tu sesión
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          className="relative grid size-11 place-items-center rounded-full text-[#0454a6] transition duration-300 hover:bg-[#eef5fb] lg:hidden"
        >
          <MenuIcon
            className={`absolute size-6 transition duration-300 ${
              isMenuOpen ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <CloseIcon
            className={`absolute size-6 transition duration-300 ${
              isMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
            }`}
          />
        </button>
      </div>

      {/* Always rendered so it can animate both ways: the grid row eases
          between 0fr and 1fr, and `inert` keeps the closed menu out of the
          tab order and the accessibility tree. Positioned below the header so
          it overlays the page instead of pushing it down. */}
      <div
        className={`absolute inset-x-0 top-full grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav
          id="mobile-nav"
          inert={!isMenuOpen}
          className={`overflow-hidden bg-white transition-shadow duration-300 ${
            isMenuOpen ? "shadow-[0_18px_28px_rgba(43,79,118,0.12)]" : "shadow-none"
          }`}
          aria-label="Navegación móvil"
        >
          <div className="border-t border-[#d9e6f2]/80 px-5 pb-6 pt-4 sm:px-8">
            <ul className="flex flex-col gap-1 text-base font-semibold text-[#0454a6]">
              {navItems.map((item, index) => {
                const isActive = normalizePath(item.href) === normalizedCurrentPath;
                return (
                  <li
                    key={item.href}
                    className={`transition duration-300 ease-out ${
                      isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                    }`}
                    style={{ transitionDelay: isMenuOpen ? `${60 + index * 45}ms` : "0ms" }}
                  >
                    <a
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block rounded-xl px-3 py-3 transition duration-300 hover:bg-[#eef5fb] hover:text-[#ff5a1f] ${
                        isActive ? "text-[#ff5a1f]" : ""
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div
              className={`transition duration-300 ease-out ${
                isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              }`}
              style={{ transitionDelay: isMenuOpen ? `${60 + navItems.length * 45}ms` : "0ms" }}
            >
              <AppointmentButton className="mt-4 w-full" />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
