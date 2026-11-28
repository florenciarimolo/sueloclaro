import Link from "next/link";
import { SITE_OWNER } from "@/lib/site";

const links = [
  { href: "/afiliacion", label: "Afiliación" },
  { href: "/aviso-legal", label: "Aviso legal" },
  { href: "/privacidad", label: "Privacidad" },
];

const explore = [
  { href: "/#asistente", label: "¿Cuál me conviene?" },
  { href: "/robots", label: "Todos los robots" },
  { href: "/comparar", label: "Comparar dos modelos" },
  { href: "/marcas", label: "Marcas" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-screen-2xl gap-8 px-4 py-10 text-sm sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold text-ink">SueloClaro</p>
          <p className="mt-2 max-w-sm text-ink-soft">
            SueloClaro participa en el programa de afiliados de Amazon. Los
            enlaces a Amazon son de afiliado. Eso no cambia lo que pagas al
            comprar. Detalle en{" "}
            <Link href="/afiliacion" className="text-link">
              Afiliación
            </Link>
            .
          </p>
        </div>
        <nav aria-label="Explorar">
          <p className="eyebrow text-muted">Explorar</p>
          <ul className="mt-3 space-y-2">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink-soft hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="eyebrow text-muted">Legal</p>
          <ul className="mt-3 space-y-2">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink-soft hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${SITE_OWNER.email}`} className="text-ink-soft hover:text-brand">
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
