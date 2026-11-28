"use client";

import Link from "next/link";
import { useCallback, useState } from "react";

export type CompareChoice = { slug: string; name: string };

/** Dos modelos como máximo: es lo que admite /comparar. Al marcar un tercero, sale el primero. */
export function useCompareSelection() {
  const [selected, setSelected] = useState<CompareChoice[]>([]);

  const toggle = useCallback((choice: CompareChoice) => {
    setSelected((current) => {
      if (current.some((item) => item.slug === choice.slug)) {
        return current.filter((item) => item.slug !== choice.slug);
      }
      return [...current, choice].slice(-2);
    });
  }, []);

  const isSelected = useCallback(
    (slug: string) => selected.some((item) => item.slug === slug),
    [selected],
  );

  const clear = useCallback(() => setSelected([]), []);

  return { selected, toggle, isSelected, clear };
}

export function CompareToggle({
  choice,
  checked,
  onToggle,
  className = "",
}: {
  choice: CompareChoice;
  checked: boolean;
  onToggle: (choice: CompareChoice) => void;
  className?: string;
}) {
  return (
    <label
      className={`inline-flex cursor-pointer select-none items-center gap-2 text-sm font-medium text-ink-soft hover:text-brand ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(choice)}
        className="size-4 accent-brand"
      />
      Comparar
      <span className="sr-only"> {choice.name}</span>
    </label>
  );
}

export function CompareBar({
  selected,
  onRemove,
  onClear,
}: {
  selected: CompareChoice[];
  onRemove: (choice: CompareChoice) => void;
  onClear: () => void;
}) {
  if (selected.length === 0) return null;
  const [a, b] = selected;
  const href = b ? `/comparar?a=${a.slug}&b=${b.slug}` : `/comparar?a=${a.slug}`;

  return (
    <div
      role="region"
      aria-label="Modelos para comparar"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 shadow-[0_-6px_20px_rgb(18_23_34/0.08)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <p className="text-sm font-semibold text-ink">Comparar:</p>
        <ul className="flex flex-1 flex-wrap gap-2">
          {[0, 1].map((index) => {
            const item = selected[index];
            return item ? (
              <li key={item.slug} className="tag border-brand/30 bg-brand-soft text-brand">
                {item.name}
                <button
                  type="button"
                  onClick={() => onRemove(item)}
                  className="ml-1 rounded text-brand hover:text-brand-dark"
                  aria-label={`Quitar ${item.name}`}
                >
                  ✕
                </button>
              </li>
            ) : (
              <li key={index} className="tag border-dashed text-muted">
                Marca otro modelo
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={onClear} className="text-sm text-muted hover:text-ink">
          Limpiar
        </button>
        <Link href={href} className="btn btn-primary btn-sm">
          {b ? "Comparar los dos" : "Elegir con cuál"}
        </Link>
      </div>
    </div>
  );
}
