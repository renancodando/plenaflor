import { ampliar } from "./buque.js";
import { granulo, pincel } from "./botanica.js";
import { fita, raminho } from "./acabamentos.js";

export function prepararBase(tela, cor) {
  const c = tela.getContext("2d", { willReadFrequently: true });
  c.scale(tela.width / 620, tela.height / (cor ? 256 : 720));
  const p = pincel(c);
  if (cor) {
    p.local(-43, -433, 0.005, 1, 1, () => fita(c, p, cor));
  } else {
    for (let i = 0; i < 16; i++) {
      const a = (i - 7.5) / 8,
        x = 303 + a * 205,
        y = 158 + 130 * a * a;
      p.haste(
        `M${x} ${y} Q${x + 28} 333 305 533 L${305 - a * 59} ${660 + 28 * p.sorte()}`,
        6 + p.sorte() * 5,
      );
    }
    for (const lado of [-1, 1]) {
      p.local(307, 550, 0, lado, 1, () => {
        for (const [x, y, a, s] of [
          [28, -136, -0.25, 1.18],
          [48, -175, -0.86, 1.58],
          [74, -194, -0.21, 1.1],
          [18, -95, -0.4, 1.1],
          [-35, -212, -1.27, 1.87],
        ])
          p.folha(x, y, a, s);
        raminho(c, p, 38, -223, 0.34, 1.4);
        raminho(c, p, 60, -100, 1.06, 1.41);
      });
    }
  }
  granulo(tela);
}
export function prepararFlor(tela, tipo) {
  ampliar(tela, tipo, tela.width / 300);
  granulo(tela);
}
if (typeof document === "undefined") {
  self.onmessage = ({ data: { tipos, cores, resolucao } }) => {
    function enviar(tela, chave) {
      const parte = tela.transferToImageBitmap();
      self.postMessage({ parte, chave }, [parte]);
    }
    for (const cor of [null, ...cores]) {
      const tela = new OffscreenCanvas(
        620 * resolucao,
        (cor ? 256 : 720) * resolucao,
      );
      prepararBase(tela, cor);
      enviar(tela, cor || "base");
    }
    for (const tipo of tipos) {
      const tela = new OffscreenCanvas(440, 440);
      prepararFlor(tela, tipo);
      enviar(tela, tipo);
    }
    self.close();
  };
}
