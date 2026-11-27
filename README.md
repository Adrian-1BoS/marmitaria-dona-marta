# Marmitaria Dona Marta — Painel Rápido de Cozinha e Caixa

**Web App** https://adrian-1bos.github.io/marmitaria-dona-marta/

# Sobre

Web App funcional desenvolvido para resolver a rotina operacional da **Dona Marta (52 anos)** durante o horário de pico (11h às 13h), eliminando a perda de pedidos no WhatsApp, erros na montagem das marmitas e a desorganização no fechamento de caixa.

---

## O Problema e a Solução

* **Cenário:** Dona Marta recebe dezenas de pedidos simultâneos via WhatsApp com observações rápidas (*"sem feijão"*, *"troca salada por farofa"*, *"manda no endereço de sempre"*, *"pago no Pix"*).
* **Solução:** Uma interface web direta ao ponto, com alvos de toque grandes, chips de personalização sem digitação, clientes frequentes salvos, fila visual FIFO da cozinha e painel financeiro atualizado em tempo real via `LocalStorage`.

---

## 1. Descoberta (Design Sprint)

Toda a fase de empatia, mapeamento de gargalos, desenho de interface e validação com usuários está documentada na pasta `/docs`:

* **[Mapa da Jornada Atual (As-Is) e Esboço da Solução](docs/jornada.md):** Identificação dos 5 gargalos críticos (Recebimento, Anotação, Produção, Entrega e Fechamento) e wireframe inicial.
* **[Relato do Teste de Usabilidade](docs/teste-usabilidade.md):** Simulação prática de 5 pedidos seguidos sob pressão com 2 participantes e as melhorias aplicadas na interface após o teste (reset automático do status pago, tags em alto contraste e separação visual entre ação financeira e avanço de etapa).

---

## 2. Gestão Ágil (Scrum + Kanban)

O planejamento e a execução foram gerenciados no **Jira**, combinando **Scrum** (Backlog dividido em 2 Sprints) com **Kanban** (limites de WIP configurados nas colunas de desenvolvimento e teste para evitar gargalos).

* **Link do Quadro no Jira:** `https://gituni.atlassian.net/jira/software/projects/ADM/boards/34?filter=&groupBy=none`
* **Divisão das Sprints:**
  * **Sprint 1 (Núcleo da Cozinha):** Lançamento rápido com chips de personalização, cadastro de clientes frequentes (*"endereço de sempre"*) e fila visual FIFO com avanço em 1 toque.
  * **Sprint 2 (Entregas e Caixa):** Controle de pagamento (`PAGO` vs. `COBRAR NA ENTREGA`) e painel automático de fechamento diário.
* **Limites de WIP (Work In Progress):** Máximo de **2 itens** simultâneos em *Em Desenvolvimento* e **2 itens** em *Em Teste (TDD)*.

### Evidências do Quadro
| Backlog e Divisão das Sprints | Quadro Kanban com Limites de WIP |
| :---: | :---: |
| ![Backlog no Jira](docs/jira3.png) | ![Quadro Kanban no Jira](docs/jira1.png) |

---

## 3. Engenharia (XP + TDD) e Arquitetura

A aplicação foi construída com **HTML5, CSS3 e JavaScript Vanilla (ES Modules)**, isolando as regras de negócio puras (`src/orderService.js`) da camada de interface (`src/app.js`) para viabilizar testes unitários automatizados sem dependências externas.

### Estrutura do Projeto

```text
marmitaria-dona-marta/
├── index.html               # Interface otimizada para uso rápido na cozinha
├── style.css                # Layout responsivo de alto contraste
├── package.json             # Configuração ES Modules e script de testes
├── src/
│   ├── orderService.js      # Regras puras (cálculo, status, pagamento, caixa)
│   └── app.js               # Manipulação do DOM e persistência em LocalStorage
├── tests/
│   └── orderService.test.js # Suíte de testes automatizados (TDD)
└── docs/
    ├── jornada.md
    ├── teste-usabilidade.md
    ├── esboco.png
    ├── jira3.png
    └── jira1.png
``` 
## 4. Executando
 
Requisitos:
* Navegador moderno
* Node.js v18 ou superior

Repositorio: `git clone https://github.com/Adrian-1BoS/marmitaria-dona-marta.git`

Abra a pasta do projeto `cd marmitaria-dona-marta`

Teste automatizado com `npm test`

Abrir servidor local na pasta do projeto `npx serve .`

Acesse pelo navegador `http://localhost:3000`

## 5. Uso de IA como Copiloto

Gemini

A IA foi utilizada como ferramenta de aceleração técnica e estrutural, principalmente com arquivos .js, mas todas as decisões de produto passaram por revisão crítica focada na persona:

Onde a IA acelerou: Estruturação inicial da tabela de jornada da persona, geração do esqueleto de testes unitários com node:test e organização modular da camada de serviço.

Onde houve intervenção crítica humana:

* Corte de escopo: Inicialmente foram cogitadas telas de login e cardápio para o cliente final. Esse escopo foi descartado para manter 100% do foco na operação interna da Dona Marta.

* Simplificação da entrada de dados: No wireframe inicial havia um campo de texto livre para observações. Após revisão de usabilidade para o horário de pico, o campo foi substituído por chips clicáveis de 1 toque, reduzindo o tempo médio de registro.

* Ajustes pós-teste: A limpeza automática do checkbox "Já está PAGO" e o aumento de contraste nas etiquetas de personalização foram implementados a partir da observação direta dos testes com usuários, e não por sugestão genérica da IA.
