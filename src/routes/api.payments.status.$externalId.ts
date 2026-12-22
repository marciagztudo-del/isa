import { createFileRoute } from "@tanstack/react-router";
import { jsonResponse, supabaseRequest, telegramAccessUrl } from "@/lib/payment-server";

type PaymentOrder = { status: string };

export const Route = createFileRoute("/api/payments/status/$externalId")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const externalId = params.externalId;
        if (!/^[0-9a-f-]{36}$/i.test(externalId)) {
          return jsonResponse({ error: "Pedido inválido." }, 400);
        }
        try {
          const orders = await supabaseRequest<PaymentOrder[]>(
            `payment_orders?external_id=eq.${encodeURIComponent(externalId)}&select=status&limit=1`,
          );
          const order = orders[0];
          if (!order) return jsonResponse({ error: "Pedido não encontrado." }, 404);
          return jsonResponse({
            status: order.status,
            ...(order.status === "paid" ? { telegramUrl: telegramAccessUrl() } : {}),
          });
        } catch (error) {
          console.error("Payment status lookup failed:", error);
          return jsonResponse({ error: "Não foi possível consultar o pagamento." }, 500);
        }
      },
    },
  },
});
