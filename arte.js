export function ilustrador() {
  let cancelar;
  return function renderizar(destino, edicao, detalhe = false) {
    cancelar?.();
    if (!destino) return;
    const largura = detalhe
      ? destino.clientWidth
      : Math.min(2200, innerWidth) * (innerWidth <= 760 ? 0.68 : 0.5);
    const escala = detalhe
      ? Math.max(3, Math.min(6, (largura * devicePixelRatio) / 240))
      : Math.min(2.25, Math.max(1, (largura * devicePixelRatio) / 540));
    const dados = { escala, edicao, detalhe };
    let ativo = true,
      pintor;
    cancelar = () => {
      ativo = false;
      pintor?.terminate();
    };
    const telas = Array.from({ length: detalhe ? 1 : 3 }, () =>
      document.createElement("canvas"),
    );
    function mostrar() {
      if (!ativo) return;
      const antigas = [...destino.querySelectorAll("canvas:not(.saindo)")];
      const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      for (const tela of antigas) {
        if (!suave) {
          tela.remove();
          continue;
        }
        tela.classList.add("saindo");
        const fim = tela.animate(
          [{ opacity: 1 }, { opacity: 0, scale: ".94", rotate: "-4deg" }],
          { duration: 400, fill: "forwards" },
        );
        fim.onfinish = () => tela.remove();
      }
      destino.append(...telas);
      telas.forEach((tela, i) => {
        tela.className = "camada-" + i;
        if (!suave) return;
        tela.animate(
          [
            { opacity: 0, transform: "translateY(5%) rotate(5deg) scale(.88)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: detalhe ? 580 : 760,
            delay: i * 60,
            easing: "cubic-bezier(.15,.84,.16,1)",
            fill: "backwards",
          },
        );
      });
      destino.dataset.flor = edicao.tipo;
    }
    async function local() {
      const { pintar } = await import("./pintura.js");
      for (const [i, tela] of telas.entries()) {
        await new Promise(requestAnimationFrame);
        if (!ativo) return;
        pintar(tela, i, dados);
      }
      mostrar();
    }
    if (!window.OffscreenCanvas || !window.Worker) return local();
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
        mostrar();
      };
      pintor.onerror = () => {
        pintor.terminate();
        if (ativo) local();
      };
      pintor.postMessage(dados);
    } catch {
      local();
    }
  };
}
