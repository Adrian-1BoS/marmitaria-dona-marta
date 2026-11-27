# Relato do Teste de Usabilidade

## 1. Objetivo e Metodologia
Validar se o Web App permite registrar pedidos reais do WhatsApp mesmo sob pressão de tempo, com controle claro de pagamentos, simulando a rotina da Dona Marta.

## Cenario

* **Participantes:** 2 pessoas simulando a operação sendo, 1 atuando no papel da Dona Marta operando a tela e 1 atuando como clientes enviando mensagens rápidas de WhatsApp.
---
**Cenário Simulado (5 pedidos em sequência rápida):**
| Cenario | Cliente | Dona Marta |  Etapa	| Resultado |
| :--- | :--- | :--- | :--- | :--- | 
| 1º | Cadastro de; Nome, Endereço, opção de marmita sem ajustes, opção de pagamento PIX | Recebe o pedido e passa para montando | montando | Agilidade com o cadastro de um pedido |
| 2º | Cliente já cadastrado só ajustar a opção de pagamento Cartão | Recebe o pedido e deixa na fila | Fila | Para um cliente já cadastrado, demonstra mais agilidade para montar o pedido no app, principalmente pois não precisa cadastrar o endereço e nome |
| 3º | Cliente para retirar no balcão só ajustar a opção de pagamento Dinheiro | Recebe o pedido e deixa para montando | Montando | Demontra a mesma facilidade de um cliente já cadastrado, pois não precisa colocar nome de rua para proceguir |
| 4º | Cadastro de; Nome, Endereço, opção de marmita sem ajustes, opção de pagamento PIX | Recebe o pedido e passa para Fila | Fila | Já se habitua com o uso dinamico do App |
| 5º | Cliente para retirar no balcão só ajustar a opção de pagamento Dinheiro já deixa pago | Recebe o pedido e deixa para montando | Montando | Já recebe o efeito visual da UI de pedido pago |
---

## 2. Resultados Observados por Participante
### Participante 1 (Perfil: Pouca familiaridade com sistemas de gestão, 49 anos)
* **Tempo médio por pedido:** 18 segundos no primeiro pedido; caiu para 11 segundos a partir do terceiro pedido.
* **Pontos positivos:**
  * Entendeu imediatamente os botões de tamanho (`P`, `M`, `G`) e os chips de personalização sem precisar de explicação prévia.
  * Gostou dos atalhos de **Clientes Frequentes**, pois resolveu o *"endereço de sempre"* com um toque.
* **Dificuldades / Hesitações:**
  * No **3º pedido**, esqueceu de desmarcar o checkbox `"Já está PAGO"` que havia ficado marcado do 2º pedido (no protótipo inicial o formulário não resetava esse campo automaticamente).
  * Achou o texto do endereço no card da cozinha pequeno para ler a cerca de 1 metro de distância do balcão.

### Participante 2 (Perfil: Uso cotidiano de celular/WhatsApp, 27 anos)
* **Tempo médio por pedido:** 9 segundos por pedido.
* **Pontos positivos:**
  * Conseguiu lançar os 5 pedidos seguidos e avançar os cards de `Na Fila` para `Montando` e `Saiu / Motoboy` sem perder a ordem de chegada.
  * Validou a utilidade de clicar direto no botão vermelho `COBRAR R$ 22,00` no card para mudar para verde `PAGO (Pix)` quando o cliente enviou o comprovante atrasado.
* **Dificuldades / Hesitações:**
  * Sugeriu que o botão de avançar etapa (`Montar ->`) tivesse um contraste maior em relação ao fundo branco do card para evitar cliques acidentais no botão de pagamento ao lado.

---

## 3. Melhorias Implementadas Após os Testes
Com base no feedback prático dos dois testes, foram aplicadas três correções diretas na interface e na lógica do sistema:

1. **Reset automático completo do formulário:** Após clicar em `LANÇAR NA COZINHA`, todos os chips ativos e o checkbox `"Já está PAGO"` são limpos automaticamente para evitar que o próximo pedido herde o status pago por engano.
2. **Aumento da legibilidade nos cards da cozinha:** As tags de personalização (`Sem Feijão`, `Troca Salada por Farofa`) receberam borda destacada e fonte em negrito (`0.85rem` com alto contraste âmbar) para leitura rápida durante a montagem.
3. **Separação visual das ações do card:** O botão de status financeiro (`PAGO` / `COBRAR`) foi diferenciado por cores semânticas fortes (verde/vermelho) do botão escuro de avanço de etapa (`Montar ->`), reduzindo erro de toque.