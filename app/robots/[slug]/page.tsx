import Link from "next/link";
import type { Metadata } from "next";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { notFound } from "next/navigation";
import { FeatureBadges } from "@/components/FeatureBadges";
import {
  ArrowRightIcon,
  CarpetIcon,
  CompareIcon,
  DockIcon,
  HeightIcon,
  MopIcon,
  NavigationIcon,
  PetIcon,
  SmallFlatIcon,
  SuctionIcon,
} from "@/components/icons";
import { RobotSchematic } from "@/components/RobotSchematic";
import { CheckMark, CrossMark, SuctionBar, YesNo } from "@/components/SpecMarks";
import { amazonProductUrl } from "@/lib/amazon";
import { alternativeFor, similarProducts } from "@/lib/decision";
import {
  formatDock,
  formatHeight,
  formatSuction,
  GUIDE_META,
  productMetaDescription,
  productSearchTitle,
  relatedGuideForProduct,
} from "@/lib/format";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/json-ld";
import { getProductBySlug, getProductSlugs, getProducts } from "@/lib/queries";
import { siblingPagesFor } from "@/lib/sibling-pairs";
import { getSiteUrl } from "@/lib/site";

type Props = PageProps<"/robots/[slug]">;
type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export async function generateStaticParams() {
  try {
    const slugs = await getProductSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Modelo no encontrado" };
  return {
    title: productSearchTitle(product.name),
    description: productMetaDescription(product),
    alternates: {
      canonical: `/robots/${product.slug}`,
    },
  };
}

function SpecRow({ Icon, label, children }: { Icon: Icon; label: string; children: ReactNode }) {
  return (
    <tr>
      <th scope="row" className="w-48">
        <span className="flex items-center gap-2">
          <Icon className="h-4 w-4 shrink-0 text-brand" />
          {label}
        </span>
      </th>
      <td className="font-medium text-ink">{children}</td>
    </tr>
  );
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [product, catalog] = await Promise.all([getProductBySlug(slug), getProducts()]);
  if (!product) notFound();
  const alternative = alternativeFor(product, catalog);
  const siblingPages = siblingPagesFor(product.slug, catalog);
  const similar = similarProducts(product, catalog);
  const lineup = [product, ...similar];
  const maxSuction = Math.max(...lineup.map((item) => item.pa_suction));

  const origin = getSiteUrl();
  const guideSlug = relatedGuideForProduct(product);
  const amazonUrl = amazonProductUrl(product.asin);
  const variants =
    product.product_variants.length > 0
      ? product.product_variants
      : [{ id: 0, product_id: product.id, color: "Principal", asin: product.asin }];

  const keyStats: { Icon: Icon; label: string; value: string }[] = [
    { Icon: SuctionIcon, label: "Aspiración", value: formatSuction(product.pa_suction) },
    { Icon: DockIcon, label: "Base", value: formatDock(product.dock) },
    { Icon: HeightIcon, label: "Alto", value: formatHeight(product.height_mm) },
  ];

  return (
    <main>
      <JsonLd
        data={[
          webPageJsonLd({
            name: `${productSearchTitle(product.name)} | SueloClaro`,
            description: productMetaDescription(product),
            path: `/robots/${product.slug}`,
            origin,
          }),
          breadcrumbJsonLd(
            [
              { name: "Inicio", path: "/" },
              { name: "Robots", path: "/robots" },
              { name: product.name, path: `/robots/${product.slug}` },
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
          <li>
            <Link href="/robots">Robots</Link>
            <span aria-hidden="true"> › </span>
          </li>
          <li aria-current="page" className="text-ink-soft">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_19rem] lg:items-start">
        <section className="card overflow-hidden">
          <div className="grid sm:grid-cols-[14rem_1fr]">
            <figure className="flex flex-col justify-center border-b border-line bg-subtle p-5 sm:border-b-0 sm:border-r">
              <RobotSchematic dock={product.dock} className="mx-auto h-32 w-auto" />
              <figcaption className="mt-2 text-center text-xs text-muted">
                Esquema orientativo, no es una foto del modelo
              </figcaption>
            </figure>
            <div className="p-6">
              {product.brands ? (
                <Link href={`/marcas/${product.brands.slug}`} className="eyebrow text-brand hover:underline">
                  {product.brands.name}
                </Link>
              ) : null}
              <h1 className="mt-1 text-3xl font-bold leading-tight tracking-tight text-ink">
                {product.name}
              </h1>
              <p className="mt-3 text-ink-soft">{product.summary}</p>
              <FeatureBadges product={product} className="mt-4" />
            </div>
          </div>
          <dl className="grid grid-cols-1 divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {keyStats.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 px-5 py-3.5">
                <Icon className="h-5 w-5 shrink-0 text-brand" />
                <div>
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="font-semibold tabular-nums text-ink">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </section>

        <aside className="card p-5 lg:sticky lg:top-20">
          <p className="font-semibold text-ink">Dónde verlo</p>
          <a href={amazonUrl} rel="sponsored noopener" className="btn btn-amazon mt-3 w-full py-3">
            Ver en Amazon
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          {variants.length > 1 ? (
            <div className="mt-4">
              <p className="text-xs text-muted">Colores</p>
              <ul className="mt-1.5 flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <li key={`${variant.color}-${variant.asin}`}>
                    <a
                      href={amazonProductUrl(variant.asin)}
                      rel="sponsored noopener"
                      className="tag hover:border-brand hover:text-brand"
                    >
                      {variant.color}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <p className="mt-3 text-xs leading-relaxed text-muted">
            La disponibilidad y las condiciones se consultan en Amazon.
          </p>
          <div className="mt-4 space-y-2 border-t border-line pt-4">
            <Link href={`/comparar?a=${product.slug}`} className="btn btn-secondary w-full">
              <CompareIcon className="h-4 w-4" />
              Comparar con otro modelo
            </Link>
            <Link href="/#asistente" className="block text-center text-sm font-medium text-brand hover:underline">
              ¿Encaja en tu casa? Responde 4 preguntas
            </Link>
          </div>
        </aside>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="card border-t-4 border-t-good p-5">
          <h2 className="flex items-center gap-2 font-bold text-ink">
            <CheckMark className="h-5 w-5" />
            Para quién es
          </h2>
          <p className="mt-2 leading-relaxed text-ink-soft">{product.for_whom}</p>
        </section>
        <section className="card border-t-4 border-t-bad p-5">
          <h2 className="flex items-center gap-2 font-bold text-ink">
            <CrossMark className="h-5 w-5" />
            Para quién no
          </h2>
          <p className="mt-2 leading-relaxed text-ink-soft">{product.not_for_whom}</p>
        </section>
      </div>

      {alternative ? (
        <p className="mt-4 rounded-lg border border-brand/20 bg-brand-soft px-4 py-3 text-ink-soft">
          {alternative.reason}{" "}
          <Link href={`/robots/${alternative.slug}`} className="text-link">
            {alternative.name}
          </Link>
          .
        </p>
      ) : null}

      <section className="mt-10">
        <h2 className="section-title text-ink">En detalle</h2>
        <div className="card mt-4 overflow-hidden">
          <table className="spec-table">
            <tbody>
              <SpecRow Icon={SuctionIcon} label="Aspiración">
                <span className="block">{formatSuction(product.pa_suction)}</span>
                <span className="mt-1 block text-sm font-normal text-ink-soft">
                  Lo dice el fabricante. Sirve para compararlos, no para saber cómo quedará tu suelo.
                </span>
              </SpecRow>
              <SpecRow Icon={NavigationIcon} label="Navegación">
                {product.navigation}
              </SpecRow>
              <SpecRow Icon={MopIcon} label="Mopa">
                {product.mop_type}
              </SpecRow>
              <SpecRow Icon={DockIcon} label="Base">
                {formatDock(product.dock)}
              </SpecRow>
              <SpecRow Icon={HeightIcon} label="Alto">
                {formatHeight(product.height_mm)}
              </SpecRow>
              <SpecRow Icon={PetIcon} label="Mascotas">
                <YesNo value={product.pet_hair} />
              </SpecRow>
              <SpecRow Icon={CarpetIcon} label="Alfombras">
                <YesNo value={product.carpets} />
              </SpecRow>
              <SpecRow Icon={SmallFlatIcon} label="Piso pequeño">
                <YesNo value={product.small_flat} />
              </SpecRow>
            </tbody>
          </table>
        </div>
      </section>

      {similar.length > 0 ? (
        <section className="mt-10">
          <h2 className="section-title text-ink">Frente a modelos parecidos</h2>
          <p className="mt-1 text-ink-soft">Los mismos datos, lado a lado, para decidir entre ellos.</p>
          <div className="card mt-4 overflow-x-auto">
            <table className="spec-table min-w-[40rem]">
              <thead>
                <tr>
                  <th scope="col" className="w-36">
                    <span className="sr-only">Dato</span>
                  </th>
                  {lineup.map((item, index) => (
                    <th
                      key={item.slug}
                      scope="col"
                      className={`normal-case tracking-normal ${index === 0 ? "bg-brand-soft" : ""}`}
                    >
                      <span className="eyebrow block text-muted">
                        {index === 0 ? "Este modelo" : item.brands?.name}
                      </span>
                      {index === 0 ? (
                        <span className="block text-sm font-semibold text-ink">{item.name}</span>
                      ) : (
                        <Link
                          href={`/robots/${item.slug}`}
                          className="block text-sm font-semibold text-ink hover:text-brand hover:underline"
                        >
                          {item.name}
                        </Link>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Aspiración</th>
                  {lineup.map((item, index) => (
                    <td key={item.slug} className={index === 0 ? "bg-brand-soft/50" : undefined}>
                      <SuctionBar value={item.pa_suction} max={maxSuction}>
                        {formatSuction(item.pa_suction)}
                      </SuctionBar>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Base</th>
                  {lineup.map((item, index) => (
                    <td key={item.slug} className={index === 0 ? "bg-brand-soft/50" : undefined}>
                      {formatDock(item.dock)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Alto</th>
                  {lineup.map((item, index) => (
                    <td key={item.slug} className={`tabular-nums ${index === 0 ? "bg-brand-soft/50" : ""}`}>
                      {formatHeight(item.height_mm)}
                    </td>
                  ))}
                </tr>
                {(
                  [
                    ["Mascotas", "pet_hair"],
                    ["Alfombras", "carpets"],
                    ["Piso pequeño", "small_flat"],
                  ] as const
                ).map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row">{label}</th>
                    {lineup.map((item, index) => (
                      <td key={item.slug} className={index === 0 ? "bg-brand-soft/50" : undefined}>
                        <YesNo value={item[key]} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row">
                    <span className="sr-only">Comparar</span>
                  </th>
                  {lineup.map((item, index) => (
                    <td key={item.slug} className={index === 0 ? "bg-brand-soft/50" : undefined}>
                      {index === 0 ? null : (
                        <Link
                          href={`/comparar?a=${product.slug}&b=${item.slug}`}
                          className="text-sm font-semibold text-brand hover:underline"
                        >
                          Comparar a fondo
                        </Link>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <nav aria-label="Seguir leyendo" className="mt-10">
        <h2 className="section-title text-ink">Seguir leyendo</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <Link
              href={`/guias/${guideSlug}`}
              className="card card-link flex h-full items-center gap-3 p-4 text-sm font-semibold text-ink"
            >
              <ArrowRightIcon className="h-5 w-5 shrink-0 text-brand" />
              {GUIDE_META[guideSlug].title}
            </Link>
          </li>
          {product.brands ? (
            <li>
              <Link
                href={`/marcas/${product.brands.slug}`}
                className="card card-link flex h-full items-center gap-3 p-4 text-sm font-semibold text-ink"
              >
                <ArrowRightIcon className="h-5 w-5 shrink-0 text-brand" />
                Más de {product.brands.name}
              </Link>
            </li>
          ) : null}
          {siblingPages.map((page) => (
            <li key={page.href}>
              <Link
                href={page.href}
                className="card card-link flex h-full items-center gap-3 p-4 text-sm font-semibold text-ink"
              >
                <CompareIcon className="h-5 w-5 shrink-0 text-brand" />
                {page.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
