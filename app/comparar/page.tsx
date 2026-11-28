import Link from "next/link";
import type { Metadata } from "next";
import { CompareSelectors } from "@/components/CompareSelectors";
import { CompareTable } from "@/components/CompareTable";
import { ArrowRightIcon } from "@/components/icons";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/json-ld";
import { getProductsBySlugs, getProductsForCompare } from "@/lib/queries";
import { publishedPairLinks } from "@/lib/sibling-pairs";
import { getSiteUrl } from "@/lib/site";

type SearchParams = Promise<{ a?: string; b?: string }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasPair = Boolean(params.a || params.b);
  return {
    title: "Comparar robots",
    description:
      "Pon dos robots aspiradores de gama media lado a lado y mira en qué casa encaja cada uno.",
    alternates: {
      canonical: "/comparar",
    },
    robots: hasPair ? { index: false, follow: true } : undefined,
  };
}

export default async function ComparePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const options = await getProductsForCompare();
  const selected = [params.a, params.b].filter(
    (slug): slug is string => Boolean(slug),
  );
  const products = await getProductsBySlugs(selected);
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  const left = params.a ? bySlug.get(params.a) : undefined;
  const right = params.b ? bySlug.get(params.b) : undefined;
  const origin = getSiteUrl();
  const pairLinks = publishedPairLinks(options);

  return (
    <main>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Comparar robots | SueloClaro",
            description:
              "Pon dos robots aspiradores de gama media lado a lado y mira en qué casa encaja cada uno.",
            path: "/comparar",
            origin,
          }),
          breadcrumbJsonLd(
            [
              { name: "Inicio", path: "/" },
              { name: "Comparar", path: "/comparar" },
            ],
            origin,
          ),
        ]}
      />

      <nav aria-label="Migas" className="crumbs mb-4">
        <ol className="flex flex-wrap gap-1">
          <li>
            <Link href="/">Inicio</Link>
            <span aria-hidden="true"> › </span>
          </li>
          <li aria-current="page" className="text-ink-soft">
            Comparar
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-ink">Comparar robots</h1>
      <p className="mt-2 text-ink-soft">
        Elige dos. Verás qué promete cada uno al aspirar, qué hace la base, cómo friega y si cabe bajo el sofá.
      </p>

      <div className="mt-6">
        <CompareSelectors products={options} a={params.a} b={params.b} />
      </div>

      <div className="mt-6">
        <CompareTable left={left} right={right} />
      </div>

      {pairLinks.length > 0 ? (
        <section className="mt-12">
          <h2 className="section-title text-ink">Dudas frecuentes entre dos modelos</h2>
          <p className="mt-1 text-ink-soft">
            Parejas que se confunden o que se comparan antes de comprar, con sus diferencias
            explicadas.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pairLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="card card-link flex h-full items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-ink"
                >
                  {link.title}
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-brand" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
