type SectionProps = { title: string; children: React.ReactNode };

export function Section({ title, children }: SectionProps) {
  return (
    <section>
      <h2 className="flex min-h-8 items-center">{title}</h2>
      {children}
    </section>
  );
}
