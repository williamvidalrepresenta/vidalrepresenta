# TECHTO V1.4 — Vidal Representa Modular

Substitua apenas a pasta `techto/` na raiz do site modular. Os caminhos dos recursos compartilhados e do portal original foram preservados. O módulo usa HTML/CSS/JS estáticos, sem backend, bibliotecas externas ou preços.

## Recursos
- Busca opcional e combinável por potência, pressão, vazão, linha, tensão, reservatório e tecnologia.
- Famílias de compressores agrupadas, variantes comerciais identificadas pelo código original. Alternativas próximas: até 10% abaixo do PCM, ou uma divergência de configuração (pressão até 2 bar), sempre sujeitas a avaliação; nunca uma confirmação de equivalência.
- Complementos pesquisáveis por código, descrição e aplicação.
- Comparador de até três variantes; seleção de orçamento com quantidades e armazenamento local quando disponível. WhatsApp do James: +55 19 99798-1115. Nenhum envio automático.

## Fontes e revisão técnica
Lista de preços maio 2025 Rev.001: 485 códigos, 139 variantes de compressores em 37 famílias. Apenas códigos, descrições e aplicações; preços, impostos e NCM não foram incluídos. Catálogo TECHTO 2024: imagens ilustrativas por linha e vazões máximas publicadas onde associáveis por modelo/pressão. 40 variantes sem PCM confirmado ficam sob consulta. Divergências entre códigos das tabelas técnicas (TB40/TB50, SD, AT40, ATI50), pressão AT 10/30/50 e vazão SD15 foram sinalizadas ou deixadas em aberto; a lista comercial rege o código/configuração. Valores publicados por modelo com códigos divergentes exigem confirmação. Não usar como dimensionamento definitivo. Disponibilidade atual não verificada. Fotos não representam necessariamente a variante escolhida. Não há preços ou PDFs de preços no pacote.

## Arquivos
- index.html: título e integração original.
- dados.js: base de itens e atributos.
- techto.js: busca, cartões, variantes, seleção e comparador.
- techto.css: estilos responsivos isolados.
- imagens/: logos originais e imagens recortadas do catálogo.

## Testes e pendências
Sintaxe JS validada com Node. Navegação Chromium por arquivo e HTTP local bloqueada no ambiente de teste; validação integrada com CSS e scripts compartilhados e envio real de WhatsApp pendentes. Verificar em seu GitHub Pages antes de divulgar. Próxima etapa: dimensionamento assistido, revisão das divergências e fotos individuais de produtos. 

## V1.4
Filtros múltiplos por HP/bar, filtros separados por transmissão, motor e inversor. Platinum TB/TBI: correia, conforme confirmação comercial. Configurador seleciona somente combinações com código cadastrado; ao trocar uma opção, outras podem se ajustar à variante existente mais próxima (conferir resumo). Comparação com diferenças conhecidas destacadas e carrinho separado. Orçamento por WhatsApp, cópia e impressão em PDF pelo navegador. Armazenamento local do carrinho V1.3 preservado. Base e imagens originais mantidas. Referências retiradas do rodapé público e preservadas aqui. Próximas etapas: V1.5 gerenciador local de produtos/imagens com exportação, V1.6 dimensionamento assistido.

## V1.5 — Gerenciador local
- Aba ativa preta, inativa branca; carrinho verde. Botão de contato "Consultar".
- `gerenciador.html` e `gerenciador.js`: abra o HTML localmente na pasta techto. Pesquise por código ou descrição, edite os campos, selecione uma imagem JPG/PNG/WebP, aplique a foto à família se desejado e salve o registro na sessão. Exporte `dados.js` e substitua o original. Para retomar, reabra o gerenciador com o novo dados.js. Backup JSON opcional. Não publique os dois arquivos do gerenciador se quiser mantê-los privados. Não há sincronização automática; alterações não exportadas podem ser perdidas ao fechar. Imagens são incorporadas no arquivo de dados, reduzidas a 1000 px, e podem aumentar seu tamanho; fotos repetidas por variante ocupam espaço adicional. O editor modifica registros existentes; cadastro de novos itens, exclusão, galerias e edição de famílias/categorias ficam para futura versão. Preserve o dados.js mais recente nas próximas atualizações. Sem alterações nos outros módulos. Ordem das marcas depende do index.html raiz, não fornecido nesta etapa. Dimensionamento assistido permanece planejado.

## V1.5.3
Restauradas as vazões originais por ID/código (30 alterações), fotos preservadas. Novas variantes SDI 12 bar do catálogo p.22 e SDI 200 HP 7,5 bar do site, sem código confirmado. 440 V consultável a partir de 75 HP, sem criar códigos. Alternativas superiores priorizadas. Detalhes ampliados e colagem global de imagem.

## Revisão parcial V1.5.4
Consulta pública TECHTO em 14/12/2026: atributos confirmados por código em 007336, 007338, 007340, 007342, 007344, 007346, 008838, 008840, 007574, 003073. Fotos manuais preservadas; fotos oficiais sem download são URLs remotas. Direct Coupling separado de Direct Drive; classificação das variantes TBI/ATI não consultadas individualmente permanece sujeita a confirmação. Importação integral pendente do JSON completo.

## V1.5.4 — catálogo oficial
Importação do JSON público fornecido em 14/12/2026. Fotos manuais preservadas; fotos oficiais e fichas técnicas referenciadas via HTTPS ao CDN da fábrica. Não há consulta automática à API. Conferir conferencia-catalogo.csv e pendencias-catalogo.txt. Links externos dependem de conexão e disponibilidade do fabricante.
