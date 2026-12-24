import type { Metadata } from "next";
import { Disclosure } from "@/components/portfolio/disclosure";
import { ExternalLink } from "@/components/portfolio/external-link";
import { StackList } from "@/components/portfolio/stack-list";
import { hostinginside, versatile } from "@/content/portfolio";

export const metadata: Metadata = { title: "Work" };

function Story({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-3 text-pretty">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

export default function WorkPage() {
  return (
    <>
      <h1>Work</h1>
      <div className="mt-2">
        <Disclosure
          title={hostinginside.company}
          detail={hostinginside.title}
          tag="Current"
        >
          <Story paragraphs={hostinginside.story} />
          <div className="mt-3">
            <StackList items={hostinginside.stack} />
          </div>
        </Disclosure>
        <Disclosure
          title={versatile.company}
          detail={versatile.title}
          meta="Previous"
        >
          <Story paragraphs={versatile.story} />
          <div className="mt-3">
            <StackList items={versatile.stack} />
          </div>
          <p className="mt-3">
            <ExternalLink href={versatile.href}>
              {versatile.hostname}
            </ExternalLink>
          </p>
        </Disclosure>
      </div>
    </>
  );
}
