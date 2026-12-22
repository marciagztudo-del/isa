import { useEffect, useState } from "react";
import { CheckCircle2, Copy, LoaderCircle, QrCode } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Plan } from "@/content/types";
import { formatPrice } from "@/content/media-filter";

type PaymentDetails = {
  externalId: string;
  planLabel: string;
  amount: number;
  pixCopyPaste: string;
  qrCodeBase64: string | null;
  expiresAt: string | null;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plans: Plan[];
  initialPlan: Plan | null;
};

export function PaymentCheckout({ open, onOpenChange, plans, initialPlan }: Props) {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(initialPlan);
  const [payment, setPayment] = useState<PaymentDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("pending");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setSelectedPlan(initialPlan);
      setPayment(null);
      setStatus("pending");
      setError("");
      setLoading(false);
    }
  }, [open, initialPlan]);

  useEffect(() => {
    if (!payment || status === "paid") return;
    let active = true;
    const check = async () => {
      try {
        const response = await fetch(`/api/payments/status/${payment.externalId}`, { cache: "no-store" });
        if (!response.ok) return;
        const result = (await response.json()) as { status?: string; telegramUrl?: string };
        if (active && result.status) {
          setStatus(result.status);
          if (result.status === "paid" && result.telegramUrl) {
            setPayment((current) => current ? { ...current, pixCopyPaste: current.pixCopyPaste } : current);
          }
        }
      } catch {
        // Uma falha temporária de consulta não altera o estado do pagamento.
      }
    };
    void check();
    const timer = window.setInterval(() => void check(), 4000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [payment?.externalId, status]);

  const [telegramUrl, setTelegramUrl] = useState("");

  useEffect(() => {
    if (!payment || status !== "paid") return;
    let active = true;
    fetch(`/api/payments/status/${payment.externalId}`, { cache: "no-store" })
      .then((response) => response.json())
      .then((result: { telegramUrl?: string }) => {
        if (active && result.telegramUrl) setTelegramUrl(result.telegramUrl);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, [payment?.externalId, status]);

  const createPayment = async () => {
    if (!selectedPlan) return;
    setLoading(true);
    setError("");
    setTelegramUrl("");
    try {
      const response = await fetch("/api/payments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: selectedPlan.id }),
      });
      const result = (await response.json()) as PaymentDetails & { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Não foi possível gerar o PIX.");
      setPayment(result);
      setStatus("pending");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível gerar o PIX.");
    } finally {
      setLoading(false);
    }
  };

  const copyPix = async () => {
    if (!payment) return;
    try {
      await navigator.clipboard.writeText(payment.pixCopyPaste);
      toast.success("Código PIX copiado!");
    } catch {
      toast.error("Não foi possível copiar. Selecione e copie o código PIX.");
    }
  };

  const qrImage = payment?.qrCodeBase64
    ? payment.qrCodeBase64.startsWith("data:")
      ? payment.qrCodeBase64
      : `data:image/png;base64,${payment.qrCodeBase64}`
    : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{status === "paid" ? "Pagamento confirmado!" : "Pagamento por PIX"}</DialogTitle>
          <DialogDescription>
            {status === "paid"
              ? "Seu pagamento foi confirmado. Agora você já pode acessar o Telegram."
              : "Escolha seu plano e gere um PIX seguro para desbloquear o conteúdo."}
          </DialogDescription>
        </DialogHeader>

        {status === "paid" ? (
          <div className="space-y-4 text-center">
            <CheckCircle2 className="mx-auto size-14 text-green-600" />
            <p className="text-sm text-muted-foreground">A confirmação chegou da SmokePay.</p>
            {telegramUrl ? (
              <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="block w-full rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">
                Acessar meu Telegram
              </a>
            ) : (
              <p className="text-sm text-muted-foreground">Preparando seu link de acesso…</p>
            )}
          </div>
        ) : payment ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground">{payment.planLabel}</p>
              <p className="text-2xl font-bold">{formatPrice(payment.amount)}</p>
            </div>
            {qrImage ? (
              <div className="flex justify-center">
                <img src={qrImage} alt="QR Code PIX para pagamento" className="size-52 rounded-xl bg-white p-2" />
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
                <QrCode className="size-5" /> Use o código PIX copia e cola abaixo.
              </div>
            )}
            <div className="space-y-2">
              <p className="text-sm font-medium">PIX copia e cola</p>
              <textarea readOnly value={payment.pixCopyPaste} className="min-h-24 w-full resize-none rounded-xl border bg-background p-3 text-xs" />
              <button type="button" onClick={copyPix} className="flex w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold">
                <Copy className="size-4" /> Copiar código PIX
              </button>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-xl bg-muted p-3 text-sm">
              <LoaderCircle className="size-4 animate-spin" />
              {status === "paid" ? "Pagamento confirmado" : "Aguardando confirmação do pagamento…"}
            </div>
            <p className="text-center text-xs text-muted-foreground">O link do Telegram será liberado aqui somente depois da confirmação do pagamento.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {plans.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left ${selectedPlan?.id === plan.id ? "border-primary bg-accent" : "border-border"}`}
              >
                <span className="font-medium">{plan.label}</span>
                <span className="font-semibold">{formatPrice(plan.price)}</span>
              </button>
            ))}
          </div>
        )}

        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {!payment && status !== "paid" && (
          <button
            type="button"
            disabled={!selectedPlan || loading}
            onClick={() => void createPayment()}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <LoaderCircle className="size-4 animate-spin" />}
            {loading ? "Gerando PIX…" : "Gerar pagamento PIX"}
          </button>
        )}
        {payment && status !== "paid" && (
          <button type="button" onClick={() => { setPayment(null); setStatus("pending"); setError(""); }} className="w-full rounded-full border px-6 py-2.5 text-sm font-medium">
            Voltar aos planos
          </button>
        )}
      </DialogContent>
    </Dialog>
  );
}
