import { profile } from "@/content/portfolio";
import { DailyVerse } from "./daily-verse";
import { LocalTime } from "./local-time";

export function SiteFooter() {
  return (
    <footer className="mt-20 text-faint">
      <div className="min-h-24">
        <DailyVerse />
      </div>
      <div className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t pt-4 text-xs">
        <p>© 2026 {profile.name}. All rights reserved.</p>
        <LocalTime timeZone={profile.timeZone} location={profile.location} />
      </div>
    </footer>
  );
}
