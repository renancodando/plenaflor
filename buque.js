import { pincel } from "./botanica.js";
import { especies } from "./especies.js";

const vermelha = ["#480000", "#730005", "#c30600", "#f21c05", "#d6000c"];
const laranja = ["#671000", "#aa2400", "#fa4901", "#ff8200", "#fe4200"];

function flor(c, p, tipo, x, y, a, s, h = s) {
  const { rosa, composta } = especies(c, p);
  if (tipo === "papoula" || tipo === "laranja")
    p.papoula(x, y, a, s, h, tipo === "papoula" ? vermelha : laranja);
  else if (tipo === "tulipa") p.tulipa(x, y, a, s);
  else
    p.local(x, y, a, s, h, () => {
      if (tipo === "rosa" || tipo === "marfim") rosa(tipo === "marfim");
      else composta(tipo);
    });
}

export function ampliar(tela, tipo, escala) {
  const c = tela.getContext("2d", { willReadFrequently: true });
  c.scale(escala, escala);
  flor(c, pincel(c), tipo, 150, 150, -0.24, tipo === "tulipa" ? 2.13 : 1);
}

function amaranto(p, origem = 205) {
  const { sorte, curva, ponto } = p;
  for (let i = 0; i < 15; i++) {
    const x = 90 + sorte() * 151,
      y = 235 + sorte() * 136,
      l = 80 + sorte() * (y - 113);
    curva(`M${origem} 211Q${x} ${y - 40} ${x} ${y}`, "#672124", 2.6);
    for (let t = 0; t < l; t += 0.48) {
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
}

function fita(p, cor) {
  const { curva, linear } = p;
  const seda = (x, y, u, v) =>
    linear(x, y, u, v, "#3a0709", cor, "#ffca9f", cor, "#420710", cor);
  curva(
    "M353 501Q421 501 439 558T535 605L505 619L507 638Q440 612 420 560Q405 524 353 511",
    seda(396, 529, 493, 601),
  );
  curva(
    "M352 493Q459 426 432 503Q415 562 352 508L367 505Q424 527 419 485Q407 480 363 510",
    seda(361, 469, 448, 527),
  );
  curva(
    "M361 509Q405 551 392 597L381 652L410 638Q444 566 374 497",
    seda(368, 569, 431, 566),
  );
  curva(
    "M281 498Q319 503 361 488L370 519Q320 540 280 526Q286 512 281 498",
    seda(313, 493, 323, 534),
  );
  curva(
    "M346 485Q363 477 374 487Q368 510 379 522Q358 530 343 519Q353 505 346 485",
    seda(342, 515, 379, 500),
  );
}

export function desenhar(tela, camada, escala, { tipo, cor }) {
  const c = tela.getContext("2d", { willReadFrequently: true });
  c.scale(escala, escala);
  const p = pincel(c);
  const { folha, haste, anturio } = p;
  const abrir = (...args) => flor(c, p, ...args);
  if (camada === 0) {
    folha(347, 384, -1.03, 0.95);
    folha(391, 379, 0.28, 0.88);
    folha(322, 436, -2.25, 1.3);
    folha(361, 388, -1.91, 1.45);
    folha(325, 471, -0.53, 1.1);
    for (const [i, d] of [
      "M277 654Q320 570 333 498T353 119",
      "M386 665Q313 492 205 360T148 203",
      "M295 663Q317 540 353 434T465 276",
      "M362 645Q330 573 310 480T148 330",
      "M402 665Q334 540 325 458T460 154",
      "M263 645Q337 481 374 244",
      "M326 667Q308 340 205 209",
      "M412 669Q332 485 155 201",
      "M300 659Q334 504 333 330",
    ].entries())
      haste(d, 9 + (i % 4));
    return;
  }
  if (camada === 1) {
    if (tipo === "papoula" || tipo === "rosa") amaranto(p);
    else {
      folha(250, 340, -2.88, 0.92);
      folha(236, 224, -1.46, 1.17);
    }
    if (tipo === "tulipa") {
      for (const [x, y, a, s] of [
        [165, 290, -0.86, 1.42],
        [207, 144, -0.52, 1.47],
        [331, 108, 0.18, 1.65],
        [460, 148, 0.46, 1.26],
        [448, 277, 0.54, 1.48],
      ])
        abrir(tipo, x, y, a, s);
    } else if (tipo === "papoula") {
      abrir("tulipa", 466, 150, 0.53, 0.99);
      abrir("tulipa", 465, 282, 0.65, 0.94);
      abrir("laranja", 346, 112, 0.31, 1.04, 0.73);
    } else {
      abrir(tipo, 453, 165, 0.62, 0.62, 0.7);
      abrir(tipo, 435, 284, 0.34, 0.75, 0.62);
      abrir(tipo === "rosa" ? "marfim" : tipo, 334, 111, 0.3, 0.94, 0.85);
      if (tipo !== "rosa") abrir(tipo, 166, 323, -0.44, 0.64, 0.6);
    }
    return;
  }
  if (tipo === "papoula") {
    anturio(373, 240, 0.23, 1.01);
    anturio(331, 337, 0.88, 1.08);
    abrir(tipo, 175, 169, -0.29, 1.04, 0.93);
  } else if (tipo === "tulipa") {
    abrir(tipo, 245, 231, -0.42, 1.55);
    abrir(tipo, 359, 228, 0.21, 1.74);
    abrir(tipo, 327, 337, 0.5, 1.4);
  } else {
    abrir(tipo, 184, 192, -0.31, 1.08, 0.97);
    abrir(tipo === "anemona" ? "marfim" : tipo, 326, 301, 0.24, 0.89, 0.84);
    if (tipo === "cosmo" || tipo === "girassol")
      abrir("cosmo", 243, 350, 0.3, 0.54, 0.49);
  }
  fita(p, cor);
}
