import { createFileRoute } from "@tanstack/react-router";
import { jsonResponse, supabaseRequest, verifySmokePaySignature } from "@/lib/payment-server";

type SmokePayWebhook = {
  event?: string;
  transaction_id?: string;
  external_id?: string;
  status?: string;
  amount?: number;
  paid_at?: string;
};

type PaymentOrder = {
  external_id: string;
  smokepay_payment_id: string | null;
  amount: number;
  status: string;
};

export const Route = createFileRoute("/api/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawBody = await request.text();
        const validSignature = await verifySmokePaySignature(
          rawBody,
          request.headers.get("x-webhook-signature"),
        );
        if (!validSignature) return jsonResponse({ error: "Assinatura inválida." }, 401);

        let event: SmokePayWebhook;
        try {
          event = JSON.parse(rawBody) as SmokePayWebhook;
        } catch {
          return jsonResponse({ error: "Evento inválido." }, 400);
        }

        if (
          request.headers.get("x-webhook-event") !== "payment.confirmed" ||
          event.event !== "payment.confirmed" ||
          event.status !== "paid" ||
          !event.transaction_id ||
          !event.external_id ||
          typeof event.amount !== "number"
        ) {
          return jsonResponse({ error: "Evento não reconhecido." }, 400);
        }

        try {
          const orders = await supabaseRequest<PaymentOrder[]>(
            `payment_orders?external_id=eq.${encodeURIComponent(event.external_id)}&select=external_id,smokepay_payment_id,amount,status&limit=1`,
          );
          const order = orders[0];
          if (!order) return jsonResponse({ error: "Pedido não encontrado." }, 404);
          if (
            (order.smokepay_payment_id && order.smokepay_payment_id !== event.transaction_id) ||
            Math.abs(Number(order.amount) - event.amount) > 0.009
          ) {
            return jsonResponse({ error: "Dados do pagamento não correspondem ao pedido." }, 409);
          }

          await supabaseRequest("payment_webhook_events", {
            method: "POST",
            headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
            body: JSON.stringify({ event_id: event.transaction_id }),
          });

          if (order.status !== "paid") {
            await supabaseRequest(
              `payment_orders?external_id=eq.${encodeURIComponent(event.external_id)}`,
              {
                method: "PATCH",
                body: JSON.stringify({ status: "paid", paid_at: event.paid_at ?? new Date().toISOString() }),
              },
            );
          }
          return jsonResponse({ received: true });
        } catch (error) {
          console.error("Payment webhook processing failed:", error);
          return jsonResponse({ error: "Falha ao processar confirmação." }, 500);
        }
      },
    },
  },
});
