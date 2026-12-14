import { organizar, salvarPoster } from "./composicao.js";
import { edicoes } from "./edicoes.js";
import { loja, produtos } from "./catalogo.js";

const fitas = new Map([
  ["Cereja", "#b10f29"],
  ["Champanhe", "#f4dab0"],
  ["Rosa", "#dd7992"],
  ["Violeta", "#574282"],
]);
const posicoes = [
  [292, 162, 225, -0.18],
  [183, 193, 214, -0.45],
  [409, 180, 221, 0.54],
  [482, 300, 197, 0.54],
  [133, 308, 207, -0.63],
  [303, 286, 277, 0.09],
  [395, 368, 211, 0.29],
  [219, 373, 202, -0.32],
  [320, 417, 158, 0.16],
];
export function iniciarAtelie(escolher) {
  const secao = document.querySelector("#atelie");
  const tela = secao.querySelector("#arranjo"),
    c = tela.getContext("2d");
  const resumo = secao.querySelector("#sugestao");
  const selecao = [4, 5, 1];
  let cor = "Cereja";
  const partes = new Map();
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)");
  const resolucao =
    innerWidth < 680 ? 1 : Math.min(1.5, Math.max(1, devicePixelRatio));
  tela.width = 620 * resolucao;
  tela.height = 720 * resolucao;
  c.scale(resolucao, resolucao);
  let anterior = [],
    novas = [],
    quadro,
    visivel = false,
    preparou = false;
  function desenhar(progresso = 1) {
    c.clearRect(0, 0, 620, 720);
    const estender = (chave) => {
      if (partes.has(chave)) c.drawImage(partes.get(chave), 0, 0, 620, 720);
    };
    estender("base");
    for (const [i, [x, y, d, a]] of posicoes.entries()) {
      const abrir = Math.min(1, Math.max(0, (progresso - i * 0.032) / 0.74));
      const mudou = anterior[i] !== novas[i];
      const t = mudou ? 1 - (1 - abrir) ** 3 : 1;
      function aplicar(chave, fracao) {
        const flor = partes.get(chave);
        if (!flor || fracao <= 0) return;
        c.save();
        c.translate(x, y + (1 - fracao) * 37);
        c.rotate(a + (1 - fracao) * 0.38);
        c.globalAlpha = fracao;
        const r = d * (chave === "tulipa" ? 0.86 : 1) * (0.54 + fracao * 0.46);
        c.drawImage(flor, -r / 2, -r / 2, r, r);
        c.restore();
      }
      if (mudou) aplicar(anterior[i], 1 - t);
      aplicar(novas[i], t);
    }
    const laco = partes.get(fitas.get(cor));
    if (laco) c.drawImage(laco, 0, 464, 620, 256);
  }
  function transicao() {
    cancelAnimationFrame(quadro);
    const inicio = performance.now();
    function animar(tempo) {
      const t =
        reduzir.matches || !visivel ? 1 : Math.min(1, (tempo - inicio) / 660);
      desenhar(t);
      if (t < 1) quadro = requestAnimationFrame(animar);
    }
    quadro = requestAnimationFrame(animar);
  }
  const rotular = organizar(tela, posicoes, () => {
    cancelAnimationFrame(quadro);
    desenhar();
  });
  const salvar = secao.querySelector("#salvar");
  salvar.onclick = () => {
    cancelAnimationFrame(quadro);
    desenhar();
    salvarPoster(
      tela,
      selecao.map((i) => edicoes[i].flor),
      cor,
    );
  };
  const flores = edicoes.map(({ flor, tipo }, i) => {
    const botao = document.createElement("button");
    botao.innerHTML = `<canvas aria-hidden="true" width="144" height="144"></canvas><span>${flor}</span>`;
    botao.onclick = () => {
      const pos = selecao.indexOf(i);
      if (pos !== -1) {
        if (selecao.length === 1) return;
        selecao.splice(pos, 1);
      } else {
        if (selecao.length === 3) selecao.shift();
        selecao.push(i);
      }
      atualizar();
    };
    botao.dataset.tipo = tipo;
    secao.querySelector(".mostruario").append(botao);
    return botao;
  });
  for (const [nome, valor] of fitas) {
    const botao = document.createElement("button");
    botao.style.setProperty("--seda", valor);
    botao.setAttribute("aria-label", nome);
    botao.onclick = () => {
      cor = nome;
      atualizar();
    };
    secao.querySelector(".fitas").append(botao);
  }
  function atualizar() {
    const escolhidas = selecao.map((i) => edicoes[i]);
    const nomes = escolhidas.map((e) => e.flor).join(", ");
    tela.setAttribute("aria-label", nomes + " com fita " + cor);
    secao.querySelector("#cor-fita").textContent = cor;
    secao.querySelector("#contagem").textContent = selecao.length + " / 3";
    flores.forEach((b, i) => {
      b.setAttribute("aria-pressed", selecao.includes(i));
      b.setAttribute(
        "aria-disabled",
        selecao.length === 1 && selecao.includes(i),
      );
    });
    secao
      .querySelectorAll(".fitas button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", b.getAttribute("aria-label") === cor),
      );
    const texto = `Olá! Gostaria de um orçamento para o arranjo que montei no ateliê Em plena flor.\nFlores: ${nomes}.\nFita de cetim: ${cor}.\nQuais são as opções de tamanho, preço e disponibilidade?`;
    secao.querySelector(".orcamento").href =
      "https://wa.me/" + loja.telefone + "?text=" + encodeURIComponent(texto);
    const sugestao = produtos.find((p) => p.id === escolhidas.at(-1).presente);
    resumo.replaceChildren();
    if (sugestao) {
      const ver = document.createElement("button");
      ver.innerHTML = `<img loading="lazy" width="58" height="58" alt="" src="${sugestao.foto||"produtos/"+(sugestao.imagem||sugestao.id)+".webp"}"><span><small>Do catálogo</small>${sugestao.nome} · R$ ${sugestao.preco}</span><span aria-hidden="true">→</span>`;
      ver.onclick = () => escolher(sugestao);
      resumo.append(ver);
    }
    anterior = novas;
    novas = posicoes.map((_, i) => escolhidas[i % escolhidas.length].tipo);
    rotular(posicoes.map((_, i) => escolhidas[i % escolhidas.length].flor));
    if (tela.hasAttribute("data-pronto")) transicao();
  }
  atualizar();
  function guardar({ chave, parte }) {
    partes.set(chave, parte);
    const miniatura = secao.querySelector('[data-tipo="' + chave + '"] canvas');
    if (miniatura) miniatura.getContext("2d").drawImage(parte, 0, 0, 144, 144);
    if (partes.size === edicoes.length + fitas.size + 1) {
      tela.dataset.pronto = "";
      salvar.disabled = false;
      secao.querySelector("#recompor").disabled = false;
      anterior = [];
      transicao();
    }
  }
  async function preparar() {
    preparou = true;
    const tipos = edicoes.map((e) => e.tipo),
      cores = [...fitas.values()];
    async function local() {
      const { prepararBase, prepararFlor } = await import("./montar.js");
      for (const chave of ["base", ...cores, ...tipos]) {
        await new Promise(requestAnimationFrame);
        const parte = document.createElement("canvas");
        const especie = tipos.includes(chave);
        parte.width = especie ? 440 : 620 * resolucao;
        parte.height = especie
          ? 440
          : (chave === "base" ? 720 : 256) * resolucao;
        if (especie) prepararFlor(parte, chave);
        else prepararBase(parte, chave === "base" ? null : chave);
        guardar({ chave, parte });
      }
    }
    if (!window.Worker || !window.OffscreenCanvas) return local();
    try {
      const worker = new Worker(new URL("./montar.js", import.meta.url), {
        type: "module",
      });
      worker.onmessage = ({ data }) => guardar(data);
      worker.onerror = () => {
        worker.terminate();
        partes.clear();
        local();
      };
      worker.postMessage({ tipos, cores, resolucao });
    } catch {
      local();
    }
  }
  const observador = new IntersectionObserver(
    ([entrada]) => {
      visivel = entrada.isIntersecting;
      if (visivel && !preparou) preparar();
    },
    { rootMargin: "0px" },
  );
  observador.observe(secao);
}
