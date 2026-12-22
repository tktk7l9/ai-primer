import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HtmlLang } from "@/components/html-lang";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_URL } from "@/engine/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale;
  const dict = await getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.title, template: `%s — ${dict.meta.title}` },
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ja: "/ja", en: "/en" },
    },
    openGraph: {
      type: "website",
      locale: locale === "ja" ? "ja_JP" : "en_US",
      // Every page inherits this object. "./" resolves to the page itself, and without a title
      // and description Next fills in the page's own; set here, they would make every lesson
      // share as the home page.
      url: "./",
      siteName: dict.meta.title,
      // Named here because this object replaces the root segment's, file-based image included.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: dict.meta.title }],
    },
    twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = await getDictionary(locale);

  return (
    <div lang={locale}>
      <HtmlLang locale={locale} />
      <Header locale={locale} dict={dict} />
      <main className="container">{children}</main>
      <Footer dict={dict} />
    </div>
  );
}
