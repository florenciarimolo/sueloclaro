import Link from "next/link";
import type { ReactNode } from "react";
import { amazonProductUrl } from "@/lib/amazon";
import type { ProductWithBrand } from "@/lib/database.types";
import { formatDock, formatHeight, formatSuction } from "@/lib/format";
import { RobotSchematic } from "./RobotSchematic";
import { SuctionBar, YesNo } from "./SpecMarks";

type Side = ProductWithBrand | undefined;

type Row = {
  label: string;
  key: (product: ProductWithBrand) => string | number | boolean | null;
  render: (product: ProductWithBrand, max: number) => ReactNode;
};

const rows: Row[] = [
  {
    label: "Aspiración",
    key: (p) => p.pa_suction,
    render: (p, max) => (
      <SuctionBar value={p.pa_suction} max={max}>
        {formatSuction(p.pa_suction)}
      </SuctionBar>
    ),
  },
  { label: "Base", key: (p) => p.dock, render: (p) => formatDock(p.dock) },
  { label: "Navegación", key: (p) => p.navigation, render: (p) => p.navigation },
  { label: "Mopa", key: (p) => p.mop_type, render: (p) => p.mop_type },
  { label: "Alto", key: (p) => p.height_mm, render: (p) => formatHeight(p.height_mm) },
  { label: "Mascotas", key: (p) => p.pet_hair, render: (p) => <YesNo value={p.pet_hair} /> },
  { label: "Alfombras", key: (p) => p.carpets, render: (p) => <YesNo value={p.carpets} /> },
  { label: "Piso pequeño", key: (p) => p.small_flat, render: (p) => <YesNo value={p.small_flat} /> },
];

export function CompareTable({ left, right }: { left: Side; right: Side }) {
  const sides = [left, right];
  const max = Math.max(left?.pa_suction ?? 0, right?.pa_suction ?? 0);
  const both = Boolean(left && right);

  return (
    <div className="card overflow-x-auto">
      <table className="spec-table min-w-[36rem] table-fixed">
        <colgroup>
          <col className="w-36" />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">
              {both ? <span className="normal-case tracking-normal">Las diferencias van marcadas</span> : null}
            </th>
            {sides.map((product, index) =>
              product ? (
                <th key={product.slug} scope="col" className="normal-case tracking-normal">
                  <RobotSchematic dock={product.dock} className="mb-2 h-16 w-auto" />
                  <span className="eyebrow block text-muted">{product.brands?.name}</span>
                  <Link
                    href={`/robots/${product.slug}`}
                    className="block text-base font-semibold text-ink hover:text-brand hover:underline"
                  >
                    {product.name}
                  </Link>
                  <a
                    href={amazonProductUrl(product.asin)}
                    rel="sponsored noopener"
                    className="btn btn-amazon btn-sm mt-3"
                  >
                    Ver en Amazon
                  </a>
                </th>
              ) : (
                <th key={index} scope="col" className="normal-case tracking-normal">
                  <span className="flex h-16 items-end text-sm font-medium text-muted">
                    {index === 0 ? "Elige el modelo A" : "Elige el modelo B"}
                  </span>
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const differs = both && row.key(left!) !== row.key(right!);
            return (
              <tr key={row.label} className={differs ? "bg-warn-soft/60" : undefined}>
                <th scope="row">
                  <span className="block">{row.label}</span>
                  {differs ? <span className="text-xs font-semibold text-warn">Distinto</span> : null}
                </th>
                {sides.map((product, index) => (
                  <td key={product?.slug ?? index} className="text-ink">
                    {product ? row.render(product, max) : <span className="text-muted">—</span>}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
