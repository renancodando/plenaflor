// A lente recorta somente a vizinhança do ponteiro nas três camadas já pintadas.
export function instalarLente(arte, abrir) {
  const vidro = document.createElement("div");
  vidro.className = "vidro";
  const lente = document.createElement("canvas");
  lente.width = lente.height = 388;
  vidro.append(lente);
  document.body.append(vidro);
  const c = lente.getContext("2d");
  let quadro;
  const ocultar = () => {
    cancelAnimationFrame(quadro);
    vidro.classList.remove("visivel");
  };
  const preciso = matchMedia(
    "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
  );
  arte.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !preciso.matches || !arte.dataset.flor)
      return;
    cancelAnimationFrame(quadro);
    quadro = requestAnimationFrame(() => {
      const u = e.offsetX / arte.clientWidth,
        v = e.offsetY / arte.clientHeight;
      const r = vidro.offsetWidth / (2 * arte.clientWidth * 2.15);
      c.clearRect(0, 0, 388, 388);
      for (const camada of arte.querySelectorAll("canvas:not(.saindo)")) {
        const d = r * camada.width;
        c.drawImage(
          camada,
          u * camada.width - d,
          v * camada.height - d,
          2 * d,
          2 * d,
          0,
          0,
          388,
          388,
        );
      }
      vidro.style.transform =
        "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
      vidro.classList.add("visivel");
    });
  });
  arte.addEventListener("pointerleave", ocultar);
  arte.addEventListener("click", () => {
    ocultar();
    abrir.click();
  });
  window.addEventListener("scroll", ocultar, { passive: true });
  return ocultar;
}
