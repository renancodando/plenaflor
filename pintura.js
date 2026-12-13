import { granulo } from "./botanica.js";
import { desenhar, ampliar } from "./buque.js";

export function pintar(tela, camada, { escala, edicao, detalhe }) {
  tela.width = (detalhe ? 300 : 540) * escala;
  tela.height = (detalhe ? 300 : 630) * escala;
  if (detalhe) ampliar(tela, edicao.tipo, escala);
  else desenhar(tela, camada, escala, edicao);
  granulo(tela);
}

if (typeof document === "undefined") {
  self.onmessage = ({ data }) => {
    const telas = Array.from({ length: data.detalhe ? 1 : 3 }, (_, i) => {
      const tela = new OffscreenCanvas(1, 1);
      pintar(tela, i, data);
      return tela.transferToImageBitmap();
    });
    self.postMessage(telas, telas);
  };
}
