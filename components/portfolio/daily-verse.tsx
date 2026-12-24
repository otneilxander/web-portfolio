"use client";

import { useSyncExternalStore } from "react";
import { getVerse, subscribeToVerse } from "@/lib/verse";

export function DailyVerse() {
  const verse = useSyncExternalStore(subscribeToVerse, getVerse, () => null);

  if (!verse) return null;

  return (
    <figure className="animate-in duration-700 fade-in motion-reduce:animate-none">
      <blockquote className="text-pretty text-muted-foreground">
        “{verse.text}”
      </blockquote>
      <figcaption className="mt-1">{verse.reference}</figcaption>
    </figure>
  );
}
