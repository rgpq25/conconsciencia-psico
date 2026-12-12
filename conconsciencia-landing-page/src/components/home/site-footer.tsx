import { MailIcon, PhoneIcon } from "./home-illustrations";

const footerLinks = [
  { href: "/", label: "Inicio" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/#contacto", label: "Contacto" },
];

export function SiteFooter() {
  return (
    <footer id="contacto" className="bg-[#f8fbff] px-5 pb-8 pt-7 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-white/45 px-5 py-7 sm:px-8 lg:grid-cols-[1.25fr_1fr_0.75fr] lg:px-12">
        <div>
          <a href="/" className="inline-flex items-center gap-3" aria-label="ConConsciencia Centro Psicológico">
            <img src="/branding/logo-icon.png" alt="" className="h-20 w-20 object-contain" width="928" height="928" />
            <img src="/branding/logo-text.png" alt="ConConsciencia Centro Psicológico" className="h-auto w-44 object-contain" width="778" height="156" />
          </a>
          <p className="mt-4 max-w-[18rem] text-sm font-semibold leading-6 text-[#5e7895]">
            Espacio seguro, confidencial y personalizado
          </p>
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0454a6]">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm font-semibold text-[#315a82]">
            <li className="flex items-center gap-3">
              <PhoneIcon aria-hidden="true" className="size-4 shrink-0 text-[#0454a6]" />
              <a href="tel:+51166153" className="hover:text-[#ff5a1f]">(+)51 166 153</a>
            </li>
            <li className="flex items-center gap-3">
              <MailIcon aria-hidden="true" className="size-4 shrink-0 text-[#0454a6]" />
              <a href="mailto:ptrec026@outlook.com" className="hover:text-[#ff5a1f]">ptrec026@outlook.com</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0454a6]">Enlaces</h2>
          <ul className="mt-4 space-y-2 text-sm font-bold text-[#315a82]">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-[#ff5a1f]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-4 flex max-w-7xl flex-col gap-2 px-5 text-xs font-semibold text-[#7b92a8] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>&copy; 2024 ConConsciencia Centro Psicológico. Todos los derechos reservados.</p>
        <p>
          <a href="/#contacto" className="hover:text-[#ff5a1f]">Política de privacidad</a>
          <span className="mx-3">|</span>
          <a href="/#contacto" className="hover:text-[#ff5a1f]">Términos y condiciones</a>
        </p>
      </div>
    </footer>
  );
}
