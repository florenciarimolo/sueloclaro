import type { Product } from "@/lib/database.types";
import { CarpetIcon, PetIcon, SmallFlatIcon } from "./icons";

type Flags = Pick<Product, "pet_hair" | "carpets" | "small_flat">;

export function FeatureBadges({
  product,
  className = "",
}: {
  product: Flags;
  className?: string;
}) {
  const badges = [
    product.pet_hair && { label: "Mascotas", Icon: PetIcon },
    product.carpets && { label: "Alfombras", Icon: CarpetIcon },
    product.small_flat && { label: "Piso pequeño", Icon: SmallFlatIcon },
  ].filter(Boolean) as { label: string; Icon: typeof PetIcon }[];

  if (badges.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Indicado para">
      {badges.map(({ label, Icon }) => (
        <li key={label} className="tag border-good/20 bg-good-soft text-good">
          <Icon className="h-3.5 w-3.5" />
          {label}
        </li>
      ))}
    </ul>
  );
}
