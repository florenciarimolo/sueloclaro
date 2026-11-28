"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

const nav = [
  { href: "/robots", label: "Robots" },
  { href: "/comparar", label: "Comparar" },
  { href: "/guias/como-elegir-robot-aspirador-gama-media", label: "Guías" },
  { href: "/marcas", label: "Marcas" },
];

function Logo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8">
      <rect width="32" height="32" rx="8" className="fill-brand" />
      <circle cx="16" cy="17" r="9.5" className="fill-white" />
      <circle cx="16" cy="17" r="3.2" className="fill-brand" />
      <rect x="12.5" y="6" width="7" height="3.5" rx="1.75" className="fill-white" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function isActive(pathname: string, href: string) {
  if (href.startsWith("/guias")) return pathname.startsWith("/guias");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const menuId = useId();
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = openOnPath === pathname;
  const setOpen = (next: boolean | ((value: boolean) => boolean)) => {
    const value = typeof next === "function" ? next(open) : next;
    setOpenOnPath(value ? pathname : null);
  };

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenOnPath(null);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-ink">
          <Logo />
          SueloClaro
        </Link>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          <MenuIcon open={open} />
        </button>
        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Principal" className="flex items-center gap-1 text-sm font-medium">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="rounded-md px-3 py-2 text-ink-soft hover:bg-subtle hover:text-ink aria-[current=page]:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/#asistente" className="btn btn-primary btn-sm">
            ¿Cuál me conviene?
          </Link>
        </div>
      </div>
      {open ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-full h-dvh bg-ink/20 md:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}
      {open ? (
        <nav
          id={menuId}
          aria-label="Principal"
          className="absolute inset-x-0 top-full border-b border-line bg-surface px-4 py-3 shadow-lg md:hidden"
        >
          <ul className="flex flex-col gap-1 text-base font-medium text-ink">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="block rounded-md px-3 py-2.5 hover:bg-subtle aria-[current=page]:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/#asistente" className="btn btn-primary w-full">
                ¿Cuál me conviene?
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
