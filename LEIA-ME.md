# VinINK Tattoo — site

Site estático (HTML, CSS e JavaScript puro), sem instalação e sem dependências.
**Falta preencher em `js/cliente.js` antes de publicar:** `whatsapp` (55 + DDD + número). Quando houver endereço completo, preencha também `mapaBusca` para o mapa aparecer.

## Trocar de cliente

1. **`js/cliente.js`**: nome, cidade, Instagram, WhatsApp, endereço, cores, idiomas, textos, fotos e avaliações.
   O nome do artista, a marca e a cidade são escritos uma vez só e entram sozinhos nos textos.
2. **Fotos em `assets/`**: veja a tabela abaixo.
3. **`index.html`**, bloco "TROCAR" no topo: título e descrição que aparecem no Google e ao compartilhar o link.
   Em `og:image`, use o endereço completo (`https://dominio.com/assets/topo-vinicius.webp`), senão a imagem pode não aparecer no WhatsApp.
4. **`favicon.png` e `apple-touch-icon.png`**: ícones da aba e do celular.
5. **`llms.txt`**: resumo para assistentes de IA. Reescreva com os dados do cliente ou apague.
6. **Conferência final**: procure pelo nome, cidade e endereço do cliente anterior na pasta.

## Fotos

| Foto | Arquivos | Tamanho |
|---|---|---|
| Topo, computador | `topo-vinicius.webp`, `topo-vinicius-800.webp` | 1200 e 800 px de largura, 4:5 |
| Topo, celular | `topo-vinicius-m1080.webp`, `topo-vinicius-m800.webp` | 1080 e 800 px, quadrada |
| Sobre | `sobre.webp`, `sobre-640.webp`, `sobre-480.webp` | 800, 640 e 480 px de largura, 4:5 |
| Estúdio | `estudio.webp`, `estudio-640.webp`, `estudio-480.webp` | 800, 640 e 480 px de largura, 4:5 |
| Projetos e portfólio | qualquer nome, indicado em `js/cliente.js` | 900×1125, 4:5 |

- Nas fotos do topo, sobre e estúdio, troque **todas** as versões, senão a foto antiga aparece em algumas telas.
- Em projetos e portfólio, as versões `-480`, `-400` e `-320` são opcionais (deixam o site mais rápido no celular).
- Ao trocar uma foto em um site já publicado, use um nome novo: o navegador guarda as fotos por 1 ano.

## Avaliações

A seção fica escondida enquanto `avaliacoes` estiver vazia em `js/cliente.js`. Use somente avaliações reais do cliente.

## Formulário

Estilo → ideia → contato → resumo. No fim, abre o WhatsApp do Vinícius com a mensagem e as respostas já escritas.

- `webhook` vazio: as respostas não saem do navegador. Preenchido: são enviadas quando a pessoa chega ao resumo.
  Campos: `estilo`, `ideia`, `nome`, `sobrenome`, `telefone`, `email`, `idioma`, `pagina`.
- Não há Pixel nem Analytics. Para ligar, cole o código no `<head>` e chame `fbq(...)` ou `gtag(...)` em `track()`, no `js/main.js`.

## Idioma

**Regra: o site sempre abre em português**, seja qual for o idioma do navegador de quem entra.
Hoje ele é só em português e os botões de idioma ficam escondidos. Se um dia entrarem outros idiomas, `idiomaInicial` continua `"pt"`.

## Ver e publicar

Dois cliques no `index.html` já abrem o site. Para publicar, envie o conteúdo da pasta para a raiz do domínio (`public_html` na Hostinger).
Ao editar um `.js` ou `.css` já publicado, aumente o `?v=1` dele no `index.html`.
