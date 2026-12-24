"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "main" },
  { href: "/projects", label: "projects" },
  { href: "/work", label: "work" },
];

export function SiteNav() {
  const pathname = usePathname();
  const activeIndex = links.findIndex(({ href }) => href === pathname);

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-6 z-40 mx-auto w-fit rounded-full rim-light p-0.5 shadow-[0_8px_24px_#000000a6]"
    >
      <div className="relative grid grid-cols-3">
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-0 left-0 w-1/3 rounded-full bg-secondary transition-transform duration-300 ease-out motion-reduce:transition-none",
            activeIndex === 1 && "translate-x-full",
            activeIndex === 2 && "translate-x-[200%]",
            activeIndex === -1 && "hidden",
          )}
        />
        {links.map(({ href, label }, index) => (
          <Link
            key={href}
            href={href}
            aria-current={index === activeIndex ? "page" : undefined}
            className="relative flex h-8 items-center justify-center rounded-full px-4 transition-colors hover:text-foreground focus-visible:rounded-full aria-[current=page]:text-foreground"
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
