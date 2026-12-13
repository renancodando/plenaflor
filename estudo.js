import { ilustrador } from "./arte.js";
import { produtos } from "./catalogo.js";
import { edicoes } from "./edicoes.js";

export function iniciarEstudo(indiceAtual, trocar, escolher) {
  const livro = document.querySelector("#estudo");
  const amostra = livro.querySelector(".amostra");
  const aumento = livro.querySelector("input");
  const desenhar = ilustrador();
  const comprar = livro.querySelector(".presente");
  const gatilho = document.querySelector(".lupa");
  let arrasto,
    deslocou = false,
    x = 0,
    y = 0;
  function mover() {
    const limite = (Number(aumento.value) - 1) * amostra.clientWidth * 0.44;
    x = Math.min(limite, Math.max(-limite, x));
    y = Math.min(limite, Math.max(-limite, y));
    amostra.style.setProperty("--x", x + "px");
    amostra.style.setProperty("--y", y + "px");
  }
  function ampliar(valor) {
    aumento.value = valor;
    amostra.style.setProperty("--zoom", aumento.value);
    const ampliada = +aumento.value > 1;
    amostra.setAttribute("aria-pressed", ampliada);
    amostra.setAttribute(
      "aria-label",
      ampliada ? "Restaurar tamanho da flor" : "Ampliar flor",
    );
    aumento.setAttribute(
      "aria-valuetext",
      Math.round(aumento.value * 100) + "%",
    );
    mover();
  }
  function atualizar() {
    if (!livro.open) return;
    const i = indiceAtual(),
      edicao = edicoes[i];
    livro.querySelector(".numero").textContent =
      "Estudo botânico   /   " + String(i + 1).padStart(2, "0");
    livro.querySelector("#flor").textContent = edicao.flor;
    livro.querySelector(".genero").textContent = edicao.nome;
    livro.querySelector(".nota").textContent = edicao.nota;
    const produto = produtos.find((p) => p.id === edicao.presente);
    const titulo = {
      papoula: "Papoulas e girassóis",
      cosmo: "Cosmos e dálias",
    };
    comprar.textContent = produto
      ? (titulo[edicao.tipo] || produto.nome) + " · R$ " + produto.preco + " →"
      : "Explorar buquês →";
    comprar.onclick = () => {
      livro.close();
      if (produto) escolher(produto);
      else location.hash = "colecao";
    };
    ampliar(1);
    desenhar(amostra, edicao, true);
    livro.scrollTop = 0;
  }
  gatilho.onclick = () => {
    livro.showModal();
    atualizar();
  };
  livro.querySelector(".voltar").onclick = () => livro.close();
  livro.onclose = () => {
    desenhar(null);
    amostra.replaceChildren();
  };
  aumento.oninput = () => ampliar(aumento.value);
  aumento.previousElementSibling.onclick = () => ampliar(+aumento.value - 0.3);
  aumento.nextElementSibling.onclick = () => ampliar(+aumento.value + 0.3);
  amostra.onclick = (e) => {
    if (!deslocou || !e.detail) ampliar(+aumento.value === 1 ? 2 : 1);
  };
  amostra.onpointerdown = (e) => {
    deslocou = false;
    if (+aumento.value === 1) return;
    amostra.setPointerCapture(e.pointerId);
    arrasto = { x: e.clientX - x, y: e.clientY - y };
  };
  amostra.onpointermove = (e) => {
    if (!arrasto) return;
    x = e.clientX - arrasto.x;
    y = e.clientY - arrasto.y;
    deslocou = true;
    mover();
  };
  amostra.onlostpointercapture = () => (arrasto = null);
  livro.onkeydown = (e) => {
    if (e.target === aumento || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      trocar(e.key === "ArrowLeft" ? -1 : 1);
    }
  };
  return atualizar;
}
