import type { LucideIcon } from "lucide-react";

type TileBadgeProps = { icon: LucideIcon; children: React.ReactNode };

export function TileBadge({ icon: Icon, children }: TileBadgeProps) {
  return (
    <span className="absolute right-1.5 bottom-1.5 flex items-center gap-1 rounded-sm bg-secondary px-1.5 py-0.5 text-xs text-foreground ring-1 ring-border transition-colors group-hover/tile:bg-foreground group-hover/tile:text-background">
      <Icon aria-hidden className="size-3" />
      {children}
    </span>
  );
}
