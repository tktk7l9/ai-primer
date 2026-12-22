"use client";

import { useId, type Ref } from "react";

/**
 * Search box with a live result count, shared by the in-page filters. The count is always
 * mounted so screen readers announce it as it changes (SHIG 66, 94).
 */
export function FilterField({
  label,
  query,
  onQueryChange,
  status,
  inputRef,
}: {
  label: string;
  query: string;
  onQueryChange: (query: string) => void;
  /** Result count, or empty while nothing is typed. */
  status: string;
  inputRef: Ref<HTMLInputElement>;
}) {
  const inputId = useId();
  return (
    <div className="filter-field">
      <label htmlFor={inputId}>{label}</label>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        autoComplete="off"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <p className="filter-count" role="status">
        {status}
      </p>
    </div>
  );
}
