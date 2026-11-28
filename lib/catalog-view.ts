import type { DockKind, ProductWithBrand } from "@/lib/database.types";
import { amazonProductUrl } from "@/lib/amazon";

/** Lo que necesitan el asistente y la tabla comparativa en el navegador. */
export type CatalogItem = {
  slug: string;
  name: string;
  brand: string | null;
  dock: DockKind;
  pet_hair: boolean;
  carpets: boolean;
  small_flat: boolean;
  pa_suction: number;
  height_mm: number | null;
  summary: string;
  amazonUrl: string;
};

/** Solo en el servidor: la URL de Amazon lleva la etiqueta de afiliado. */
export function toCatalogItem(product: ProductWithBrand): CatalogItem {
  return {
    slug: product.slug,
    name: product.name,
    brand: product.brands?.name ?? null,
    dock: product.dock,
    pet_hair: product.pet_hair,
    carpets: product.carpets,
    small_flat: product.small_flat,
    pa_suction: product.pa_suction,
    height_mm: product.height_mm,
    summary: product.summary,
    amazonUrl: amazonProductUrl(product.asin),
  };
}
