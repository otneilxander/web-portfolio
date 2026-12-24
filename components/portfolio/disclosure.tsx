import { ChevronDown } from "lucide-react";
import { Row } from "./row";

type DisclosureProps = React.ComponentProps<typeof Row> & {
  children: React.ReactNode;
};

export function Disclosure({ children, ...row }: DisclosureProps) {
  return (
    <details className="group disclosure">
      <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <Row {...row} />
        </div>
        <ChevronDown
          aria-hidden
          className="size-3.5 shrink-0 text-faint transition-[rotate,color] duration-200 group-open:rotate-180 group-hover:text-foreground motion-reduce:transition-none"
        />
      </summary>
      <div className="pt-1 pb-6">{children}</div>
    </details>
  );
}
