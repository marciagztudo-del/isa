import { createFileRoute } from "@tanstack/react-router";
import { getSmokePayApiKey, jsonResponse, PAYMENT_PLANS, supabaseRequest, type PaymentPlanId } from "@/lib/payment-server";

type SmokePayResponse = {
  success?: boolean;
  transaction?: {
    id?: string;
    status?: string;
    pix_copia_cola?: string;
    qr_code_base64?: string;
    expires_at?: string;
    amount?: number;
  };
  message?: string;
};

export const Route = createFileRoute("/api/payments/create")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (!origin || new URL(origin).origin !== new URL(request.url).origin) {
          return jsonResponse({ error: "Origem não autorizada." }, 403);
        }

        let body: { planId?: unknown };
        try {
          body = await request.json();
        } catch {
          return jsonResponse({ error: "Pedido inválido." }, 400);
        }

        const planId = body.planId;
        if (typeof planId !== "string" || !Object.prototype.hasOwnProperty.call(PAYMENT_PLANS, planId)) {
          return jsonResponse({ error: "Plano inválido." }, 400);
        }

        let apiKey: string;
        try {
          apiKey = getSmokePayApiKey();
        } catch {
          return jsonResponse({ error: "A integração de pagamento ainda não está configurada no servidor." }, 503);
        }

        const plan = PAYMENT_PLANS[planId as PaymentPlanId];
        const externalId = crypto.randomUUID();
        const description = `Assinatura Isadora Gauchinha - ${plan.label}`;

        try {
          await supabaseRequest("payment_orders", {
            method: "POST",
            headers: { Prefer: "return=minimal" },
            body: JSON.stringify({
              external_id: externalId,
              amount: plan.amount,
              description,
              status: "pending",
            }),
          });

          const webhookUrl = `${new URL(request.url).origin}/api/payments/webhook`;
          const smokeResponse = await fetch("https://smokepay.com.br/api/pix/create", {
            method: "POST",
            headers: { "x-api-key": apiKey, "Content-Type": "application/json" },
            body: JSON.stringify({
              amount: plan.amount,
              description,
              external_id: externalId,
              webhook_url: webhookUrl,
              expiration: 1800,
            }),
          });

          const result = (await smokeResponse.json()) as SmokePayResponse;
          const transaction = result.transaction;
          if (!smokeResponse.ok || !result.success || !transaction?.id || !transaction.pix_copia_cola || transaction.status !== "pending") {
            await supabaseRequest(`payment_orders?external_id=eq.${externalId}`, {
              method: "PATCH",
              body: JSON.stringify({ status: "cancelled" }),
            });
            console.error("SmokePay create payment failed:", smokeResponse.status, result.message ?? "Resposta inválida");
            return jsonResponse({ error: "Não foi possível gerar o PIX agora. Tente novamente." }, 502);
          }

          await supabaseRequest(`payment_orders?external_id=eq.${externalId}`, {
            method: "PATCH",
            body: JSON.stringify({ smokepay_payment_id: transaction.id }),
          });

          return jsonResponse({
            externalId,
            planLabel: plan.label,
            amount: plan.amount,
            pixCopyPaste: transaction.pix_copia_cola,
            qrCodeBase64: transaction.qr_code_base64 ?? null,
            expiresAt: transaction.expires_at ?? null,
          });
        } catch (error) {
          console.error("Payment creation failed:", error);
          return jsonResponse({ error: "Não foi possível iniciar o pagamento. Verifique a configuração do servidor." }, 500);
        }
      },
    },
  },
});
