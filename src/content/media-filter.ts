import type { MediaFilter, MediaItem } from "./types";

export function filterMedia(items: MediaItem[], filter: MediaFilter): MediaItem[] {
  switch (filter) {
    case "fotos":
      return items.filter((item) => item.kind === "foto");
    case "videos":
      return items.filter((item) => item.kind === "video");
    case "pagos":
      return items.filter((item) => item.access === "pago");
    default:
      return items;
  }
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPrice(value: number): string {
  return brl.format(value);
}
