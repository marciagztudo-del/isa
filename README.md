# Perfil exclusivo

Página de perfil com assinaturas, postagens e grade de mídias.

## Como editar

| O que mudar | Onde |
| --- | --- |
| Textos, nome, bio, contadores, redes sociais | `src/content/site.ts` |
| Planos (texto, preço, cor, link de destino) | `src/content/site.ts` → `subscriptions` e `promotions` |
| Postagens e itens da grade | `src/content/site.ts` → `posts` e `media` |
| Foto de perfil | `src/assets/images/perfil/` |
| Banner de capa | `src/assets/images/capa/` |
| Fotos das mídias e postagens | `src/assets/images/midias/` |
| Cores, fonte e sombras | `src/styles.css` (bloco `:root`) |

Para trocar uma imagem mantendo o mesmo nome de arquivo, basta substituir o arquivo.
Para adicionar uma nova, coloque-a na pasta e importe-a no topo de `src/content/site.ts`.

## Estrutura

- `src/content/` — conteúdo do site e seus tipos
- `src/components/profile/` — blocos visuais reutilizáveis (cabeçalho, planos, abas, grade, feed)
- `src/routes/index.tsx` — monta a página com os blocos acima
