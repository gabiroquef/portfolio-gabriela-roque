{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const img = (nome, alt = "") => `<img src="img/${nome}.jpg" alt="${alt}" decoding="async">`;

/* 1. Título: as letras crescem perto do ponteiro (a cor escurece pelo CSS) */
$$(".porta, .nome > span").forEach(s => s.innerHTML = [...s.textContent].map(l => `<i>${l}</i>`).join(""));
if (!calmo && matchMedia("(hover:hover)").matches) $$(".porta, .nome").forEach(linha => {
  const letras = [...linha.querySelectorAll("i")].map(el => ({ el, v: 1, alvo: 1 }));
  let rodando = false;
  const passo = () => {
    rodando = false;
    for (const l of letras) {
      const d = l.alvo - l.v;
      if (Math.abs(d) > .002) { l.v += d * .18; l.el.style.transform = `scaleY(${l.v})`; rodando = true; }
    }
    if (rodando) requestAnimationFrame(passo);
  };
  const vai = () => { if (!rodando) { rodando = true; requestAnimationFrame(passo); } };
  linha.addEventListener("pointermove", e => {
    for (const l of letras) {
      const r = l.el.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)) / (innerWidth * .12);
      l.alvo = 1 + .16 * Math.max(0, 1 - d);
    }
    vai();
  });
  linha.addEventListener("pointerleave", () => { letras.forEach(l => l.alvo = 1); vai(); });
});

/* 2. Abertura: capas dos projetos, arrastáveis; com o mouse em cima (ou toque) viram materiais da Gabriela */
/* o leque sorteia entre todas as fotos da aba Fotografia (versões leves em img/leque) */
const FOTOS = PROJETOS.find(p => p.id === "fotografia").galerias.flatMap(g => g.imagens.map(([n]) => `img/leque/${n}.jpg`));
const FILA = [[-232, 8, -6], [-139, -7, 4], [-46, 6, -3], [46, -6, 3], [139, 8, -4], [232, -5, 6]];
const DUAS = [[-92, -48, -6], [0, -54, 3], [92, -46, 5], [-90, 50, 4], [2, 46, -4], [92, 52, -3]];
const emPe = matchMedia("(max-width:760px),(max-aspect-ratio:1/1)");
const mesa = $("#mesa");
mesa.innerHTML = PROJETOS.map(p => `<div class="foto">${img(p.capa)}<img alt="" decoding="async"></div>`).join("");
const fotos = [...mesa.children];
const poe = (f, x, y, r) => f.style.cssText = `--x:${x}%;--y:${y}%;--r:${r}deg`;
const espalha = () => fotos.forEach((f, i) => poe(f, ...(emPe.matches ? DUAS : FILA)[i]));
const junta = () => fotos.forEach((f, i) => poe(f, 0, 0, (i - 2.5) * 4));
junta();
setTimeout(espalha, 250);
emPe.addEventListener("change", espalha);
addEventListener("load", () => FOTOS.forEach(f => new Image().src = f));

let saco = [], topo = 1, area = "", fixa = "", troca, entrega;
/* sorteio sem repetir: só volta a uma foto depois que todas saíram, e nunca duas iguais na mesa */
const sorteia = () => {
  const naMesa = fotos.map(f => f.lastChild.getAttribute("src"));
  if (!saco.some(s => !naMesa.includes(s))) saco = [...FOTOS];
  const livres = saco.filter(s => !naMesa.includes(s)), s = livres[Math.random() * livres.length | 0];
  saco.splice(saco.indexOf(s), 1);
  return s;
};
const proxima = f => { f.lastChild.src = sorteia(); f.classList.add("virada"); };
const botoes = $$(".areas button");
const vaiPara = (nome, espera = 0) => {
  clearTimeout(troca);
  troca = setTimeout(() => {
    if (nome === area) return;
    area = nome;
    clearTimeout(entrega);
    if (!nome) { fotos.forEach(f => f.classList.remove("virada")); return espalha(); }
    junta();
    entrega = setTimeout(() => { fotos.forEach(proxima); espalha(); }, calmo ? 0 : 260);
  }, espera);
};
botoes.forEach(b => {
  const nome = b.dataset.area;
  b.addEventListener("click", () => {
    fixa = fixa === nome ? "" : nome;
    botoes.forEach(o => o.setAttribute("aria-pressed", o.dataset.area === fixa));
    vaiPara(fixa);
  });
  b.addEventListener("pointerenter", e => e.pointerType === "mouse" && vaiPara(nome));
  b.addEventListener("pointerleave", e => e.pointerType === "mouse" && vaiPara(fixa, 200));
});
fotos.forEach(f => {
  f.addEventListener("pointerenter", e => e.pointerType === "mouse" && proxima(f));
  f.addEventListener("pointerleave", e => e.pointerType === "mouse" && !area && f.classList.remove("virada"));
  f.addEventListener("pointerdown", e => {
    e.preventDefault();
    const m = new DOMMatrix(getComputedStyle(f).transform), x0 = e.clientX - m.e, y0 = e.clientY - m.f;
    let andou = false;
    f.setPointerCapture(e.pointerId);
    f.classList.add("presa");
    f.style.setProperty("--z", ++topo);
    const move = v => {
      if (!andou && Math.hypot(v.clientX - e.clientX, v.clientY - e.clientY) < 6) return;
      andou = true;
      f.style.setProperty("--x", v.clientX - x0 + "px"); f.style.setProperty("--y", v.clientY - y0 + "px");
    };
    const fim = v => {
      f.classList.remove("presa");
      f.removeEventListener("pointermove", move);
      f.removeEventListener("pointerup", fim);
      f.removeEventListener("pointercancel", fim);
      if (v.type === "pointerup" && !andou && e.pointerType !== "mouse")
        f.matches(".virada") && !area ? f.classList.remove("virada") : proxima(f);
    };
    f.addEventListener("pointermove", move);
    f.addEventListener("pointerup", fim);
    f.addEventListener("pointercancel", fim);
  });
});

/* sem mouse, as capinhas mostram as fotos sozinhas, uma de cada vez, até a pessoa mexer nelas */
if (!calmo && matchMedia("(hover:none)").matches) {
  let ultima = -1;
  const ritmo = setInterval(() => {
    if (document.hidden || $("#aba").open || scrollY > innerHeight * .6) return;
    if (ultima >= 0) fotos[ultima].classList.remove("virada");
    ultima = (ultima + 1 + (Math.random() * 5 | 0)) % 6;
    proxima(fotos[ultima]);
  }, 2200);
  $(".palco").addEventListener("pointerdown", () => clearInterval(ritmo), { once: true, capture: true });
}

/* 3. Frase que acende com a rolagem */
const frase = $("#frase");
frase.innerHTML = frase.textContent.split(" ").map(p => `<span>${p}</span>`).join(" ");
const secoes = ["sobre", "projetos", "contato"].map(id => document.getElementById(id));
const rola = () => {
  const r = frase.getBoundingClientRect(), n = frase.children.length;
  const p = calmo ? 1 : (innerHeight * .88 - r.top) / (innerHeight * .5);
  [...frase.children].forEach((s, i) => s.classList.toggle("lida", p > (i + 1) / n));
  let atual = "";
  for (const s of secoes) if (s.getBoundingClientRect().top < innerHeight * .5) atual = s.id;
  if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4) atual = "contato";
  $$(".menu a").forEach(a => a.classList.toggle("aqui", a.hash === "#" + atual));
};
addEventListener("scroll", rola, { passive: true });
rola();

/* 4. Quadradinhos: saem de um monte e se distribuem */
const grade = $("#grade"), GIRO = [-2, 1.5, -1, 1.8, -1.6, 1.2];
grade.insertAdjacentHTML("beforeend", PROJETOS.map((p, i) => `
  <button type="button" class="cartao" data-id="${p.id}" style="--i:${i};--cor:${p.cor};--tinta:${p.tinta};--giro:${GIRO[i % 6]}deg">
    <span class="capa">${p.capa ? img(p.capa) : `<strong>${p.nome.replace(" ", "<br>")}</strong>`}</span>
    <small>${p.tipo}</small><b>${p.nome}</b>
  </button>`).join(""));
const cartoes = $$(".cartao");
if (!calmo) {
  const cx = grade.clientWidth / 2, cy = Math.min(grade.clientHeight / 2, innerHeight * .4);
  cartoes.forEach(c => {
    c.style.setProperty("--mx", cx - c.offsetLeft - c.offsetWidth / 2 + "px");
    c.style.setProperty("--my", cy - c.offsetTop - c.offsetHeight / 2 + "px");
  });
  grade.classList.add("monte");
  const olha = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { grade.classList.remove("monte"); olha.disconnect(); }
  }, { rootMargin: "0px 0px -30% 0px" });
  olha.observe(grade);
}
cartoes.forEach(c => {
  c.addEventListener("click", () => {
    c.classList.add("clique");
    setTimeout(() => { c.classList.remove("clique"); abre(c.dataset.id, true); }, calmo ? 0 : 170);
  });
});

/* 5. Aba do projeto */
const aba = $("#aba");
const url = (h, novo) => { try { history[novo ? "pushState" : "replaceState"](null, "", h); } catch {} };
const emGrade = g => g.formato === "mural";
const galeria = g => `<section class="galeria"><div><h3>${g.titulo}</h3>${g.link ? `<a class="pilula" href="${g.link}" target="_blank" rel="noopener">Ver pasta completa</a>` : ""}</div>${g.texto ? `<p class="nota">${g.texto}</p>` : ""}
  <div class="${emGrade(g) ? g.formato : `fila ${g.formato === "foto" ? "foto-f" : g.formato}`}"${emGrade(g) ? "" : ` tabindex="0" role="group" aria-label="${g.titulo}"`}>
  ${(g.videos || []).map(([n, alt]) => `<div class="video"><video src="video/${n}.mp4" poster="img/${n}.jpg" preload="none" playsinline aria-label="${alt}"></video><button type="button" data-toca aria-label="Assistir: ${alt}"><i></i></button></div>`).join("")}${(g.imagens || []).map(([n, alt, l]) => l ? `<a href="${l}" target="_blank" rel="noopener">${img(n, alt + " (abre no Instagram)")}</a>` : `<div>${img(n, alt)}</div>`).join("")}</div></section>`;
function recorte(id) {
  const r = document.querySelector(`[data-id="${id}"] .capa`).getBoundingClientRect();
  return `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px round 20px)`;
}
function abre(id, novo) {
  const i = PROJETOS.findIndex(p => p.id === id);
  if (i < 0) return;
  const p = PROJETOS[i], n = PROJETOS.length, ant = PROJETOS[(i + n - 1) % n], prox = PROJETOS[(i + 1) % n];
  aba.dataset.id = id;
  aba.style.setProperty("--cor", p.cor);
  aba.style.setProperty("--tinta", p.tinta);
  aba.innerHTML = `<div class="topo"><b aria-hidden="true">${p.nome}</b><button type="button" class="pilula" data-fecha>Fechar</button></div>
    <article class="dentro"><header><p>${p.tipo}</p><h2 id="aba-nome">${p.nome}</h2></header>
    <div class="texto">${p.texto.map(t => `<p>${t}</p>`).join("")}</div>
    ${p.galerias.map(galeria).join("")}
    ${p.revista ? `<section class="galeria revista"><div><h3>${p.revista.titulo}</h3><a class="pilula" href="${p.revista.pdf}" target="_blank" rel="noopener">Abrir em PDF</a></div>
      <p class="nota atalhos">${p.revista.nota} ${p.revista.atalhos.map(([t, n]) => `<button type="button" data-pagina="${n}">${t} <small>p. ${n}</small></button>`).join("")}</p></section>` : ""}
    <div class="passa"><button type="button" data-vai="${ant.id}">← ${ant.nome}</button><button type="button" data-vai="${prox.id}">${prox.nome} →</button></div></article>`;
  const ja = aba.open;
  if (!ja) aba.showModal();
  aba.scrollTop = 0;
  if (p.revista) montaLeitor(aba.querySelector(".revista"), p.revista);
  aba.classList.remove("desceu");
  if (novo) url("#" + id, !ja);
  if (!calmo) {
    if (ja) aba.firstElementChild.nextElementSibling.animate([{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
    else aba.animate([{ clipPath: recorte(id) }, { clipPath: "inset(0px 0px 0px 0px round 0px)" }], { duration: 620, easing: "cubic-bezier(.7,0,.15,1)" });
  }
}
aba.addEventListener("scroll", () => aba.classList.toggle("desceu", aba.scrollTop > 130), { passive: true });
let fechando = false;
function fecha() {
  if (!aba.open || fechando) return;
  pausa();
  if (calmo) return aba.close();
  fechando = true;
  const a = aba.animate([{ clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: recorte(aba.dataset.id) }], { duration: 380, easing: "cubic-bezier(.7,0,.15,1)", fill: "forwards" });
  setTimeout(() => { aba.close(); a.cancel(); fechando = false; }, 380);
}
/* um vídeo por vez; ao fechar a aba, tudo para */
const pausa = menos => aba.querySelectorAll("video").forEach(v => v !== menos && v.pause());
aba.addEventListener("play", e => pausa(e.target), true);
const fechaTudo = () => { url("#projetos"); fecha(); };
aba.addEventListener("cancel", e => { e.preventDefault(); aba.querySelector(".revista")?.saiDaTelaCheia() || fechaTudo(); });
aba.addEventListener("click", e => {
  if (e.target.closest("[data-fecha]")) fechaTudo();
  const t = e.target.closest("[data-toca]");
  if (t) { const v = t.previousElementSibling; v.controls = true; t.hidden = true; v.play().catch(() => {}); v.focus(); }
  const v = e.target.closest("[data-vai]");
  if (v) abre(v.dataset.vai, true);
});
const pelaUrl = () => { const id = location.hash.slice(1); PROJETOS.some(p => p.id === id) ? abre(id) : fecha(); };
addEventListener("popstate", pelaUrl);
pelaUrl();
}
