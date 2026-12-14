import { loja, produtos } from "./catalogo.js";
const dinheiro = (n) => n===null?'a confirmar':"R$ " + n.toLocaleString("pt-BR");
function foto(p, adiar = false) {
  const base = "produtos/" + (p.imagem||p.id);
  const imagem = `<img width="418" height="418" ${adiar ? "data-src" : "src"}="${p.foto||base+".webp"}" alt="${p.flores}" fetchpriority="${adiar ? "auto" : "high"}" loading="${adiar ? "lazy" : "eager"}">`;
  if (!p.avif || p.foto) return imagem;
  return `<picture><source type="image/avif" ${adiar ? "data-srcset" : "srcset"}="${base}.avif">${imagem}</picture>`;
}

function vitrine(p, destaque = false) {
  return `<button class="item" data-id="${p.id}" aria-haspopup="dialog"><span class="foto" style="--fundo:${p.fundo}">${foto(p, !destaque)}</span><span class="legenda"><strong>${p.nome}</strong><span>${dinheiro(p.preco)}</span><span class="mais" aria-hidden="true">+</span></span>${destaque ? "" : `<span class="ingredientes">${p.flores}</span>`}</button>`;
}
export function destaques(edicao) {
  const destaques = edicao.produtos
    .map((id) => produtos.find((p) => p.id === id))
    .filter(Boolean);
  return [...new Set([...destaques, ...produtos])]
    .slice(0, 2)
    .map((p) => vitrine(p, true))
    .join("");
}
export function iniciar() {
  const filtros = document.querySelector(".filtros");
  const fotos = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas)
        if (entrada.isIntersecting) {
          const foto = entrada.target;
          const fonte = foto.previousElementSibling;
          if (fonte?.dataset.srcset) fonte.srcset = fonte.dataset.srcset;
          foto.src = foto.dataset.src;
          fotos.unobserve(foto);
        }
    },
    { rootMargin: "200px" },
  );
  function filtrar(grupo) {
    fotos.disconnect();
    filtros
      .querySelectorAll("button")
      .forEach((b) => b.setAttribute("aria-pressed", b.textContent === grupo));
    document.querySelector(".grade").innerHTML = produtos
      .filter((p) => grupo === "Todos" || p.grupo === grupo)
      .map((p) => vitrine(p))
      .join("");
    document
      .querySelectorAll(".grade img")
      .forEach((foto) => fotos.observe(foto));
  }
  for (const nome of new Set(["Todos", ...produtos.map((p) => p.grupo)])) {
    const botao = document.createElement("button");
    botao.textContent = nome;
    botao.onclick = () => filtrar(nome);
    filtros.append(botao);
  }
  const entrada = new IntersectionObserver(
    ([evento]) => {
      if (!evento.isIntersecting) return;
      entrada.disconnect();
      if (!filtros.querySelector("[aria-pressed=true]")) filtrar("Todos");
    },
    { rootMargin: "460px" },
  );
  entrada.observe(document.querySelector("#colecao"));
  return montarPainel();
}

function montarPainel() {
  const painel = document.querySelector(
      "dialog[aria-labelledby=painel-titulo]",
    ),
    conteudo = painel.querySelector(".conteudo");
  const quantidades = new Map();
  let cartao = "",
    envio = "retirada",
    data = "",
    bairro = "";
  try {
    const salvo = JSON.parse(localStorage.getItem(loja.chave) || "{}");
    for (const { id } of produtos)
      if (Number.isInteger(salvo[id]) && salvo[id] > 0 && salvo[id] <= 99)
        quantidades.set(id, salvo[id]);
  } catch {}
  function atualizar() {
    const total = [...quantidades.values()].reduce((a, b) => a + b, 0);
    document.querySelector("#total").textContent = total;
    const retomar = document.querySelector(".retomar");
    retomar.hidden = total === 0;
    const valor = produtos.reduce(
      (soma, p) => soma + p.preco * (quantidades.get(p.id) || 0),
      0,
    );
    retomar.textContent =
      "Sacola (" + total + ")   ·   " + dinheiro(valor) + "  →";
    document
      .querySelector(".sacola")
      .setAttribute("aria-label", "Sacola, " + total + " itens");
    try {
      localStorage.setItem(
        loja.chave,
        JSON.stringify(Object.fromEntries(quantidades)),
      );
    } catch {}
  }
  atualizar();
  function abrir(titulo, html) {
    conteudo.innerHTML =
      `<h2 tabindex="-1" id="painel-titulo">${titulo}</h2>` + html;
    if (!painel.open) painel.showModal();
    conteudo.querySelector("h2").focus({ preventScroll: true });
    painel.scrollTop = 0;
  }
  painel.querySelector(".fechar").onclick = () => painel.close();
  painel.onclick = (e) => {
    if (e.target !== painel) return;
    const r = painel.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      painel.close();
  };
  const explorar =
    '<a class="acao" href="#colecao">Escolher buquês <span>→</span></a>';
  document.querySelector(".menu")?.addEventListener("click", () =>
    abrir(
      "Menu",
      `
<nav><a href="#">Em plena flor</a><a href="#atelie">Ateliê de flores</a><a href="#colecao">Comprar buquês</a><button data-cartao>Escrever cartão</button><button data-sacola>Minha sacola</button></nav>
<details><summary>Como funciona a entrega?</summary><p>Se preferir receber em casa, informe seu bairro na sacola. Confirmamos a disponibilidade das flores, o endereço e o horário pelo WhatsApp. A retirada é gratuita.</p></details>`,
    ),
  );
  painel.addEventListener("click", (e) => {
    if (e.target.closest('a[href^="#"]')) painel.close();
  });
  function detalhe(p) {
    abrir(
      p.nome,
      `
 <div class="foto" style="--fundo:${p.fundo}">${foto(p)}</div>
 <p>${p.flores}.</p>
 <div class="linha"><b>${dinheiro(p.preco)}</b><span>Cartão incluso</span></div>
 <button class="acao" id="incluir">Adicionar à sacola <span>+</span></button>
 <button class="secundaria" data-cartao>Personalizar cartão</button>`,
    );
    painel.querySelector("#incluir").onclick = () => {
      quantidades.set(p.id, Math.min(99, (quantidades.get(p.id) || 0) + 1));
      atualizar();
      sacola();
    };
  }
  function escrever() {
    const volta = painel.querySelector("#incluir");
    abrir(
      "Seu cartão",
      `
 <p>O que você diria se entregasse estas flores em mãos?</p>
 <form><label for="mensagem">Mensagem e assinatura</label><textarea rows="6" id="mensagem" maxlength="280" placeholder="Para você, que…"></textarea><output></output>
 <button class="acao">Guardar cartão <span>→</span></button></form>`,
    );
    const mensagem = painel.querySelector("textarea");
    mensagem.value = cartao;
    mensagem.oninput = () =>
      (painel.querySelector("output").textContent =
        mensagem.value.length + " / 280");
    mensagem.oninput();
    painel.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      cartao = mensagem.value.trim();
      if (volta && ultimo) detalhe(ultimo);
      else if (quantidades.size) sacola();
      else
        abrir(
          cartao ? "Cartão pronto" : "Sem cartão",
          "<p>Agora escolha as flores para o seu presente.</p>" + explorar,
        );
    };
  }
  function sacola() {
    if (!quantidades.size) {
      abrir(
        "Sua sacola",
        "<p>Você ainda não escolheu nenhum buquê.</p>" + explorar,
      );
      return;
    }
    const itens = produtos.filter((p) => quantidades.has(p.id));
    const subtotal = itens.reduce(
      (v, p) => v + p.preco * quantidades.get(p.id),
      0,
    );
    abrir(
      "Sua sacola",
      `<div class="itens">${itens
        .map((p) => {
          const n = quantidades.get(p.id);
          return `<div class="linha produto">
 <img src="${p.foto||"produtos/"+(p.imagem||p.id)+".webp"}" alt=""><div><strong>${p.nome}</strong>
 <div class="ajuste"><button aria-label="${n === 1 ? "Remover" : "Diminuir"} ${p.nome}" data-menos="${p.id}">−</button>${n}<button aria-label="Aumentar ${p.nome}" data-mais="${p.id}" ${n === 99 ? "disabled" : ""}>+</button></div>
 </div><b>${dinheiro(n * p.preco)}</b></div>`;
        })
        .join("")}</div>
 <a href="#colecao" class="secundaria">+ Escolher mais flores</a>
 <button class="secundaria" data-cartao>${cartao ? "Editar cartão" : "Escrever cartão grátis"}</button><p class="bilhete"></p>
 <form>
 <label>Como quer receber?
 <select name="envio"><option value="retirada">Retirada gratuita</option><option value="entrega">Entrega local · ${dinheiro(loja.entrega)}</option></select></label>
 <label id="destino">Bairro e cidade<input name="bairro" maxlength="90" autocomplete="address-level2" pattern=".*\\S.*"></label>
 <label>Data desejada (opcional)<input name="dia" type="date"></label>
 <div class="linha"><b>Total</b><strong aria-live="polite" id="valor"></strong></div>
 <button class="acao">Finalizar no WhatsApp <span>→</span></button>
 <small>Confira a mensagem antes de enviar. A loja confirma a disponibilidade e o horário pelo WhatsApp.</small></form>`,
    );
    painel.querySelector(".bilhete").textContent = cartao;
    const form = painel.querySelector("form");
    const campos = form.elements;
    const hoje = new Date();
    campos.dia.min = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    campos.dia.value = data;
    campos.bairro.value = bairro;
    campos.envio.value = envio;
    let valor;
    function recalcular() {
      envio = campos.envio.value;
      data = campos.dia.value;
      bairro = campos.bairro.value;
      const entregar = envio === "entrega";
      painel.querySelector("#destino").hidden = !entregar;
      campos.bairro.disabled = !entregar;
      campos.bairro.required = entregar;
      valor = entregar&&loja.entrega===null?null:subtotal+(entregar?loja.entrega:0);
      painel.querySelector("#valor").textContent = dinheiro(valor);
    }
    form.oninput = recalcular;
    recalcular();
    form.onsubmit = (e) => {
      e.preventDefault();
      recalcular();
      const texto = [
        `Olá! Gostaria de confirmar o pedido da coleção ${loja.nome}.`,
        ...itens.map(
          (p) =>
            quantidades.get(p.id) +
            " × " +
            p.nome +
            " — " +
            dinheiro(p.preco * quantidades.get(p.id)),
        ),
        cartao && "Cartão: " + cartao,
        envio === "entrega"
          ? "Entrega em " + bairro.trim() + " — " + dinheiro(loja.entrega)
          : "Retirada na loja",
        data && "Data desejada: " + data.split("-").reverse().join("/"),
        "Total: " + dinheiro(valor),
      ]
        .filter(Boolean)
        .join("\n");
      import('./rnc-checkout.js').then(({abrirCheckout})=>abrirCheckout({texto,telefone:loja.telefone,centavos:valor===null?null:Math.round(valor*100),entrega:envio==='entrega',dados:{bairro:bairro.trim(),data,cartao}})).catch(()=>alert('Não foi possível abrir o checkout. Tente novamente.'));
    };
    painel.querySelectorAll("[data-menos],[data-mais]").forEach(
      (b) =>
        (b.onclick = () => {
          const id = b.dataset.menos || b.dataset.mais;
          const n = quantidades.get(id) + (b.dataset.menos ? -1 : 1);
          const pos = painel.scrollTop;
          if (n) quantidades.set(id, n);
          else quantidades.delete(id);
          atualizar();
          sacola();
          painel.scrollTop = pos;
          painel
            .querySelector(
              "[data-" +
                (b.dataset.menos || n === 99 ? "menos" : "mais") +
                '="' +
                id +
                '"]',
            )
            ?.focus({ preventScroll: true });
        }),
    );
  }
  let ultimo;
  function escolher(produto) {
    ultimo = produto;
    detalhe(produto);
  }
  document.addEventListener("click", (e) => {
    const item = e.target.closest("[data-id]");
    if (item) {
      escolher(produtos.find((p) => p.id === item.dataset.id));
    }
    if (e.target.closest(".sacola,[data-sacola]")) sacola();
    if (e.target.closest("[data-cartao]")) escrever();
  });
  return escolher;
}
