import { profile } from "@/content/portfolio";
import { getVerseOfTheDay } from "@/lib/verse";
import { LocalTime } from "./local-time";

export async function SiteFooter() {
  const verse = await getVerseOfTheDay();

  return (
    <footer className="mt-20 space-y-8 text-faint">
      {verse && (
        <figure>
          <blockquote className="text-pretty">{verse.text}</blockquote>
          <figcaption className="text-muted-foreground">
            {verse.reference}
          </figcaption>
        </figure>
      )}
      <LocalTime timeZone={profile.timeZone} location={profile.location} />
    </footer>
  );
}
