import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { ImageContent, MediaFilter, MediaItem, SiteContent } from "@/content/types";
import { filterMedia } from "@/content/media-filter";
import { LockedPlaceholder, scrollToPlans } from "./LockedPlaceholder";

type Props = Pick<SiteContent, "media" | "filters" | "lockedLabel" | "unlockCta" | "emptyLabel"> & {
  filter: MediaFilter;
};

const filterOrder: MediaFilter[] = ["todos", "fotos", "videos", "pagos"];

export function MediaGrid({ media, filters, filter, lockedLabel, unlockCta, emptyLabel }: Props) {
  const [open, setOpen] = useState<ImageContent | null>(null);
  const items = filterMedia(media, filter);

  return (
    <div>
      <nav aria-label="Filtrar mídias" className="flex flex-wrap justify-center gap-1 px-3 py-4 sm:gap-3">
        {filterOrder.map((key) => (
          <Link
            key={key}
            from="/"
            to="."
            search={(prev) => ({ ...prev, aba: "midias" as const, filtro: key })}
            resetScroll={false}
            replace
            aria-current={filter === key ? "true" : undefined}
            className={`rounded-full px-4 py-1.5 text-[0.95rem] transition-colors ${
              filter === key
                ? "bg-accent text-accent-foreground"
                : "text-foreground/80 hover:bg-muted"
            }`}
          >
            {filters[key]}
          </Link>
        ))}
      </nav>

      {items.length === 0 ? (
        <p className="px-6 pb-10 pt-4 text-center text-sm text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul className="grid grid-cols-3 gap-1 overflow-hidden rounded-b-[1.75rem]">
          {items.map((item) => (
            <li key={item.id} className="relative aspect-square">
              <MediaTile
                item={item}
                lockedLabel={lockedLabel}
                unlockCta={unlockCta}
                onOpen={setOpen}
              />
            </li>
          ))}
        </ul>
      )}

      <Dialog open={open !== null} onOpenChange={(value) => !value && setOpen(null)}>
        <DialogContent className="overflow-hidden rounded-3xl border-0 p-0 sm:max-w-xl">
          <DialogTitle className="sr-only">{open?.alt ?? ""}</DialogTitle>
          {open && <img src={open.src} alt={open.alt} className="w-full" />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function MediaTile({
  item,
  lockedLabel,
  unlockCta,
  onOpen,
}: {
  item: MediaItem;
  lockedLabel: string;
  unlockCta: string;
  onOpen: (image: ImageContent) => void;
}) {
  const badge = item.kind === "video" && (
    <span className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-foreground/70 text-background">
      <Play className="size-3.5 fill-current" aria-hidden />
      <span className="sr-only">Vídeo</span>
    </span>
  );

  if (item.access === "livre" && item.image) {
    const image = item.image;
    return (
      <button
        type="button"
        onClick={() => onOpen(image)}
        className="group block size-full overflow-hidden"
        aria-label={`Ampliar: ${image.alt}`}
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {badge}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={scrollToPlans}
      title={unlockCta}
      aria-label={`${lockedLabel}. ${unlockCta}`}
      className="block size-full transition-opacity hover:opacity-80"
    >
      <LockedPlaceholder label={lockedLabel} />
      {badge}
    </button>
  );
}
