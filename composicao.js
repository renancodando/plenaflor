// Conversão entre a bancada de 620 × 720 e os alvos de toque.
export function organizar(tela, posicoes, redesenhar) {
  const bancada = tela.parentElement;
  const originais = posicoes.map((p) => p.slice());
  let quadro, arrasto;
  const atualizar = () => {
    cancelAnimationFrame(quadro);
    quadro = requestAnimationFrame(redesenhar);
  };
  const campo = document.createElement("div");
  campo.className = "hastes";
  campo.setAttribute("role", "group");
  campo.setAttribute(
    "aria-label",
    "Arraste as flores ou use as setas para movê-las",
  );
  bancada.append(campo);
  function mover(i, x, y) {
    const [u, v] = originais[i];
    const limite = Math.max(1, Math.hypot(x - u, y - v) / 48);
    const ponto = posicoes[i];
    ponto[0] = u + (x - u) / limite;
    ponto[1] = v + (y - v) / limite;
    ponto[3] = originais[i][3] + (ponto[0] - u) / 240;
    const estilo = campo.children[i].style;
    estilo.left = (ponto[0] * 100) / 620 + "%";
    estilo.top = (ponto[1] * 100) / 720 + "%";
    atualizar();
  }
  const controles = posicoes.map(([u, v], i) => {
    const alvo = document.createElement("button");
    alvo.type = "button";
    campo.append(alvo);
    mover(i, u, v);
    alvo.onpointerdown = (e) => {
      if (arrasto || e.button !== 0) return;
      const caixa = campo.getBoundingClientRect();
      const [x, y] = posicoes[i];
      arrasto = {
        id: e.pointerId,
        x,
        y,
        u: e.clientX,
        v: e.clientY,
        escala: 620 / caixa.width,
      };
      alvo.setPointerCapture(e.pointerId);
    };
    alvo.onpointermove = (e) => {
      if (e.pointerId !== arrasto?.id) return;
      mover(
        i,
        arrasto.x + (e.clientX - arrasto.u) * arrasto.escala,
        arrasto.y + (e.clientY - arrasto.v) * arrasto.escala,
      );
    };
    alvo.onlostpointercapture = () => (arrasto = null);
    alvo.onkeydown = (e) => {
      const [x, y] = posicoes[i];
      const direcoes = {
        ArrowLeft: [x - 10, y],
        ArrowRight: [x + 10, y],
        ArrowUp: [x, y - 10],
        ArrowDown: [x, y + 10],
        Home: [u, v],
      };
      if (!direcoes[e.key]) return;
      e.preventDefault();
      mover(i, ...direcoes[e.key]);
    };
    alvo.onclick = (e) => {
      if (!e.detail) mover(i, u, v);
    };
    return alvo;
  });
  let rodada = 0;
  document.querySelector("#recompor").onclick = () => {
    rodada++;
    for (const [i, [x, y]] of originais.entries()) {
      const angulo = (i + 1) * 2.39996 + rodada * 1.7;
      const r = rodada % 4 === 0 ? 0 : 32 + 10 * Math.sin(i + rodada);
      mover(i, x + r * Math.cos(angulo), y + r * Math.sin(angulo));
    }
  };
  return (nomes) =>
    controles.forEach((controle, i) => {
      controle.setAttribute(
        "aria-label",
        nomes[i] +
          " " +
          (i + 1) +
          ". Mova com as setas. Enter restaura a posição.",
      );
    });
}

export async function salvarPoster(tela, nomes, cor) {
  await document.fonts.ready;
  const poster = document.createElement("canvas");
  poster.width = 1080;
  poster.height = 1350;
  const c = poster.getContext("2d");
  const luz = c.createRadialGradient(510, 526, 110, 500, 650, 880);
  luz.addColorStop(0, "#823949");
  luz.addColorStop(1, "#240912");
  c.fillStyle = luz;
  c.fillRect(0, 0, 1080, 1350);
  c.fillStyle = "#fff1dd";
  c.textAlign = "center";
  c.font = "74px Archivo, sans-serif";
  c.fillText("RNCWEB", 540, 110);
  c.strokeStyle = "#ffce9799";
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(540, 636, 404, 456, 0, 0, Math.PI * 2);
  c.stroke();
  c.shadowBlur = 34;
  c.shadowColor = "#18030cad";
  c.shadowOffsetY = 24;
  c.drawImage(tela, 109, 136, 862, 1001);
  c.shadowColor = "transparent";
  c.font = "italic 76px Bodoni, serif";
  c.fillText("Em plena flor.", 540, 1195);
  c.font = "500 27px Inter, sans-serif";
  c.fillText(nomes.join("   ·   ") + "   /   Fita " + cor, 540, 1272, 980);
  poster.toBlob((arquivo) => {
    if (!arquivo) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(arquivo);
    link.download = "RNCWEB-meu-buque.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 15000);
  });
}
