import { cn } from "cn";

export function ExternalLink({
  className,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={cn("prose-link", className)}
      {...props}
    />
  );
}
