# Premissas do Projeto: Restaurante / Loja Online / iFood

Status: em entrevista

## 1. Visao Geral

Este documento define as premissas iniciais para criar um app web responsivo para o Restaurante do Adilson, funcionando bem em computador e celular.

O projeto deve servir como base para desenvolvimento posterior, registrando decisoes sobre publico, cardapio, pedidos, pagamentos, atendimento, integracao com iFood e experiencia do usuario.

## 2. Objetivo Principal

Criar um app web/site completo para um restaurante proprio, com foco em apresentar a loja, exibir cardapio e permitir que clientes facam pedidos para delivery ou retirada no local.

O projeto ainda e uma ideia futura, entao o documento deve ajudar a organizar as premissas antes da implementacao.

## 3. Tipo de Negocio

Restaurante pessoal/proprio.

O tipo exato de comida ainda sera definido.

## 4. Publico-Alvo

A definir.

## 5. Canais de Venda

Canal principal planejado:

- Site/app web proprio da loja.

Canais possiveis para avaliar depois:

- WhatsApp.
- iFood ou marketplace similar, apenas como apoio ou comparacao.

Premissa atual: o projeto nao deve ser uma copia do iFood nem um marketplace com varias lojas. O foco e desenvolver bem o site da propria loja.

## 6. Funcionalidades Esperadas

Funcionalidades esperadas inicialmente:

- Cardapio online.
- Carrinho de compras.
- Finalizacao de pedido dentro do site.
- Opcao alternativa de enviar o pedido pelo WhatsApp, principalmente para testes ou operacao inicial.
- Escolha entre delivery e retirada no local.
- Escolha de forma de pagamento.
- Cupom de desconto.
- Confirmacao de pedido para o cliente.

## 7. Cardapio e Produtos

Escopo inicial do cardapio:

- O restaurante comecara vendendo porcoes.
- O cardapio deve ter fotos dos produtos.
- O sistema deve permitir combos e promocoes.
- O cardapio deve ser preparado para expansao futura, caso o restaurante adicione outros tipos de produto.

Personalizacao dos produtos:

- Ainda a definir.
- Possibilidades futuras: adicionais, observacoes do cliente, escolha de tamanho, acompanhamentos ou molhos.

## 8. Pedido, Entrega e Retirada

O cliente deve poder escolher entre:

- Delivery.
- Retirada no local.

Consumo no local ainda nao foi definido como prioridade.

Entrega:

- A entrega sera feita por motoboy da propria loja.
- Havera cobranca de frete.
- O pedido minimo para delivery sera de R$ 20,00.

Calculo do frete:

- Ainda a definir.
- Possibilidades: frete fixo, frete por bairro, frete por distancia ou regras de frete gratis em promocoes.

Recebimento de pedidos pela loja:

- Painel administrativo do site.
- WhatsApp da loja.
- E-mail.

Alertas de novo pedido:

- A loja deve receber alerta de novo pedido pelo WhatsApp.

Acompanhamento do pedido:

- O cliente deve conseguir acompanhar o status do pedido pelo site.
- O cliente deve receber confirmacao do pedido pelo WhatsApp.

Status previstos:

- Recebido.
- Em preparo.
- Saiu para entrega.
- Pronto para retirada.
- Concluido.
- Cancelado.

Observacoes:

- O cliente podera adicionar observacoes no pedido.
- Exemplos de uso: remover ingrediente, pedir talher, avisar sobre troco, informar ponto de referencia.

## 9. Pagamento

O restaurante deve aceitar todas as formas principais de pagamento:

- Pix.
- Cartao online.
- Cartao na entrega.
- Cartao na retirada.
- Dinheiro.
- Pagamento na retirada.

Premissa para desenvolvimento inicial: o sistema pode comecar com pagamento informado/simulado no pedido, sem necessariamente integrar com gateway de pagamento logo no primeiro momento.

Integracoes reais de pagamento online deverao ser definidas depois.

Mesmo sem pagamento real na primeira versao, o layout e o fluxo devem ficar preparados para futura integracao com pagamento online.

## 10. Integracao com iFood e Outros Canais

Premissa atual: nao sera uma copia do iFood.

O projeto pode ter algumas ideias parecidas com apps de delivery, desde que sejam uteis para o site da propria loja. Integracao real com iFood ainda nao esta definida.

## 11. Responsividade e Dispositivos

O app web deve funcionar bem em telas pequenas, medias e grandes, incluindo celular, tablet, notebook e desktop.

## 12. Administracao da Loja

O projeto deve ter uma area administrativa para a loja.

Funcionalidades esperadas da area administrativa:

- Ver pedidos recebidos.
- Alterar status dos pedidos.
- Gerenciar produtos.
- Gerenciar precos.
- Gerenciar fotos dos produtos.
- Gerenciar horarios de funcionamento.
- Gerenciar combos e promocoes.
- Gerenciar cupons de desconto.
- Consultar pedidos por periodo/status.

Ainda a definir:

- Permissoes por perfil.
- Relatorios de vendas.
- Impressao de pedidos.

Acesso administrativo:

- O painel administrativo deve ser acessado por usuario administrador com e-mail e senha.
- Na primeira versao, pode existir apenas o perfil de dono/admin.

Controle de estoque:

- Nao sera necessario na primeira versao.
- O sistema pode deixar essa possibilidade preparada para o futuro.

## 13. Identidade Visual e Conteudo

Nome do restaurante:

- Restaurante do Adilson.

Identidade visual:

- Ainda nao ha cores definidas.
- A direcao visual deve ser moderna.
- As cores serao definidas depois, quando houver proposta de layout para avaliacao.

Paginas previstas:

- Inicio/cardapio.
- Pagina de produto.
- Carrinho.
- Checkout.
- Login/cadastro.
- Meus pedidos.
- Acompanhamento do pedido.
- Contato/localizacao.
- Sobre o restaurante.
- Painel administrativo.

Elementos de confianca e conversao:

- Avaliacoes/depoimentos de clientes.
- Localizacao no mapa.
- Botao para abrir rota.
- Banners/promocoes na pagina inicial.

Exemplos de banners/promocoes:

- Combo da semana.
- Entrega gratis hoje, se essa regra for adotada.
- Porcao mais vendida.

## 14. Regras de Negocio

Horario de funcionamento:

- Quarta-feira a domingo.
- Das 16h as 23h.

Fora do horario de funcionamento, o site deve informar que a loja esta fechada.

Pedidos fora do horario:

- Fora do horario normal, o sistema deve manter o modo "loja fechada".
- O cliente podera fazer pedido agendado.
- Ainda sera definido como o cliente escolhe data e horario disponivel para agendamento.

Pedido minimo:

- Delivery: R$ 20,00.

Cadastro/login:

- O cliente precisa ter login para fazer pedido.
- O cliente podera navegar e ver o cardapio sem login.
- Para finalizar pedido, o cliente precisara estar logado.
- O cliente podera salvar mais de um endereco.

Dados obrigatorios no cadastro:

- Nome.
- Endereco.
- Numero.
- E-mail.
- Senha.

Observacao: telefone/WhatsApp ainda precisa ser confirmado, mas e altamente recomendado para contato sobre pedidos.

## 15. Premissas Tecnicas

A definir.

## 16. Duvidas em Aberto

- Definir o tipo de comida/restaurante.
- Definir se o WhatsApp sera apenas apoio/teste ou canal permanente.
- Definir quais formas de pagamento terao integracao automatica no site.
- Definir se havera integracao real com iFood ou apenas link externo.
- Definir como o frete sera calculado.
- Resolver a regra de frete: anteriormente foi definido frete cobrado; depois foi sugerido deixar entrega gratis temporariamente para nao travar a definicao.
- Confirmar se telefone/WhatsApp sera obrigatorio no cadastro.
- Definir quais personalizacoes as porcoes terao.
- Definir se retirada no local exige login ou apenas identificacao simples.
- Definir proposta visual inicial: cores, tipografia, estilo dos cards, botoes e layout.
- Definir detalhes do pedido agendado: datas disponiveis, horarios permitidos e antecedencia minima.

## 17. Historico da Entrevista

### Rodada 1

Definicoes registradas:

- O projeto e uma ideia futura.
- O negocio sera um restaurante pessoal/proprio.
- O foco e um site/app web completo da loja, nao uma copia do iFood.
- O sistema deve atender delivery e retirada no local.
- Elementos parecidos com iFood podem ser considerados se ajudarem a experiencia da loja.

### Rodada 2

Definicoes registradas:

- O fluxo principal deve permitir finalizar o pedido dentro do site.
- O site tambem deve ter opcao de enviar pedido pelo WhatsApp, especialmente para testes ou fase inicial.
- O restaurante deve aceitar Pix, cartao online, cartao na entrega, dinheiro e pagamento na retirada.
- O funcionamento previsto e de quarta-feira a domingo, das 16h as 23h.

### Rodada 3

Definicoes registradas:

- O cardapio inicial sera focado em porcoes.
- O site deve ter fotos dos produtos.
- O sistema deve aceitar combos e promocoes.
- O cliente precisara ter login para fazer pedidos.
- O pedido minimo para delivery sera de R$ 20,00.
- A entrega sera feita por motoboy da loja.
- Sera cobrado frete.

### Rodada 4

Definicoes registradas:

- O cliente podera ver o cardapio sem login.
- O cliente nao podera finalizar pedido sem estar logado.
- O cadastro deve pedir nome, endereco, numero, e-mail e senha.
- O cliente podera salvar mais de um endereco.
- A regra de frete ficou temporariamente em aberto, com possibilidade de entrega gratis para nao travar a evolucao do projeto.

### Rodada 5

Definicoes registradas:

- A loja deve receber pedidos pelo painel administrativo, WhatsApp e e-mail.
- O projeto deve ter area administrativa.
- A area administrativa deve permitir acompanhar e alterar pedidos.
- Os status iniciais serao: recebido, em preparo, saiu para entrega, pronto para retirada, concluido e cancelado.
- O cliente deve acompanhar o status do pedido pelo site.
- O pedido deve aceitar campo de observacoes.

### Rodada 6

Definicoes registradas:

- O nome do restaurante sera Restaurante do Adilson.
- A identidade visual deve ser moderna.
- As cores ainda nao serao definidas; devem ser avaliadas quando houver layout visual.
- Foram aceitas as paginas sugeridas: inicio/cardapio, produto, carrinho, checkout, login/cadastro, meus pedidos, acompanhamento, contato/localizacao, sobre e painel administrativo.
- O site deve ter avaliacoes/depoimentos, mapa, botao de rota e banners/promocoes na pagina inicial.

### Rodada 7

Definicoes registradas:

- A primeira versao nao tera pagamento online real.
- O layout e o fluxo devem ficar preparados para futura integracao de pagamento.
- A area administrativa deve permitir editar produtos, precos, fotos e configuracoes desde o comeco.
- O envio para WhatsApp deve ser automatico.
- O cliente deve receber confirmacao do pedido.
- O sistema deve aceitar cupom de desconto.
- Controle de estoque ainda precisa ser definido.

### Rodada 8

Definicoes registradas:

- Controle de estoque nao sera necessario na primeira versao.
- A confirmacao do pedido para o cliente deve ser enviada pelo WhatsApp.
- A loja deve receber alerta de novo pedido pelo WhatsApp.
- O site deve manter sistema de loja fechada fora do horario de funcionamento.
- O sistema deve permitir pedido agendado.
- O painel administrativo pode comecar com acesso apenas para dono/admin usando e-mail e senha.
