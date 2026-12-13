// RNCWEB • desenho botânico em coordenadas locais, com variação reproduzível
const { sin, cos, PI, pow } = Math,
  volta = PI * 2;
export function pincel(c, semente = 154) {
  const sorte = () =>
    (semente = (Math.imul(semente, 1664525) + 1013904223) >>> 0) / 4294967296;
  function local(x, y, angulo, sx, sy, pintar) {
    c.save();
    c.translate(x, y);
    c.rotate(angulo);
    c.scale(sx, sy);
    pintar();
    c.restore();
  }
  function degradar(g, cores) {
    cores.forEach((cor, i) => g.addColorStop(i / (cores.length - 1), cor));
    return g;
  }
  const linear = (x, y, a, b, ...cores) =>
    degradar(c.createLinearGradient(x, y, a, b), cores);
  const radial = (x, y, r, ...cores) =>
    degradar(c.createRadialGradient(x, y, 0, x, y, r), cores);
  function curva(d, cor, largura = 0) {
    const caminho = new Path2D(d);
    if (largura) {
      c.strokeStyle = cor;
      c.lineWidth = largura;
      c.stroke(caminho);
    } else {
      c.fillStyle = cor;
      c.fill(caminho);
    }
    return caminho;
  }
  function ponto(x, y, r, cor, altura = r, a = 0) {
    c.fillStyle = cor;
    c.beginPath();
    c.ellipse(x, y, r, altura, a, 0, volta);
    c.fill();
  }
  function haste(d, r = 10) {
    for (const [k, cor] of [
      [1, "#392110"],
      [0.91, "#68601d"],
      [0.68, "#8d8526"],
      [0.5, "#454610"],
      [0.2, "#6e681e"],
    ])
      curva(d, cor, r * k);
    c.save();
    c.translate(-r * 0.27, 0);
    curva(d, "#fff8af99", r * 0.12);
    c.restore();
  }
  function folha(x, y, a, s) {
    local(x, y, a, s, s, () => {
      const forma = curva(
        "M0 0Q38 -90 120 -6Q146 19 154 43C112 -13 86 40 0 0",
        linear(
          5,
          -30,
          132,
          15,
          "#282510",
          "#666922",
          "#b9bb52",
          "#40420f",
          "#737307",
          "#242500",
        ),
      );
      c.clip(forma);
      for (let i = -25; i < 28; i += 0.42 + sorte())
        curva(
          "M0 0 Q88 " + (-34 + i * 1.7) + " 151 39",
          sorte() > 0.56 ? "#20170760" : "#faffaf66",
          sorte() * 0.85,
        );
      curva("M0 0 Q88 -34 151 39", "#efe78a", 1.2);
    });
  }
  function miolo(r, tom = "#f7b812") {
    c.save();
    c.scale(r / 32, r / 32);
    ponto(0, 0, 39, radial(-2, -5, 40, "#43340a", "#241505", "#54140000"));
    for (let i = 0; i < 315; i++) {
      const a = sorte() * volta,
        l = 13 + sorte() * 24,
        x = l * cos(a),
        y = l * sin(a);
      curva(
        "M0 0Q" + (x * 0.56 + 4) + " " + y * 0.5 + " " + x + " " + y,
        i % 2 ? "#6d400a" : "#f5b322",
        0.52,
      );
      ponto(
        x,
        y,
        0.48 + sorte() * 0.82,
        i % 4 ? tom : "#943507",
        1.9 + sorte(),
        a + 0.85,
      );
    }
    ponto(0, 0, 14, radial(-4, -4, 16, "#9b9931", "#4d4e12", "#242205"));
    for (let i = 0; i < 14; i++)
      local(0, 0, i * 0.45, 1, 1, () =>
        curva("M0 0Q-3 -6 0 -13", "#d6b03b", 1.15),
      );
    c.restore();
  }
  function papoula(x, y, a, s, h, cores) {
    local(x, y, a, s, h, () => {
      for (let i = 0; i < 7; i++)
        local(
          0,
          0,
          [0, 2.1, 4.4, 1.18, 3.26, 5.43, 2.1][i] + sorte() * 0.32,
          1,
          1,
          () => {
            const raio = (i === 6 ? 67 : 96) + sorte() * 21;
            const inclina = sorte() - 0.5;
            const dobra = (t) =>
              sin(t * 11 + i + cos(7 * t)) +
              0.5 * sin(t * 28 + i) +
              0.25 * cos(t * 57 + i) +
              0.14 * sin(t * 137) +
              0.1 * sin(t * 214 + i);
            const borda = (t) => {
              const l =
                raio *
                (1 -
                  0.22 * pow(Math.abs(t), 3) +
                  0.048 * dobra(t) +
                  0.102 * cos(t * 4 + i) +
                  0.25 * inclina * t);
              return [l * sin(t * 0.99), -l * cos(t * 0.99)];
            };
            let p = new Path2D();
            p.moveTo(-4, 9);
            p.bezierCurveTo(-20, -25, -97, -10, ...borda(-1));
            for (let j = -240; j <= 240; j++) p.lineTo(...borda(j / 240));
            p.bezierCurveTo(101, -7, 28, -23, -4, 9);
            c.shadowColor = "#330007b3";
            c.shadowBlur = 6;
            c.fillStyle = radial(3, 2, raio * 1.08, ...cores);
            c.fill(p);
            c.shadowBlur = 0;
            for (let j = -210; j <= 210; j++) {
              const t = j / 210,
                [u, v] = borda(t);
              const z = dobra(t + 0.05) - dobra(t) + 0.43 * sin(8 * t + i);
              const forte = z > 0 ? "#ffbb83" : "#300005";
              c.globalAlpha = Math.min(0.36, Math.abs(z) * 0.19);
              curva(
                `M0 1 C${u * 0.43 + 12 * inclina} ${v * 0.23} ${u * 0.92 + inclina * 40} ${v * 0.52} ${u} ${v}`,
                forte,
                1.2,
              );
              c.globalAlpha = sorte() * 0.37;
              curva(
                `M${u} ${v} q${inclina * 13} ${9 + sorte() * 11} ${-u * 0.33} ${-v * 0.38}`,
                sorte() > 0.42 ? "#ffcf9b" : "#710507",
                0.44,
              );
            }
            c.globalAlpha = 1;
            c.fillStyle = linear(
              0,
              -raio,
              0,
              -20,
              "#fff4d014",
              "#5000000a",
              "#40000064",
              "#370000b8",
            );
            c.fill(p);
            c.fillStyle = linear(
              -70,
              0,
              65,
              4,
              "#fff1d46e",
              "#fff1d400",
              "#5c00002a",
              "#ffd39716",
              "#37000065",
            );
            c.fill(p);
            c.lineWidth = 1;
            c.strokeStyle = "#fff4c799";
            c.stroke(p);
          },
        );
      miolo(31);
    });
  }
  function tulipa(x, y, a, s) {
    local(x, y, a, s, s, () => {
      for (let i = 0; i < 6; i++)
        local(
          (i % 2 ? 1 : -1) * (16 - i * 4),
          -9 + i * 4,
          (i % 2 ? 1 : -1) * (0.53 - i * 0.12),
          1,
          1,
          () => {
            let p = curva(
              "M0 43 C-38 30 -38 -39 -14 -55 Q-2 -62 10 -54 C39 -48 38 25 0 43",
              linear(
                -30,
                4,
                29,
                -5,
                "#57121a",
                "#ffecd2",
                "#fff6df",
                "#f1a569",
                "#98041a",
              ),
            );
            c.clip(p);
            for (let j = -24; j <= 24; j += 0.55) {
              const len = 35 + 27 * cos(j * 0.32 + i) + sorte() * 26;
              const punta = 43 - len;
              curva(
                "M0 43 Q" + (j * 1.45 + 16) + " 12 " + j + " " + punta,
                Math.abs(j) < 17
                  ? linear(
                      5,
                      38,
                      -10,
                      -47,
                      "#4a1713",
                      "#ae0018",
                      "#df0807",
                      "#fff0bb",
                    )
                  : "#fef1ba88",
                sorte() * 1.85,
              );
            }
            curva("M-18 -53Q-41 -1 -1 42", "#fff2cf", 2);
          },
        );
    });
  }
  function anturio(x, y, a, s) {
    local(x, y, a, s, s, () => {
      c.shadowColor = "#3403066b";
      c.shadowBlur = 9;
      const forma = curva(
        "M0 1C-16 -63 -99 -25 -65 18C-52 42 4 45 21 95C28 69 88 18 62 -15C43 -48 9 -37 0 1",
        linear(
          -53,
          22,
          54,
          5,
          "#ffaf88",
          "#c72916",
          "#f77757",
          "#f74e3b",
          "#ad2518",
          "#ff8f69",
        ),
      );
      c.shadowBlur = 0;
      c.save();
      c.clip(forma);
      for (let i = 0; i < 450; i++) {
        const a = (i / 450) * volta,
          t =
            cos(13 * a + sin(a * 6)) +
            0.32 * cos(54 * a) +
            0.15 * sin(117 * a) +
            sorte() * 0.2;
        c.globalAlpha = Math.abs(t) * 0.13;
        curva(
          "M0 0 Q" +
            (48 * cos(a) - 28) +
            " " +
            (40 * sin(a) - 4) +
            " " +
            112 * cos(a) +
            " " +
            112 * sin(a),
          t > 0 ? "#ffedc3" : "#ab1006",
          1.4,
        );
      }
      for (let lado of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
          const y = i * 13 - 5,
            x = lado * (70 - i * 6);
          const d = `M${y * 0.21} ${y} q${x * 0.55} ${-44 + i * 4} ${x} ${-25 + i * 3}`;
          curva(d, "#7d170836", 4);
          curva(d, "#ffedd7b0", 1.1);
        }
      }
      c.fillStyle = linear(
        -45,
        60,
        42,
        -21,
        "#fffbe000",
        "#fffbea72",
        "#fffbe000",
        "#fffde045",
        "#f4ac6700",
      );
      c.fill(forma);
      c.restore();
      c.strokeStyle = "#ffccac";
      c.lineWidth = 1.3;
      c.stroke(forma);
      curva("M0 0Q9 35 21 94", "#ffc392", 1.5);
      local(0, 0, 0.45, 1, 1, () => {
        curva(
          "M-7 0Q-6 -85 1 -80Q8 -78 7 0Q0 8 -7 0",
          linear(-7, 0, 7, 0, "#b4580c", "#ffee7a", "#e69909", "#bc4f0b"),
        );
        for (let i = 0; i < 320; i++) {
          const y = sorte() * 76;
          pontoPolen(y);
        }
        function pontoPolen(y) {
          ponto(
            (sorte() - 0.5) * (12 - y * 0.08),
            -y,
            0.67,
            sorte() > 0.55 ? "#ffed87" : "#80330098",
          );
        }
      });
    });
  }
  return {
    ponto,
    local,
    curva,
    linear,
    radial,
    sorte,
    haste,
    folha,
    miolo,
    papoula,
    tulipa,
    anturio,
  };
}
export function granulo(tela) {
  const c = tela.getContext("2d");
  const pixels = c.getImageData(0, 0, tela.width, tela.height);
  const d = pixels.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const v = (Math.random() + Math.random() - 1) * 26;
    d[i] += v;
    d[i + 1] += v;
    d[i + 2] += v;
  }
  c.putImageData(pixels, 0, 0);
}
