declare const process: { env: Record<string, string | undefined> };

const SUPABASE_URL = "https://ilblikzxxjzicjwfijqk.supabase.co";
const TELEGRAM_ACCESS_URL = "https://t.me/confirmacaodeidad3_bot?start=go";

export const PAYMENT_PLANS = {
  "1-mes": { label: "1 mês", amount: 19.9 },
  "3-meses": { label: "3 meses", amount: 24.9 },
  "6-meses": { label: "6 meses", amount: 39.9 },
} as const;

export type PaymentPlanId = keyof typeof PAYMENT_PLANS;

export function getSmokePayApiKey() {
  const value = process.env.SMOKEPAY_API_KEY;
  if (!value) throw new Error("Configuração da SmokePay ausente no servidor.");
  return value;
}

function getSupabaseSecret() {
  const value = process.env.ISA_SUPABASE_SECRET_KEY;
  if (!value) throw new Error("Configuração do Supabase ausente no servidor.");
  return value;
}

export async function supabaseRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const secret = getSupabaseSecret();
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: secret,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error("Supabase request failed:", response.status, detail);
    throw new Error("Não foi possível acessar o registro do pagamento.");
  }
  if (response.status === 204) return undefined as T;
  const responseText = await response.text();
  if (!responseText) return undefined as T;
  return JSON.parse(responseText) as T;
}

export function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export function telegramAccessUrl() {
  return TELEGRAM_ACCESS_URL;
}

export async function verifySmokePaySignature(rawBody: string, header: string | null) {
  const secret = process.env.SMOKEPAY_WEBHOOK_SECRET;
  if (!secret || !header) return false;

  const fields = Object.fromEntries(
    header.split(",").map((part) => {
      const separator = part.indexOf("=");
      return separator < 0 ? [part.trim(), ""] : [part.slice(0, separator).trim(), part.slice(separator + 1).trim()];
    }),
  );
  const timestamp = fields.t;
  const received = fields.v1?.toLowerCase();
  if (!timestamp || !received || !/^\d+$/.test(timestamp) || !/^[a-f0-9]{64}$/.test(received)) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${timestamp}.${rawBody}`),
  );
  const expected = Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
  if (expected.length !== received.length) return false;
  let difference = 0;
  for (let index = 0; index < expected.length; index++) {
    difference |= expected.charCodeAt(index) ^ received.charCodeAt(index);
  }
  return difference === 0;
}
