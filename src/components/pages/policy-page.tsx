import { PatternHero } from "@/components/pages/page-heroes";
import { StillQuestions } from "@/components/pages/still-questions";
import { Reveal } from "@/components/ui/reveal";
import { POLICY } from "@/data/site";
import type { Locale } from "@/i18n/locales";
import { localDate } from "@/i18n/content/dates";

export type PolicySection = {
  heading: string;
  body: (string | { list: string[] })[];
};

const LABELS: Record<Locale, { onThisPage: string; lastUpdated: string; draft: string }> = {
  en: {
    onThisPage: "On this page",
    lastUpdated: "Last updated",
    draft: "This is a draft and will be reviewed before the site goes live.",
  },
  fr: {
    onThisPage: "Sur cette page",
    lastUpdated: "Dernière mise à jour :",
    draft: "Ceci est une version provisoire, qui sera relue avant la mise en ligne du site.",
  },
  es: {
    onThisPage: "En esta página",
    lastUpdated: "Última actualización:",
    draft: "Este es un borrador y se revisará antes de que el sitio se publique.",
  },
};

/**
 * Text pages with no Figma design of their own (shipping, warranty, legal, sustainability).
 * They reuse the FAQ page's purple header so they sit in the same family.
 */
export function PolicyPage({
  title,
  intro,
  sections,
  draft = false,
  locale = "en",
  children,
}: {
  title: string;
  intro: string;
  sections: PolicySection[];
  draft?: boolean;
  /** Language of the copy passed in; sets the page's own labels and date. */
  locale?: Locale;
  children?: React.ReactNode;
}) {
  const labels = LABELS[locale];
  return (
    <>
      <PatternHero title={title} intro={intro} />
      <div className="mx-auto max-w-[2400px] px-4 py-14 md:px-[90px] md:py-20">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-20">
          <nav aria-label={labels.onThisPage} className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-muted mb-4 text-xs font-medium tracking-wide uppercase">
                {labels.onThisPage}
              </p>
              <ul className="space-y-2.5 text-sm">
                {sections.map((section, i) => (
                  <li key={section.heading}>
                    <a href={`#section-${i}`} className="hover:text-brand transition-colors">
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <article className="max-w-[760px]">
            <p className="text-muted text-sm">
              {labels.lastUpdated} {localDate(POLICY.lastUpdated, locale)}
            </p>
            {draft && (
              <p className="bg-lilac mt-4 rounded-lg px-4 py-3 text-sm text-[#2c1a6b]">
                {labels.draft}
              </p>
            )}
            {children}
            {sections.map((section, i) => (
              <Reveal key={section.heading}>
                <section id={`section-${i}`} className="mt-10 scroll-mt-28">
                  <h2 className="font-display text-xl font-bold md:text-2xl">{section.heading}</h2>
                  <div className="mt-3 space-y-3 text-base leading-relaxed text-[#2b2b30]">
                    {section.body.map((block, j) =>
                      typeof block === "string" ? (
                        <p key={j}>{block}</p>
                      ) : (
                        <ul key={j} className="list-disc space-y-1.5 pl-5">
                          {block.list.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                </section>
              </Reveal>
            ))}
            <StillQuestions />
          </article>
        </div>
      </div>
    </>
  );
}
