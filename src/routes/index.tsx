import { createFileRoute } from "@tanstack/react-router";

import { ContentTabs } from "@/components/profile/ContentTabs";
import { MediaGrid } from "@/components/profile/MediaGrid";
import { PostFeed } from "@/components/profile/PostFeed";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SubscriptionPlans } from "@/components/profile/SubscriptionPlans";
import { site } from "@/content/site";
import type { ContentTab, MediaFilter } from "@/content/types";

const tabs: ContentTab[] = ["postagens", "midias"];
const filters: MediaFilter[] = ["todos", "fotos", "videos", "pagos"];

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { aba?: ContentTab; filtro?: MediaFilter } => {
    const aba = tabs.find((value) => value === search["aba"]);
    const filtro = filters.find((value) => value === search["filtro"]);
    return { ...(aba ? { aba } : {}), ...(filtro ? { filtro } : {}) };
  },
  head: () => ({
    meta: [
      { title: site.seo.title },
      { name: "description", content: site.seo.description },
      { property: "og:title", content: site.seo.title },
      { property: "og:description", content: site.seo.description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { aba = "midias", filtro = "todos" } = Route.useSearch();

  return (
    <div className="min-h-screen bg-background px-3 py-4 sm:py-8">
      <main className="mx-auto flex max-w-[45rem] flex-col gap-4">
        <div className="rounded-[1.75rem] border border-border bg-card shadow-card">
          <ProfileHeader profile={site.profile} stats={site.stats} socials={site.socials} />
          <SubscriptionPlans
            subscriptions={site.subscriptions}
            promotions={site.promotions}
            checkoutNotice={site.checkoutNotice}
          />
        </div>

        <ContentTabs tabs={site.tabs} active={aba} />

        <div className="rounded-[1.75rem] border border-border bg-card shadow-card">
          {aba === "midias" ? (
            <MediaGrid
              media={site.media}
              filters={site.filters}
              filter={filtro}
              lockedLabel={site.lockedLabel}
              unlockCta={site.unlockCta}
              emptyLabel={site.emptyLabel}
            />
          ) : (
            <PostFeed
              posts={site.posts}
              profile={site.profile}
              lockedLabel={site.lockedLabel}
              unlockCta={site.unlockCta}
              emptyLabel={site.emptyLabel}
            />
          )}
        </div>
      </main>

      <footer className="mx-auto mt-8 max-w-[45rem] pb-4 text-center text-xs text-muted-foreground">
        {site.footer.text}
      </footer>
    </div>
  );
}
