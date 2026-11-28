import type { CatalogItem } from "@/lib/catalog-view";
import { formatHeight } from "@/lib/format";

export type QuestionId = "pets" | "carpets" | "space" | "low";
export type Answers = Partial<Record<QuestionId, boolean>>;

/** Altura máxima (mm) para pasar bajo un mueble de unos 9 cm. */
export const LOW_FURNITURE_MM = 90;

export const QUESTIONS: {
  id: QuestionId;
  title: string;
  hint: string;
  yes: string;
  no: string;
}[] = [
  {
    id: "pets",
    title: "¿Hay mascotas que sueltan pelo?",
    hint: "El pelo se enreda en el cepillo si el robot no está pensado para eso.",
    yes: "Sí",
    no: "No",
  },
  {
    id: "carpets",
    title: "¿Tienes alfombras?",
    hint: "De algunos, el fabricante no dice que valgan en alfombra.",
    yes: "Sí",
    no: "No",
  },
  {
    id: "space",
    title: "¿Tienes hueco para una estación grande?",
    hint: "La estación vacía, lava y seca la mopa, pero ocupa bastante más que una base de carga.",
    yes: "Sí, hay sitio",
    no: "No, piso pequeño",
  },
  {
    id: "low",
    title: "¿Tiene que pasar bajo muebles de unos 9 cm?",
    hint: "Sofás y camas bajas. Cuenta la altura del cuerpo del robot.",
    yes: "Sí",
    no: "No hace falta",
  },
];

export type Check = { state: "good" | "bad" | "unknown"; text: string };

export type Evaluation = {
  item: CatalogItem;
  checks: Check[];
  good: number;
  bad: number;
  unknown: number;
};

export function evaluate(item: CatalogItem, answers: Answers): Evaluation {
  const checks: Check[] = [];

  if (answers.pets) {
    checks.push(
      item.pet_hair
        ? { state: "good", text: "Pensado para pelo" }
        : { state: "bad", text: "De pelo, no lo dicen" },
    );
  }
  if (answers.carpets) {
    checks.push(
      item.carpets
        ? { state: "good", text: "Pensado para alfombras" }
        : { state: "bad", text: "De alfombras, no lo dicen" },
    );
  }
  if (answers.space === false) {
    checks.push(
      item.dock === "none" || item.small_flat
        ? { state: "good", text: "Base pequeña, cabe en poco sitio" }
        : { state: "bad", text: "Necesita hueco para la estación" },
    );
  }
  if (answers.space === true) {
    checks.push(
      item.dock === "wash_dry"
        ? { state: "good", text: "La estación vacía, lava y seca" }
        : { state: "bad", text: "Solo carga: depósito y mopa a mano" },
    );
  }
  if (answers.low) {
    if (item.height_mm == null) {
      checks.push({ state: "unknown", text: "No dicen cuánto mide" });
    } else if (item.height_mm < LOW_FURNITURE_MM) {
      checks.push({ state: "good", text: `Mide ${formatHeight(item.height_mm)}: pasa bajo unos 9 cm` });
    } else {
      checks.push({ state: "bad", text: `Mide ${formatHeight(item.height_mm)}: no pasa bajo unos 9 cm` });
    }
  }

  return {
    item,
    checks,
    good: checks.filter((check) => check.state === "good").length,
    bad: checks.filter((check) => check.state === "bad").length,
    unknown: checks.filter((check) => check.state === "unknown").length,
  };
}

export function rank(items: CatalogItem[], answers: Answers): Evaluation[] {
  return items
    .map((item) => evaluate(item, answers))
    .sort(
      (a, b) =>
        a.bad - b.bad ||
        a.unknown - b.unknown ||
        b.item.pa_suction - a.item.pa_suction ||
        a.item.name.localeCompare(b.item.name, "es"),
    );
}

export function answeredCount(answers: Answers): number {
  return Object.values(answers).filter((value) => value !== undefined).length;
}

/** El mismo criterio llevado al listado, cuando el listado tiene ese filtro. */
export function listingHref(answers: Answers): string {
  const params = new URLSearchParams();
  if (answers.pets) params.set("mascotas", "1");
  if (answers.carpets) params.set("alfombras", "1");
  if (answers.space === false) params.set("piso", "1");
  if (answers.space === true) params.set("base", "wash_dry");
  const query = params.toString();
  return query ? `/robots?${query}` : "/robots";
}
