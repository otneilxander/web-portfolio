import { ExternalLink } from "@/components/portfolio/external-link";
import { Row } from "@/components/portfolio/row";
import { Section } from "@/components/portfolio/section";
import { StackList } from "@/components/portfolio/stack-list";
import {
  education,
  hostinginside,
  profile,
  screener,
  stack,
  tekmerion,
  tools,
  versatile,
} from "@/content/portfolio";

export default function Home() {
  return (
    <>
      <header>
        <h1 className="text-foreground">
          {profile.name}{" "}
          <span lang="zh-Hant" className="ml-1 text-faint">
            {profile.chineseName}
          </span>
        </h1>
        <p className="mt-2 text-pretty">
          I’m a software engineer based in {profile.location}, currently working
          at <span className="text-foreground">{hostinginside.company}</span>.
          You can see my code on{" "}
          <ExternalLink href={profile.github}>GitHub</ExternalLink>, find me on{" "}
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>, or{" "}
          <a href={`mailto:${profile.email}`} className="prose-link">
            send me an email
          </a>
          .
        </p>
      </header>

      <div className="mt-8 space-y-8">
        <Section title="Work">
          <Row title={hostinginside.company} />
          <Row
            title={
              <ExternalLink href={versatile.href}>
                {versatile.company}
              </ExternalLink>
            }
          />
        </Section>

        <Section title="Projects">
          <Row title={screener.title} />
          <Row
            title={
              <ExternalLink href={tekmerion.href}>
                {tekmerion.title}
              </ExternalLink>
            }
          />
        </Section>

        <Section title="Education">
          <Row title={education.school} meta={education.years} />
          <p className="text-faint">{education.degree}</p>
        </Section>

        <Section title="Stack">
          <StackList items={stack} />
        </Section>

        <Section title="Tools">
          <StackList items={tools} />
        </Section>
      </div>
    </>
  );
}
