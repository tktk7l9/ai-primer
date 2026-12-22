import type { GlossaryTerm } from "@/engine/content/glossary";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Terms a lesson leans on, each linked to its entry in the glossary. */
export function LessonTerms({
  terms,
  locale,
  dict,
}: {
  terms: readonly GlossaryTerm[];
  locale: Locale;
  dict: Dictionary;
}) {
  if (terms.length === 0) return null;
  return (
    <nav className="lesson-terms" aria-label={dict.lesson.termsHeading}>
      <span className="lesson-terms-label">{dict.lesson.termsHeading}</span>
      <ul>
        {terms.map((t) => (
          <li key={t.id}>
            {/* A plain link: a client-side navigation would not match :target, which marks the
                entry on arrival, and would prefetch the large glossary page from every lesson. */}
            <a href={`/${locale}/glossary#${t.id}`}>{t.term[locale]}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
