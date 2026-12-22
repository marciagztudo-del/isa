/**
 * CONTEÚDO DO SITE
 * ----------------
 * Tudo o que aparece na página (textos, fotos, botões, links, planos e mídias)
 * é definido aqui. Para alterar o site, edite este arquivo; os componentes em
 * src/components/profile apenas exibem o que está configurado abaixo.
 *
 * Imagens: coloque o arquivo na pasta indicada e ajuste o import.
 *   src/assets/images/perfil  -> foto de perfil
 *   src/assets/images/capa    -> banner de capa
 *   src/assets/images/midias  -> fotos da grade e das postagens
 */
import coverImage from "@/assets/images/capa/capa.jpg";
import media1 from "@/assets/images/midias/midia-1.jpg";
import media2 from "@/assets/images/midias/midia-2.jpg";
import media3 from "@/assets/images/midias/midia-3.jpg";

import type { SiteContent } from "./types";

export const site: SiteContent = {
  seo: {
    title: "Isadora Gauchinha — Perfil exclusivo",
    description:
      "Perfil exclusivo de Isadora Gauchinha: fotos, vídeos e bastidores para assinantes.",
  },

  profile: {
    name: "Isadora Gauchinha",
    handle: "@isadoragauchinha",
    verified: true,
    avatar: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350927_y.jpg?v=2", alt: "Foto de perfil de Isadora Gauchinha" },
    cover: { src: coverImage, alt: "Colinas da Serra Gaúcha ao entardecer" },
    bio: "Oi, meu amor 💕 Esse é o meu perfil exclusivo, com os conteúdos inéditos que não mostro nas redes. Aqui você acompanha de pertinho a minha rotina, os bastidores dos ensaios e tudo o que eu preparo só para quem assina. Vem comigo!",
    readMoreLabel: "Ler mais",
    readLessLabel: "Ler menos",
  },

  // Contadores exibidos ao lado da foto. icon: "fotos" | "videos" | "pagos" | "curtidas"
  stats: [
    { icon: "fotos", value: "128", label: "Fotos" },
    { icon: "videos", value: "46", label: "Vídeos" },
    { icon: "pagos", value: "12", label: "Conteúdos pagos" },
    { icon: "curtidas", value: "12K", label: "Curtidas" },
  ],

  // Redes sociais. network: "instagram" | "x" | "tiktok". Remova uma linha para ocultar.
  socials: [
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
    { network: "x", label: "X", href: "https://x.com/" },
    { network: "tiktok", label: "TikTok", href: "https://www.tiktok.com/" },
  ],

  /**
   * Planos de assinatura.
   * - label / price: texto e valor do botão
   * - color: "primary" (laranja) | "dark" (escuro) | "outline" (contorno)
   * - href: se preenchido, o botão abre esse link. Se vazio, abre o aviso
   *   configurado em "checkoutNotice" (pagamento dentro do site, em preparação).
   */
  subscriptions: {
    title: "Assinaturas",
    plans: [{ id: "1-mes", label: "1 mês", price: 29.9, color: "primary", href: "" }],
  },
  promotions: {
    title: "Promoções",
    plans: [
      { id: "3-meses", label: "3 meses (15% off)", price: 76.25, color: "primary", href: "" },
      { id: "6-meses", label: "6 meses (30% off)", price: 125.58, color: "primary", href: "" },
    ],
  },
  checkoutNotice: {
    title: "Assinatura em preparação",
    description:
      "O pagamento por aqui ainda está sendo configurado. Em breve você poderá assinar este plano diretamente no site.",
    closeLabel: "Entendi",
  },

  tabs: {
    posts: { label: "Postagens", count: 3 },
    media: { label: "Mídias", count: 11 },
  },

  filters: {
    todos: "Todos",
    fotos: "Fotos",
    videos: "Vídeos",
    pagos: "Pagos",
  },

  lockedLabel: "Conteúdo para assinantes",
  unlockCta: "Assinar para desbloquear",
  emptyLabel: "Nada por aqui ainda.",

  /**
   * Grade de mídias.
   * - kind: "foto" | "video"
   * - access: "livre" (visível a todos) | "assinantes" | "pago"
   * - image: obrigatório apenas para itens "livre"
   */
  media: [
    { id: "m2", kind: "foto", access: "livre", image: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350936_x.jpg", alt: "Foto 2" } },
    { id: "m3", kind: "foto", access: "livre", image: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350937_y.jpg", alt: "Foto 3" } },
    { id: "m4", kind: "foto", access: "livre", image: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350938_y.jpg", alt: "Foto 4" } },
    { id: "m5", kind: "foto", access: "livre", image: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350939_x.jpg", alt: "Foto 5" } },
    { id: "m6", kind: "video", access: "livre", video: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/media.mp4" },
    { id: "m7", kind: "video", access: "livre", video: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/8763348802703887324.mp4" },
    { id: "m8", kind: "video", access: "livre", video: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/-8250632768517109073.mp4" },
    { id: "m9", kind: "video", access: "livre", video: "/images/-7260278940219467121.mp4" },
    { id: "m10", kind: "video", access: "livre", video: "/images/-5993285197860578551.mp4" },
    { id: "m11", kind: "video", access: "livre", video: "/images/-653708554459369380.mp4" },
    { id: "m12", kind: "video", access: "livre", video: "/images/613117516326134692.mp4" },
  ],

  // Postagens do feed. locked: true esconde a imagem atrás do cadeado.
  posts: [
    {
      id: "p1",
      date: "20 de dezembro",
      text: "Bom dia com chimarrão e sol na sacada ☀️ Hoje tem ensaio novo saindo para quem assina!",
      image: { src: media1, alt: "Isadora tomando chimarrão na sacada" },
      locked: false,
    },
    {
      id: "p2",
      date: "17 de dezembro",
      text: "Bastidores do ensaio nos vinhedos. Ficou lindo demais — o álbum completo está liberado para assinantes 🍇",
      locked: true,
    },
    {
      id: "p3",
      date: "12 de dezembro",
      text: "Café da manhã caprichado antes de gravar. Qual conteúdo vocês querem ver esta semana?",
      image: { src: media3, alt: "Mesa de café da manhã" },
      locked: false,
    },
  ],

  footer: {
    text: "© 2026 Isadora Gauchinha. Todos os direitos reservados.",
  },
};
