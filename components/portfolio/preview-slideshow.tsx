"use client";

import { cn } from "cn";
import { FileText, Maximize2, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Preview } from "@/content/portfolio";
import { PreviewDialog } from "./preview-dialog";
import { TileBadge } from "./tile-badge";

type PreviewSlideshowProps = { previews: Preview[]; sizes: string };

function PreviewBadge({ preview }: { preview: Preview }) {
  switch (preview.kind) {
    case "image":
      return <TileBadge icon={Maximize2}>Enlarge</TileBadge>;
    case "video":
      return <TileBadge icon={Play}>Play</TileBadge>;
    case "pdf":
      return <TileBadge icon={FileText}>{preview.pages} pages</TileBadge>;
  }
}

export function PreviewSlideshow({ previews, sizes }: PreviewSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const active = previews[activeIndex];
  const ToggleIcon = isPaused ? Play : Pause;

  return (
    <div className="group/slideshow">
      <PreviewDialog
        preview={active}
        onOpenChange={setIsOpen}
        className="group/tile relative block aspect-4/3 w-full cursor-pointer overflow-hidden rounded-md ring-1 ring-border transition-shadow hover:ring-faint"
      >
        {previews.map((preview, index) => (
          <Image
            key={preview.label}
            src={preview.image}
            alt={index === activeIndex ? preview.alt : ""}
            sizes={sizes}
            fill
            className={cn(
              "object-cover object-top opacity-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none",
              index === activeIndex && "opacity-100",
            )}
          />
        ))}
        <PreviewBadge preview={active} />
      </PreviewDialog>

      <div className="mt-1 flex gap-1.5">
        {previews.map((preview, index) => (
          <button
            key={preview.label}
            type="button"
            aria-label={`Show ${preview.label}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => setActiveIndex(index)}
            className="group/bar flex h-6 flex-1 cursor-pointer items-center"
          >
            <span className="h-0.5 w-full overflow-hidden rounded-full bg-border transition-colors group-hover/bar:bg-faint group-aria-[current=true]/bar:bg-faint">
              {index === activeIndex && (
                <span
                  onAnimationEnd={() =>
                    setActiveIndex((index + 1) % previews.length)
                  }
                  className={cn(
                    "block h-full origin-left animate-countdown bg-foreground group-hover/slideshow:[animation-play-state:paused] motion-reduce:animate-none",
                    (isPaused || isOpen) && "[animation-play-state:paused]",
                  )}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-faint">
        <span>{active.label}</span>
        <button
          type="button"
          aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
          onClick={() => setIsPaused(!isPaused)}
          className="-mr-1.5 cursor-pointer p-1.5 transition-colors hover:text-foreground motion-reduce:hidden"
        >
          <ToggleIcon aria-hidden className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
