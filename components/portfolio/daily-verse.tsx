"use client";

import { useSyncExternalStore } from "react";
import { getVerse, subscribeToVerse } from "@/lib/verse";

export function DailyVerse() {
  const verse = useSyncExternalStore(subscribeToVerse, getVerse, () => null);

  if (!verse) return null;

  return (
    <figure>
      <blockquote className="text-pretty">{verse.text}</blockquote>
      <figcaption className="text-muted-foreground">
        {verse.reference}
      </figcaption>
    </figure>
  );
}
