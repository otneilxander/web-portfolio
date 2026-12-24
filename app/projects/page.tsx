import type { Metadata } from "next";
import { Disclosure } from "@/components/portfolio/disclosure";
import { PreviewSlideshow } from "@/components/portfolio/preview-slideshow";
import { SiteTile } from "@/components/portfolio/site-tile";
import { screener, tekmerion } from "@/content/portfolio";

export const metadata: Metadata = { title: "Projects" };

const fullWidth = "(min-width: 40rem) 35rem, 100vw";

export default function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>
      <div className="mt-2">
        <Disclosure title={screener.title} detail={screener.tagline}>
          <p className="mb-4 text-pretty">{screener.summary}</p>
          <PreviewSlideshow previews={screener.previews} sizes={fullWidth} />
        </Disclosure>
        <Disclosure title={tekmerion.title} detail={tekmerion.tagline}>
          <p className="text-pretty">{tekmerion.summary}</p>
          <div className="mt-4 space-y-8">
            <SiteTile
              href={tekmerion.href}
              hostname={tekmerion.hostname}
              image={tekmerion.image}
              alt={tekmerion.alt}
              sizes={fullWidth}
            />
            {tekmerion.story.map(({ title, paragraphs }) => (
              <section key={title} className="space-y-3 text-pretty">
                <h2 className="text-foreground">{title}</h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </Disclosure>
      </div>
    </>
  );
}
