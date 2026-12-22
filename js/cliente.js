/* ==========================================================
   DADOS DO CLIENTE: VinINK Tattoo
   {marca}, {artista} e {cidade} são preenchidos sozinhos nos textos.
   PENDENTE: webhook (planilha de leads), que libera o evento Lead.
   ========================================================== */
const CLIENTE = {
  /* ---------- 1. IDENTIDADE ---------- */
  marca: "VinINK Tattoo",
  artista: "Vinícius Miranda",
  cidade: "Belo Horizonte",

  /* REGRA: o site sempre abre em português (idiomaInicial: "pt").
     Hoje é só português, então os botões de idioma ficam escondidos */
  idiomas: ["pt"],
  idiomaInicial: "pt",

  /* destaque = dourado sobre fundo escuro; destaqueEscuro = links e ícones sobre fundo claro */
  cores: { destaque: "#d6b25e", destaqueEscuro: "#8a6a2a", escuro: "#0b0b0b" },

  /* ---------- 2. CONTATO ---------- */
  instagram: "vinink.art",
  /* número com 55 e DDD, só dígitos, ex.: "5531999999999".
     Vazio = o botão final do formulário fica escondido */
  whatsapp: "553193654535",
  /* primeira linha da mensagem que abre no WhatsApp; as respostas vêm logo abaixo */
  mensagemWhatsapp: { pt: "Gostaria de fazer um orçamento" },
  exemploTelefone: "(31) 99999-9999",

  /* ---------- TRACKING ---------- */
  /* Meta Pixel da VinINK (só dígitos). Ao trocar, mude também no <noscript> do index.html */
  pixel: "1837744803942829",
  /* PENDENTE: URL do Aplicativo da Web (Apps Script) que grava na planilha.
     Vazio = nada é gravado e o evento Lead não dispara, porque não há confirmação de envio */
  webhook: "",

  /* ---------- 3. ENDEREÇO ---------- */
  endereco: { pt: "Sala exclusiva na região do Horto/Santa Tereza<br>Belo Horizonte – MG" },
  agenda: { pt: "Agenda itinerante em São Paulo — consulte as próximas datas no orçamento." },
  /* endereço completo para o Google Maps. Vazio = o mapa fica escondido */
  mapaBusca: "",

  /* ---------- 4. TEXTOS ---------- */
  titulo: { pt: "{marca} | Tatuagem Geométrica e Ornamental em {cidade}" },
  descricao: { pt: "Projetos autorais geométricos e ornamentais em sala exclusiva em {cidade}, com hora marcada. Agenda itinerante em São Paulo. Peça seu orçamento." },
  h1: { pt: "Geométrico <span class=\"nw\">&amp; ornamental</span>" },
  subtitulo: { pt: "Tatuagens autorais desenhadas para o seu corpo, com simetria, precisão e presença. Projetos exclusivos, do fechamento de braço ao ornamental delicado, em uma experiência premium e com hora marcada." },
  letreiro: { pt: ["GEOMÉTRICO", "ORNAMENTAL", "AUTORAL", "SIMETRIA", "BLACKWORK", "EXCLUSIVO"] },
  sobre1: { pt: "Sou o Vinícius, tatuador especializado em projetos geométricos e ornamentais. Meu trabalho é definido por simetria, precisão e composições autorais que valorizam a anatomia — do fechamento completo de braço ao ornamental mais delicado." },
  sobre2: { pt: "Cada projeto é desenhado exclusivamente para você, a partir da sua ideia e do seu corpo, com atenção a cada linha, equilíbrio e acabamento, para a tatuagem seguir bonita com o passar do tempo. O atendimento é em sala exclusiva, com hora marcada, para você viver a experiência com calma e privacidade." },
  sobre3: { pt: "Vamos transformar a sua ideia em arte na pele?" },
  /* opções da primeira pergunta do formulário */
  estilosFormulario: { pt: ["Geométrico", "Ornamental", "Fechamento grande (braço/costas)", "Outro projeto autoral", "Ainda não sei"] },

  /* ---------- 5. FOTOS ---------- */
  descricaoFotos: {
    banner: { pt: "Retrato de {artista}, tatuador do {marca} em {cidade}" },
    sobre: { pt: "{artista}, tatuador de projetos geométricos e ornamentais em {cidade}" },
    estudio: { pt: "Sala exclusiva de atendimento do {marca}, região do Horto/Santa Tereza, BH" },
  },

  /* carrossel "Projetos recentes": [título, legenda, descrição da foto] */
  projetos: [
    { img: "assets/trabalho-costas-sentada.webp", pt: ["Ornamental de costas", "Peça simétrica em preto que se abre sobre os ombros.", "Mulher sentada de costas no estúdio, com tatuagem ornamental simétrica em preto nas costas"] },
    { img: "assets/projeto-1.webp", pt: ["Fechamento de braço geométrico", "Hexágonos e mandalas desenhados para acompanhar o braço inteiro.", "Fechamento de braço geométrico com hexágonos e mandalas"] },
    { img: "assets/projeto-2.webp", pt: ["Ornamental de nuca e costas", "Simetria e respiro em um projeto que valoriza as costas.", "Tatuagem ornamental simétrica de nuca e costas"] },
    { img: "assets/projeto-3.webp", pt: ["Mandala geométrica", "Projeto grande com pontilhismo e precisão em cada detalhe.", "Mandala geométrica em projeto grande de coxa"] },
    { img: "assets/projeto-4.webp", pt: ["Antebraço geométrico", "Linhas firmes e espaço negativo para um desenho leve e marcante.", "Tatuagem geométrica blackwork em antebraço"] },
    { img: "assets/projeto-5.webp", pt: ["Ornamental de esterno", "Delicadeza e simetria pensadas para a anatomia do corpo.", "Tatuagem ornamental delicada no colo e esterno"] },
    { img: "assets/galeria-03.webp", pt: ["Nuca com lua crescente", "Ornamental em preto que se abre sobre os ombros.", "Tatuagem ornamental com lua crescente na nuca"] },
  ],

  /* REGRA: nenhuma foto do carrossel se repete aqui; só o retrato do Vinícius aparece duas vezes (topo e Sobre) */
  /* galeria, nesta ordem (a descrição serve para leitores de tela e para a foto ampliada) */
  portfolio: [
    { img: "assets/trabalho-costas.webp", pt: "Tatuagem ornamental simétrica em preto, da nuca ao meio das costas" },
    { img: "assets/trabalho-feiticeira.webp", pt: "Feiticeira com coroa de galhos segurando um coração, em preto e vermelho no antebraço" },
    { img: "assets/trabalho-adaga.webp", pt: "Adaga com olho e ornamentos simétricos no colo, em preto" },
    { img: "assets/galeria-04.webp", pt: "Tubarão em preto e cinza nas costas" },
    { img: "assets/galeria-05.webp", pt: "Projeto autoral em vermelho no braço" },
    { img: "assets/trabalho-mao.webp", pt: "Tatuagem ornamental de mão e pulso com fases da lua" },
  ],

  /* ---------- 6. AVALIAÇÕES DO GOOGLE ---------- */
  /* a seção só aparece quando a lista tem avaliações. Use somente avaliações reais. Modelo:
     { nome: "Nome", meses: 1, texto: "Texto da avaliação", fotos: ["assets/avaliacao-1.webp"] }, */
  avaliacoes: [],
  avaliacoesNota: "",
  avaliacoesQuantidade: 0,
  avaliacoesLink: "",
};
