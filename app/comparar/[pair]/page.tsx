import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRightIcon } from "@/components/icons";
import { CompareTable } from "@/components/CompareTable";
import { CheckMark, CrossMark } from "@/components/SpecMarks";
import { amazonProductUrl } from "@/lib/amazon";
import type { ProductWithBrand } from "@/lib/database.types";
import {
  clipMetaDescription,
  formatDock,
  formatHeight,
  formatSuction,
} from "@/lib/format";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/json-ld";
import { getProductSlugs, getProductsBySlugs } from "@/lib/queries";
import {
  matchSiblingPair,
  pairLabel,
  pairPath,
  pairResolution,
  publishedPairSegments,
  sameBrand,
  shortModelName,
} from "@/lib/sibling-pairs";
import { getSiteUrl } from "@/lib/site";

type Props = PageProps<"/comparar/[pair]">;

export const dynamicParams = true;

function pairTitle(left: ProductWithBrand, right: ProductWithBrand) {
  return `${pairLabel(left.name, right.name)}: diferencias`;
}

function pairHeadline(left: ProductWithBrand, right: ProductWithBrand) {
  return `${pairLabel(left.name, right.name)}: diferencias y para qué casa es cada uno`;
}

/** La diferencia más visible, para que el resultado de Google ya diga algo concreto. */
function keyDifference(left: ProductWithBrand, right: ProductWithBrand): string | null {
  const a = shortModelName(left.name);
  const b = shortModelName(right.name);
  if (left.pa_suction !== right.pa_suction) {
    const [more, less] = left.pa_suction > right.pa_suction ? [left, right] : [right, left];
    return `${shortModelName(more.name)} anuncia ${formatSuction(more.pa_suction)} y ${shortModelName(less.name)}, ${formatSuction(less.pa_suction)}.`;
  }
  if (left.dock !== right.dock) {
    return `${a}: ${formatDock(left.dock).toLowerCase()}. ${b}: ${formatDock(right.dock).toLowerCase()}.`;
  }
  if (left.height_mm && right.height_mm && left.height_mm !== right.height_mm) {
    return `${a} mide ${formatHeight(left.height_mm)} de alto y ${b}, ${formatHeight(right.height_mm)}.`;
  }
  return null;
}

function pairDescription(left: ProductWithBrand, right: ProductWithBrand) {
  const a = shortModelName(left.name);
  const b = shortModelName(right.name);
  const key = keyDifference(left, right);
  return clipMetaDescription(
    `¿${a} o ${b}? ${key ? `${key} ` : ""}Base, mopa, navegación, altura y para qué casa encaja cada uno.`,
  );
}

function AmazonButton({ product }: { product: ProductWithBrand }) {
  return (
    <a
      href={amazonProductUrl(product.asin)}
      rel="sponsored noopener"
      className="btn btn-amazon btn-sm"
    >
      Ver {shortModelName(product.name)} en Amazon
      <ArrowRightIcon className="h-4 w-4" />
    </a>
  );
}

/** Palabras corrientes con las que empiezan los textos del catálogo; el resto (LDS, Reactive AI…) son nombres. */
const COMMON_FIRST_WORDS = new Set([
  "Navegación", "Evitación", "Luz", "Elusión", "Mapeo", "Láser", "Escaneo",
  "Dos", "Mopa", "Mopas", "Cepillo", "Fregado", "Detección",
]);

/** Para meter un texto del catálogo a mitad de frase sin romper nombres propios. */
function lowerFirst(text: string): string {
  const first = text.split(/[\s,;.]/)[0] ?? "";
  if (!COMMON_FIRST_WORDS.has(first)) return text;
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function differenceLines(left: ProductWithBrand, right: ProductWithBrand): string[] {
  const lines: string[] = [];

  if (left.pa_suction !== right.pa_suction) {
    const [more, less] = left.pa_suction > right.pa_suction ? [left, right] : [right, left];
    lines.push(
      `${more.name} anuncia más succión: ${formatSuction(more.pa_suction)}, frente a ${formatSuction(less.pa_suction)} del ${shortModelName(less.name)}. Es la cifra del fabricante, medida en sus pruebas.`,
    );
  }
  if (left.navigation !== right.navigation) {
    lines.push(
      `Para moverse por la casa, ${left.name} usa ${lowerFirst(left.navigation)} y ${right.name}, ${lowerFirst(right.navigation)}.`,
    );
  }
  if (left.mop_type !== right.mop_type) {
    lines.push(
      `El fregado no es igual. ${left.name}: ${lowerFirst(left.mop_type)}. ${right.name}: ${lowerFirst(right.mop_type)}.`,
    );
  }
  if (left.dock !== right.dock) {
    lines.push(
      `La base no es la misma: ${left.name} tiene ${formatDock(left.dock).toLowerCase()} y ${right.name} tiene ${formatDock(right.dock).toLowerCase()}.`,
    );
  }

  // false significa «no lo hemos podido confirmar», no «no sirve»: se dice así.
  const flags: { label: string; left: boolean; right: boolean }[] = [
    { label: "pelo de mascota", left: left.pet_hair, right: right.pet_hair },
    { label: "alfombras", left: left.carpets, right: right.carpets },
    { label: "piso pequeño", left: left.small_flat, right: right.small_flat },
  ];
  for (const flag of flags) {
    if (flag.left === flag.right) continue;
    const marked = flag.left ? left.name : right.name;
    const unmarked = flag.left ? right.name : left.name;
    lines.push(
      `${marked} consta como apto para ${flag.label}. En ${unmarked} no lo hemos podido confirmar con los datos del fabricante.`,
    );
  }

  if (left.height_mm !== right.height_mm) {
    lines.push(
      `La altura del cuerpo: ${left.name}, ${formatHeight(left.height_mm)}; ${right.name}, ${formatHeight(right.height_mm)}.`,
    );
  }

  return lines;
}

async function loadPair(segment: string) {
  const match = matchSiblingPair(segment);
  if (!match) notFound();

  const products = await getProductsBySlugs([match.slugA, match.slugB]);
  const resolution = pairResolution(
    segment,
    products.map((product) => product.slug),
  );
  if (resolution.action === "not-found") notFound();
  if (resolution.action === "redirect") permanentRedirect(resolution.path);

  const left = products.find((product) => product.slug === resolution.slugA);
  const right = products.find((product) => product.slug === resolution.slugB);
  if (!left || !right) notFound();
  return { left, right };
}

export async function generateStaticParams() {
  try {
    const slugs = await getProductSlugs();
    return publishedPairSegments(slugs).map((pair) => ({ pair }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pair } = await params;
  const { left, right } = await loadPair(pair);
  return {
    title: pairTitle(left, right),
    description: pairDescription(left, right),
    alternates: {
      canonical: pairPath(left.slug, right.slug),
    },
  };
}

export default async function SiblingComparePage({ params }: Props) {
  const { pair } = await params;
  const { left, right } = await loadPair(pair);
  const origin = getSiteUrl();
  const path = pairPath(left.slug, right.slug);
  const title = pairTitle(left, right);
  const headline = pairHeadline(left, right);
  const label = pairLabel(left.name, right.name);
  const description = pairDescription(left, right);
  const lines = differenceLines(left, right);
  const siblings = sameBrand(left.name, right.name);

  return (
    <main>
      <JsonLd
        data={[
          webPageJsonLd({
            name: `${title} | SueloClaro`,
            description,
            path,
            origin,
          }),
          breadcrumbJsonLd(
            [
              { name: "Inicio", path: "/" },
              { name: "Comparar", path: "/comparar" },
              { name: label, path },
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
            <Link href="/comparar">Comparar</Link>
            <span aria-hidden="true"> › </span>
          </li>
          <li aria-current="page" className="text-ink-soft">
            {label}
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink">{headline}</h1>
      <p className="mt-3 max-w-3xl text-ink-soft">
        {siblings
          ? `${left.name} y ${right.name} se confunden porque son de la misma familia.`
          : `${left.name} y ${right.name} son de marcas distintas y están en el mismo tramo de la gama media, así que suelen acabar en la misma lista.`}{" "}
        Aquí se lee en qué se diferencian y para qué casa encaja cada uno, con los datos de
        cada ficha.
      </p>

      <div className="mt-6">
        <CompareTable left={left} right={right} />
      </div>

      <section className="card mt-8 p-6">
        <h2 className="section-title text-ink">En qué se diferencian</h2>
        {lines.length > 0 ? (
          <ul className="prose-guia mt-1">
            {lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-ink-soft">
            Succión, navegación, mopa, base, mascotas, alfombras, piso pequeño y altura
            coinciden. La diferencia está en para qué casa está escrito cada uno.
          </p>
        )}
      </section>

      <section className="mt-8">
        <h2 className="section-title text-ink">Para qué casa</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[left, right].map((product) => (
            <article key={product.slug} className="card flex flex-col p-5">
              <p className="eyebrow text-muted">{product.brands?.name}</p>
              <h3 className="text-lg font-bold text-ink">
                <Link href={`/robots/${product.slug}`} className="hover:text-brand hover:underline">
                  {product.name}
                </Link>
              </h3>
              <h4 className="mt-4 flex items-center gap-2 text-sm font-semibold text-good">
                <CheckMark />
                Para quién es
              </h4>
              <p className="mt-1 text-ink-soft">{product.for_whom}</p>
              <h4 className="mt-4 flex items-center gap-2 text-sm font-semibold text-bad">
                <CrossMark />
                Para quién no
              </h4>
              <p className="mt-1 text-ink-soft">{product.not_for_whom}</p>
              <div className="mt-auto pt-5">
                <AmazonButton product={product} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
