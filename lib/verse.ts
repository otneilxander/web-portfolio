import { cacheLife } from "next/cache";

type Verse = { text: string; reference: string };

type VerseResponse = {
  bookname: string;
  chapter: string;
  verse: string;
  text: string;
}[];

export async function getVerseOfTheDay(): Promise<Verse | null> {
  "use cache";

  try {
    const response = await fetch(
      "https://labs.bible.org/api/?passage=votd&type=json",
      { cache: "no-store", signal: AbortSignal.timeout(20000) },
    );
    const [first]: VerseResponse = await response.json();
    const verse = {
      text: first.text.replace(/<[^>]+>/g, "").replace(/[\s,;]+$/, ""),
      reference: `${first.bookname} ${first.chapter}:${first.verse}`,
    };
    cacheLife("hours");
    return verse;
  } catch {
    cacheLife("minutes");
    return null;
  }
}
