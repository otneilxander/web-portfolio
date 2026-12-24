type Verse = { text: string; reference: string };

type VerseResponse = {
  bookname: string;
  chapter: string;
  verse: string;
  text: string;
}[];

let verse: Verse | null = null;
let request: Promise<void> | null = null;
const listeners = new Set<() => void>();

async function loadVerse() {
  try {
    const response = await fetch(
      "https://labs.bible.org/api/?passage=votd&type=json",
      { signal: AbortSignal.timeout(20000) },
    );
    const [first]: VerseResponse = await response.json();
    verse = {
      text: first.text.replace(/<[^>]+>/g, "").replace(/[\s,;]+$/, ""),
      reference: `${first.bookname} ${first.chapter}:${first.verse}`,
    };
    listeners.forEach((listener) => listener());
  } catch {
    request = null;
  }
}

export function subscribeToVerse(listener: () => void) {
  listeners.add(listener);
  request ??= loadVerse();
  return () => {
    listeners.delete(listener);
  };
}

export function getVerse() {
  return verse;
}
