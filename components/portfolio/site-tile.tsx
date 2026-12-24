import { ArrowUpRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { TileBadge } from "./tile-badge";

type SiteTileProps = {
  href: string;
  hostname: string;
  image: StaticImageData;
  alt: string;
  sizes: string;
};

export function SiteTile({ href, hostname, image, alt, sizes }: SiteTileProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/tile block"
    >
      <span className="relative block">
        <Image
          src={image}
          alt={alt}
          sizes={sizes}
          className="w-full rounded-md ring-1 ring-border transition-shadow group-hover/tile:ring-faint"
        />
        <TileBadge icon={ArrowUpRight}>Visit site</TileBadge>
      </span>
      <span className="mt-1.5 block text-faint transition-colors group-hover/tile:text-foreground">
        {hostname}
      </span>
    </a>
  );
}
