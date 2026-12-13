import { montarArte } from "./arte.js";
import { produtos } from "./catalogo.js";
import { iniciar, vitrine } from "./loja.js";
iniciar();

const arte = document.querySelector(".arte");
const capa = document.querySelector(".capa");
const reduzir = matchMedia("(prefers-reduced-motion:reduce)");
const temas = [
  ["#e20e03", 0],
  ["#a81250", -33],
  ["#a34b00", 36],
  ["#652aa1", -78],
  ["#a70021", -14],
  ["#096459", 157],
];
let atual = 0;
function trocar(passo = 0) {
  atual = (atual + passo + temas.length) % temas.length;
  const [cor, matiz] = temas[atual];
  document.documentElement.style.setProperty("--cor", cor);
  arte.style.filter = matiz ? "hue-rotate(" + matiz + "deg)" : "none";
  document.querySelector("#edicao").textContent = "0" + (atual + 1) + " / 06";
  const painel = document.querySelector("aside");
  painel.innerHTML = [0, 1]
    .map((i) => vitrine(produtos[(atual * 2 + i) % produtos.length], true))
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
montarArte(arte);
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
