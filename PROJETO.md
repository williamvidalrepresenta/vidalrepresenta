# Vidal Representações — Portal modular v1.0

Abra index.html diretamente no navegador. Cada empresa possui seu próprio index.html, dados, scripts, estilos e imagens. O portal usa portal-dados.js apenas para os cards iniciais. Os recursos compartilhados são global.css, contatos.js e os logos Vidal. Não altere compartilhado/ em atualizações específicas de marcas.

## Publicação
Faça backup do repositório anterior. Substitua a estrutura antiga pelo conteúdo desta pasta (mantenha configurações GitHub e arquivos especiais do repositório, se houver). O index.html principal permanece na raiz. As URLs antigas index.html?marca=... são redirecionadas para os módulos, preservando produto e fragmento.

## Presto
O catálogo e os PDFs foram preservados. Abra presto/gerenciador.html (ou o atalho gerenciador-presto.html). Selecione a pasta presto ou a raiz do site. Extraia o ZIP de atualização gerado pelo editor **dentro da pasta presto**, não na raiz. O formato interno dos dados e das imagens permanece o mesmo.

## Atualizações futuras
Substitua somente a pasta da marca atualizada. Não substitua o módulo Presto se estiver trabalhando na Techto. Para atualizar cards do portal, altere portal-dados.js explicitamente; dados de página de marca ficam no próprio módulo. Histórico anterior em HISTORICO.md (caminhos históricos não representam a estrutura atual).
