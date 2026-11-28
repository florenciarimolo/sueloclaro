import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/GuideArticle";
import { ProductTable } from "@/components/ProductTable";
import { toCatalogItem } from "@/lib/catalog-view";
import {
  GUIDE_FAQ,
  GUIDE_FILTERS,
  GUIDE_META,
  GUIDE_PICK,
  GUIDE_SLUGS,
  GUIDE_TABLE_SORT,
  type GuideSlug,
} from "@/lib/format";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/json-ld";
import { getProducts } from "@/lib/queries";
import { getSiteUrl } from "@/lib/site";

type Props = PageProps<"/guias/[slug]">;

function isGuideSlug(slug: string): slug is GuideSlug {
  return (GUIDE_SLUGS as readonly string[]).includes(slug);
}

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isGuideSlug(slug)) return { title: "Guía no encontrada" };
  const meta = GUIDE_META[slug];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/guias/${slug}`,
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  if (!isGuideSlug(slug)) notFound();

  const meta = GUIDE_META[slug];
  const faq = GUIDE_FAQ[slug];
  const origin = getSiteUrl();
  const filtered = await getProducts(GUIDE_FILTERS[slug]);
  const pick = GUIDE_PICK[slug];
  const related = pick ? pick(filtered) : filtered;

  return (
    <main>
      <JsonLd
        data={[
          articleJsonLd({
            name: meta.title,
            description: meta.description,
            path: `/guias/${slug}`,
            origin,
          }),
          faqJsonLd(faq),
          breadcrumbJsonLd(
            [
              { name: "Inicio", path: "/" },
              { name: "Guías", path: "/guias" },
              { name: meta.title, path: `/guias/${slug}` },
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
            <li>
              <Link href="/guias">Guías</Link>
              <span aria-hidden="true"> › </span>
            </li>
            <li aria-current="page" className="text-ink-soft">
              {meta.title}
            </li>
          </ol>
        </nav>

        <p className="eyebrow text-brand">Guía de compra</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink">
          {meta.title}
        </h1>
        <p className="mt-4 border-b border-line pb-6 text-lg leading-relaxed text-ink-soft">{meta.description}</p>

        <div className="mt-6">
          <GuideArticle slug={slug} />
        </div>

        <section className="mt-14">
          <h2 className="section-title text-ink">Preguntas frecuentes</h2>
          <dl className="mt-5 grid gap-4">
            {faq.map((item) => (
              <div key={item.question} className="card p-5">
                <dt className="font-semibold leading-snug text-ink">{item.question}</dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="mt-14 border-t border-line pt-10">
        <h2 className="section-title text-ink">
          Modelos que encajan
        </h2>
        {related.length === 0 ? (
          <p className="mt-4 text-ink-soft">No hay modelos con este criterio.</p>
        ) : (
          <div className="mt-4">
            <ProductTable
              items={related.map(toCatalogItem)}
              initialSort={GUIDE_TABLE_SORT[slug]}
            />
          </div>
        )}
        {meta.listingHref ? (
          <p className="mt-6">
            <Link
              href={meta.listingHref}
              className="text-link"
            >
              Ver el listado
            </Link>
            {" · "}
            <Link href="/comparar" className="text-link">
              Comparar dos fichas
            </Link>
          </p>
        ) : null}
      </section>
    </main>
  );
}
