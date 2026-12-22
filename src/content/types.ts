export type ImageContent = { src: string; alt: string };

export type StatIcon = "fotos" | "videos" | "pagos" | "curtidas";
export type SocialNetwork = "instagram" | "x" | "tiktok";
export type PlanColor = "primary" | "dark" | "outline";
export type MediaKind = "foto" | "video";
export type MediaAccess = "livre" | "assinantes" | "pago";
export type MediaFilter = "todos" | "fotos" | "videos" | "pagos";
export type ContentTab = "postagens" | "midias";

export type Plan = {
  id: string;
  label: string;
  price: number;
  color: PlanColor;
  /** Link de destino. Vazio = abre o aviso de pagamento em preparação. */
  href: string;
};

export type MediaItem = {
  id: string;
  kind: MediaKind;
  access: MediaAccess;
  image?: ImageContent;
  video?: string;
};

export type Post = {
  id: string;
  date: string;
  text: string;
  image?: ImageContent;
  video?: string;
  locked: boolean;
};

export type SiteContent = {
  seo: { title: string; description: string };
  profile: {
    name: string;
    handle: string;
    verified: boolean;
    avatar: ImageContent;
    cover: ImageContent;
    bio: string;
    readMoreLabel: string;
    readLessLabel: string;
  };
  stats: { icon: StatIcon; value: string; label: string }[];
  socials: { network: SocialNetwork; label: string; href: string }[];
  subscriptions: { title: string; plans: Plan[] };
  promotions: { title: string; plans: Plan[] };
  checkoutNotice: { title: string; description: string; closeLabel: string };
  tabs: Record<"posts" | "media", { label: string; count: number }>;
  filters: Record<MediaFilter, string>;
  lockedLabel: string;
  unlockCta: string;
  emptyLabel: string;
  media: MediaItem[];
  posts: Post[];
  footer: { text: string };
};
