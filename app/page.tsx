import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRightIcon, CompareIcon } from "@/components/icons";
import { ProductTable } from "@/components/ProductTable";
import { RobotFinder } from "@/components/RobotFinder";
import { toCatalogItem } from "@/lib/catalog-view";
import { GUIDE_META, GUIDE_SLUGS } from "@/lib/format";
import { JsonLd, webPageJsonLd, webSiteJsonLd } from "@/lib/json-ld";
import { getBrands, getProducts } from "@/lib/queries";
import { publishedPairLinks } from "@/lib/sibling-pairs";
import { getSiteUrl } from "@/lib/site";

const DESCRIPTION =
  "Fichas de robots aspiradores Roborock, Dreame y Xiaomi entre 250 y 600 euros, y para quién encaja cada modelo.";

export const metadata: Metadata = {
  title: {
    absolute: "Robots aspiradores de gama media | SueloClaro",
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
};

const PAIRS_ON_HOME = 8;

export default async function Home() {
  const [products, brands] = await Promise.all([getProducts(), getBrands()]);
  const items = products.map(toCatalogItem);
  const pairLinks = publishedPairLinks(products).slice(0, PAIRS_ON_HOME);
  const origin = getSiteUrl();

  const stats = [
    { value: String(products.length), label: "modelos con ficha" },
    { value: String(brands.length), label: "marcas" },
    { value: "250–600\u00a0€", label: "gama media" },
  ];

  return (
    <main>
      <JsonLd
        data={[
          webSiteJsonLd({ description: DESCRIPTION, origin }),
          webPageJsonLd({
            name: "Robots aspiradores de gama media | SueloClaro",
            description: DESCRIPTION,
            path: "/",
            origin,
          }),
        ]}
      />

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            Robots aspiradores de gama media
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            Fichas propias que explican para quién sirve cada modelo y para
            quién no, entre 250 y 600 euros. Responde cuatro preguntas y te
            decimos cuáles encajan en tu casa.
          </p>
        </div>
        <dl className="card grid grid-cols-3 divide-x divide-line">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-3">
              <dd className="whitespace-nowrap text-xl font-bold tabular-nums text-ink">{stat.value}</dd>
              <dt className="mt-0.5 text-xs leading-snug text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section id="asistente" className="mt-8 scroll-mt-24">
        <h2 className="section-title text-ink">¿Qué robot te conviene?</h2>
        <div className="mt-4">
          <RobotFinder items={items} />
        </div>
      </section>

      {pairLinks.length > 0 ? (
        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="section-title text-ink">Comparativas más buscadas</h2>
              <p className="mt-1 text-ink-soft">
                Modelos que se confunden o se comparan antes de comprar, con sus diferencias.
              </p>
            </div>
            <Link href="/comparar" className="btn btn-secondary btn-sm">
              <CompareIcon className="h-4 w-4" />
              Comparar otros dos
            </Link>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pairLinks.map((link) => {
              const [left, right = ""] = link.title.split(" vs ");
              return (
                <li key={link.href}>
                  <Link href={link.href} className="card card-link flex h-full flex-col p-4">
                    <span className="font-semibold leading-snug text-ink">{left}</span>
                    <span className="eyebrow my-1 text-brand">vs</span>
                    <span className="font-semibold leading-snug text-ink">{right}</span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-brand">
                      Ver diferencias
                      <ArrowRightIcon className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title text-ink">Los {products.length} modelos de un vistazo</h2>
            <p className="mt-1 text-ink-soft">Los mismos datos en todos, para poder compararlos.</p>
          </div>
          <Link href="/robots" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
            Filtrar el listado
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-4">
          <ProductTable items={items} />
        </div>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-lg font-bold text-ink">Guías de compra</h2>
          <ul className="mt-3 divide-y divide-line">
            {GUIDE_SLUGS.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/guias/${slug}`}
                  className="flex items-center justify-between gap-3 py-3 font-medium text-ink hover:text-brand"
                >
                  {GUIDE_META[slug].title}
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-bold text-ink">Por marca</h2>
          <ul className="mt-3 divide-y divide-line">
            {brands.map((brand) => {
              const count = products.filter((p) => p.brands?.slug === brand.slug).length;
              return (
                <li key={brand.slug}>
                  <Link
                    href={`/marcas/${brand.slug}`}
                    className="flex items-center justify-between gap-3 py-3 font-medium text-ink hover:text-brand"
                  >
                    {brand.name}
                    <span className="text-sm text-muted">
                      {`${count} modelo${count === 1 ? "" : "s"}`}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
