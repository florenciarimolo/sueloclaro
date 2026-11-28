import Link from "next/link";
import type { Metadata } from "next";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/json-ld";
import { getBrands, getProducts } from "@/lib/queries";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marcas de robots aspiradores",
  description:
    "Robots aspiradores Roborock, Dreame y Xiaomi de gama media, entre 250 y 600 euros.",
  alternates: {
    canonical: "/marcas",
  },
};

export default async function BrandsPage() {
  const [brands, products] = await Promise.all([getBrands(), getProducts()]);
  const origin = getSiteUrl();

  return (
    <main>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Marcas de robots aspiradores | SueloClaro",
            description:
              "Robots aspiradores Roborock, Dreame y Xiaomi de gama media, entre 250 y 600 euros.",
            path: "/marcas",
            origin,
          }),
          breadcrumbJsonLd(
            [
              { name: "Inicio", path: "/" },
              { name: "Marcas", path: "/marcas" },
            ],
            origin,
          ),
        ]}
      />
      <nav aria-label="Migas" className="crumbs mb-4">
        <ol className="flex flex-wrap gap-1">
          <li>
            <Link href="/">
              Inicio
            </Link>
            <span aria-hidden="true"> › </span>
          </li>
          <li aria-current="page" className="text-ink-soft">
            Marcas
          </li>
        </ol>
      </nav>
      <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink">
        Marcas de robots aspiradores
      </h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Roborock, Dreame y Xiaomi, entre 250 y 600 euros. Cada marca abre sus modelos.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {brands.map((brand) => {
          const count = products.filter((product) => product.brands?.slug === brand.slug).length;
          return (
            <li key={brand.slug}>
              <Link
                href={`/marcas/${brand.slug}`}
                className="card card-link flex h-full flex-col p-6"
              >
                <span className="text-xl font-bold text-ink">{brand.name}</span>
                <span className="tag mt-3 self-start">
                  {`${count} modelo${count === 1 ? "" : "s"}`}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
