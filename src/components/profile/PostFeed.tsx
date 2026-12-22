import type { KeyboardEvent } from "react";
import type { SiteContent } from "@/content/types";
import { Lock } from "lucide-react";

type Props = Pick<SiteContent, "posts" | "profile" | "lockedLabel" | "unlockCta" | "emptyLabel"> & {
  onUnlock: () => void;
};

export function PostFeed({ posts, profile, lockedLabel, unlockCta, emptyLabel, onUnlock }: Props) {
  if (posts.length === 0) {
    return <p className="px-6 py-10 text-center text-sm text-muted-foreground">{emptyLabel}</p>;
  }

  const orderedPosts = [...posts].sort((a, b) => Number(b.video === "/images/upload.mp4") - Number(a.video === "/images/upload.mp4"));
  const handleMediaKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onUnlock();
    }
  };

  return (
    <ul className="divide-y divide-border">
      {orderedPosts.map((post) => (
        <li key={post.id} className="px-0 py-0">
          <div className="flex items-center gap-3 px-4 py-4 sm:px-6">
            <img src={profile.avatar.src} alt="" loading="lazy" className="size-10 shrink-0 rounded-full object-cover" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{profile.name}</p>
              <p className="text-xs text-muted-foreground">{post.date}</p>
            </div>
          </div>
          {(post.image || post.video) && (
            <div
              role="button"
              tabIndex={0}
              aria-label={`${lockedLabel}. ${unlockCta}`}
              onClick={onUnlock}
              onKeyDown={handleMediaKeyDown}
              className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-muted"
            >
              {post.video ? (
                <video src={post.video} muted autoPlay loop playsInline preload="metadata" className="size-full scale-105 object-cover blur-[3px]" />
              ) : (
                <img src={post.image!.src} alt={post.image!.alt} loading="lazy" className="size-full scale-105 object-cover blur-[3px]" />
              )}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black/25 p-5">
                <Lock className="size-14 text-white drop-shadow" strokeWidth={2.2} aria-hidden />
                <span className="rounded-full bg-accent px-7 py-3 text-sm font-bold text-accent-foreground shadow-lg">
                  🔒 Desbloquear Conteúdo
                </span>
                <span className="sr-only">{lockedLabel}</span>
              </div>
              {post.video && <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">▶ Vídeo</span>}
            </div>
          )}
          <p className="px-4 py-4 text-[0.95rem] leading-relaxed text-foreground/90 sm:px-6">{post.text}</p>
          <div className="border-t border-border px-4 py-3 sm:px-6">
            <button type="button" onClick={onUnlock} className="text-sm font-medium text-accent-foreground hover:underline">{unlockCta}</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
