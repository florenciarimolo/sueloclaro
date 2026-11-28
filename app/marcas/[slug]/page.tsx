import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductTable } from "@/components/ProductTable";
import { toCatalogItem } from "@/lib/catalog-view";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd, webPageJsonLd } from "@/lib/json-ld";
import { getBrandBySlug, getBrands, getProducts } from "@/lib/queries";
import { getSiteUrl } from "@/lib/site";

type Props = PageProps<"/marcas/[slug]">;

export async function generateStaticParams() {
  try {
    const brands = await getBrands();
    return brands.map((brand) => ({ slug: brand.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = await getBrandBySlug(slug);
  if (!brand) return { title: "Marca no encontrada" };
  return {
    title: `Robots aspiradores ${brand.name}`,
    description: `Fichas de robots aspiradores ${brand.name} de gama media, entre 250 y 600 euros: para quién encaja cada modelo.`,
    alternates: {
      canonical: `/marcas/${brand.slug}`,
    },
  };
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = await getBrandBySlug(slug);
  if (!brand) notFound();

  const products = await getProducts({ brand: brand.slug });
  const origin = getSiteUrl();

  return (
    <main>
      <JsonLd
        data={[
          webPageJsonLd({
            name: `Robots aspiradores ${brand.name} | SueloClaro`,
            description: `Fichas de robots aspiradores ${brand.name} de gama media, entre 250 y 600 euros.`,
            path: `/marcas/${brand.slug}`,
            origin,
          }),
          itemListJsonLd({
            name: `Robots aspiradores ${brand.name}`,
            path: `/marcas/${brand.slug}`,
            origin,
            items: products.map((product) => ({
              name: product.name,
              path: `/robots/${product.slug}`,
            })),
          }),
          breadcrumbJsonLd(
            [
              { name: "Inicio", path: "/" },
              { name: "Marcas", path: "/marcas" },
              { name: brand.name, path: `/marcas/${brand.slug}` },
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
          <li>
            <Link href="/marcas">
              Marcas
            </Link>
            <span aria-hidden="true"> › </span>
          </li>
          <li aria-current="page" className="text-ink-soft">
            {brand.name}
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink">
        Robots aspiradores {brand.name}
      </h1>
      <p className="mt-3 text-ink-soft">
        Modelos {brand.name} de gama media, entre 250 y 600 euros.
      </p>
      <div className="mt-6">
        <ProductTable items={products.map(toCatalogItem)} />
      </div>
    </main>
  );
}
