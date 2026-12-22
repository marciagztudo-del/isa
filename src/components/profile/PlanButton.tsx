import type { Plan, PlanColor } from "@/content/types";
import { formatPrice } from "@/content/media-filter";

const colors: Record<PlanColor, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  dark: "bg-foreground text-background hover:bg-foreground/90",
  outline: "border-2 border-primary bg-card text-accent-foreground hover:bg-accent",
};

const base =
  "flex w-full items-center justify-between gap-4 rounded-full px-7 py-3 text-left text-[0.95rem] font-medium shadow-plan transition-all hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function PlanButton({ plan, onSelect }: { plan: Plan; onSelect: (plan: Plan) => void }) {
  const className = `${base} ${colors[plan.color]}`;
  const content = (
    <>
      <span className="min-w-0 truncate">{plan.label}</span>
      <span className="shrink-0 font-semibold">{formatPrice(plan.price)}</span>
    </>
  );

  if (plan.href) {
    return (
      <a href={plan.href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => onSelect(plan)} className={className}>
      {content}
    </button>
  );
}
