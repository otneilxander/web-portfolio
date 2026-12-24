import { profile } from "@/content/portfolio";
import { DailyVerse } from "./daily-verse";
import { LocalTime } from "./local-time";

export function SiteFooter() {
  return (
    <footer className="mt-20 space-y-8 text-faint">
      <LocalTime timeZone={profile.timeZone} location={profile.location} />
      <DailyVerse />
    </footer>
  );
}
