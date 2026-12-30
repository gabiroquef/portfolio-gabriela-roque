/* LEITOR DA REVISTA: folheia as páginas de revista/001.jpg em diante (capa, páginas duplas, contracapa).
   Cada folha é cortada em tiras que giram um pouco mais que a anterior: é isso que curva o papel. */
function montaLeitor(raiz, revista) {
  const TIRAS = 8, FOLHAS = revista.folhas, PAGS = (FOLHAS - 1) * 2, FIM = FOLHAS - 1, R = 595.28 / 841.89;
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = s => raiz.querySelector(s);
  raiz.insertAdjacentHTML("beforeend", `
    <div class="leitor" tabindex="0" role="group" aria-label="Revista ${revista.nome}. Use as setas do teclado para virar as páginas">
      <div class="mesa-r"><div class="livro">
        <div class="pag esq"></div><div class="pag dir"></div>
        <div class="folha" hidden></div>
      </div></div>
      <div class="barra">
        <button type="button" data-r="ant" aria-label="Página anterior">←</button>
        <input type="range" min="0" value="0" aria-label="Ir para a página">
        <button type="button" data-r="prox" aria-label="Próxima página">→</button>
        <output aria-live="polite"></output>
        <span><button type="button" data-r="zoom" aria-pressed="false">Ampliar</button><button type="button" data-r="cheia" aria-pressed="false">Tela cheia</button></span>
      </div>
    </div>`);
  const leitor = q(".leitor"), mesa = q(".mesa-r"), livro = q(".livro"), esq = q(".esq"), dir = q(".dir"), folha = q(".folha"), faixa = q("input"), conta = q("output");
  /* tiras aninhadas: cada uma presa na borda da anterior */
  const tiras = [];
  for (let i = 0, pai = folha; i < TIRAS; i++) {
    const t = document.createElement("div");
    t.className = "tira";
    t.innerHTML = `<div class="face"></div><div class="face verso"></div>`;
    pai.append(t); tiras.push(t); pai = t;
  }

  let dupla = true, zoom = 1, W = 0, H = 0, pos = 0, giro = null;
  const ultimo = () => dupla ? FIM : PAGS - 1;
  const esquerda = n => dupla ? 2 * n - 1 : -1, direita = n => dupla ? 2 * n : n;
  const existe = k => k >= 0 && k < PAGS;
  const arquivo = k => String(Math.floor((k + 1) / 2) + 1).padStart(3, "0");
  const pinta = (el, k, x = 0) => {
    el.classList.toggle("vazia", !existe(k));
    if (!existe(k)) return void (el.style.backgroundImage = "none");
    const so = k === 0 || k === PAGS - 1, a = arquivo(k);
    el.style.backgroundImage = `url(revista/${a}.jpg),url(revista/mini/${a}.jpg)`;
    el.style.backgroundSize = `${so ? W : 2 * W}px ${H}px`;
    el.style.backgroundPosition = `${-(so || k % 2 ? 0 : W) - x}px 0`;
  };
  const adianta = () => [-1, 0, 1, 2, 3].forEach(d => { const k = direita(pos) + d * (dupla ? 2 : 1); if (existe(k)) new Image().src = `revista/${arquivo(k)}.jpg`; });
  const rotulo = () => {
    const a = esquerda(pos), b = direita(pos);
    if (b === 0) return "Capa";
    if ((dupla ? a : b) === PAGS - 1) return "Contracapa";
    return dupla ? `Páginas ${a + 1} e ${b + 1} de ${PAGS}` : `Página ${b + 1} de ${PAGS}`;
  };
  const centra = n => livro.style.translate = !dupla ? "0" : n === 0 ? `${-W / 2}px` : n === FIM ? `${W / 2}px` : "0";
  const mostra = () => {
    folha.hidden = true;
    livro.style.setProperty("--p", 0);
    pinta(esq, esquerda(pos)); pinta(dir, direita(pos));
    centra(pos);
    faixa.max = ultimo(); faixa.value = pos;
    conta.textContent = rotulo();
    faixa.setAttribute("aria-valuetext", rotulo());
    q("[data-r=ant]").disabled = pos === 0;
    q("[data-r=prox]").disabled = pos === ultimo();
    adianta();
  };

  /* p = 0: folha deitada à direita; p = 1: deitada à esquerda */
  const dobra = p => {
    const curva = Math.sin(Math.PI * p) * 64;
    let soma = 0;
    tiras.forEach((t, i) => {
      const g = i ? curva / (TIRAS - 1) : 180 * p - curva / 2;
      soma += g;
      t.style.transform = `rotateY(${-g}deg)`;
      t.style.setProperty("--s", (.42 * (1 - Math.abs(Math.cos(soma * Math.PI / 180)))).toFixed(3));
    });
    livro.style.setProperty("--p", Math.sin(Math.PI * p).toFixed(3));
    folha.style.opacity = dupla ? 1 : Math.min(1, (1 - p) * 5);
  };
  const prepara = para => {
    const frente = para > pos, a = frente ? pos : para, b = frente ? para : pos;
    pinta(esq, esquerda(a)); pinta(dir, direita(b));
    tiras.forEach((t, i) => {
      const w = W / TIRAS;
      pinta(t.firstChild, direita(a), i * w);
      pinta(t.children[1], dupla ? esquerda(b) : -1, W - (i + 1) * w);
    });
    giro = { para, frente, p: frente ? 0 : 1 };
    dobra(giro.p);
    folha.hidden = false;
  };
  const acaba = () => { if (!giro) return; cancelAnimationFrame(giro.raf); if (giro.vai !== false) pos = giro.para; giro = null; mostra(); };
  const anima = vai => {
    const g = giro, de = g.p, ate = vai === g.frente ? 1 : 0, solto = de !== (g.frente ? 0 : 1);
    const dura = Math.max(260, 950 * Math.abs(ate - de)), t0 = performance.now();
    g.vai = vai;
    centra(vai ? g.para : pos);
    const passo = t => {
      if (giro !== g) return;
      const x = Math.min(1, Math.max(0, (t - t0) / dura));
      const e = solto ? 1 - (1 - x) ** 3 : x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2;
      g.p = de + (ate - de) * e;
      dobra(g.p);
      x < 1 ? g.raf = requestAnimationFrame(passo) : acaba();
    };
    g.raf = requestAnimationFrame(passo);
  };
  const vai = para => {
    acaba();
    para = Math.min(ultimo(), Math.max(0, para));
    if (para === pos) return mostra();
    if (calmo) { pos = para; return mostra(); }
    prepara(para); anima(true);
  };
  const anda = d => { acaba(); vai(pos + d); };
  const irPagina = n => vai(dupla ? Math.floor(n / 2) : n - 1);

  const mede = () => {
    acaba();
    const cheia = leitor.classList.contains("cheia"), k = Math.max(0, dupla ? esquerda(pos) : pos);
    const borda = parseFloat(getComputedStyle(mesa).paddingLeft), larg = mesa.clientWidth - 2 * borda, alt = cheia ? mesa.clientHeight - 24 : innerHeight * .8;
    if (!larg) return;
    const eraDupla = dupla;
    dupla = larg >= 700 || larg > innerHeight * 1.15;
    if (eraDupla !== dupla) pos = dupla ? Math.floor((k + 1) / 2) : k;
    const cabe = Math.min(alt, larg / (dupla ? 2 : 1) / R);
    W = Math.max(TIRAS, Math.floor(cabe * R * zoom / TIRAS) * TIRAS); H = Math.round(W / R);
    livro.style.cssText = `width:${dupla ? 2 * W : W}px;height:${H}px;--w:${W}px;--t:${W / TIRAS}px;--h:${H}px`;
    livro.classList.toggle("dupla", dupla);
    mostra();
  };
  const amplia = v => {
    const cx = mesa.scrollWidth ? (mesa.scrollLeft + mesa.clientWidth / 2) / mesa.scrollWidth : .5;
    zoom = v ? (dupla ? 1.8 : 2.3) : 1;
    leitor.classList.toggle("ampliado", v);
    q("[data-r=zoom]").setAttribute("aria-pressed", v);
    q("[data-r=zoom]").textContent = v ? "Reduzir" : "Ampliar";
    mede();
    if (v) { mesa.scrollLeft = dupla ? cx * mesa.scrollWidth - mesa.clientWidth / 2 : 0; mesa.scrollTop = 0; }
  };
  const telaCheia = v => {
    leitor.classList.toggle("cheia", v);
    q("[data-r=cheia]").setAttribute("aria-pressed", v);
    q("[data-r=cheia]").textContent = v ? "Sair da tela cheia" : "Tela cheia";
    mede();
    if (!v) leitor.scrollIntoView({ block: "center", behavior: "instant" });
  };

  /* arrastar a folha com o mouse ou o dedo; um toque vira a página do lado tocado */
  mesa.addEventListener("pointerdown", e => {
    if (e.button) return;
    const x0 = e.clientX, y0 = e.clientY, sx = mesa.scrollLeft, sy = mesa.scrollTop, mouse = e.pointerType === "mouse";
    let g = null, andou = false, ux = x0, ut = e.timeStamp, vel = 0;
    if (zoom === 1) acaba();
    const move = v => {
      const dx = v.clientX - x0, dy = v.clientY - y0;
      if (!andou) {
        if (Math.hypot(dx, dy) < 7) return;
        andou = true;
        if (zoom === 1 && Math.abs(dx) > Math.abs(dy)) {
          const para = pos + (dx < 0 ? 1 : -1);
          if (para >= 0 && para <= ultimo() && !calmo) { prepara(para); g = giro; }
        }
        try { mesa.setPointerCapture(e.pointerId); } catch {}
      }
      if (zoom > 1) { if (mouse) { mesa.scrollLeft = sx - dx; mesa.scrollTop = sy - dy; } return; }
      if (!g || giro !== g) return;
      if (v.timeStamp > ut) vel = (v.clientX - ux) / (v.timeStamp - ut);
      ux = v.clientX; ut = v.timeStamp;
      const anda = Math.min(1, Math.max(0, (g.frente ? -dx : dx) / (W * (dupla ? 1.7 : 1))));
      dobra(g.p = g.frente ? anda : 1 - anda);
    };
    const fim = v => {
      mesa.removeEventListener("pointermove", move);
      mesa.removeEventListener("pointerup", fim);
      mesa.removeEventListener("pointercancel", fim);
      if (g && giro === g) {
        const anda = g.frente ? g.p : 1 - g.p, rapido = Math.abs(vel) > .35 && (vel < 0) === g.frente;
        anima(v.type === "pointerup" && (anda > .3 || rapido));
      } else if (!andou && v.type === "pointerup" && zoom === 1) {
        const r = mesa.getBoundingClientRect();
        vai(pos + (v.clientX > r.left + r.width * (dupla ? .5 : .35) ? 1 : -1));
      }
    };
    mesa.addEventListener("pointermove", move);
    mesa.addEventListener("pointerup", fim);
    mesa.addEventListener("pointercancel", fim);
  });
  leitor.addEventListener("click", e => {
    const b = e.target.closest("[data-r]");
    if (!b) return;
    ({ ant: () => anda(-1), prox: () => anda(1), zoom: () => amplia(zoom === 1), cheia: () => telaCheia(!leitor.classList.contains("cheia")) })[b.dataset.r]();
  });
  leitor.addEventListener("keydown", e => {
    if (e.target === faixa || !/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault();
    anda(e.key === "ArrowRight" ? 1 : -1);
  });
  faixa.addEventListener("change", () => vai(+faixa.value));
  raiz.addEventListener("click", e => { const b = e.target.closest("[data-pagina]"); if (b) { irPagina(+b.dataset.pagina); leitor.scrollIntoView({ block: "center", behavior: calmo ? "instant" : "smooth" }); } });
  let lw = 0, lh = 0;
  new ResizeObserver(() => { if (mesa.clientWidth !== lw || innerHeight !== lh && leitor.classList.contains("cheia")) { lw = mesa.clientWidth; lh = innerHeight; mede(); } }).observe(leitor);
  /* Esc sai primeiro da tela cheia */
  raiz.saiDaTelaCheia = () => leitor.classList.contains("cheia") && (telaCheia(false), true);
  mede();
}
