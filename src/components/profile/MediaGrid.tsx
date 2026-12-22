import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { MediaFilter, MediaItem, SiteContent } from "@/content/types";
import { filterMedia } from "@/content/media-filter";
import { LockedPlaceholder, scrollToPlans } from "./LockedPlaceholder";

type Props = Pick<SiteContent, "media" | "filters" | "lockedLabel" | "unlockCta" | "emptyLabel"> & { filter: MediaFilter };
type OpenMedia = { kind: "foto"; src: string; alt: string } | { kind: "video"; src: string };
const filterOrder: MediaFilter[] = ["todos", "fotos", "videos", "pagos"];

export function MediaGrid({ media, filters, filter, lockedLabel, unlockCta, emptyLabel }: Props) {
  const [open, setOpen] = useState<OpenMedia | null>(null);
  const items = filterMedia(media, filter);

  return (
    <div>
      <nav aria-label="Filtrar mídias" className="flex flex-wrap justify-center gap-1 px-3 py-4 sm:gap-3">
        {filterOrder.map((key) => (
          <Link key={key} from="/" to="." search={(prev) => ({ ...prev, aba: "midias" as const, filtro: key })} resetScroll={false} replace aria-current={filter === key ? "true" : undefined} className={`rounded-full px-4 py-1.5 text-[0.95rem] transition-colors ${filter === key ? "bg-accent text-accent-foreground" : "text-foreground/80 hover:bg-muted"}`}>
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
              <MediaTile item={item} lockedLabel={lockedLabel} unlockCta={unlockCta} onOpen={setOpen} />
            </li>
          ))}
        </ul>
      )}
      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="overflow-hidden rounded-3xl border-0 p-0 sm:max-w-xl">
          <DialogTitle className="sr-only">{open?.kind === "foto" ? open.alt : "Vídeo"}</DialogTitle>
          {open?.kind === "foto" && <img src={open.src} alt={open.alt} className="w-full" />}
          {open?.kind === "video" && <video key={open.src} src={open.src} controls autoPlay playsInline preload="auto" className="w-full" />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function MediaTile({ item, lockedLabel, unlockCta, onOpen }: { item: MediaItem; lockedLabel: string; unlockCta: string; onOpen: (m: OpenMedia) => void }) {
  const badge = item.kind === "video" && (
    <span className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-foreground/70 text-background">
      <Play className="size-3.5 fill-current" aria-hidden />
      <span className="sr-only">Vídeo</span>
    </span>
  );

  if (item.access === "livre" && item.kind === "foto" && item.image) {
    return (
      <button type="button" onClick={() => onOpen({ kind: "foto", src: item.image!.src, alt: item.image!.alt })} className="group block size-full overflow-hidden" aria-label={`Ampliar: ${item.image.alt}`}>
        <img src={item.image.src} alt={item.image.alt} loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-105" />
      </button>
    );
  }

  if (item.access === "livre" && item.kind === "video" && item.video) {
    return (
      <button type="button" onClick={() => onOpen({ kind: "video", src: item.video! })} className="group block size-full overflow-hidden bg-black" aria-label="Reproduzir vídeo">
        <video src={item.video} muted autoPlay loop playsInline preload="auto" className="size-full object-cover" />
        {badge}
      </button>
    );
  }

  return (
    <button type="button" onClick={scrollToPlans} title={unlockCta} aria-label={`${lockedLabel}. ${unlockCta}`} className="block size-full transition-opacity hover:opacity-80">
      <LockedPlaceholder label={lockedLabel} />
      {badge}
    </button>
  );
}