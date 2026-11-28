"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CatalogItem } from "@/lib/catalog-view";
import { formatDock, formatHeight, formatSuction } from "@/lib/format";
import {
  answeredCount,
  type Answers,
  type Check,
  listingHref,
  QUESTIONS,
  rank,
  type QuestionId,
} from "@/lib/finder";
import { CompareBar, CompareToggle, useCompareSelection } from "./CompareBar";
import { ArrowRightIcon } from "./icons";
import { RobotSchematic } from "./RobotSchematic";
import { CheckMark, CrossMark, QuestionMark } from "./SpecMarks";

const VISIBLE = 5;

function CheckLine({ check }: { check: Check }) {
  const Mark = check.state === "good" ? CheckMark : check.state === "bad" ? CrossMark : QuestionMark;
  const tone =
    check.state === "good" ? "text-good" : check.state === "bad" ? "text-bad" : "text-muted";
  return (
    <li className={`flex items-center gap-1.5 text-sm ${tone}`}>
      <Mark />
      {check.text}
    </li>
  );
}

function MatchLabel({ good, bad, unknown }: { good: number; bad: number; unknown: number }) {
  const total = good + bad + unknown;
  if (total === 0) return null;
  if (bad === 0 && unknown === 0) {
    return <span className="tag border-good/25 bg-good-soft font-semibold text-good">Encaja en todo</span>;
  }
  if (bad === 0) {
    return <span className="tag border-warn/25 bg-warn-soft font-semibold text-warn">Falta un dato</span>;
  }
  return (
    <span className="tag font-semibold text-ink-soft">
      Cumple {good} de {total}
    </span>
  );
}

export function RobotFinder({ items }: { items: CatalogItem[] }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [showAll, setShowAll] = useState(false);
  const compare = useCompareSelection();

  const answered = answeredCount(answers);
  const ranked = useMemo(() => rank(items, answers), [items, answers]);
  const perfect = ranked.filter((entry) => entry.checks.length > 0 && entry.bad === 0 && entry.unknown === 0);
  const visible = showAll ? ranked : ranked.slice(0, VISIBLE);
  const [first, second] = ranked;

  function choose(id: QuestionId, value: boolean) {
    setShowAll(false);
    setAnswers((current) => ({ ...current, [id]: current[id] === value ? undefined : value }));
  }

  let summary: string;
  if (answered === 0) {
    summary = "Responde y te los ordenamos según tu casa. Mientras tanto, van primero los que la marca presenta como más potentes al aspirar.";
  } else if (perfect.length === 0) {
    summary = "Ningún modelo cumple todo. Arriba, los que fallan en menos cosas.";
  } else if (perfect.length === 1) {
    summary = "Un modelo encaja con todo lo que has marcado.";
  } else {
    summary = `${perfect.length} modelos encajan con todo lo que has marcado.`;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr] lg:items-start">
      <div className="card p-5 lg:sticky lg:top-20">
        <div className="flex items-baseline justify-between">
          <p className="font-semibold text-ink">Tu casa</p>
          <p className="text-sm tabular-nums text-muted">
            {answered} de {QUESTIONS.length}
          </p>
        </div>
        <div aria-hidden="true" className="mt-2 h-1.5 rounded-full bg-[#e6eaf0]">
          <div
            className="h-full rounded-full bg-brand transition-[width]"
            style={{ width: `${(answered / QUESTIONS.length) * 100}%` }}
          />
        </div>
        <ol className="mt-5 space-y-5">
          {QUESTIONS.map((question, index) => (
            <li key={question.id}>
              <fieldset>
                <legend className="text-[0.95rem] font-semibold leading-snug text-ink">
                  <span className="mr-1.5 text-muted">{index + 1}.</span>
                  {question.title}
                </legend>
                <p className="mt-1 text-xs leading-relaxed text-muted">{question.hint}</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {([true, false] as const).map((value) => {
                    const active = answers[question.id] === value;
                    return (
                      <button
                        key={String(value)}
                        type="button"
                        aria-pressed={active}
                        onClick={() => choose(question.id, value)}
                        className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "border-brand bg-brand text-white"
                            : "border-line-strong bg-surface text-ink hover:border-brand hover:text-brand"
                        }`}
                      >
                        {value ? question.yes : question.no}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </li>
          ))}
        </ol>
        {answered > 0 ? (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="mt-5 text-sm font-medium text-muted hover:text-ink"
          >
            Empezar de nuevo
          </button>
        ) : null}
      </div>

      <div>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p aria-live="polite" className="max-w-xl text-ink-soft">
            {summary}
          </p>
          {answered > 0 && first && second ? (
            <Link href={`/comparar?a=${first.item.slug}&b=${second.item.slug}`} className="btn btn-secondary btn-sm">
              Comparar los dos primeros
            </Link>
          ) : null}
        </div>

        <ol className="mt-4 space-y-3">
          {visible.map((entry, index) => {
            const { item } = entry;
            const top = answered > 0 && index === 0 && entry.bad === 0;
            const selected = compare.isSelected(item.slug);
            return (
              <li
                key={item.slug}
                className={`card relative overflow-hidden ${top ? "border-brand ring-1 ring-brand" : ""} ${
                  selected ? "bg-brand-soft/40" : ""
                }`}
              >
                {top ? (
                  <p className="eyebrow bg-brand px-4 py-1.5 text-white">El que mejor encaja</p>
                ) : null}
                <div className="grid gap-4 p-4 sm:grid-cols-[7rem_1fr_auto] sm:items-center">
                  <div className="flex items-center gap-3 sm:block">
                    <span className="text-sm font-semibold tabular-nums text-muted sm:hidden">#{index + 1}</span>
                    <RobotSchematic dock={item.dock} className="h-16 w-auto sm:h-auto sm:w-full" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="hidden text-sm font-semibold tabular-nums text-muted sm:inline">
                        #{index + 1}
                      </span>
                      <MatchLabel good={entry.good} bad={entry.bad} unknown={entry.unknown} />
                    </div>
                    <p className="eyebrow mt-1.5 text-muted">{item.brand}</p>
                    <h3 className="text-lg font-semibold leading-snug text-ink">
                      <Link href={`/robots/${item.slug}`} className="hover:text-brand hover:underline">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">
                      {formatDock(item.dock)}
                      {" · "}
                      {item.height_mm == null ? "no dicen cuánto mide" : `${formatHeight(item.height_mm)} de alto`}
                      {" · "}
                      <span className="tabular-nums">aspira {formatSuction(item.pa_suction)}, según la marca</span>
                    </p>
                    {entry.checks.length > 0 ? (
                      <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                        {entry.checks.map((check) => (
                          <CheckLine key={check.text} check={check} />
                        ))}
                      </ul>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <a href={item.amazonUrl} rel="sponsored noopener" className="btn btn-amazon btn-sm">
                      Ver en Amazon
                    </a>
                    <div className="flex items-center gap-4">
                      <Link href={`/robots/${item.slug}`} className="text-sm font-medium text-brand hover:underline">
                        Ficha
                      </Link>
                      <CompareToggle
                        choice={{ slug: item.slug, name: item.name }}
                        checked={selected}
                        onToggle={compare.toggle}
                      />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          {ranked.length > VISIBLE ? (
            <button type="button" onClick={() => setShowAll((value) => !value)} className="btn btn-secondary">
              {showAll ? "Ver menos" : `Ver los ${ranked.length - VISIBLE} restantes`}
            </button>
          ) : null}
          <Link href={listingHref(answers)} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
            Verlos en la tabla comparativa
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <CompareBar selected={compare.selected} onRemove={compare.toggle} onClear={compare.clear} />
    </div>
  );
}
