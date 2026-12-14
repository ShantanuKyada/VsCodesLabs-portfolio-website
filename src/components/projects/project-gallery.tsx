import Image from "next/image";
import type { Project, ProjectShot } from "@/types/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn, displayUrl } from "@/lib/utils";
import { ProjectVideoPlayer } from "./project-video";

/**
 * "A closer look": the project's film (`video`) and extra screenshots (`gallery` in projects.ts), in this order:
 * - the film, full width, behind a poster and a play button;
 * - desktop shots in browser frames, the first one full width when there's an odd number;
 * - posters (finished images) as they are: wide ones full width, taller ones side by side;
 * - phone shots in a row of phone frames on the project's cover colours.
 */
export function ProjectGallery({ project }: { project: Project }) {
  const shots = project.gallery ?? [];
  const { video } = project;
  if (shots.length === 0 && !video) return null;

  const desktop = shots.filter((shot) => !shot.device || shot.device === "desktop");
  const posters = shots.filter((shot) => shot.device === "poster");
  const widePosters = posters.filter((shot) => aspect(shot) >= 1.2);
  const tallPosters = posters.filter((shot) => aspect(shot) < 1.2);
  const phones = shots.filter((shot) => shot.device === "phone");
  const host = project.liveUrl ? displayUrl(project.liveUrl) : undefined;
  // The heading's words can't break inside themselves, so a long domain (wissenstecknik.vercel.app) would run off a
  // 360px screen: give it a break opportunity after each dot (a zero-width space, invisible when it doesn't wrap).
  const hostInHeading = host?.replaceAll(".", ".​");
  // Space between the groups that are present.
  let groups = 0;
  const gap = () => (groups++ > 0 ? "mt-10" : undefined);

  return (
    <section className="pb-20">
      <SectionHeading
        eyebrow={video ? "Film & screens" : "Screens"}
        title="A closer look."
        titleMuted={hostInHeading ? `Straight from ${hostInHeading}.` : video ? "See it in action." : undefined}
      />

      {video && (
        <Reveal as="figure" className={gap()}>
          <ProjectVideoPlayer video={video} />
          {video.caption && <figcaption className="mt-3 text-sm text-muted">{video.caption}</figcaption>}
        </Reveal>
      )}

      {desktop.length > 0 && (
        <div className={cn("grid gap-x-6 gap-y-10 sm:grid-cols-2", gap())}>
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

      {widePosters.map((shot) => (
        <Reveal as="figure" key={shot.src} className={gap()}>
          <Poster shot={shot} sizes="(min-width: 1152px) 1152px, 100vw" />
          {shot.caption && <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>}
        </Reveal>
      ))}

      {tallPosters.length > 0 && (
        <div
          className={cn(
            "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6",
            tallPosters.length % 3 === 0 ? "lg:grid-cols-3" : tallPosters.length % 4 === 0 && "lg:grid-cols-4",
            gap(),
          )}
        >
          {tallPosters.map((shot, i) => (
            <Reveal as="figure" key={shot.src} delay={(i % 4) * 80}>
              <Poster shot={shot} sizes="(min-width: 1024px) 280px, 50vw" />
              {shot.caption && <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>}
            </Reveal>
          ))}
        </div>
      )}

      {phones.length > 0 && (
        <Reveal
          variant="fade"
          className={cn("overflow-hidden rounded-3xl px-4 pt-8 pb-6 sm:px-12 sm:pt-16 sm:pb-12", gap())}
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

function aspect(shot: ProjectShot) {
  return shot.width && shot.height ? shot.width / shot.height : 16 / 10;
}

function Poster({ shot, sizes }: { shot: ProjectShot; sizes: string }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-black/5"
      style={{ aspectRatio: `${shot.width ?? 16} / ${shot.height ?? 10}` }}
    >
      <Image src={shot.src} alt={shot.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
