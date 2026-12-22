import type { SiteContent } from "@/content/types";
import { LockedPlaceholder, scrollToPlans } from "./LockedPlaceholder";

type Props = Pick<SiteContent, "posts" | "profile" | "lockedLabel" | "unlockCta" | "emptyLabel">;

export function PostFeed({ posts, profile, lockedLabel, unlockCta, emptyLabel }: Props) {
  if (posts.length === 0) {
    return <p className="px-6 py-10 text-center text-sm text-muted-foreground">{emptyLabel}</p>;
  }

  return (
    <ul className="divide-y divide-border">
      {posts.map((post) => (
        <li key={post.id} className="px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={profile.avatar.src}
              alt=""
              loading="lazy"
              className="size-10 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{profile.name}</p>
              <p className="text-xs text-muted-foreground">{post.date}</p>
            </div>
          </div>
          <p className="mt-3 text-[0.95rem] leading-snug">{post.text}</p>

          {post.locked ? (
            <div className="mt-3 overflow-hidden rounded-2xl">
              <div className="aspect-[16/9]">
                <LockedPlaceholder label={lockedLabel} />
              </div>
              <button
                type="button"
                onClick={scrollToPlans}
                className="w-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground hover:bg-accent/70"
              >
                {unlockCta}
              </button>
            </div>
          ) : (
            post.image && (
              <img
                src={post.image.src}
                alt={post.image.alt}
                loading="lazy"
                className="mt-3 aspect-[4/3] w-full rounded-2xl object-cover"
              />
            )
          )}
        </li>
      ))}
    </ul>
  );
}
