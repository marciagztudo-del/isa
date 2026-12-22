import { Lock } from "lucide-react";

/** Fundo com cadeado usado em mídias e postagens bloqueadas. */
export function LockedPlaceholder({ label }: { label: string }) {
  return (
    <span className="relative flex size-full items-center justify-center overflow-hidden bg-locked">
      <span className="absolute aspect-square w-[115%] rounded-full border-[6px] border-locked-ring" aria-hidden />
      <Lock className="relative size-10 text-locked-icon" strokeWidth={1.6} aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function scrollToPlans() {
  document.getElementById("assinaturas")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
