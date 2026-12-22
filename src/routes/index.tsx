import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";

import { ContentTabs } from "@/components/profile/ContentTabs";
import { MediaGrid } from "@/components/profile/MediaGrid";
import { PaymentCheckout } from "@/components/profile/PaymentCheckout";
import { PostFeed } from "@/components/profile/PostFeed";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SubscriptionPlans } from "@/components/profile/SubscriptionPlans";
import { site } from "@/content/site";
import type { ContentTab, MediaFilter, Plan } from "@/content/types";

const tabs: ContentTab[] = ["postagens", "midias"];
const filters: MediaFilter[] = ["todos", "fotos", "videos", "pagos"];

const faqs = [
  { question: "É sigiloso? Como aparece na fatura?", answer: "O pagamento é feito por PIX pela SmokePay. Confira os dados exibidos pelo aplicativo do seu banco antes de confirmar." },
  { question: "Quando tenho acesso depois do pagamento?", answer: "Assim que a SmokePay confirmar o pagamento, o link de acesso ao Telegram será liberado nesta página." },
  { question: "A assinatura tem renovação automática?", answer: "Não. Os planos são pagamentos únicos, sem renovação automática." },
  { question: "Como funciona cancelamento ou reembolso?", answer: "Em caso de dúvidas sobre cancelamento ou reembolso, entre em contato pelo canal de atendimento informado pela responsável pelo perfil." },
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
  const { aba = "postagens", filtro = "todos" } = Route.useSearch();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const plans = [...site.subscriptions.plans, ...site.promotions.plans];

  const openCheckout = (plan: Plan | null = null) => {
    setSelectedPlan(plan);
    setCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-background px-3 py-4 sm:py-8">
      <main className="mx-auto flex max-w-[52rem] flex-col gap-4">
        <div className="rounded-[1.75rem] border border-border bg-card shadow-card">
          <div
            aria-label="Marca d'água da Isa"
            className="flex h-12 w-full items-center justify-start rounded-t-[1.75rem] bg-card pl-4 sm:h-14 sm:pl-5"
          >
            <img
              src="/images/Captura%20de%20tela%202026-12-22%20184512.png"
              alt="privacy"
              className="h-auto w-24 mix-blend-multiply sm:w-28"
            />
          </div>
          <ProfileHeader profile={site.profile} stats={site.stats} />
          <SubscriptionPlans
            subscriptions={site.subscriptions}
            promotions={site.promotions}
            onSelectPlan={(plan) => openCheckout(plan)}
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
              onUnlock={() => openCheckout()}
            />
          ) : (
            <PostFeed
              posts={site.posts}
              profile={site.profile}
              lockedLabel={site.lockedLabel}
              unlockCta={site.unlockCta}
              emptyLabel={site.emptyLabel}
              onUnlock={() => openCheckout()}
            />
          )}
        </div>

        <FrequentlyAskedQuestions />
      </main>

      <PaymentCheckout
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        plans={plans}
        initialPlan={selectedPlan}
      />

      <footer className="mx-auto mt-8 max-w-[45rem] pb-4 text-center text-xs text-muted-foreground">
        {site.footer.text}
      </footer>
    </div>
  );
}
