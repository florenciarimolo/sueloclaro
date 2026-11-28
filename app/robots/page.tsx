import type { Metadata } from "next";
import Link from "next/link";
import { ProductTable } from "@/components/ProductTable";
import { RobotFilters } from "@/components/RobotFilters";
import type { DockKind } from "@/lib/database.types";
import { toCatalogItem } from "@/lib/catalog-view";
import { itemListJsonLd, JsonLd, webPageJsonLd } from "@/lib/json-ld";
import { getBrands, getProducts } from "@/lib/queries";
import { getSiteUrl } from "@/lib/site";

const LISTING_TITLE = "Robots aspiradores Roborock, Dreame y Xiaomi";
const LISTING_DESCRIPTION =
  "Listado de robots aspiradores Roborock, Dreame y Xiaomi de gama media, entre 250 y 600 euros. Filtra por mascotas, alfombras y tipo de base.";

function hasFilters(params: {
  marca?: string;
  mascotas?: string;
  alfombras?: string;
  piso?: string;
  base?: string;
}) {
  return Boolean(params.marca || params.mascotas || params.alfombras || params.piso || params.base);
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = await searchParams;
  return {
    title: LISTING_TITLE,
    description: LISTING_DESCRIPTION,
    alternates: {
      canonical: "/robots",
    },
    robots: hasFilters(params) ? { index: false, follow: true } : undefined,
  };
}

type SearchParams = Promise<{
  marca?: string;
  mascotas?: string;
  alfombras?: string;
  piso?: string;
  base?: string;
}>;

function parseDock(value?: string): DockKind | undefined {
  if (value === "none" || value === "empty" || value === "wash_dry") return value;
  return undefined;
}

export default async function RobotsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const brands = await getBrands();
  const brandSlugs = new Set(brands.map((brand) => brand.slug));
  const marca =
    params.marca && brandSlugs.has(params.marca) ? params.marca : undefined;
  const dock = parseDock(params.base);
  const products = await getProducts({
    brand: marca,
    pet_hair: params.mascotas === "1" ? true : undefined,
    carpets: params.alfombras === "1" ? true : undefined,
    small_flat: params.piso === "1" ? true : undefined,
    dock,
  });
  const origin = getSiteUrl();

  return (
    <main>
      <JsonLd
        data={[
          webPageJsonLd({
            name: `${LISTING_TITLE} | SueloClaro`,
            description: LISTING_DESCRIPTION,
            path: "/robots",
            origin,
          }),
          ...(hasFilters(params)
            ? []
            : [
                itemListJsonLd({
                  name: LISTING_TITLE,
                  path: "/robots",
                  origin,
                  items: products.map((product) => ({
                    name: product.name,
                    path: `/robots/${product.slug}`,
                  })),
                }),
              ]),
        ]}
      />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Robots aspiradores</h1>
          <p className="mt-2 max-w-2xl text-ink-soft">
            Robots aspiradores de Roborock, Dreame y Xiaomi. Filtra por marca,
            mascotas, alfombras, piso pequeño o tipo de base. En este catálogo no
            hay un modelo que solo autovacíe.
          </p>
        </div>
        <Link href="/#asistente" className="btn btn-secondary btn-sm">
          ¿No sabes cuál? Responde 4 preguntas
        </Link>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[15rem_1fr] xl:items-start">
        <aside className="xl:sticky xl:top-20">
          <RobotFilters
            brands={brands}
            current={{
              marca,
              mascotas: params.mascotas === "1" ? "1" : undefined,
              alfombras: params.alfombras === "1" ? "1" : undefined,
              piso: params.piso === "1" ? "1" : undefined,
              base: dock,
            }}
          />
        </aside>
        <section aria-label="Resultados" className="min-w-0">
          <p className="mb-3 text-sm font-semibold text-ink">
            {`${products.length} modelo${products.length === 1 ? "" : "s"}`}
          </p>
          {products.length === 0 ? (
            <p className="card p-6 text-ink-soft">
              No hay modelos con esos filtros. Prueba a quitar alguno.
            </p>
          ) : (
            <ProductTable items={products.map(toCatalogItem)} />
          )}
        </section>
      </div>
    </main>
  );
}
