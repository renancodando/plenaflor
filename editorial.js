import { ilustrador } from "./arte.js";
import { produtos } from "./catalogo.js";
import { iniciar, vitrine } from "./loja.js";
iniciar();

const arte = document.querySelector(".arte");
const capa = document.querySelector(".capa");
const reduzir = matchMedia("(prefers-reduced-motion:reduce)");
import { edicoes } from "./edicoes.js";
const desenhar = ilustrador();
let atual = 0;
function trocar(passo = 0) {
  atual = (atual + passo + edicoes.length) % edicoes.length;
  const edicao = edicoes[atual];
  const { cor, papel } = edicao;
  document.documentElement.style.setProperty("--cor", cor);
  document.documentElement.style.setProperty("--papel", papel);
  desenhar(arte, edicao);
  document.querySelector("#edicao").textContent = "0" + (atual + 1) + " / 06";
  const painel = document.querySelector("aside");
  painel.innerHTML = [0, 1]
    .map((i) =>
      vitrine(
        produtos.find((p) => p.id === edicao.produtos[i]) || produtos[i],
        true,
      ),
    )
    .join("");
  if (passo && !reduzir.matches) {
    arte.animate(
      [
        { rotate: passo * 6 + "deg", opacity: 0.46 },
        { rotate: "0deg", opacity: 1 },
      ],
      { duration: 660, easing: "cubic-bezier(.17,.84,.23,1)" },
    );
    painel.animate(
      [
        { translate: passo * 15 + "%", opacity: 0.25 },
        { translate: 0, opacity: 1 },
      ],
      { duration: 440, easing: "ease-out" },
    );
  }
}
trocar();
document
  .querySelectorAll("[data-passo]")
  .forEach((b) => (b.onclick = () => trocar(+b.dataset.passo)));

capa.onpointermove = (e) => {
  if (reduzir.matches || e.pointerType === "touch") return;
  const x = e.clientX / innerWidth - 0.5;
  arte.style.rotate = x * 4 + "deg";
};
capa.onpointerleave = () => (arte.style.rotate = "");
let inicio;
capa.addEventListener("touchstart", (e) => (inicio = e.touches[0]), {
  passive: true,
});
capa.addEventListener(
  "touchend",
  (e) => {
    if (!inicio) return;
    const dx = inicio.clientX - e.changedTouches[0].clientX;
    const dy = inicio.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2)
      trocar(Math.sign(dx));
    inicio = null;
  },
  { passive: true },
);
