import { useState } from "react";
import { BadgeCheck, Clapperboard, Heart, Image as ImageIcon, Lock } from "lucide-react";

import type { SiteContent, StatIcon } from "@/content/types";
import { SocialIcon } from "./SocialIcon";

const statIcons: Record<StatIcon, typeof Lock> = {
  fotos: ImageIcon,
  videos: Clapperboard,
  pagos: Lock,
  curtidas: Heart,
};

type Props = Pick<SiteContent, "profile" | "stats" | "socials">;

export function ProfileHeader({ profile, stats, socials }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <header>
      <div className="h-36 overflow-hidden rounded-t-[1.75rem] bg-muted sm:h-52">
        <img
          src={profile.cover.src}
          alt={profile.cover.alt}
          fetchPriority="high"
          className="size-full object-cover"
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
                  <Icon className="size-4" aria-hidden />
                  <span>{stat.value}</span>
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

        {socials.length > 0 && (
          <ul className="mt-4 flex gap-3">
            {socials.map((social) => (
              <li key={social.network}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <SocialIcon network={social.network} className="size-[1.15rem]" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
