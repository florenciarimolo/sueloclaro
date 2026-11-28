"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CatalogItem } from "@/lib/catalog-view";
import { formatDock, formatHeight, formatSuction } from "@/lib/format";
import { CompareBar, CompareToggle, useCompareSelection } from "./CompareBar";
import { RobotSchematic } from "./RobotSchematic";
import { SuctionBar, YesNo } from "./SpecMarks";

type SortKey = "name" | "suction" | "height";

const sortLabels: Record<SortKey, string> = {
  name: "Nombre",
  suction: "Más aspiración",
  height: "Más bajo",
};

function sortItems(items: CatalogItem[], key: SortKey) {
  const copy = [...items];
  if (key === "suction") return copy.sort((a, b) => b.pa_suction - a.pa_suction);
  if (key === "height") {
    return copy.sort((a, b) => (a.height_mm ?? Infinity) - (b.height_mm ?? Infinity));
  }
  return copy.sort((a, b) => a.name.localeCompare(b.name, "es"));
}

export function ProductTable({
  items,
  initialSort = "suction",
}: {
  items: CatalogItem[];
  initialSort?: SortKey;
}) {
  const [sort, setSort] = useState<SortKey>(initialSort);
  const compare = useCompareSelection();
  const sorted = useMemo(() => sortItems(items, sort), [items, sort]);
  const maxSuction = Math.max(...items.map((item) => item.pa_suction), 0);

  if (items.length === 0) return null;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft">
          Marca <strong className="font-semibold text-ink">Comparar</strong> en dos modelos para verlos lado a lado. El número de aspiración lo pone cada marca.
        </p>
        <label className="flex items-center gap-2 text-sm text-ink-soft">
          Ordenar por
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="field w-auto py-1.5"
          >
            {(Object.keys(sortLabels) as SortKey[]).map((key) => (
              <option key={key} value={key}>
                {sortLabels[key]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="card hidden overflow-x-auto lg:block">
        <table className="spec-table spec-table-compact w-max min-w-full">
          <thead>
            <tr>
              <th scope="col">Modelo</th>
              <th scope="col" aria-sort={sort === "suction" ? "descending" : undefined}>
                Aspiración
              </th>
              <th scope="col">Base</th>
              <th scope="col" aria-sort={sort === "height" ? "ascending" : undefined}>
                Alto
              </th>
              <th scope="col" className="text-center">Mascotas</th>
              <th scope="col" className="text-center">Alfombras</th>
              <th scope="col" className="text-center">
                Piso
                <br />
                pequeño
              </th>
              <th scope="col">
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item) => {
              const selected = compare.isSelected(item.slug);
              return (
                <tr key={item.slug} className={selected ? "bg-brand-soft/60" : "hover:bg-subtle"}>
                  <td className="min-w-[11rem]">
                    <p className="eyebrow text-muted">{item.brand}</p>
                    <Link
                      href={`/robots/${item.slug}`}
                      className="font-semibold leading-snug text-ink hover:text-brand hover:underline"
                    >
                      {item.name}
                    </Link>
                  </td>
                  <td>
                    <SuctionBar value={item.pa_suction} max={maxSuction}>
                      {formatSuction(item.pa_suction)}
                    </SuctionBar>
                  </td>
                  <td className="min-w-[7rem] text-ink">{formatDock(item.dock)}</td>
                  <td className="whitespace-nowrap tabular-nums text-ink">{formatHeight(item.height_mm)}</td>
                  <td className="text-center">
                    <YesNo value={item.pet_hair} compact />
                  </td>
                  <td className="text-center">
                    <YesNo value={item.carpets} compact />
                  </td>
                  <td className="text-center">
                    <YesNo value={item.small_flat} compact />
                  </td>
                  <td>
                    <div className="flex flex-col items-start gap-2">
                      <a href={item.amazonUrl} rel="sponsored noopener" className="btn btn-amazon btn-sm">
                        Ver en Amazon
                      </a>
                      <CompareToggle
                        choice={{ slug: item.slug, name: item.name }}
                        checked={selected}
                        onToggle={compare.toggle}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="grid gap-3 lg:hidden">
        {sorted.map((item) => {
          const selected = compare.isSelected(item.slug);
          return (
            <li
              key={item.slug}
              className={`card p-4 ${selected ? "border-brand bg-brand-soft/40" : ""}`}
            >
              <div className="flex items-start gap-3">
                <RobotSchematic dock={item.dock} className="h-12 w-auto shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="eyebrow text-muted">{item.brand}</p>
                  <Link href={`/robots/${item.slug}`} className="font-semibold text-ink hover:text-brand">
                    {item.name}
                  </Link>
                </div>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-muted">Aspiración</dt>
                  <dd className="font-semibold tabular-nums">{formatSuction(item.pa_suction)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Base</dt>
                  <dd className="font-medium">{formatDock(item.dock)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Alto</dt>
                  <dd className="font-medium tabular-nums">{formatHeight(item.height_mm)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Mascotas</dt>
                  <dd>
                    <YesNo value={item.pet_hair} />
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Alfombras</dt>
                  <dd>
                    <YesNo value={item.carpets} />
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Piso pequeño</dt>
                  <dd>
                    <YesNo value={item.small_flat} />
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                <CompareToggle
                  choice={{ slug: item.slug, name: item.name }}
                  checked={selected}
                  onToggle={compare.toggle}
                />
                <a href={item.amazonUrl} rel="sponsored noopener" className="btn btn-amazon btn-sm">
                  Ver en Amazon
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <CompareBar selected={compare.selected} onRemove={compare.toggle} onClear={compare.clear} />
    </div>
  );
}
