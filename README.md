# RNCWEB · Em plena flor

Vitrine editorial em HTML, CSS e módulos JavaScript. Para testar, sirva a pasta por HTTP com `python -m http.server 3000`. Não há compilação nem dependências de execução.

## Operação

- Edite o telefone, a entrega e os produtos em `catalogo.js`. Para cadastrar um item, adicione uma entrada com identificador único e o arquivo correspondente em `produtos/<id>.webp`. Os grupos de filtro são derivados desses dados.
- Os valores, as fotos do catálogo e o número de teste são demonstrativos. A disponibilidade, o pagamento e o endereço final são acertados com a loja pelo WhatsApp. O cliente confere a mensagem e decide se vai enviá-la.
- A sacola persiste identificadores e quantidades no navegador. O cartão, a data e o bairro ficam só na memória da página.

## Capa

A arte em três camadas é construída em Canvas por `botanica.js` e `buque.js`. O worker em `pintura.js` termina após a pintura. Sem OffscreenCanvas, a página distribui a tarefa por quadros. CSS controla o movimento e respeita a preferência por animações reduzidas. As fotos WebP são exclusivas dos produtos. As fontes locais têm licenças em `fontes/`.

## Validação local

Lighthouse 12.8.2 mobile em Chromium headless, servidor HTTP local. Uma execução após otimizações registrou desempenho 99, acessibilidade 100, LCP 1,84 s, CLS 0 e TBT 71 ms. Na rodada anterior, desempenho 95 e LCP 2,66 s. Um ensaio separado de dez toques em viewport 390 × 844 com web-vitals registrou INP de 128 ms. São amostras de laboratório, sem dados de campo.

Foram exercitados filtros, troca de edição, inclusão e remoção de itens, persistência das quantidades, cartão e cálculo de entrega. O destino do WhatsApp foi interceptado no teste. Larguras verificadas em Chromium de 320 a 2560 px.
