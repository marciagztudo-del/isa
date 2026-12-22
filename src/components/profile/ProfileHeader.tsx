import { useState } from "react";
import { BadgeCheck, Clapperboard, Heart, Image as ImageIcon, Lock } from "lucide-react";

import type { SiteContent, StatIcon } from "@/content/types";

const statIcons: Record<StatIcon, typeof Lock> = {
  fotos: ImageIcon,
  videos: Clapperboard,
  pagos: Lock,
  curtidas: Heart,
};

type Props = Pick<SiteContent, "profile" | "stats">;

export function ProfileHeader({ profile, stats }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <header>
      <div className="relative h-36 overflow-hidden rounded-t-[1.75rem] bg-muted sm:h-52">
        <img
          src={profile.cover.src}
          alt={profile.cover.alt}
          fetchPriority="high"
          className="size-full object-cover"
        />
        <img
          src="/images/Captura%20de%20tela%202026-12-22%20184512.png"
          alt="Imagem decorativa da Isa"
          className="absolute right-3 top-3 z-10 h-auto w-14 max-w-[18%] object-contain drop-shadow-md sm:right-4 sm:top-4 sm:w-16"
        />
      </div>

      <div className="px-4 sm:px-6">
        <div className="flex items-end justify-between gap-3">
          <img
            src={profile.avatar.src}
            alt={profile.avatar.alt}
            className="-mt-12 size-24 shrink-0 rounded-full object-cover ring-4 ring-card sm:-mt-14 sm:size-28"
          />
          <ul className="flex min-w-0 flex-wrap justify-end gap-x-4 gap-y-1 pb-1 text-sm text-foreground/80">
            {stats.map((stat) => {
              const Icon = statIcons[stat.icon];
              return (
                <li key={stat.icon} className="flex items-center gap-1.5" title={stat.label}>
                  {stat.icon === "curtidas" ? (
                    <button type="button" onClick={() => setLiked((value) => !value)} aria-pressed={liked} aria-label={liked ? "Remover curtida" : "Curtir perfil"} className="flex items-center gap-1.5 rounded-md transition-colors hover:text-rose-500">
                      <Icon className={`size-4 ${liked ? "fill-rose-500 text-rose-500" : ""}`} aria-hidden />
                      <span>{stat.value}</span>
                    </button>
                  ) : (
                    <>
                      <Icon className="size-4" aria-hidden />
                      <span>{stat.value}</span>
                    </>
                  )}
                  <span className="sr-only">{stat.label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-3">
          <h1 className="flex items-center gap-1.5 text-xl font-semibold tracking-tight">
            <span className="truncate">{profile.name}</span>
            {profile.verified && (
              <BadgeCheck className="size-5 shrink-0 text-verified" aria-label="Perfil verificado" />
            )}
          </h1>
          <p className="text-sm text-muted-foreground">{profile.handle}</p>
        </div>

        <p className={`mt-2 text-[0.95rem] leading-snug ${expanded ? "" : "line-clamp-2"}`}>
          {profile.bio}
        </p>
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-1.5 text-sm font-medium text-accent-foreground hover:underline"
        >
          {expanded ? profile.readLessLabel : profile.readMoreLabel}
        </button>

      </div>
    </header>
  );
}
