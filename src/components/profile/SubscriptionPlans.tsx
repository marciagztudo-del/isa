import { useState } from "react";
import { ChevronUp } from "lucide-react";

import type { Plan, SiteContent } from "@/content/types";
import { PlanButton } from "./PlanButton";

type Props = Pick<SiteContent, "subscriptions" | "promotions"> & {
  onSelectPlan: (plan: Plan) => void;
};

export function SubscriptionPlans({ subscriptions, promotions, onSelectPlan }: Props) {
  const [promosOpen, setPromosOpen] = useState(true);

  return (
    <section id="assinaturas" className="scroll-mt-6 px-4 pb-6 pt-5 sm:px-6">
      <h2 className="mb-2 font-medium">{subscriptions.title}</h2>
      <div className="space-y-2">
        {subscriptions.plans.map((plan) => (
          <PlanButton key={plan.id} plan={plan} onSelect={onSelectPlan} />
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
                <PlanButton key={plan.id} plan={plan} onSelect={onSelectPlan} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
