export function montarArte(arte) {
  const escala = Math.min(
    2.25,
    Math.max(1, (arte.offsetWidth * devicePixelRatio) / 540),
  );
  const telas = [0, 1, 2].map(() => document.createElement("canvas"));
  function exibir() {
    arte.append(...telas);
    const visibilidade = new IntersectionObserver(([entrada]) =>
      arte.classList.toggle("pausa", !entrada.isIntersecting),
    );
    visibilidade.observe(arte);
  }
  async function local() {
    const { pintar } = await import("./pintura.js");
    for (const [i, tela] of telas.entries()) {
      await new Promise(requestAnimationFrame);
      pintar(tela, i, escala);
    }
    exibir();
  }
  if (!window.OffscreenCanvas || !window.Worker) return local();
  let pintor;
  try {
    pintor = new Worker(new URL("./pintura.js", import.meta.url), {
      type: "module",
    });
    pintor.onmessage = ({ data }) => {
      data.forEach((mapa, i) => {
        const tela = telas[i];
        tela.width = mapa.width;
        tela.height = mapa.height;
        const render = tela.getContext("bitmaprenderer");
        if (render) render.transferFromImageBitmap(mapa);
        else tela.getContext("2d").drawImage(mapa, 0, 0);
        mapa.close();
      });
      pintor.terminate();
      exibir();
    };
    pintor.onerror = () => {
      pintor.terminate();
      local();
    };
    pintor.postMessage({ escala });
  } catch {
    local();
  }
}
