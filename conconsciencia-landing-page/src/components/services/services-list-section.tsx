import { SectionHeading } from "../home/section-heading";
import { ServiceRow, type ServiceRowData } from "./service-row";

const services: ServiceRowData[] = [
  {
    title: "Terapia individual",
    description:
      "Un espacio seguro y confidencial para explorar tus emociones, comprender tu historia y desarrollar herramientas que impulsen tu bienestar y crecimiento personal. Trabajamos a tu ritmo, enfocándonos en tus necesidades y metas para ayudarte a superar desafíos y alcanzar una vida más plena y consciente.",
    points: ["Manejo de ansiedad y estrés", "Autoestima y confianza", "Duelo y pérdidas", "Crecimiento personal"],
    illustration: "/illustrations/service-individual.svg",
    accent: "blue",
  },
  {
    title: "Terapia de pareja",
    description:
      "Fortalecemos la comunicación y el vínculo desde el respeto y la empatía para construir relaciones más sanas y conscientes. Acompañamos a parejas en la resolución de conflictos, mejora de la conexión emocional y desarrollo de acuerdos que promuevan el bienestar mutuo.",
    points: ["Comunicación asertiva", "Resolución de conflictos", "Crisis de pareja", "Mejora del vínculo"],
    illustration: "/illustrations/service-pareja.svg",
    accent: "orange",
  },
  {
    title: "Terapia familiar",
    description:
      "Acompañamos a tu familia a mejorar la convivencia, resolver conflictos y fortalecer los lazos que los unen. Creamos un espacio donde cada miembro es escuchado para promover relaciones más saludables y dinámicas familiares positivas.",
    points: ["Conflictos familiares", "Mejora en la convivencia", "Dinámicas familiares", "Apoyo en crisis"],
    illustration: "/illustrations/service-familiar.svg",
    accent: "blue",
  },
  {
    title: "Manejo emocional",
    description:
      "Herramientas prácticas y efectivas para gestionar el estrés, la ansiedad y las emociones difíciles, con mayor equilibrio y bienestar. Aprenderás técnicas basadas en mindfulness, regulación emocional y autoconocimiento para vivir con más calma y claridad.",
    points: ["Regulación emocional", "Mindfulness", "Control del estrés", "Inteligencia emocional"],
    illustration: "/illustrations/service-manejo-emocional.svg",
    accent: "orange",
  },
  {
    title: "Orientación vocacional",
    description:
      "Te ayudamos a descubrir tu propósito y tomar decisiones alineadas con tu esencia y tus metas de vida. A través de procesos de exploración y autoconocimiento, identificamos tus intereses, habilidades y valores para orientar tu camino profesional o académico.",
    points: ["Exploración de intereses", "Fortalezas y habilidades", "Toma de decisiones", "Proyecto de vida"],
    illustration: "/illustrations/service-vocacional.svg",
    accent: "blue",
  },
  {
    title: "Desarrollo personal",
    description:
      "Acompañamiento para que descubras tu potencial, ganes claridad y construyas relaciones más sanas contigo y con los demás. Trabajamos en tu crecimiento integral para que vivas con mayor autenticidad, propósito y bienestar.",
    points: ["Autoconocimiento", "Hábitos saludables", "Metas y propósitos", "Bienestar integral"],
    illustration: "/illustrations/service-desarrollo-personal.svg",
    accent: "orange",
  },
  {
    title: "Talleres y grupos",
    description:
      "Espacios grupales para aprender, compartir y crecer junto a otras personas en un ambiente de apoyo y respeto. Nuestros talleres abordan temas de bienestar emocional y desarrollo personal con dinámicas prácticas y significativas.",
    points: ["Talleres psicoeducativos", "Grupos de apoyo", "Charlas y conferencias", "Actividades de bienestar"],
    illustration: "/illustrations/service-talleres-grupos.svg",
    accent: "blue",
  },
];

export function ServicesListSection() {
  return (
    <section id="servicios" className="relative bg-[#f8fbff] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
      <img
        src="/illustrations/pale-leaf-spray-left.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-16 hidden w-64 max-w-none md:block"
      />
      <img
        src="/illustrations/pale-leaf-spray-right.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 hidden w-64 max-w-none md:block"
      />
      <SectionHeading
        title="Nuestros servicios"
        subtitle="Soluciones diseñadas para acompañarte en tu bienestar emocional y personal, brindándote herramientas prácticas y apoyo profesional."
      />
      <div className="relative z-10 mx-auto mt-9 flex max-w-6xl flex-col gap-4 sm:gap-5 lg:gap-6">
        {services.map((service) => (
          <ServiceRow key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
