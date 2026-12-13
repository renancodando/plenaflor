// RNCWEB · cada corola usa coordenadas locais em torno do receptáculo.
export function especies(c, pincel) {
  const { sorte, linear, radial, ponto, local, curva, miolo } = pincel;
  const { sin, cos, sqrt, PI } = Math;
  const volta = 2 * PI;
  function rosa(clara = false) {
    const tons = clara
      ? ["#823720", "#d66b4a", "#fb9b72", "#ffcda2", "#fff5dd"]
      : ["#38000e", "#770018", "#c20d38", "#ff4061", "#ffab92"];
    ponto(
      0,
      0,
      103,
      radial(0, 0, 104, tons[0], tons[1], tons[1], tons[0] + "00"),
    );
    for (let j = 0; j < 7; j++) {
      const n = 8 - j,
        r = [1, 0.89, 0.73, 0.53, 0.37, 0.22, 0.12][j];
      for (let i = 0; i < n; i++) {
        const a = (volta * i) / n + j * 2.4 + sorte() * 0.31;
        local(
          -1.9 * j,
          -j,
          a,
          r * (1 + sorte() * 0.22),
          r * (0.95 + sorte() * 0.18),
          () => {
            const t = 12 * sorte(),
              u = 10 * sorte();
            const borda = `M-56 -44 Q-64 -78 -32 ${-87 - u} Q-12 -102 2 -98 Q${45 - t} -108 52 ${-76 + t} Q68 -56 41 -22`;
            const forma = new Path2D(borda + " C30 8 -48 -4 -56 -44Z");
            c.fillStyle = radial(6, -16, 92, ...tons);
            c.shadowColor = tons[0] + "b3";
            c.shadowBlur = 8 * r;
            c.shadowOffsetY = 4 * r;
            c.fill(forma);
            c.shadowColor = "transparent";
            c.save();
            c.clip(forma);
            for (let k = 0; k < 72; k++) {
              const x = sorte() * 120 - 60;
              curva(
                `M${x} -103 Q${x - 8} -69 ${x * 0.16} -23`,
                sorte() > 0.47 ? "#fff2bc36" : "#66123240",
                0.38 + sorte() * 0.56,
              );
            }
            c.fillStyle = linear(
              -60,
              -38,
              49,
              -70,
              tons[0] + "bc",
              tons[1] + "62",
              "#fff9b608",
              tons[0] + "40",
            );
            c.fill(forma);
            c.restore();
            curva(
              borda + `Q58 -71 34 ${-86 + t} Q25 -93 -10 -91 Q-49 -90 -56 -44`,
              linear(
                -60,
                -50,
                41,
                -82,
                tons[0],
                tons[3],
                tons[4],
                tons[3],
                tons[2],
              ),
            );
            curva(borda, tons[4] + "a0", 1.1);
          },
        );
      }
    }
  }
  function composta(tipo) {
    const sol = tipo === "girassol",
      anemona = tipo === "anemona";
    const cores = sol
      ? ["#732600", "#e67802", "#ffc815", "#ffeb66"]
      : anemona
        ? ["#100520", "#500829", "#97265c", "#f698b2"]
        : ["#870630", "#eb225e", "#ff8aa1", "#ffe3c4"];
    const forma = sol
      ? "M0 -31 Q-24 -77 -4 -104 L1 -114 Q22 -80 0 -31"
      : anemona
        ? "M0 -9 C-62 -47 -61 -102 -29 -105 Q-2 -114 22 -105 C76 -109 63 -30 0 -9"
        : "M0 -4 C-13 -22 -60 -96 -35 -94 L-21 -107 L-13 -102 L-3 -110 L10 -103 L23 -110 C64 -85 12 -5 0 -4";
    for (let j = 0; j < (tipo === "cosmo" ? 1 : 2); j++) {
      const n = sol ? 27 : anemona ? 6 : 9;
      for (let i = 0; i < n; i++) {
        const a = (volta * i) / n + j * 0.37 + sorte() * 0.07;
        local(0, 0, a, 1, 1.01 + sorte() * 0.13 - j * 0.18, () => {
          c.shadowColor = "#39120780";
          c.shadowBlur = sol ? 3 : 9;
          const petala = curva(forma, radial(0, -6, 111, ...cores));
          c.shadowColor = "transparent";
          c.clip(petala);
          for (let k = 0; k < (sol ? 19 : 78); k++) {
            const x = (sorte() - 0.5) * (sol ? 26 : 110);
            curva(
              `M${x} -115 Q${x * 1.12} -68 0 -8`,
              sorte() > 0.55 ? "#fff4bb55" : "#60012d35",
              0.35 + sorte() * 0.98,
            );
          }
          c.fillStyle = linear(
            -35,
            -69,
            40,
            -74,
            "#1e000e72",
            "#fffde821",
            "#5a000d30",
            "#fff3a335",
            "#5b001162",
          );
          c.fill(petala);
          c.strokeStyle = "#ffefd999";
          c.lineWidth = 1.6;
          c.stroke(petala);
        });
      }
    }
    if (!anemona && !sol) {
      miolo(21);
      return;
    }
    const raio = sol ? 51 : 30;
    ponto(
      0,
      0,
      raio,
      radial(
        -9,
        -10,
        raio,
        ...(sol
          ? ["#413217", "#2c1007", "#7d4005"]
          : ["#130722", "#131021", "#311439"]),
      ),
    );
    const n = sol ? 1250 : 460;
    for (let i = 0; i < n; i++) {
      const a = i * 2.399963,
        r = sqrt(i / n) * raio;
      ponto(
        cos(a) * r,
        sin(a) * r,
        1.35,
        sol ? (i % 3 ? "#381509" : "#603508") : "#070414",
        1.95,
        a,
      );
      ponto(
        cos(a) * r - 0.54,
        sin(a) * r - 0.8,
        0.63,
        sol ? (i % 4 ? "#c6862e" : "#ffdd5b") : "#a7a3cc",
      );
    }
  }
  return { rosa, composta };
}
