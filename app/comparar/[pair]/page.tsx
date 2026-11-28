import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRightIcon } from "@/components/icons";
import { CompareTable } from "@/components/CompareTable";
import { CheckMark, CrossMark } from "@/components/SpecMarks";
import { amazonProductUrl } from "@/lib/amazon";
import type { DockKind, ProductWithBrand } from "@/lib/database.types";
import {
  clipMetaDescription,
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

function dockJob(dock: DockKind): string {
  switch (dock) {
    case "none":
      return "solo vuelve a cargarse, y el depósito y la mopa los atiendes tú";
    case "empty":
      return "vacía el polvo en la estación";
    case "wash_dry":
      return "tiene una estación que vacía, lava y seca";
  }
}

/** La diferencia que se nota en casa, para que el resultado de Google ya diga algo concreto. */
function keyDifference(left: ProductWithBrand, right: ProductWithBrand): string | null {
  const a = shortModelName(left.name);
  const b = shortModelName(right.name);
  if (left.dock !== right.dock) {
    return `${a} ${dockJob(left.dock)}. ${b} ${dockJob(right.dock)}.`;
  }
  if (left.height_mm && right.height_mm && left.height_mm !== right.height_mm) {
    return `${a} mide ${formatHeight(left.height_mm)} de alto y ${b}, ${formatHeight(right.height_mm)}.`;
  }
  if (left.pet_hair !== right.pet_hair) {
    const marked = left.pet_hair ? a : b;
    return `${marked} está pensado para pelo de mascota. Del otro, el fabricante no lo dice.`;
  }
  if (left.carpets !== right.carpets) {
    const marked = left.carpets ? a : b;
    return `${marked} está pensado para alfombras. Del otro, el fabricante no lo dice.`;
  }
  if (left.pa_suction !== right.pa_suction) {
    const more = left.pa_suction > right.pa_suction ? a : b;
    const less = more === a ? b : a;
    return `${more} anuncia más fuerza al aspirar que ${less}. Es lo que dice el fabricante.`;
  }
  return null;
}

function pairDescription(left: ProductWithBrand, right: ProductWithBrand) {
  const a = shortModelName(left.name);
  const b = shortModelName(right.name);
  const key = keyDifference(left, right);
  return clipMetaDescription(
    `¿${a} o ${b}? ${key ? `${key} ` : ""}Qué hace la base, cómo friega, si cabe y para qué casa encaja cada uno.`,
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

function differenceLines(left: ProductWithBrand, right: ProductWithBrand): string[] {
  const lines: string[] = [];

  if (left.pa_suction !== right.pa_suction) {
    const [more, less] = left.pa_suction > right.pa_suction ? [left, right] : [right, left];
    lines.push(
      `${more.name} anuncia más fuerza al aspirar (${formatSuction(more.pa_suction)}) que el ${shortModelName(less.name)} (${formatSuction(less.pa_suction)}). Es lo que dice el fabricante, no lo que hemos medido en una casa.`,
    );
  }
  if (left.navigation !== right.navigation) {
    lines.push(
      `Para recorrer la casa no hacen lo mismo. ${left.name}: ${left.navigation}. ${right.name}: ${right.navigation}.`,
    );
  }
  if (left.mop_type !== right.mop_type) {
    lines.push(
      `Al fregar no hacen lo mismo. ${left.name}: ${left.mop_type}. ${right.name}: ${right.mop_type}.`,
    );
  }
  if (left.dock !== right.dock) {
    lines.push(
      `La base cambia el trabajo diario. ${left.name} ${dockJob(left.dock)}. ${right.name} ${dockJob(right.dock)}.`,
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
      `${marked} está pensado para ${flag.label}. De ${unmarked}, el fabricante no lo dice.`,
    );
  }

  if (left.height_mm !== right.height_mm) {
    if (left.height_mm && right.height_mm) {
      lines.push(
        `Para pasar bajo sofás y camas: ${left.name} mide ${formatHeight(left.height_mm)} de alto y ${right.name}, ${formatHeight(right.height_mm)}.`,
      );
    } else {
      const known = left.height_mm ? left : right;
      const unknown = left.height_mm ? right : left;
      lines.push(
        `${known.name} mide ${formatHeight(known.height_mm)} de alto. De ${unknown.name} no dicen cuánto mide, así que no sabemos si pasa bajo el mismo sofá.`,
      );
    }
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
        Aquí se ve en qué se diferencian y para qué casa encaja cada uno.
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
            La base, cómo friegan, cómo recorren la casa, el pelo, las alfombras,
            el piso pequeño y la altura coinciden. La diferencia está en para
            qué casa está pensado cada uno.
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
