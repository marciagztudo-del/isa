import { Link } from "@tanstack/react-router";
import { Play, Lock } from "lucide-react";
import type { MediaFilter, SiteContent } from "@/content/types";
import { scrollToPlans } from "./LockedPlaceholder";

type Props = Pick<SiteContent, "filters" | "lockedLabel" | "unlockCta" | "emptyLabel"> & { filter: MediaFilter };
const filterOrder: MediaFilter[] = ["todos", "fotos", "videos", "pagos"];
const counts: Record<MediaFilter, number> = { todos: 561, fotos: 181, videos: 380, pagos: 12 };

export function MediaGrid({ filters, filter, lockedLabel, unlockCta }: Props) {
  const total = counts[filter];
  return (
    <div>
      <nav aria-label="Filtrar mídias" className="flex flex-wrap justify-center gap-1 px-3 py-4 sm:gap-3">
        {filterOrder.map((key) => (
          <Link key={key} from="/" to="." search={(prev) => ({ ...prev, aba: "midias" as const, filtro: key })} resetScroll={false} replace aria-current={filter === key ? "true" : undefined} className={`rounded-full px-4 py-1.5 text-[0.95rem] transition-colors ${filter === key ? "bg-accent text-accent-foreground" : "text-foreground/80 hover:bg-muted"}`}>
            {filters[key]}
          </Link>
        ))}
      </nav>
      <ul className="grid grid-cols-3 gap-1 overflow-hidden rounded-b-[1.75rem]">
        {Array.from({ length: total }, (_, index) => {
          const photoSlot = Math.floor(((index + 1) * 181) / 561) > Math.floor((index * 181) / 561);
          const isVideo = filter === "videos" || (filter === "todos" && !photoSlot);
          const isVip = index % 3 === 2;
          return (
            <li key={`${filter}-${index}`} className="relative aspect-square">
              <button type="button" onClick={scrollToPlans} title={unlockCta} aria-label={`${lockedLabel}. ${unlockCta}`} className="relative block size-full overflow-hidden rounded-sm bg-[#eee7df] transition-opacity hover:opacity-90">
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="absolute aspect-square w-[115%] rounded-full border-[6px] border-white/20" aria-hidden />
                  <Lock className="relative size-10 text-slate-500" strokeWidth={1.6} aria-hidden />
                </span>
                {isVip && <span className="absolute left-2 top-2 rounded-md bg-orange-500 px-2 py-1 text-[10px] font-bold text-white">VIP</span>}
                {isVideo && <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-black/65 px-2 py-1 text-[10px] font-semibold text-white"><Play className="size-3 fill-current" /> Vídeo</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
