import { pincel } from "./botanica.js";

export function desenhar(tela, camada, escala) {
  const c = tela.getContext("2d", { willReadFrequently: true });
  c.scale(escala, escala);
  const {
    ponto,
    curva,
    linear,
    sorte,
    haste,
    folha,
    papoula,
    tulipa,
    anturio,
  } = pincel(c);
  if (camada === 0) {
    folha(354, 390, -1.03, 0.99);
    folha(403, 369, 0.36, 0.87);
    folha(322, 436, -2.25, 1.3);
    for (const [i, d] of [
      "M277 654Q320 570 333 498T353 119",
      "M386 665Q313 492 205 360T136 203",
      "M295 663Q317 540 353 434T484 276",
      "M362 645Q330 573 310 480T100 338",
      "M402 665Q334 540 325 458T470 161",
      "M263 645Q337 481 374 244",
      "M326 667Q308 340 205 209",
      "M412 669Q332 485 155 201",
      "M300 659Q334 504 333 349",
    ].entries())
      haste(d, 9 + (i % 4));
    return;
  }
  if (camada === 1) {
    tulipa(471, 147, 0.59, 0.97);
    tulipa(468, 289, 0.65, 0.92);
    papoula(351, 98, 0.29, 1.03, 0.72, [
      "#661100",
      "#ba2b00",
      "#f73b01",
      "#ff7000",
      "#f93500",
    ]);
    for (let i = 0; i < 17; i++) {
      const x = 92 + sorte() * 147,
        y = 236 + sorte() * 147,
        l = 76 + sorte() * (y - 111);
      curva(
        "M205 211Q" + x + " " + (y - 40) + " " + x + " " + y,
        "#672124",
        2.6,
      );
      for (let t = 0; t < l; t += 0.36) {
        const r = (1 - t / l) * 6 + 3;
        const u = x + 5 * Math.sin(t * 0.057 + i) + r * (sorte() - 0.5) * 2;
        ponto(
          u,
          y + t,
          1 + sorte() * 2.4,
          ["#2c0610", "#690014", "#7d0313", "#af0018", "#43000c"][
            Math.floor(sorte() * 5)
          ],
        );
        if (sorte() < 0.34) ponto(u - 0.8, y + t - 1.3, 0.85, "#f67068");
      }
    }
    return;
  }
  anturio(370, 238, 0.25, 0.98);
  anturio(326, 340, 1.09, 1.08);
  papoula(169, 164, -0.24, 1.09, 0.94, [
    "#4d0900",
    "#86000a",
    "#c80a09",
    "#ed170e",
    "#be0003",
  ]);
  const lazos = [
    "M289 525Q402 503 374 500Q289 500 286 517Q284 530 349 509Q388 500 362 491Q330 490 288 508",
    "M364 501Q424 523 474 560T519 651",
    "M360 495Q394 447 397 522T433 657",
  ];
  for (const d of lazos) {
    curva(d, "#5e0710", 12);
    curva(d, "#bf0304", 9);
    c.setLineDash([2.3, 1.45]);
    curva(d, "#ff4125", 6);
    c.setLineDash([]);
  }
  ponto(
    364,
    497,
    15,
    linear(344, 497, 379, 488, "#480009", "#fe0b00", "#760000"),
    18,
    0.53,
  );
}
