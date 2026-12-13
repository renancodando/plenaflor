# RNCWEB · Em plena flor

Vitrine editorial em HTML, CSS e módulos JavaScript. Para testar, sirva a pasta por HTTP com `python -m http.server 3000`. Não há compilação nem dependências de execução.

## Operação

- Edite o telefone, a entrega e os produtos em `catalogo.js`. Para cadastrar um item, adicione uma entrada com identificador único e o arquivo correspondente em `produtos/<id>.webp`. Os grupos de filtro são derivados desses dados.
- Os valores, as fotos do catálogo e o número de teste são demonstrativos. A disponibilidade, o pagamento e o endereço final são acertados com a loja pelo WhatsApp. O cliente confere a mensagem e decide se vai enviá-la.
- A sacola persiste identificadores e quantidades no navegador. O cartão, a data e o bairro ficam só na memória da página.

## Capa

A arte em três camadas é construída em Canvas por `botanica.js` e `buque.js`. O worker em `pintura.js` termina após a pintura. Sem OffscreenCanvas, a página distribui a tarefa por quadros. CSS controla o movimento e respeita a preferência por animações reduzidas. As fotos WebP são exclusivas dos produtos. As fontes locais têm licenças em `fontes/`.

## Edições e ateliê

- Cada entrada de `edicoes.js` une uma ilustração, uma nota botânica e os identificadores de destaques e sugestão de compra. O cadastro da loja é independente dessas edições. Novos buquês aparecem na grade sem alterar as ilustrações.
- Para trocar a edição, use as setas, deslize na capa ou use o teclado com foco nos controles. A lupa abre o estudo da espécie com ampliação e deslocamento. A lente de passagem acompanha o mouse em dispositivos compatíveis com movimento.
- No ateliê, escolha entre uma e três espécies. Quando as três vagas estiverem preenchidas, uma nova escolha substitui a mais antiga. Arraste cada flor ou navegue com Tab e use as setas. Enter e Home restauram a posição de uma flor. Recompor cria novas posições para o conjunto.
- Salvar pôster cria um PNG de 1080 × 1350 localmente. O link de orçamento abre o WhatsApp com a lista de espécies e a fita. A imagem fica com o visitante, que pode anexá-la à conversa. A composição é uma referência para o florista e não gera um item de preço fixo na sacola.
- O módulo `montar.js` prepara os desenhos em camadas reutilizadas pelo ateliê. `composicao.js` cuida do posicionamento e da exportação. O desenho só é atualizado na interação. O processamento em segundo plano é encerrado ao terminar a montagem.

## Testes da edição interativa

Chromium em Linux, com larguras de 320, 390, 768, 844, 1440 e 2560 px. Os ensaios cobriram troca de edição, visão ampliada, navegação por teclado, filtros, sacola, entrega, persistência de itens, cartão, posição das flores, pôster e links de pedido e orçamento. O destino do WhatsApp foi verificado sem enviar mensagens.

## Histórico da versão anterior (c7fee1c)

Lighthouse 12.8.2 mobile em Chromium headless, servidor HTTP local. Uma execução após otimizações registrou desempenho 99, acessibilidade 100, LCP 1,84 s, CLS 0 e TBT 71 ms. Na rodada anterior, desempenho 95 e LCP 2,66 s. Um ensaio separado de dez toques em viewport 390 × 844 com web-vitals registrou INP de 128 ms. São amostras de laboratório, sem dados de campo.

Foram exercitados filtros, troca de edição, inclusão e remoção de itens, persistência das quantidades, cartão e cálculo de entrega. O destino do WhatsApp foi interceptado no teste. Larguras verificadas em Chromium de 320 a 2560 px.
