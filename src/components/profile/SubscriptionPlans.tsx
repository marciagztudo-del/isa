import { useState } from "react";
import { ChevronUp } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Plan, SiteContent } from "@/content/types";
import { formatPrice } from "@/content/media-filter";
import { PlanButton } from "./PlanButton";

type Props = Pick<SiteContent, "subscriptions" | "promotions" | "checkoutNotice">;

export function SubscriptionPlans({ subscriptions, promotions, checkoutNotice }: Props) {
  const [promosOpen, setPromosOpen] = useState(true);
  const [selected, setSelected] = useState<Plan | null>(null);

  return (
    <section id="assinaturas" className="scroll-mt-6 px-4 pb-6 pt-5 sm:px-6">
      <h2 className="mb-2 font-medium">{subscriptions.title}</h2>
      <div className="space-y-2">
        {subscriptions.plans.map((plan) => (
          <PlanButton key={plan.id} plan={plan} onSelect={setSelected} />
        ))}
      </div>

      {promotions.plans.length > 0 && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setPromosOpen((value) => !value)}
            aria-expanded={promosOpen}
            aria-controls="lista-promocoes"
            className="mb-2 flex w-full items-center justify-between rounded-lg px-1 py-1 font-medium"
          >
            {promotions.title}
            <ChevronUp
              className={`size-5 text-muted-foreground transition-transform ${promosOpen ? "" : "rotate-180"}`}
              aria-hidden
            />
          </button>
          {promosOpen && (
            <div id="lista-promocoes" className="space-y-2">
              {promotions.plans.map((plan) => (
                <PlanButton key={plan.id} plan={plan} onSelect={setSelected} />
              ))}
            </div>
          )}
        </div>
      )}

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="rounded-3xl sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{checkoutNotice.title}</DialogTitle>
            <DialogDescription>{checkoutNotice.description}</DialogDescription>
          </DialogHeader>
          {selected && (
            <p className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3 text-sm">
              <span>{selected.label}</span>
              <span className="font-semibold">{formatPrice(selected.price)}</span>
            </p>
          )}
          <DialogFooter>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="w-full rounded-full bg-primary px-6 py-2.5 font-medium text-primary-foreground hover:bg-primary-hover"
            >
              {checkoutNotice.closeLabel}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
