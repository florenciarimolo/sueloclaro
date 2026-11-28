import type { DockKind } from "@/lib/database.types";

const dockLabel: Record<DockKind, string> = {
  none: "base de carga",
  empty: "base de autovaciado",
  wash_dry: "estación que vacía, lava y seca",
};

function Dock({ dock }: { dock: DockKind }) {
  if (dock === "none") {
    return (
      <g>
        <rect x="150" y="54" width="46" height="64" rx="7" className="fill-[#e6eaf0]" />
        <rect x="160" y="66" width="26" height="4" rx="2" className="fill-[#b7c0cc]" />
        <circle cx="173" cy="100" r="4" className="fill-brand" />
      </g>
    );
  }

  if (dock === "empty") {
    return (
      <g>
        <rect x="146" y="18" width="54" height="100" rx="9" className="fill-[#e6eaf0]" />
        <rect x="156" y="30" width="34" height="34" rx="5" className="fill-[#d3dae4]" />
        <rect x="160" y="74" width="26" height="4" rx="2" className="fill-[#b7c0cc]" />
        <circle cx="173" cy="100" r="4" className="fill-brand" />
      </g>
    );
  }

  return (
    <g>
      <rect x="138" y="10" width="70" height="108" rx="9" className="fill-[#e6eaf0]" />
      <rect x="146" y="20" width="25" height="40" rx="4" className="fill-brand-soft" />
      <rect x="175" y="20" width="25" height="40" rx="4" className="fill-[#d3dae4]" />
      <path d="M152 40c2-3 4-3 6 0s4 3 6 0" className="stroke-brand" strokeWidth="2" fill="none" />
      <rect x="152" y="72" width="42" height="4" rx="2" className="fill-[#b7c0cc]" />
      <circle cx="173" cy="100" r="4" className="fill-brand" />
    </g>
  );
}

export function RobotSchematic({
  dock,
  className,
}: {
  dock: DockKind;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 132"
      role="img"
      aria-label={`Esquema de un robot aspirador con ${dockLabel[dock]}. No es una foto del modelo.`}
      className={className}
    >
      <rect x="0" y="118" width="220" height="14" rx="3" className="fill-[#eef1f5]" />
      <Dock dock={dock} />
      <ellipse cx="72" cy="119" rx="52" ry="5" className="fill-[#d3dae4]" />
      <circle cx="72" cy="84" r="46" className="fill-white stroke-[#c5ccd6]" strokeWidth="2" />
      <circle cx="72" cy="84" r="34" className="fill-[#f7f8fa] stroke-[#dfe3ea]" strokeWidth="1.5" />
      <rect x="62" y="44" width="20" height="10" rx="5" className="fill-[#c5ccd6]" />
      <circle cx="72" cy="84" r="8" className="fill-brand" />
      <circle cx="72" cy="84" r="3" className="fill-white" />
    </svg>
  );
}
