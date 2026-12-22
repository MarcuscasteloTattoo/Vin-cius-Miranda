/* TRACKING DE LEAD — padrão Castelo Ads
   PageView: ao abrir a página. Contact: clique no botão do WhatsApp.
   Lead: uma única vez, só depois que a planilha confirma que gravou o formulário completo.
   O Pixel e o endereço da planilha ficam em js/cliente.js (pixel e webhook). Vazios = nada dispara. */
const TRK = (function () {
  const DIA = 864e5, K_ORIGEM = "ca_origem", K_LEAD = "ca_lead";
  const UTMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"];
  const ler = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
  const cookie = (n) => (document.cookie.match("(?:^|; )" + n + "=([^;]*)") || [])[1] || "";
  const novoId = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);

  /* origem: guardada na primeira entrada; um novo clique em anúncio atualiza UTMs e click ID */
  const q = new URLSearchParams(location.search), agora = Date.now();
  let o = ler(K_ORIGEM);
  if (!o || agora - o.t > 90 * DIA) o = { t: agora, primeira_pagina: location.href, primeira_origem: document.referrer || "direto", primeira_visita: new Date(agora).toISOString() };
  if ([...UTMS, "fbclid", "gclid"].some((k) => q.get(k))) {
    [...UTMS, "fbclid", "gclid"].forEach((k) => { o[k] = (q.get(k) || "").slice(0, 500); });
    o.t_clique = agora;
  }
  gravar(K_ORIGEM, o);

  /* Meta Pixel */
  const pixel = String(CLIENTE.pixel || "").trim();
  if (/^\d{10,20}$/.test(pixel)) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("init", pixel);
    fbq("track", "PageView");
  }
  const evento = (nome, dados, id) => { if (window.fbq) fbq("track", nome, dados || {}, { eventID: id || novoId() }); };

  return {
    novoId, evento,
    /* dados que acompanham o lead até a planilha */
    dados() {
      const d = {};
      [...UTMS, "fbclid", "gclid", "primeira_pagina", "primeira_origem", "primeira_visita"].forEach((k) => { d[k] = o[k] || ""; });
      d.fbp = cookie("_fbp");
      d.fbc = cookie("_fbc") || (o.fbclid ? `fb.1.${o.t_clique}.${o.fbclid}` : "");
      d.pagina_origem = location.href; d.idioma = document.documentElement.lang; d.user_agent = navigator.userAgent;
      return d;
    },
    /* o mesmo navegador não gera outro Lead por 24 h (recarregar, voltar ou preencher de novo) */
    leadRecente() { const l = ler(K_LEAD); return !!l && Date.now() - l.t < DIA; },
    lead(id, dados) { if (this.leadRecente()) return; gravar(K_LEAD, { t: Date.now(), id }); evento("Lead", dados, id); },
  };
})();
