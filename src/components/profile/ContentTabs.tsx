import { Link } from "@tanstack/react-router";
import { Clapperboard, Smartphone } from "lucide-react";

import type { ContentTab, SiteContent } from "@/content/types";

type Props = { tabs: SiteContent["tabs"]; active: ContentTab };

export function ContentTabs({ tabs, active }: Props) {
  const items = [
    { key: "postagens" as const, icon: Smartphone, ...tabs.posts },
    { key: "midias" as const, icon: Clapperboard, ...tabs.media },
  ];

  return (
    <nav
      aria-label="Tipo de conteúdo"
      className="grid grid-cols-2 overflow-hidden rounded-[1.25rem] border border-border bg-card shadow-card"
    >
      {items.map(({ key, icon: Icon, label, count }) => (
        <Link
          key={key}
          from="/"
          to="."
          search={(prev) => ({ ...prev, aba: key })}
          resetScroll={false}
          replace
          aria-current={active === key ? "page" : undefined}
          className={`flex items-center justify-center gap-2 border-b-2 px-3 py-3.5 font-medium transition-colors ${
            active === key ? "border-primary" : "border-transparent hover:bg-muted"
          }`}
        >
          <Icon className="size-5 shrink-0" strokeWidth={1.7} aria-hidden />
          <span className="truncate">
            {count} {label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
