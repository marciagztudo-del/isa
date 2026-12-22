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
    bio: "Quer saber se minha bucetinha e meu cuzinho é rosa mesmo? 😈 🩷 Sᴇxᴏ ᴀɴᴀʟ 🌸 Vɪᴅᴇᴏs ᴄᴀsᴇɪʀᴏs 🩷 Fᴇᴛɪᴄʜᴇs 🌸 Gᴏᴢᴀɴᴅᴏ ɢᴏsᴛᴏsᴏ e MUITO MAISS",
    readMoreLabel: "Ler mais",
    readLessLabel: "Ler menos",
  },

  // Contadores exibidos ao lado da foto. icon: "fotos" | "videos" | "pagos" | "curtidas"
  stats: [
    { icon: "fotos", value: "181", label: "Fotos" },
    { icon: "videos", value: "380", label: "Vídeos" },
    { icon: "pagos", value: "12", label: "Conteúdos pagos" },
    { icon: "curtidas", value: "12K", label: "Curtidas" },
  ],

  // Redes sociais. network: "instagram" | "x" | "tiktok". Remova uma linha para ocultar.
  socials: [],

  /**
   * Planos de assinatura.
   * - label / price: texto e valor do botão
   * - color: "primary" (laranja) | "dark" (escuro) | "outline" (contorno)
   * - href: se preenchido, o botão abre esse link. Se vazio, abre o aviso
   *   configurado em "checkoutNotice" (pagamento dentro do site, em preparação).
   */
  subscriptions: {
    title: "Assinaturas",
    plans: [{ id: "1-mes", label: "1 mês", price: 19.9, color: "primary", href: "" }],
  },
  promotions: {
    title: "Promoções",
    plans: [
      { id: "3-meses", label: "3 meses", price: 24.9, color: "primary", href: "" },
      { id: "6-meses", label: "6 meses", price: 39.9, color: "primary", href: "" },
    ],
  },
  checkoutNotice: {
    title: "Assinatura em preparação",
    description:
      "O pagamento por aqui ainda está sendo configurado. Em breve você poderá assinar este plano diretamente no site.",
    closeLabel: "Entendi",
  },

  tabs: {
    posts: { label: "Postagens", count: 10 },
    media: { label: "Mídias", count: 561 },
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
  // Os 10 arquivos enviados aparecem como postagens bloqueadas; a aba Mídias mostra a grade de prévias bloqueadas.
  media: [],

  posts: [
    { id: "p1", date: "22 de dezembro", text: "Uma prévia especial para vocês… 💕 Assine para desbloquear o conteúdo completo!", image: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350936_x.jpg", alt: "Prévia de foto" }, locked: true },
    { id: "p2", date: "21 de dezembro", text: "Um videozinho dos bastidores… 😈 O conteúdo completo está disponível para assinantes.", video: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/media.mp4", locked: true },
    { id: "p3", date: "20 de dezembro", text: "Mais uma prévia exclusiva para matar a curiosidade. 🩷", image: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350937_y.jpg", alt: "Prévia de foto" }, locked: true },
    { id: "p4", date: "19 de dezembro", text: "Dá o play na prévia e desbloqueie o vídeo completo! 🔥", video: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/8763348802703887324.mp4", locked: true },
    { id: "p5", date: "18 de dezembro", text: "Uma fotinho especial… O restante está liberado para assinantes. 🌸", image: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350938_y.jpg", alt: "Prévia de foto" }, locked: true },
    { id: "p6", date: "17 de dezembro", text: "Prévia em vídeo! Assine para assistir sem bloqueio. 💗", video: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/-8250632768517109073.mp4", locked: true },
    { id: "p7", date: "16 de dezembro", text: "Mais um registro exclusivo para vocês. 😘", image: { src: "https://raw.githubusercontent.com/marciagztudo-del/isa/main/photo_6149749481583350939_x.jpg", alt: "Prévia de foto" }, locked: true },
    { id: "p8", date: "15 de dezembro", text: "Olha só um pedacinho do vídeo… Desbloqueie para ver completo! 🔒", video: "/images/-5993285197860578551.mp4", locked: true },
    { id: "p9", date: "14 de dezembro", text: "Conteúdo novo chegando por aqui. Vem conferir! 🩷", video: "/images/-653708554459369380.mp4", locked: true },
    { id: "p10", date: "13 de dezembro", text: "Uma última prévia para deixar gostinho de quero mais… 🌸", video: "/images/613117516326134692.mp4", locked: true },
  ],

  footer: {
    text: "© 2026 Isadora Gauchinha. Todos os direitos reservados.",
  },
};
