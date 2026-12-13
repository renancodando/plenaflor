import { granulo } from "./botanica.js";
import { desenhar } from "./buque.js";

export function pintar(tela, camada, escala) {
  tela.width = 540 * escala;
  tela.height = 630 * escala;
  desenhar(tela, camada, escala);
  granulo(tela);
}
if (typeof document === "undefined") {
  self.onmessage = ({ data: { escala } }) => {
    const telas = [0, 1, 2].map((i) => {
      const tela = new OffscreenCanvas(1, 1);
      pintar(tela, i, escala);
      return tela.transferToImageBitmap();
    });
    self.postMessage(telas, telas);
  };
}
