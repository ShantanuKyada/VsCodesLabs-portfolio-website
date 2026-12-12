"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { ProjectVideo } from "@/types/content";

/**
 * A product film behind a poster and a play button. Nothing is downloaded until the visitor presses play
 * (the poster is a lazy `next/image`), and the film never starts by itself, so it suits reduced motion too.
 */
export function ProjectVideoPlayer({ video }: { video: ProjectVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    void ref.current?.play();
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-line bg-neutral-950 shadow-xl shadow-black/10"
      style={{ aspectRatio: `${video.width} / ${video.height}` }}
    >
      <video
        ref={ref}
        className="absolute inset-0 size-full"
        controls={started}
        playsInline
        muted
        preload="none"
        aria-label={video.title}
      >
        <source src={video.src} type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={play}
          className="group absolute inset-0 grid place-items-center focus-visible:outline-none"
        >
          <Image
            src={video.poster}
            alt=""
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-neutral-950/10 transition-colors group-hover:bg-neutral-950/20" />
          <span className="relative flex items-center gap-3 rounded-full bg-neutral-950/85 py-2.5 pr-5 pl-2.5 text-sm font-medium text-white shadow-2xl shadow-black/30 backdrop-blur transition-transform duration-300 ease-out-soft group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 sm:text-base">
            <span className="grid size-9 place-items-center rounded-full bg-white text-neutral-950 sm:size-11">
              <Play className="size-4 translate-x-px fill-current sm:size-5" aria-hidden="true" />
            </span>
            Watch the film<span className="sr-only">: {video.title}</span>
            {video.duration && <span className="text-white/60">{video.duration}</span>}
          </span>
        </button>
      )}
    </div>
  );
}
