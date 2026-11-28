import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink">
        Página no encontrada
      </h1>
      <p className="mt-3 text-ink-soft">
        Esa página no existe.
      </p>
      <p className="mt-6">
        <Link href="/robots" className="text-link">
          Ver los robots
        </Link>
      </p>
    </main>
  );
}
