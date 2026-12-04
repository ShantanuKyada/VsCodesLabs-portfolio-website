import Image from "next/image";
import type { Project, ProjectShot } from "@/types/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn, displayUrl } from "@/lib/utils";

/**
 * "A closer look": the project's extra screenshots (`gallery` in projects.ts). Desktop shots sit in browser frames,
 * the first one full width; phone shots stand in a row of phone frames on the project's cover colours.
 */
export function ProjectGallery({ project }: { project: Project }) {
  const shots = project.gallery ?? [];
  if (shots.length === 0) return null;

  const desktop = shots.filter((shot) => shot.device !== "phone");
  const phones = shots.filter((shot) => shot.device === "phone");
  const host = project.liveUrl ? displayUrl(project.liveUrl) : undefined;

  return (
    <section className="pb-20">
      <SectionHeading
        eyebrow="Screens"
        title="A closer look."
        titleMuted={host ? `Straight from ${host}.` : undefined}
      />

      {desktop.length > 0 && (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {desktop.map((shot, i) => (
            <Reveal
              as="figure"
              key={shot.src}
              delay={i === 0 ? 0 : ((i - 1) % 2) * 100}
              className={cn(i === 0 && desktop.length % 2 === 1 && "sm:col-span-2")}
            >
              <BrowserFrame shot={shot} host={host} wide={i === 0 && desktop.length % 2 === 1} />
              {shot.caption && <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>}
            </Reveal>
          ))}
        </div>
      )}

      {phones.length > 0 && (
        <Reveal
          variant="fade"
          className={cn(
            "overflow-hidden rounded-3xl px-4 pt-8 pb-6 sm:px-12 sm:pt-16 sm:pb-12",
            desktop.length > 0 && "mt-10",
          )}
          style={{ background: `linear-gradient(135deg, ${project.cover.from}, ${project.cover.to})` }}
        >
          <div
            className="mx-auto grid max-w-4xl gap-3 sm:gap-10"
            style={{ gridTemplateColumns: `repeat(${phones.length}, minmax(0, 1fr))` }}
          >
            {phones.map((shot, i) => (
              <figure
                key={shot.src}
                data-settle=""
                style={{ "--settle-delay": `${i * 60}ms` } as React.CSSProperties}
                // The middle phone of three sits a little higher, for rhythm.
                className={cn(phones.length === 3 && i === 1 && "sm:-translate-y-8")}
              >
                <PhoneFrame shot={shot} count={phones.length} />
                {shot.caption && (
                  <figcaption className="mt-3 text-center text-xs font-medium text-neutral-950/75 sm:text-sm">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}

function BrowserFrame({ shot, host, wide }: { shot: ProjectShot; host?: string; wide: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-black/5">
      <div aria-hidden="true" className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-ink/10" />
          <span className="size-2.5 rounded-full bg-ink/10" />
          <span className="size-2.5 rounded-full bg-ink/10" />
        </span>
        {host && <span className="rounded-full bg-ink/5 px-3 py-0.5 font-mono text-[11px] text-muted">{host}</span>}
      </div>
      <div className="relative aspect-[16/10] bg-white">
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={
            wide ? "(min-width: 1152px) 1152px, 100vw" : "(min-width: 1152px) 564px, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

function PhoneFrame({ shot, count }: { shot: ProjectShot; count: number }) {
  return (
    <div className="relative aspect-[390/844] overflow-hidden rounded-[clamp(0.75rem,3vw,2rem)] border-[clamp(3px,0.5vw,6px)] border-neutral-950 bg-white shadow-2xl shadow-black/30">
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes={`(min-width: 1024px) ${Math.round(900 / count)}px, ${Math.round(90 / count)}vw`}
        className="object-cover object-top"
      />
    </div>
  );
}
