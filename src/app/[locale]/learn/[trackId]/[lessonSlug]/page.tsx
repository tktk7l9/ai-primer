import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_LESSONS, lessonBySlug, nextLesson, prevLesson } from "@/engine/content";
import { glossaryTerms } from "@/engine/content/glossary";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { LessonBody } from "@/components/lesson-body";
import { LessonTerms } from "@/components/lesson-terms";
import { LessonSidebar } from "@/components/lesson-sidebar";
import { QuizBlock } from "@/components/quiz/quiz-block";
import { SourcesList } from "@/components/sources-list";
import { FreshnessBadge } from "@/components/freshness-badge";
import { Pager } from "@/components/pager";
import { LessonStatus } from "@/components/progress";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/engine/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { estimateLessonMinutes, formatMinutes } from "@/engine/content/reading-time";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    ALL_LESSONS.map((ref) => ({ locale, trackId: ref.track.id, lessonSlug: ref.lesson.slug })),
  );
}

async function resolve(params: Promise<{ locale: string; trackId: string; lessonSlug: string }>) {
  const { locale: rawLocale, trackId, lessonSlug } = await params;
  if (!isLocale(rawLocale)) return null;
  const ref = lessonBySlug(trackId, lessonSlug);
  if (!ref) return null;
  return { locale: rawLocale, ref };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; trackId: string; lessonSlug: string }>;
}): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};
  const { locale, ref } = resolved;
  const path = `/learn/${ref.track.id}/${ref.lesson.slug}`;
  return {
    title: ref.lesson.title[locale],
    description: ref.lesson.summary[locale],
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ja: `/ja${path}`, en: `/en${path}` },
    },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ locale: string; trackId: string; lessonSlug: string }>;
}) {
  const resolved = await resolve(params);
  if (!resolved) notFound();
  const { locale, ref } = resolved;
  const { track, lesson } = ref;
  const dict = await getDictionary(locale);
  const next = nextLesson(lesson.id);
  const position = track.lessons.findIndex((l) => l.id === lesson.id) + 1;
  const duration = formatMinutes(estimateLessonMinutes(lesson, locale), locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: lesson.title[locale],
    description: lesson.summary[locale],
    inLanguage: locale,
    dateModified: lesson.lastVerified,
    isPartOf: { "@type": "Course", name: track.title[locale] },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: dict.nav.home, item: `${SITE_URL}/${locale}` },
      {
        "@type": "ListItem",
        position: 2,
        name: track.title[locale],
        item: `${SITE_URL}/${locale}/learn/${track.id}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: lesson.title[locale],
        item: `${SITE_URL}/${locale}/learn/${track.id}/${lesson.slug}`,
      },
    ],
  };

  return (
    <div className="lesson-layout">
      <LessonSidebar
        track={track}
        locale={locale}
        currentLessonId={lesson.id}
        doneLabel={dict.lesson.completed}
        outlineLabel={dict.nav.trackOutline}
        summaryLabel={dict.nav.outline}
      />
      <article className="lesson-main">
        <JsonLd data={jsonLd} />
        <JsonLd data={breadcrumbJsonLd} />
        <div className="lesson-header">
          <Breadcrumbs
            label={dict.nav.breadcrumb}
            items={[
              { label: dict.nav.home, href: `/${locale}` },
              { label: track.title[locale], href: `/${locale}/learn/${track.id}` },
            ]}
          />
          <h1>{lesson.title[locale]}</h1>
          <div className="lesson-meta">
            {/* Where am I in the track, and how long is this (SHIG 59, 32). */}
            <span className="lesson-position">
              {dict.lesson.positionLabel} {position} / {track.lessons.length} · {duration}
            </span>
            <FreshnessBadge lastVerified={lesson.lastVerified} locale={locale} dict={dict} />
            <LessonStatus lessonId={lesson.id} label={dict.lesson.completed} />
          </div>
        </div>

        <LessonBody markdown={lesson.body[locale]} />

        <LessonTerms terms={glossaryTerms(lesson.glossaryRefs ?? [])} locale={locale} dict={dict} />

        <QuizBlock
          lessonId={lesson.id}
          quiz={lesson.quiz}
          locale={locale}
          dict={dict}
          next={
            next
              ? {
                  href: `/${locale}/learn/${next.track.id}/${next.lesson.slug}`,
                  title: next.lesson.title[locale],
                }
              : null
          }
          courseHref={`/${locale}`}
        />

        <SourcesList sources={lesson.sources} dict={dict} />

        <Pager
          prev={prevLesson(lesson.id)}
          next={next}
          locale={locale}
          dict={dict}
        />
      </article>
    </div>
  );
}
