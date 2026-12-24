"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Preview } from "@/content/portfolio";
import { ExternalLink } from "./external-link";

type PreviewDialogProps = {
  preview: Preview;
  className?: string;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
};

const mediaClassName = "max-h-[75dvh] w-auto max-w-full rounded-md";

function PreviewMedia({ preview }: { preview: Preview }) {
  if (preview.kind === "video") {
    return (
      <video
        src={preview.src}
        poster={preview.image.src}
        width={preview.image.width}
        height={preview.image.height}
        aria-label={preview.alt}
        className={mediaClassName}
        controls
        autoPlay
        muted
        playsInline
      />
    );
  }

  return (
    <Image
      src={preview.image}
      alt={preview.alt}
      sizes="(min-width: 64rem) 60rem, 100vw"
      className={mediaClassName}
    />
  );
}

export function PreviewDialog({
  preview,
  className,
  onOpenChange,
  children,
}: PreviewDialogProps) {
  return (
    <Dialog onOpenChange={(open) => onOpenChange?.(open)}>
      <DialogTrigger className={className}>{children}</DialogTrigger>
      <DialogContent className="inset-x-0 mx-auto w-fit translate-x-0 sm:max-w-[min(60rem,calc(100%-2rem))]">
        <DialogTitle className="pr-10 text-sm leading-5 font-normal">
          {preview.label}
        </DialogTitle>
        <PreviewMedia preview={preview} />
        {preview.kind === "pdf" && (
          <ExternalLink href={preview.src} className="justify-self-start">
            Open all {preview.pages} pages
          </ExternalLink>
        )}
      </DialogContent>
    </Dialog>
  );
}
