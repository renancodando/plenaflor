import { instalarLente } from "./lente.js";
import { ilustrador } from "./arte.js";
import { produtos } from "./catalogo.js";
import { iniciar, vitrine } from "./loja.js";
import { edicoes } from "./edicoes.js";
import { iniciarEstudo } from "./estudo.js";

const escolher = iniciar();
const arte = document.querySelector(".arte");
const capa = document.querySelector(".capa");
const reduzir = matchMedia("(prefers-reduced-motion:reduce)");
const desenhar = ilustrador();
const painel = document.querySelector("aside");
const ocultar = instalarLente(arte, document.querySelector(".lupa"));
let atual = 0;
const atualizarEstudo = iniciarEstudo(() => atual, trocar, escolher);

function trocar(passo = 0) {
  ocultar();
  atual = (atual + passo + edicoes.length) % edicoes.length;
  const edicao = edicoes[atual];
  const numero = String(atual + 1).padStart(2, "0");
  const estilo = document.documentElement.style;
  estilo.setProperty("--cor", edicao.cor);
  estilo.setProperty("--papel", edicao.papel);
  estilo.setProperty("--pagina", atual);
  estilo.setProperty("--total", edicoes.length);
  document.querySelector("#edicao").textContent =
    numero + " / " + String(edicoes.length).padStart(2, "0");
  document.querySelector("#especie").textContent =
    "Edição " + numero + "  /  " + edicao.flor;
  const destaques = edicao.produtos
    .map((id) => produtos.find((p) => p.id === id))
    .filter(Boolean);
  painel.innerHTML = [...new Set([...destaques, ...produtos])]
    .slice(0, 2)
    .map((p) => vitrine(p, true))
    .join("");
  if (!document.querySelector("#estudo").open) desenhar(arte, edicao);
  atualizarEstudo();
  if (passo && !reduzir.matches) {
    painel.querySelectorAll(".foto img").forEach((foto, i) =>
      foto.animate(
        [
          {
            opacity: 0,
            transform:
              "translateX(" + passo * 25 + "%) rotate(" + passo * 12 + "deg)",
          },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 630,
          delay: i * 55,
          easing: "cubic-bezier(.14,.85,.26,1)",
          fill: "backwards",
        },
      ),
    );
  }
}
document.querySelector("#estudo").addEventListener("close", () => {
  if (arte.dataset.flor !== edicoes[atual].tipo) desenhar(arte, edicoes[atual]);
});
trocar();
document
  .querySelectorAll("[data-passo]")
  .forEach((b) => (b.onclick = () => trocar(+b.dataset.passo)));
capa.onkeydown = (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    trocar(e.key === "ArrowLeft" ? -1 : 1);
  }
};

new IntersectionObserver(([entrada]) =>
  arte.classList.toggle("pausa", !entrada.isIntersecting),
).observe(arte);
let inicio;
capa.onpointermove = (e) => {
  if (reduzir.matches || e.pointerType === "touch") return;
  arte.style.rotate = (e.clientX / innerWidth - 0.48) * 4 + "deg";
};
capa.onpointerleave = () => (arte.style.rotate = "");
capa.addEventListener(
  "touchstart",
  (e) => (inicio = e.touches.length === 1 ? e.touches[0] : null),
  { passive: true },
);
capa.addEventListener(
  "touchend",
  (e) => {
    if (!inicio) return;
    const dx = inicio.clientX - e.changedTouches[0].clientX;
    const dy = inicio.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 2)
      trocar(Math.sign(dx));
    inicio = null;
  },
  { passive: true },
);

const atelie = document.querySelector("#atelie");
let inicializado = false;
function ativarAtelie() {
  if (inicializado) return;
  inicializado = true;
  proximidade.disconnect();
  import("./atelie.js").then(({ iniciarAtelie }) => iniciarAtelie(escolher));
}
document.querySelector(".compor").addEventListener("click", ativarAtelie);
const proximidade = new IntersectionObserver(
  ([entrada]) => {
    if (entrada.isIntersecting) ativarAtelie();
  },
  { rootMargin: "0px 0px -132px 0px" },
);
proximidade.observe(atelie);
