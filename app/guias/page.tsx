import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRightIcon } from "@/components/icons";
import { GUIDE_META, GUIDE_SLUGS, type GuideSlug } from "@/lib/format";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/json-ld";
import { getSiteUrl } from "@/lib/site";

const TITLE = "Guías para elegir robot aspirador";
const DESCRIPTION =
  "Guías para elegir un robot aspirador de gama media según tu casa: mascotas, alfombras, muebles bajos, parquet, dos plantas, la base y la marca.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guias" },
};

const GROUPS: { title: string; slugs: GuideSlug[] }[] = [
  {
    title: "Para empezar",
    slugs: ["como-elegir-robot-aspirador-gama-media", "roborock-dreame-o-xiaomi"],
  },
  {
    title: "Según tu casa",
    slugs: [
      "robot-aspirador-con-mascotas",
      "robot-aspirador-alfombras",
      "robot-aspirador-piso-pequeno",
      "robot-aspirador-muebles-bajos",
      "robot-aspirador-varias-plantas",
      "robot-aspirador-parquet",
    ],
  },
  {
    title: "Qué mirar en la ficha",
    slugs: [
      "robot-aspirador-base-autovaciado",
      "robot-aspirador-que-friega",
      "robot-aspirador-navegacion-laser-camara",
    ],
  },
];

// Si se añade una guía y no se pone en un grupo, sale igualmente al final.
const grouped = new Set(GROUPS.flatMap((group) => group.slugs));
const ungrouped = GUIDE_SLUGS.filter((slug) => !grouped.has(slug));

export default function GuidesPage() {
  const origin = getSiteUrl();
  const groups = ungrouped.length > 0 ? [...GROUPS, { title: "Más guías", slugs: ungrouped }] : GROUPS;

  return (
    <main>
      <JsonLd
        data={[
          webPageJsonLd({ name: `${TITLE} | SueloClaro`, description: DESCRIPTION, path: "/guias", origin }),
          breadcrumbJsonLd(
            [
              { name: "Inicio", path: "/" },
              { name: "Guías", path: "/guias" },
            ],
            origin,
          ),
        ]}
      />

      <div className="mx-auto max-w-2xl">
        <nav aria-label="Migas" className="crumbs mb-4">
          <ol className="flex flex-wrap gap-1">
            <li>
              <Link href="/">Inicio</Link>
              <span aria-hidden="true"> › </span>
            </li>
            <li aria-current="page" className="text-ink-soft">
              Guías
            </li>
          </ol>
        </nav>

        <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink">{TITLE}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Aquí no hay rankings. Cada guía responde a una duda de casa y termina con los
          modelos del catálogo que encajan.
        </p>

        {groups.map((group) => (
          <section key={group.title} className="mt-10">
            <h2 className="section-title text-ink">{group.title}</h2>
            <ul className="mt-4 grid gap-3">
              {group.slugs.map((slug) => (
                <li key={slug}>
                  <Link href={`/guias/${slug}`} className="card flex items-start justify-between gap-4 p-5 hover:border-brand">
                    <span>
                      <span className="block font-semibold leading-snug text-ink">{GUIDE_META[slug].title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                        {GUIDE_META[slug].description}
                      </span>
                    </span>
                    <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
