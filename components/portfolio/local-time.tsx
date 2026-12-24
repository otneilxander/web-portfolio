"use client";

import { useSyncExternalStore } from "react";

type LocalTimeProps = { timeZone: string; location: string };

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

function formatTime(timeZone: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  })
    .format(new Date())
    .replace(/\s/g, "")
    .toLowerCase();
}

export function LocalTime({ timeZone, location }: LocalTimeProps) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatTime(timeZone),
    () => null,
  );

  return (
    <p className="tabular-nums">
      {time ? `${time} in ${location}` : `In ${location}`}
    </p>
  );
}
