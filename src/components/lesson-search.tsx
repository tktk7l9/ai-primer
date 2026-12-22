"use client";

import { useRef, useState } from "react";
import { matchesQuery } from "@/engine/search/filter";
import type { Dictionary } from "@/i18n/dictionaries";
import { FilterField } from "./filter-field";

export interface SearchableLesson {
  readonly id: string;
  readonly href: string;
  readonly title: string;
  readonly summary: string;
  readonly track: string;
}

/**
 * Finds a lesson by a word in its title, summary or track (SHIG 22, 50, 51). Nothing is
 * listed until something is typed, so the course overview below stays the first thing seen.
 */
export function LessonSearch({
  lessons,
  labels,
}: {
  lessons: readonly SearchableLesson[];
  labels: Dictionary["lessonSearch"];
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const searching = query.trim() !== "";
  const found = searching
    ? lessons.filter((l) => matchesQuery([l.title, l.summary, l.track], query))
    : [];

  return (
    <div role="search" className="lesson-search">
      <FilterField
        label={labels.label}
        query={query}
        onQueryChange={setQuery}
        status={searching ? labels.matchCount.replace("{n}", String(found.length)) : ""}
        inputRef={inputRef}
      />
      {searching && found.length === 0 && (
        <p className="filter-empty">
          {labels.noMatch}{" "}
          <button
            type="button"
            className="link-button"
            onClick={() => {
              setQuery("");
              // The button unmounts with the message; keep keyboard focus in the search.
              inputRef.current?.focus();
            }}
          >
            {labels.clear}
          </button>
        </p>
      )}
      {found.length > 0 && (
        <ul className="lesson-results">
          {found.map((l) => (
            <li key={l.id}>
              <a href={l.href}>
                <span className="lesson-result-track">{l.track}</span>
                <span className="lesson-result-title">{l.title}</span>
                <span className="lesson-result-summary">{l.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
