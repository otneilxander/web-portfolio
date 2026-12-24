export function Tree({ children }: { children: React.ReactNode }) {
  return <ul>{children}</ul>;
}

export function TreeItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative py-1 pl-6 text-pretty before:absolute before:top-0 before:left-[9px] before:h-full before:w-px before:bg-border after:absolute after:top-4 after:left-[9px] after:h-px after:w-2 after:bg-border last:before:h-4">
      {children}
    </li>
  );
}
