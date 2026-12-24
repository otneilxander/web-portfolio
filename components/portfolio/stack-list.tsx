import Image from "next/image";

type StackListProps = { items: { name: string; logo: string }[] };

export function StackList({ items }: StackListProps) {
  return (
    <ul className="flex flex-wrap gap-x-5">
      {items.map(({ name, logo }) => (
        <li
          key={name}
          className="flex min-h-8 items-center gap-2 text-foreground"
        >
          <Image
            src={logo}
            alt=""
            width={16}
            height={16}
            className="size-4 object-contain grayscale"
            unoptimized
          />
          {name}
        </li>
      ))}
    </ul>
  );
}
