/* =========================================================
   CONFIGURAÇÃO GERAL DO SITE
   Para trocar telefone, Instagram ou e-mail, mude só aqui.
   ========================================================= */
window.SITE = {
  nome: "Misael Gonçalves",
  whatsapp: "5534988957752",          // 55 + DDD + número, só dígitos
  instagram: "misaelcgoncalves",
  email: "",                            // [PREENCHER] e-mail de contato
  cidade: "Patos de Minas, MG",

  // RASCUNHO = true mostra em cada foto o "gatilho" que ela trabalha.
  // Quando trocar pelas suas fotos, mude para false.
  RASCUNHO: false
};

(function () {
  const S = window.SITE;
  const doc = document.documentElement;
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Rascunho: etiquetas de gatilho nas fotos ---------- */
  if (S.RASCUNHO) {
    let fechado = false;
    try { fechado = sessionStorage.getItem("aviso-rascunho") === "1"; } catch (e) {}
    if (!fechado) {
      document.body.classList.add("rascunho");
      const av = document.createElement("div");
      av.className = "aviso-rascunho";
      av.innerHTML = "<strong>Rascunho.</strong> Fotos de banco de imagem, cada uma com o gatilho que trabalha. Serão trocadas pelas fotos do Misael.<br><button type='button'>Ocultar etiquetas</button>";
      av.querySelector("button").addEventListener("click", () => {
        document.body.classList.remove("rascunho");
        av.remove();
        try { sessionStorage.setItem("aviso-rascunho", "1"); } catch (e) {}
      });
      document.body.appendChild(av);
    }
  }

  /* ---------- Links de contato preenchidos pela configuração ---------- */
  const preenche = (raiz) => {
    raiz.querySelectorAll("[data-zap]").forEach((a) => {
      const txt = a.getAttribute("data-zap") || "Olá, Misael! Vim pelo site.";
      a.href = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(txt);
      a.target = "_blank"; a.rel = "noopener";
    });
    raiz.querySelectorAll("[data-insta]").forEach((a) => {
      a.href = "https://instagram.com/" + S.instagram;
      a.target = "_blank"; a.rel = "noopener";
      if (!a.textContent.trim()) a.textContent = "@" + S.instagram;
    });
    raiz.querySelectorAll("[data-ano]").forEach((el) => (el.textContent = new Date().getFullYear()));
  };

  /* ---------- Menu em tela cheia (igual em todas as páginas) ---------- */
  const topo = document.querySelector(".topo");
  if (topo) {
    const menu = document.createElement("div");
    menu.className = "menu-tela";
    menu.setAttribute("role", "dialog");
    menu.setAttribute("aria-modal", "true");
    menu.setAttribute("aria-label", "Menu");
    menu.innerHTML = `
      <div class="m-topo"><span class="mini">Misael Gonçalves</span><button class="bt-menu" type="button" data-fecha>Fechar</button></div>
      <ol>
        <li><a href="index.html">Início <small>01</small></a></li>
        <li><a href="index.html#portfolio">Portfólio <small>02</small></a></li>
        <li><a href="index.html#sobre">Sobre <small>03</small></a></li>
        <li><a href="orcamento.html">Orçamento <small>04</small></a></li>
        <li><a data-insta href="#">Instagram <small>05</small></a></li>
      </ol>
      <div class="m-rodape mini"><span>Patos de Minas, Minas Gerais e destination weddings</span><a data-zap="Olá, Misael! Vim pelo site." href="#">WhatsApp</a></div>`;
    document.body.appendChild(menu);
    const abre = topo.querySelector(".bt-menu");
    const fecha = () => { menu.classList.remove("on"); doc.style.overflow = ""; abre.setAttribute("aria-expanded", "false"); abre.focus(); };
    abre.setAttribute("aria-expanded", "false");
    abre.addEventListener("click", () => { menu.classList.add("on"); doc.style.overflow = "hidden"; abre.setAttribute("aria-expanded", "true"); menu.querySelector("[data-fecha]").focus(); });
    menu.querySelector("[data-fecha]").addEventListener("click", fecha);
    menu.querySelectorAll("ol a").forEach((a) => a.addEventListener("click", () => { if (!a.hasAttribute("data-insta")) fecha(); }));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("on")) fecha(); });

    // Cabeçalho fica claro quando passa sobre uma seção escura
    const escuras = [...document.querySelectorAll("[data-escuro]")];
    const cor = () => {
      const y = 40;
      topo.classList.toggle("claro", escuras.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
    };
    cor();
    window.addEventListener("scroll", cor, { passive: true });
    window.addEventListener("resize", cor);
  }
  preenche(document);

  /* ---------- Revelar ao rolar ---------- */
  const rev = document.querySelectorAll(".revela");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ok"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    rev.forEach((el) => io.observe(el));
  } else rev.forEach((el) => el.classList.add("ok"));

  /* ---------- Texto que escurece palavra por palavra ---------- */
  document.querySelectorAll("[data-palavras]").forEach((el) => {
    const partes = [];
    el.childNodes.forEach((n) => {
      if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach((t) => partes.push(/^\s+$/.test(t) || !t ? t : '<span class="w">' + t + "</span>"));
      else { n.classList.add("w"); partes.push(n.outerHTML); }
    });
    el.innerHTML = partes.join("");
    const ws = [...el.querySelectorAll(".w")];
    if (reduz) { ws.forEach((w) => w.classList.add("on")); return; }
    const pinta = () => {
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    pinta();
    window.addEventListener("scroll", pinta, { passive: true });
  });

  /* ---------- Faixa que corre de lado enquanto a página rola ---------- */
  document.querySelectorAll("[data-lateral]").forEach((sec) => {
    const trilho = sec.querySelector(".dia-trilho");
    const barra = sec.querySelector(".dia-barra span");
    const ativo = () => !reduz && innerWidth > 760;
    const mede = () => {
      if (!ativo()) { sec.style.height = ""; trilho.style.transform = ""; return; }
      const extra = Math.max(0, trilho.scrollWidth - innerWidth);
      sec.style.height = innerHeight + extra + "px";
      move();
    };
    const move = () => {
      if (!ativo()) return;
      const extra = Math.max(0, trilho.scrollWidth - innerWidth);
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, extra)));
      trilho.style.transform = "translate3d(" + (-p * extra) + "px,0,0)";
      if (barra) barra.style.width = p * 100 + "%";
    };
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", mede);
    window.addEventListener("load", mede);
    mede();
  });

  /* ---------- Lightbox: setas, teclado, deslizar, Esc, toque fora ---------- */
  const itens = [...document.querySelectorAll("[data-lightbox] .foto img")];
  if (itens.length) {
    const lb = document.createElement("div");
    lb.className = "lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Foto em tela cheia");
    lb.innerHTML = '<img alt=""><button class="x" type="button">Fechar</button><button class="ant" type="button" aria-label="Foto anterior">&larr;</button><button class="prox" type="button" aria-label="Próxima foto">&rarr;</button><div class="cont"></div>';
    document.body.appendChild(lb);
    const im = lb.querySelector("img"), cont = lb.querySelector(".cont");
    let i = 0, ultimoFoco = null;
    const grande = (src) => src.replace(/([?&])w=\d+/, "$1w=2000").replace(/([?&])h=\d+/, "$1h=2000").replace("fit=crop", "fit=max");
    const mostra = (n) => {
      i = (n + itens.length) % itens.length;
      im.src = grande(itens[i].currentSrc || itens[i].src);
      im.alt = itens[i].alt;
      cont.textContent = (i + 1) + " / " + itens.length;
    };
    const abre = (n) => { ultimoFoco = document.activeElement; mostra(n); lb.classList.add("on"); doc.style.overflow = "hidden"; lb.querySelector(".x").focus(); };
    const fecha = () => { lb.classList.remove("on"); doc.style.overflow = ""; if (ultimoFoco) ultimoFoco.focus(); };
    itens.forEach((img, n) => {
      const alvo = img.closest("figure");
      alvo.tabIndex = 0;
      alvo.setAttribute("role", "button");
      alvo.setAttribute("aria-label", "Ampliar foto: " + img.alt);
      alvo.addEventListener("click", () => abre(n));
      alvo.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abre(n); } });
    });
    lb.querySelector(".x").addEventListener("click", fecha);
    lb.querySelector(".ant").addEventListener("click", (e) => { e.stopPropagation(); mostra(i - 1); });
    lb.querySelector(".prox").addEventListener("click", (e) => { e.stopPropagation(); mostra(i + 1); });
    lb.addEventListener("click", (e) => { if (e.target === lb) fecha(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("on")) return;
      if (e.key === "Escape") fecha();
      if (e.key === "ArrowLeft") mostra(i - 1);
      if (e.key === "ArrowRight") mostra(i + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostra(dx < 0 ? i + 1 : i - 1);
      x0 = null;
    });
  }
})();

/* ---------- Utilidades usadas pelos formulários ---------- */
window.UTIL = {
  reais(v) {
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  },
  mascaraFone(el) {
    el.addEventListener("input", () => {
      let d = el.value.replace(/\D/g, "").slice(0, 11);
      if (d.length > 10) el.value = d.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
      else if (d.length > 6) el.value = d.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
      else if (d.length > 2) el.value = d.replace(/(\d{2})(\d{0,5})/, "($1) $2");
      else el.value = d;
    });
  },
  abrirZap(texto) {
    const url = "https://wa.me/" + window.SITE.whatsapp + "?text=" + encodeURIComponent(texto);
    window.open(url, "_blank", "noopener");
    return url;
  }
};
