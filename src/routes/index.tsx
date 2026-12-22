import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";

import { ContentTabs } from "@/components/profile/ContentTabs";
import { MediaGrid } from "@/components/profile/MediaGrid";
import { PostFeed } from "@/components/profile/PostFeed";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SubscriptionPlans } from "@/components/profile/SubscriptionPlans";
import { site } from "@/content/site";
import type { ContentTab, MediaFilter } from "@/content/types";

const tabs: ContentTab[] = ["postagens", "midias"];
const filters: MediaFilter[] = ["todos", "fotos", "videos", "pagos"];

const faqs = [
  { question: "É sigiloso? Como aparece na fatura?", answer: "Antes de concluir qualquer pagamento, confira as informações exibidas pelo próprio meio de pagamento. No momento, o checkout deste site ainda está em preparação." },
  { question: "Quando tenho acesso depois do pagamento?", answer: "A liberação automática ainda não está ativa neste site. Os botões de assinatura informam que o pagamento está em preparação." },
  { question: "A assinatura tem renovação automática?", answer: "Não há renovação automática configurada no site neste momento. Confira sempre as condições apresentadas pelo meio de pagamento antes de contratar." },
  { question: "Como funciona cancelamento ou reembolso?", answer: "As condições de cancelamento e reembolso ainda não foram publicadas. Elas deverão ser apresentadas claramente antes de qualquer contratação." },
];

function FrequentlyAskedQuestions() {
  const [openItems, setOpenItems] = useState<number[]>([0, 1, 2, 3]);
  return (
    <section className="rounded-[1.75rem] border border-border bg-card px-4 py-7 shadow-card sm:px-6">
      <h2 className="mb-6 text-center text-2xl font-semibold tracking-tight text-primary">Perguntas Frequentes</h2>
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openItems.includes(index);
          return (
            <article key={faq.question} className="rounded-2xl border border-border bg-card px-4 py-4 sm:px-5">
              <button type="button" aria-expanded={isOpen} onClick={() => setOpenItems((items) => isOpen ? items.filter((item) => item !== index) : [...items, index])} className="flex w-full items-center justify-between gap-4 text-left text-base font-bold text-foreground">
                <span>{faq.question}</span>
                {isOpen ? <Minus className="size-5 shrink-0 text-primary" aria-hidden /> : <Plus className="size-5 shrink-0 text-primary" aria-hidden /> }
              </button>
              {isOpen && <p className="mt-4 pr-2 text-sm leading-7 text-muted-foreground sm:text-base">{faq.answer}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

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
          <ProfileHeader profile={site.profile} stats={site.stats} />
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

        {aba === "postagens" && <FrequentlyAskedQuestions />}
      </main>

      <footer className="mx-auto mt-8 max-w-[45rem] pb-4 text-center text-xs text-muted-foreground">
        {site.footer.text}
      </footer>
    </div>
  );
}
