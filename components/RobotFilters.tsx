import Link from "next/link";
import type { DockKind } from "@/lib/database.types";

type Props = {
  brands: { slug: string; name: string }[];
  current: {
    marca?: string;
    mascotas?: string;
    alfombras?: string;
    base?: string;
    piso?: string;
  };
};

const dockOptions: { value: DockKind | ""; label: string }[] = [
  { value: "", label: "Cualquier base" },
  { value: "wash_dry", label: "Vacía, lava y seca" },
  { value: "none", label: "Solo carga" },
];

const needs = [
  { name: "mascotas", label: "Apto para pelo de mascota" },
  { name: "alfombras", label: "Apto para alfombras" },
  { name: "piso", label: "Piso pequeño" },
] as const;

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="xl:border-t xl:border-line xl:pt-4 xl:first:border-0 xl:first:pt-0">
      <legend className="eyebrow mb-2 text-muted">{title}</legend>
      <div className="space-y-1.5">{children}</div>
    </fieldset>
  );
}

const optionClass =
  "flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-ink hover:bg-subtle";

export function RobotFilters({ brands, current }: Props) {
  const active = [
    current.marca,
    current.mascotas,
    current.alfombras,
    current.piso,
    current.base,
  ].filter(Boolean).length;

  return (
    <div>
      <input id="filters-toggle" type="checkbox" className="peer sr-only" />
      <label
        htmlFor="filters-toggle"
        className="btn btn-secondary w-full cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-brand sm:hidden"
      >
        Filtros{active > 0 ? ` (${active})` : ""}
      </label>
      <form
        className="card mt-3 hidden gap-4 p-4 peer-checked:grid sm:mt-0 sm:grid sm:grid-cols-3 xl:grid-cols-1"
        method="get"
        aria-label="Filtros"
      >
        <Group title="Tu casa">
          {needs.map((need) => (
            <label key={need.name} className={optionClass}>
              <input
                type="checkbox"
                name={need.name}
                value="1"
                defaultChecked={current[need.name] === "1"}
                className="size-4 accent-brand"
              />
              {need.label}
            </label>
          ))}
        </Group>
        <Group title="Tipo de base">
          {dockOptions.map((option) => (
            <label key={option.value || "any"} className={optionClass}>
              <input
                type="radio"
                name="base"
                value={option.value}
                defaultChecked={(current.base ?? "") === option.value}
                className="size-4 accent-brand"
              />
              {option.label}
            </label>
          ))}
        </Group>
        <Group title="Marca">
          <label className={optionClass}>
            <input
              type="radio"
              name="marca"
              value=""
              defaultChecked={!current.marca}
              className="size-4 accent-brand"
            />
            Todas
          </label>
          {brands.map((brand) => (
            <label key={brand.slug} className={optionClass}>
              <input
                type="radio"
                name="marca"
                value={brand.slug}
                defaultChecked={current.marca === brand.slug}
                className="size-4 accent-brand"
              />
              {brand.name}
            </label>
          ))}
        </Group>
        <div className="flex items-center gap-3 border-t border-line pt-4 sm:col-span-3 xl:col-span-1">
          <button type="submit" className="btn btn-primary xl:flex-1">
            Aplicar filtros
          </button>
          <Link
            href="/robots"
            className="text-sm font-medium text-muted hover:text-ink"
          >
            Limpiar
          </Link>
        </div>
      </form>
    </div>
  );
}
