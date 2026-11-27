# Design Sprint — Jornada da Dona Marta

## 1. Perfil da Persona
* **Nome:** Dona Marta (52 anos)
* **Contexto:** Proprietária de uma marmitaria de bairro que atende clientes fiéis via WhatsApp para evitar as taxas dos grandes aplicativos de delivery.
* **Horário Crítico:** 11h00 às 13h00 (pico de almoço).
* **Ambiente de Uso:** Cozinha movimentada, calor, barulho, mãos ocupadas ou úmidas, necessidade de leitura rápida à distância (tela de celular ou tablet apoiado no balcão).
---
## 2. Mapa da Jornada Atual e Gargalos


Atualmente, Dona Marta recebe os pedidos direto pelo whatsapp, reorganiza, faz a marmita, chama motoboy e cuida do recebimento e pagamento.

IA - Mapeamento Gemini - Eu formatei como tabela

| Etapa	| Ação da Dona Marta |  Gargalo	| Impacto |
| :--- | :--- | :--- | :--- |
|1. Recebimento| Lê áudios e textos soltos no WhatsApp entre 11h e 13h.|Mensagens fragmentadas; pedidos se perdem no meio das conversas. | Perda de vendas e retrabalho para confirmar dados. |
|2. Anotação|	Escreve em papel/comanda solta ("sem feijão", "endereço de sempre").|	Letra apressada, falta de padrão e ambiguidade nos endereços.|Erros de montagem e atraso para descobrir onde entregar.|
|3. Produção|	Olha os papéis colados na parede enquanto monta as marmitas.|Difícil saber a ordem de chegada (FIFO) e o que já está pronto.|	Marmitas montadas com ingredientes errados; fila travada.|
|4. Entrega|	Chama o motoboy e tenta explicar onde ir e se precisa cobrar.|Falta de controle do status de pagamento (Pix pendente vs. pago).|	Entregador parado esperando; risco de calote ou cobrança dupla.|
|5. Fechamento|	Soma papéis rasgados e confere extrato bancário no fim do dia.|Comandas perdidas ou ilegíveis.|	Não sabe o faturamento real nem quem ainda deve.|

---

## 3. Esboços da Solução

O desenho da interface priorizou **redução de carga cognitiva** e **velocidade sob pressão**:

<img src="esboco.png"  width="800">

### Evolução do Esboço para o Protótipo Funcional
Durante o refinamento do protótipo e os testes de usabilidade, três melhorias foram aplicadas sobre o esboço original:
1. **De campo de texto livre para Chips de 1 toque:** No esboço, *"Adicional ou obs"* era um campo de digitação; na versão final, foi substituído por botões pré-definidos para eliminar digitação entre 11h e 13h.
2. **Terceira coluna focada em despacho (`Saiu / Motoboy`):** Em vez de encerrar o card imediatamente como *"Finalizados"*, a 3ª coluna mantém visíveis os pedidos que estão na rua com o entregador até a confirmação final, facilitando saber se o motoboy ainda precisa cobrar algum cliente.
3. **Destaque financeiro em tempo real:** Os indicadores superiores (`Já Recebido`, `A Receber` e `Faturamento Total`) foram diferenciados por cores semânticas (verde e vermelho) para leitura instantânea.