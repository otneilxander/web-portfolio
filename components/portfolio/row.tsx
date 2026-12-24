type RowProps = {
  title: React.ReactNode;
  detail?: string;
  tag?: string;
  meta?: React.ReactNode;
};

export function Row({ title, detail, tag, meta }: RowProps) {
  return (
    <div className="flex min-h-8 items-center gap-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="shrink-0 text-foreground">{title}</span>
        {detail && <span className="truncate text-faint">{detail}</span>}
        {tag && <Tag>{tag}</Tag>}
      </div>
      {meta && (
        <span className="ml-auto shrink-0 text-faint tabular-nums">{meta}</span>
      )}
    </div>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="shrink-0 rounded-sm bg-secondary px-1.5 text-xs leading-[1.125rem]">
      {children}
    </span>
  );
}
