import type { Metadata } from "next";
import { Fragment } from "react";
import { Check } from "lucide-react";
import { site } from "@/data/site";
import { privacy } from "@/data/privacy";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/section-heading";
import { DevNote } from "@/components/ui/dev-note";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} collects, uses and protects the personal data you share with us, under India's DPDP Act.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" description={privacy.intro}>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          Last updated <time dateTime={privacy.updated.iso}>{privacy.updated.label}</time>
        </p>
      </PageHeader>

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink">On this page</p>
            <ol className="mt-4 space-y-2.5 text-sm text-muted">
              {privacy.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="link-fx hover:text-ink">
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl min-w-0">
          <DevNote>
            Confirm the retention period, name your hosting and email providers, add your registered business details if
            you have them, and have the policy reviewed before launch. Edit it in src/data/privacy.ts.
          </DevNote>

          <section
            aria-labelledby="in-short"
            className="rounded-2xl border border-line bg-surface p-6 not-first:mt-8 sm:p-8"
          >
            <h2 id="in-short" className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              In short
            </h2>
            <ul className="mt-5 space-y-3.5">
              {privacy.summary.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {privacy.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="mt-12 border-t border-line pt-10"
            >
              <h2 id={`${section.id}-title`} className="text-2xl font-semibold tracking-tight">
                {section.title}
              </h2>
              <Paragraphs texts={section.body} />
              {section.items && (
                <ul className="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed text-pretty text-muted marker:text-accent">
                  {section.items.map((item) => (
                    <li key={item} className="pl-1">
                      {withEmailLinks(item)}
                    </li>
                  ))}
                </ul>
              )}
              <Paragraphs texts={section.after} />
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}

function Paragraphs({ texts }: { texts?: string[] }) {
  return texts?.map((text) => (
    <p key={text} className="mt-4 leading-relaxed text-pretty text-muted">
      {withEmailLinks(text)}
    </p>
  ));
}

/** Turns the studio email inside a sentence into a mailto link. */
function withEmailLinks(text: string) {
  return text.split(site.email).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <a href={`mailto:${site.email}`} className="link-fx font-medium text-ink">
          {site.email}
        </a>
      )}
      {part}
    </Fragment>
  ));
}
