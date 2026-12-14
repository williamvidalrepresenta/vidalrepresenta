# Vidal Representações
Versão 0.10 — protótipo local. Abra index.html diretamente no navegador. Sem dependências, instalação ou servidor.

## Regras
- Design industrial sofisticado, com claro como padrão e escuro opcional.
- Conteúdo separado em js/dados.js. Campos vazios e categorias sem produtos ficam ocultos.
- Não publicar preços. Imagens reais e informações técnicas verificadas.
- Compatível com computador, tablet e celular.
- Dados em JavaScript em vez de JSON carregado via fetch, para funcionar também em file://.

## Alterações V0.3
- Modo claro como padrão.
- Removidas setas visuais de links e botões.
- Cards das representadas com a cor inteira da marca e borda levemente mais arredondada.
- Seção principal usa título “Portifólio”.
- Menu usa “Contato”.
- Removidos “Conhecer a marca”, “Atendimento comercial”, “Entre em contato com nossa equipe” e a frase “Conheça também as linhas BAK...”.
- Techto ajustada para “Compressores Parafuso”.
- Fundo do hero simplificado para um padrão diagonal.

## Próximas etapas
Validar visual, confirmar cores e textos, inserir fotos e logos autorizados, cadastrar a primeira família de produtos, ampliar conteúdo opcional, implementar busca e gerenciador local, testar e publicar.

## Alterações V0.4
- Logotipos das quatro representadas nos cards e páginas, com descrições atualizadas.
- Techto com fundo branco na imagem do logo.
- Identidade cromática aplicada ao conteúdo das páginas de marca e produto; cabeçalho, contatos e rodapé permanecem no tema Vidal.
- BAK e Sievert continuam como marcas do grupo Rothenberger.


## Alterações V0.5
- Logos dos cards reduzidos e reposicionados no canto superior esquerdo, com respiro em relação às bordas.
- Área descritiva dos cards refeita com degradê e texto branco para dar mais destaque às descrições.
- Cards da Chiaperini e da Techto alterados para fundo branco, preservando melhor a leitura dos logos.
- Página interna da Chiaperini e da Techto exibe o logo sobre base branca para manter melhor contraste com o fundo da marca.
- Refinos visuais aplicados aos logos da Chiaperini e da Techto para suavizar o aspecto reticulado.


## Alterações V0.6
- Cards das representadas refeitos para seguir melhor o mockup aprovado, com área superior mais limpa e descrição apoiada em uma faixa inferior.
- Degradê inferior refeito com transição suave, preservando a cor principal em intensidade total antes do escurecimento.
- Logos ampliados visualmente para ficarem mais próximos do tamanho de referência enviado.
- Descrições centralizadas visualmente dentro da faixa inferior.


## Alterações V0.7
- Cards das representadas sincronizados com a configuração escolhida pelo usuário no editor visual.
- Posições, tamanhos, cores e transições dos cards agora seguem diretamente os parâmetros do arquivo de configuração.
- Removidos os contornos coloridos em volta da área branca superior dos cards da Chiaperini e da Techto.
- Estrutura dos cards ajustada para reproduzir mais fielmente o comportamento do editor, com logo e descrição posicionados por percentuais.


## Alterações V0.8
- Logos dos cards reposicionados abaixo de uma camada própria de degradê, para camuflar melhor qualquer fundo retangular residual.
- Fundo dos logos refinado com transparência para se integrar melhor à cor do card.
- Logos processados novamente para melhorar nitidez e reduzir o aspecto de recorte.

## Alterações V0.9
- Corrigida a camada de degradê: transparente até o início da transição, preservando os logos visíveis.
- Restauradas as imagens exatas do editor visual aprovado, sem filtros CSS que alterem as cores.

## Alterações V0.10
- Modo escuro removido temporariamente; fundo claro permanente.
- Clique nos telefones copia o número exibido, com confirmação e alternativa para uso local.
- Logos Presto e Techto em SVG traçado a partir das imagens fornecidas, sem alterar posições dos cards.


## Alterações V0.11
- Substituídos os logos da Techto e da Presto por novas versões em PNG com transparência, usando arquivos mais limpos enviados pelo usuário.
- Removido o uso dos SVGs autovetorizados da Techto e da Presto nos cards e páginas, priorizando nitidez visual real no site.
- Mantidos os demais ajustes aprovados da V0.10 (modo claro fixo e clique no telefone copia o número).


## Alterações V0.12
- Logo da Presto integralmente branco, incluindo a seta, mantendo a transparência, dimensões e posição da versão aprovada.

## v0.13 — showroom Presto
- Página inicial, cards, logos, contatos e outras marcas preservados. Modo claro fixo.
- A página Presto tem cinco grupos, 27 famílias, navegação lateral fixa e menu recolhível em celular, imagens oficiais ampliáveis e links para a página física do PDF (numeração impressa + 4).
- Conteúdo em `js/presto-dados.js`, renderização em `js/presto.js`, estilos isolados em `css/presto.css`. Para trocar/adicionar artes, edite a lista `imagens` de cada família e coloque arquivos em `imagens/presto-catalogo/`. As artes iniciais são páginas dos catálogos enviados, não posts externos.
- PDFs locais em `documentos/presto/`, visualização em nova aba e download. Catálogo geral otimizado para web (92 páginas); mini catálogo original (12 páginas). Links oficiais para site, Instagram e YouTube.
- Não exige servidor, bibliotecas ou internet para carregar o conteúdo local. Links externos precisam de internet; o salto `#page=` depende do visualizador de PDF.
- Validação: sintaxe JS e integridade de arquivos verificadas; teste visual/funcional automatizado bloqueado pela política do navegador do ambiente.

## v0.14 — Navegação Presto
- Índice permanentemente aberto, tipografia reforçada, busca sem distinção de acentos por família, categoria e texto/código do catálogo geral (índice local em `js/presto-busca.js`).
- Atalho independente Catálogos e links no topo do índice (à esquerda em telas muito largas), mantendo os PDFs no final. Botão flutuante de retorno ao topo.
- Dimensões das imagens reservadas antes do carregamento; navegação com compensação do índice móvel. Botões técnicos em laranja original.
- Página inicial e demais marcas preservadas.

### Atualizar imagens Presto manualmente
Abra `js/presto-dados.js` no Cursor e localize a família pelo campo `nome`. Copie suas novas imagens JPG, PNG ou WEBP para `imagens/presto-catalogo/`. No campo `imagens` da família, substitua os caminhos antigos ou acrescente novos entre aspas, separados por vírgula. Salve e recarregue o site. Novos arquivos sem dimensões cadastradas usam espaço quadrado com imagem inteira (sem cortar). Para aproveitar a proporção original, inclua o caminho e `[largura, altura]` no objeto `window.prestoImageDimensions` ao final do mesmo arquivo. Não altere `id` nem `pagina`.

## v0.15 — Gerenciador de conteúdo Presto (externo)
- Site público idêntico à v0.14; editor independente entregue separadamente como `gerenciador-presto.html`, fora da pasta publicada.
- Abra o editor no Chrome ou Edge, selecione a pasta raiz extraída da versão atual do site. O editor lê `js/presto-dados.js` como JSON dentro das duas atribuições existentes, sem executar o arquivo importado.
- Edite nomes das famílias, palavras-chave, página física do PDF (1–92) e imagens. IDs permanecem estáveis, preservando busca e navegação. Imagens JPG/PNG/WebP de até 25 MB por arquivo; dimensões registradas automaticamente. Remover uma imagem exclui sua referência, não o arquivo físico.
- Exporte o ZIP de atualização e extraia sobre a mesma pasta do site, aceitando substituir `js/presto-dados.js`. O ZIP contém apenas esse arquivo e novas imagens referenciadas. Faça backup, reabra a pasta atualizada antes da próxima edição e mantenha essas alterações ao receber versões futuras do site.
- Compatibilidade depende do contrato `window.prestoCatalogo` e `window.prestoImageDimensions`, dos caminhos locais e do PDF atual de 92 páginas. Alterações em outras marcas ou estilos não afetam o editor. Se o formato mudar, o editor recusa a importação incompatível.
- Validação: sintaxe JS, leitura dos dados reais (5 grupos, 27 famílias), e geração/CRC do ZIP testados. Navegador headless não concluiu a inicialização; teste visual e fluxo de seleção de pasta ainda precisam de confirmação no computador do usuário.


## Atualização 0.16 — Gerenciador Presto v1.1

Correções aplicadas ao gerenciador independente da Presto:

- inclusão de overlay de carregamento com indicador visual e mensagens de etapa;
- melhoria na detecção da pasta do projeto, aceitando diferentes formas de caminho retornadas pelo navegador;
- mensagens de erro mais claras quando a pasta escolhida não corresponde à raiz do projeto;
- indicação de progresso durante leitura da pasta, adição de imagens e exportação do ZIP.

Observação: o gerenciador continua independente do layout público do site. Mudanças em outras representadas não devem afetá-lo, desde que a estrutura de dados da Presto (arquivo `js/presto-dados.js`) seja preservada.


## Atualização de 11/12/2026
- TECHTO V1.5 integrada, incluindo gerenciador local.
- Ordem do portfólio: Chiaperini, Techto, Rothenberger, Presto.
- Removido Sobre nós dos menus superiores; seção principal preservada.
