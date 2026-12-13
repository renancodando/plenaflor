export function ilustrador() {
  let cancelar;
  return function renderizar(destino, edicao, detalhe = false) {
    cancelar?.();
    const largura = destino.clientWidth;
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
      destino.replaceChildren(...telas);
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
