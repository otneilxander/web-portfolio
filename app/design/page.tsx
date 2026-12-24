import type { Metadata } from "next";
import { Disclosure } from "@/components/portfolio/disclosure";
import { ExternalLink } from "@/components/portfolio/external-link";
import { Row } from "@/components/portfolio/row";
import { Section } from "@/components/portfolio/section";
import { Tree, TreeItem } from "@/components/portfolio/tree";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false },
};

const colors = [
  { name: "background", role: "The page", swatch: "bg-background" },
  { name: "popover", role: "Dialogs", swatch: "bg-popover" },
  { name: "secondary", role: "Tags, active tab", swatch: "bg-secondary" },
  { name: "border", role: "Tree lines, edges", swatch: "bg-border" },
  { name: "faint", role: "Dates, roles, captions", swatch: "bg-faint" },
  {
    name: "muted-foreground",
    role: "Body text, section titles",
    swatch: "bg-muted-foreground",
  },
  { name: "foreground", role: "Names, links", swatch: "bg-foreground" },
];

export default function DesignPage() {
  return (
    <>
      <h1 className="text-foreground">Design system</h1>
      <p className="mt-2 text-pretty">
        One column, one type size and one grey ramp. Hierarchy comes from
        brightness and indentation.
      </p>

      <div className="mt-8 space-y-8">
        <Section title="Color">
          {colors.map(({ name, role, swatch }) => (
            <Row
              key={name}
              title={
                <span className="flex items-center gap-2.5">
                  <span
                    className={`size-4 rounded-sm ring-1 ring-border ${swatch}`}
                  />
                  {name}
                </span>
              }
              meta={role}
            />
          ))}
        </Section>

        <Section title="Type">
          <p className="text-foreground">Inter 14px, foreground</p>
          <p>Inter 14px, muted-foreground</p>
          <p className="text-faint">Inter 14px, faint</p>
          <p className="text-xs">Inter 12px, tags only</p>
        </Section>

        <Section title="Row">
          <Row title="Title" detail="Detail" tag="Tag" meta="Meta" />
          <Row title="Title" meta="Meta" />
        </Section>

        <Section title="Dropdown">
          <Disclosure title="Title" detail="Detail" meta="Meta">
            <Tree>
              <TreeItem>Content</TreeItem>
              <TreeItem>Content</TreeItem>
            </Tree>
          </Disclosure>
        </Section>

        <Section title="Link">
          <p>
            Text with{" "}
            <ExternalLink href="https://github.com/otneilxander">
              a link
            </ExternalLink>{" "}
            inside it.
          </p>
        </Section>

        <Section title="Button">
          <div className="flex flex-wrap gap-2 pt-1">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </Section>
      </div>
    </>
  );
}
