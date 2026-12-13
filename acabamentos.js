// RNCWEB · cetim em duas faces, vincos longitudinais e nó sobre as hastes
export function fita(c, p, cor) {
  const { curva, linear, local } = p;
  const sombra = cor === "#f4dab0" ? "#9b6648" : "#240413";
  const seda = (x, y, u, v) =>
    linear(
      x,
      y,
      u,
      v,
      sombra,
      cor,
      "#fff1d6",
      cor,
      sombra,
      cor,
      "#ffdeb5",
      cor,
      sombra,
    );
  function face(d, x, y, u, v) {
    c.save();
    c.shadowColor = "#24070d82";
    c.shadowBlur = 5;
    c.shadowOffsetY = 4;
    const forma = curva(d, seda(x, y, u, v));
    c.shadowColor = "transparent";
    c.clip(forma);
    c.strokeStyle = "#ffdaaecc";
    c.lineWidth = 1.2;
    c.stroke(forma);
    c.fillStyle = linear(
      x - 30,
      y - 40,
      u + 25,
      v + 42,
      sombra + "75",
      "#ffffff00",
      sombra + "82",
    );
    c.fill(forma);
    c.restore();
  }
  local(353, 501, -0.12, 1, 1, () => {
    face(
      "M-22 -3C-114 -17 -56 60 -151 78L-120 86L-119 106C-32 88 -75 17 0 11Z",
      -120,
      22,
      -23,
      83,
    );
    face(
      "M5 -8C104 7 37 117 157 124L129 138L142 153C21 149 86 35 6 13Z",
      43,
      20,
      97,
      122,
    );
    face("M-72 -11Q-37 -5 1 -19L7 15Q-40 23 -75 10Z", -48, -21, -43, 23);
    for (const lado of [-1, 1])
      local(
        0,
        0,
        lado === 1 ? -0.22 : 0.09,
        lado,
        lado === 1 ? 1 : 0.88,
        () => {
          face(
            "M4 -8C27 -35 59 -55 79 -46C97 -39 101 9 77 15Q49 24 5 11L10 2C65 2 81 -16 71 -30Q50 -31 8 3Z",
            18,
            -8,
            93,
            -34,
          );
          face(
            "M9 -3Q64 -21 85 -35C111 25 50 24 7 11Q4 2 9 -3",
            23,
            -23,
            37,
            26,
          );
          curva("M8 3Q57 5 81 -15Q71 9 8 6", "#3c0b1655");
          curva("M13 1Q54 -5 74 -22", "#ffdeb698", 0.95);
        },
      );
    face(
      "M-14 -15Q3 -23 17 -15Q10 -7 16 16Q2 24 -17 16Q-11 -2 -14 -15",
      -22,
      8,
      30,
      1,
    );
  });
}

export function raminho(c, p, x, y, a, s) {
  const { local, curva, ponto, sorte, radial } = p;
  local(x, y, a, s, s, () => {
    function brotar(x, y, r, a, n) {
      const u = x + Math.sin(a) * r,
        v = y - Math.cos(a) * r;
      curva(
        `M${x} ${y}Q${(x + u) / 2 - 4} ${(y + v) / 2} ${u} ${v}`,
        "#6a631c",
        0.5 + n * 0.55,
      );
      if (n) {
        for (let i = 0; i < 3; i++)
          brotar(
            u,
            v,
            r * (0.49 + sorte() * 0.32),
            a + (i - 1) * (0.46 + sorte() * 0.54),
            n - 1,
          );
      } else {
        ponto(
          u,
          v,
          4.5,
          radial(u - 1.4, v - 2.5, 6, "#fffce6", "#ffe2a3", "#86551c"),
          5.3,
          a,
        );
        for (let i = 0; i < 5; i++)
          ponto(
            u + Math.cos(i * 1.26) * 3.3,
            v + Math.sin(i * 1.26) * 3.3,
            1.8 + sorte(),
            i % 2 ? "#fffbd8" : "#e9bb64",
          );
      }
    }
    brotar(0, 0, 65, 0, 3);
  });
}
