import { readFile, writeFile } from "node:fs/promises";
import { edicoes } from "../edicoes.js";
import { destaques } from "../loja.js";

const caminho = new URL("../index.html", import.meta.url);
const pagina = await readFile(caminho, "utf8");
const area = /(<aside aria-label="Destaques do catálogo">)[\s\S]*?(<\/aside>)/;
if (!area.test(pagina)) throw new Error("Vitrine inicial ausente");
const capa = pagina.replace(
  area,
  (_, inicio, fim) =>
    inicio + "\n" + destaques(edicoes[0]) + "\n        " + fim,
);
if (process.argv.includes("--check")) {
  if (pagina !== capa)
    throw new Error("Atualize a vitrine com node scripts/atualizar-capa.mjs");
} else if (pagina !== capa) {
  await writeFile(caminho, capa);
}
