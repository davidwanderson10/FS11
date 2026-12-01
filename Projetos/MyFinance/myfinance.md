Ótima escolha\! O MyFinance – Sistema de Gestão Financeira Pessoal é um excelente projeto para a turma porque permite trabalhar praticamente todos os conceitos importantes de desenvolvimento Full Stack, desde CRUDs e relacionamentos até regras de negócio, transações no banco de dados, gráficos, autenticação e controle de permissões.

Minha proposta é transformar a ideia em um produto de verdade, que possa ser publicado e utilizado por qualquer pessoa para organizar sua vida financeira.

O projeto será desenvolvido com:

- Frontend: React + Vite.
- Backend: Node.js + Express.
- Banco de dados: PostgreSQL.
- ORM: Sequelize.
- API: REST.
- Autenticação: JWT.
- Interface: responsiva, adaptada para computadores, tablets e celulares.

Abaixo está o documento de especificação que servirá como briefing oficial para os alunos. Ele descreve o produto, as funcionalidades, as regras de negócio, os módulos e os critérios de entrega.

Escrita

# MYFINANCE

## Especificação Funcional e Técnica do Projeto

**Tipo:** Sistema Web de Gestão Financeira Pessoal\
**Versão do documento:** 1.0\
**Status:** Especificação inicial\
**Stack:** React + Vite | Node.js + Express | PostgreSQL | Sequelize

---

# 1\. Apresentação do projeto

## 1.1. Visão geral

O MyFinance é uma aplicação web de gestão financeira pessoal que permite aos usuários controlar suas receitas, despesas, contas bancárias, cartões de crédito, investimentos e metas financeiras em um único lugar.

O objetivo é oferecer uma ferramenta intuitiva para que qualquer pessoa consiga acompanhar sua situação financeira, entender para onde seu dinheiro está indo e planejar melhor seus gastos.

A aplicação deverá apresentar informações financeiras organizadas em dashboards, gráficos e relatórios, permitindo que o usuário tenha uma visão clara de sua saúde financeira.

## 1.2. Problema que o sistema pretende resolver

Muitas pessoas não possuem controle adequado sobre suas finanças pessoais.

Entre os problemas mais comuns estão:

- Dificuldade para identificar onde o dinheiro está sendo gasto.
- Falta de controle sobre contas a pagar.
- Esquecimento de vencimentos.
- Dificuldade para acompanhar compras parceladas.
- Falta de planejamento financeiro.
- Ausência de uma visão consolidada das receitas e despesas.
- Dificuldade para estabelecer e acompanhar metas financeiras.

O MyFinance pretende centralizar essas informações e facilitar o gerenciamento financeiro.

## 1.3. Público-alvo

- Pessoas que desejam organizar suas finanças.
- Profissionais autônomos.
- Estudantes.
- Famílias que desejam controlar o orçamento doméstico.
- Pessoas que desejam acompanhar suas despesas e economizar dinheiro.

## 1.4. Objetivo principal

Desenvolver uma aplicação Full Stack completa, com funcionalidades reais, regras de negócio bem definidas e arquitetura organizada, que possa ser publicada e disponibilizada para utilização pública.

---

# 2\. Tecnologias obrigatórias

## 2.1. Frontend

- React.
- Vite.
- JavaScript ou TypeScript.
- React Router para gerenciamento de rotas.
- Axios ou Fetch API para comunicação com o backend.
- Biblioteca de gráficos, como Recharts.
- CSS Modules, Tailwind CSS ou outra solução de estilização.

## 2.2. Backend

- Node.js.
- Express.
- Sequelize.
- JWT para autenticação.
- bcrypt para criptografia de senhas.
- Express Validator ou Zod para validação de dados.
- Middleware para autenticação e autorização.

## 2.3. Banco de dados

- PostgreSQL.
- Sequelize CLI ou migrations próprias.
- Migrations para versionamento da estrutura do banco.
- Seeders para inserção de dados iniciais.

## 2.4. Infraestrutura

- Git e GitHub para versionamento.
- Hospedagem do frontend.
- Hospedagem do backend.
- Banco PostgreSQL em ambiente de produção.
- Variáveis de ambiente para configurações sensíveis.

---

# 3\. Perfis de usuários

O sistema deverá possuir dois tipos principais de usuários.

## 3.1. Usuário comum

É o usuário que utiliza a plataforma para administrar suas próprias finanças.

Poderá:

- Gerenciar suas contas.
- Cadastrar receitas.
- Cadastrar despesas.
- Gerenciar cartões de crédito.
- Gerenciar categorias.
- Criar metas financeiras.
- Visualizar dashboards.
- Consultar relatórios.
- Exportar seus dados financeiros.

Cada usuário deverá ter acesso exclusivamente aos seus próprios dados financeiros.

## 3.2. Administrador

É o responsável pela administração geral da plataforma.

Poderá:

- Visualizar usuários cadastrados.
- Consultar informações cadastrais dos usuários.
- Ativar ou desativar contas.
- Visualizar indicadores gerais da plataforma.
- Gerenciar categorias padrão.
- Consultar informações de utilização do sistema.

**Importante:** o administrador não deverá ter acesso irrestrito aos lançamentos financeiros particulares dos usuários.

---

# 4\. Módulos e funcionalidades

## 4.1. Autenticação e gerenciamento de usuários

O sistema deverá permitir que novos usuários criem suas contas e acessem a plataforma com segurança.

### Funcionalidades

- Cadastro de usuário.
- Login.
- Logout.
- Recuperação de senha.
- Alteração de senha.
- Edição de dados pessoais.
- Alteração de e-mail.
- Visualização dos dados do perfil.

### Dados do usuário

- Nome completo.
- E-mail.
- Senha.
- Data de nascimento (opcional).
- Telefone (opcional).
- Data de cadastro.
- Status da conta.

### Regras de negócio

**RN001:** O e-mail deverá ser único no sistema.

**RN002:** A senha deverá possuir no mínimo 8 caracteres.

**RN003:** A senha nunca poderá ser armazenada em texto puro no banco de dados.

**RN004:** O sistema deverá utilizar JWT para autenticação das requisições protegidas.

**RN005:** Usuários não autenticados não poderão acessar as funcionalidades privadas.

**RN006:** Um usuário não poderá consultar, editar ou excluir informações financeiras pertencentes a outro usuário.

**RN007:** Usuários desativados não poderão realizar login.

---

## 4.2. Dashboard financeiro

O dashboard será a tela inicial do sistema após o login.

Deverá apresentar uma visão resumida da situação financeira do usuário.

### Indicadores

- Saldo total das contas.
- Total de receitas do mês.
- Total de despesas do mês.
- Resultado financeiro mensal.
- Total de despesas pendentes.
- Total de despesas pagas.
- Total de receitas recebidas.
- Quantidade de lançamentos no mês.

### Gráficos

**Gráfico 1 – Receitas x Despesas**

Apresentar a comparação entre receitas e despesas dos últimos meses.

**Gráfico 2 – Despesas por categoria**

Apresentar quais categorias concentram os maiores gastos.

**Gráfico 3 – Evolução do saldo**

Demonstrar a evolução do saldo financeiro ao longo do tempo.

**Gráfico 4 – Despesas mensais**

Demonstrar a evolução das despesas mês a mês.

### Informações adicionais

- Últimas movimentações.
- Próximas contas a vencer.
- Metas financeiras em andamento.
- Alertas de orçamento.

### Regras de negócio

**RN008:** O dashboard deverá apresentar exclusivamente informações do usuário autenticado.

**RN009:** Os indicadores mensais deverão considerar o mês e o ano selecionados.

**RN010:** O resultado financeiro mensal será calculado pela diferença entre receitas recebidas e despesas efetivamente pagas no período.

**RN011:** O saldo total deverá considerar o saldo inicial das contas e suas movimentações efetivadas.

**RN012:** Despesas pendentes não poderão ser consideradas como despesas já pagas no cálculo do saldo realizado.

---

## 4.3. Gerenciamento de contas financeiras

O usuário poderá cadastrar suas contas financeiras para acompanhar seus saldos.

Exemplos:

- Conta corrente.
- Conta poupança.
- Carteira física.
- Conta digital.
- Dinheiro em espécie.

### Funcionalidades

- Cadastrar conta.
- Editar conta.
- Excluir conta.
- Listar contas.
- Consultar saldo individual.
- Consultar histórico de movimentações.

### Dados da conta

- Nome da conta.
- Tipo da conta.
- Banco ou instituição (opcional).
- Saldo inicial.
- Data de criação.
- Status.

### Regras de negócio

**RN013:** Cada conta deverá pertencer a um único usuário.

**RN014:** O saldo inicial deverá ser informado no cadastro.

**RN015:** O saldo atual deverá ser calculado considerando o saldo inicial e as movimentações efetivadas.

**RN016:** Uma conta com movimentações financeiras não poderá ser excluída definitivamente sem antes resolver suas movimentações. A recomendação é permitir sua desativação.

**RN017:** Transferências entre contas deverão ser registradas como operações próprias, sem gerar receita ou despesa no consolidado financeiro.

---

## 4.4. Gerenciamento de categorias

As categorias serão utilizadas para organizar as receitas e despesas.

### Categorias padrão de despesas

- Alimentação.
- Moradia.
- Transporte.
- Saúde.
- Educação.
- Lazer.
- Compras.
- Contas domésticas.
- Assinaturas.
- Viagens.
- Outros.

### Categorias padrão de receitas

- Salário.
- Freelance.
- Vendas.
- Investimentos.
- Rendimentos.
- Outros.

### Funcionalidades

- Listar categorias.
- Criar categoria personalizada.
- Editar categoria personalizada.
- Desativar categoria.
- Definir nome.
- Definir tipo: receita ou despesa.
- Definir cor.
- Definir ícone.

### Regras de negócio

**RN018:** Uma categoria deverá pertencer a um tipo: receita ou despesa.

**RN019:** O usuário poderá criar suas próprias categorias.

**RN020:** Categorias padrão não poderão ser excluídas pelo usuário.

**RN021:** Categorias utilizadas em lançamentos não deverão ser excluídas definitivamente.

**RN022:** Uma categoria desativada não poderá ser utilizada em novos lançamentos.

---

## 4.5. Gerenciamento de receitas

O usuário poderá cadastrar todas as entradas de dinheiro.

### Funcionalidades

- Cadastrar receita.
- Editar receita.
- Excluir receita.
- Listar receitas.
- Filtrar por período.
- Filtrar por categoria.
- Filtrar por conta.
- Consultar receitas recebidas.
- Consultar receitas pendentes.

### Dados da receita

- Descrição.
- Valor.
- Categoria.
- Conta financeira.
- Data de competência.
- Data de recebimento.
- Status.
- Observações.

### Status possíveis

- Pendente.
- Recebida.
- Cancelada.

### Regras de negócio

**RN023:** Toda receita deverá possuir uma descrição.

**RN024:** O valor deverá ser maior que zero.

**RN025:** Toda receita deverá estar associada a uma categoria do tipo receita.

**RN026:** Toda receita deverá estar vinculada a uma conta financeira.

**RN027:** Receitas pendentes não deverão alterar o saldo da conta.

**RN028:** Ao marcar uma receita como recebida, o valor deverá ser incorporado ao saldo da conta correspondente.

**RN029:** Uma receita recebida deverá gerar uma movimentação financeira.

**RN030:** O cancelamento de uma receita recebida deverá reverter sua movimentação financeira correspondente.

---

## 4.6. Gerenciamento de despesas

O usuário poderá cadastrar seus gastos e acompanhar seus pagamentos.

### Funcionalidades

- Cadastrar despesa.
- Editar despesa.
- Excluir despesa.
- Listar despesas.
- Filtrar por período.
- Filtrar por categoria.
- Filtrar por conta.
- Consultar despesas pagas.
- Consultar despesas pendentes.
- Consultar despesas vencidas.
- Marcar despesa como paga.

### Dados da despesa

- Descrição.
- Valor.
- Categoria.
- Conta financeira.
- Data de competência.
- Data de vencimento.
- Data de pagamento.
- Status.
- Observações.

### Status possíveis

- Pendente.
- Paga.
- Vencida.
- Cancelada.

### Regras de negócio

**RN031:** Toda despesa deverá possuir uma descrição.

**RN032:** O valor deverá ser maior que zero.

**RN033:** Toda despesa deverá possuir uma categoria do tipo despesa.

**RN034:** Despesas pendentes não deverão reduzir o saldo da conta.

**RN035:** Ao marcar uma despesa como paga, o sistema deverá registrar uma movimentação de saída na conta financeira selecionada.

**RN036:** Uma despesa paga deverá possuir data de pagamento.

**RN037:** Uma despesa pendente cuja data de vencimento seja anterior à data atual deverá ser considerada vencida.

**RN038:** O cancelamento de uma despesa paga deverá reverter sua movimentação financeira correspondente.

**RN039:** O sistema deverá impedir que uma mesma despesa seja contabilizada duas vezes no saldo.

---

## 4.7. Despesas recorrentes

O sistema deverá permitir o cadastro de despesas que se repetem periodicamente.

Exemplos:

- Aluguel.
- Internet.
- Energia elétrica.
- Água.
- Academia.
- Streaming.
- Mensalidades.

### Funcionalidades

- Cadastrar recorrência.
- Definir frequência.
- Definir data inicial.
- Definir data final opcional.
- Definir dia de vencimento.
- Definir categoria.
- Definir conta financeira.
- Visualizar próximas ocorrências.
- Pausar recorrência.
- Encerrar recorrência.

### Frequências

- Semanal.
- Mensal.
- Bimestral.
- Trimestral.
- Semestral.
- Anual.

### Regras de negócio

**RN040:** O sistema deverá gerar os lançamentos de acordo com a frequência definida.

**RN041:** A geração de uma ocorrência não poderá duplicar uma despesa já criada para aquela recorrência e período.

**RN042:** A recorrência deverá permitir data final opcional.

**RN043:** O usuário poderá pausar uma recorrência sem perder seu histórico.

**RN044:** A alteração de uma recorrência deverá permitir definir se afetará somente as próximas ocorrências ou também as ocorrências futuras já geradas e ainda não pagas.

---

## 4.8. Gerenciamento de cartões de crédito

O usuário poderá cadastrar seus cartões de crédito e acompanhar seus gastos.

### Funcionalidades

- Cadastrar cartão.
- Editar cartão.
- Excluir ou desativar cartão.
- Consultar limite.
- Consultar limite disponível.
- Consultar fatura atual.
- Consultar faturas anteriores.
- Consultar compras realizadas.
- Definir dia de fechamento.
- Definir dia de vencimento.

### Dados do cartão

- Nome do cartão.
- Instituição financeira.
- Limite total.
- Dia de fechamento.
- Dia de vencimento.
- Conta utilizada para pagamento.
- Status.

### Regras de negócio

**RN045:** O limite total deverá ser maior que zero.

**RN046:** O dia de fechamento e o dia de vencimento deverão ser datas válidas dentro do calendário mensal.

**RN047:** O sistema deverá agrupar compras em faturas de acordo com a data de fechamento.

**RN048:** Compras realizadas após o fechamento deverão ser direcionadas para a próxima fatura.

**RN049:** O limite disponível deverá ser calculado considerando o limite total e os valores comprometidos em compras ainda não liquidadas.

**RN050:** O pagamento de uma fatura deverá gerar uma movimentação de saída na conta financeira selecionada.

**RN051:** O pagamento da fatura não deverá contabilizar novamente cada compra como despesa, evitando duplicidade no relatório financeiro.

---

## 4.9. Compras parceladas

O sistema deverá permitir que o usuário registre compras parceladas no cartão de crédito.

### Funcionalidades

- Registrar compra.
- Informar valor total.
- Informar quantidade de parcelas.
- Selecionar cartão.
- Definir data da compra.
- Consultar parcelas.
- Consultar parcelas pagas e pendentes.

### Exemplo

O usuário realiza uma compra de R$ 1.200,00 em 6 parcelas.

O sistema deverá gerar:

- Parcela 1: R$ 200,00.
- Parcela 2: R$ 200,00.
- Parcela 3: R$ 200,00.
- Parcela 4: R$ 200,00.
- Parcela 5: R$ 200,00.
- Parcela 6: R$ 200,00.

### Regras de negócio

**RN052:** O valor total da compra deverá ser maior que zero.

**RN053:** A quantidade de parcelas deverá ser um número inteiro positivo.

**RN054:** A soma das parcelas deverá corresponder exatamente ao valor total da compra, respeitando o arredondamento monetário.

**RN055:** Cada parcela deverá ser associada à fatura correspondente.

**RN056:** O usuário deverá conseguir consultar todas as parcelas de uma compra.

**RN057:** A exclusão ou o cancelamento de uma compra deverá atualizar corretamente as parcelas e o limite comprometido, respeitando o histórico de faturas já pagas.

---

## 4.10. Transferências entre contas

O usuário poderá transferir dinheiro entre suas próprias contas.

### Funcionalidades

- Selecionar conta de origem.
- Selecionar conta de destino.
- Informar valor.
- Informar data da transferência.
- Informar descrição.
- Consultar histórico de transferências.

### Regras de negócio

**RN058:** A conta de origem deverá ser diferente da conta de destino.

**RN059:** O valor deverá ser maior que zero.

**RN060:** A transferência deverá gerar uma saída na conta de origem e uma entrada na conta de destino.

**RN061:** As duas movimentações deverão ser realizadas dentro de uma única transação do banco de dados.

**RN062:** A transferência não deverá ser contabilizada como receita ou despesa nos relatórios consolidados.

---

## 4.11. Metas financeiras

O usuário poderá criar objetivos financeiros e acompanhar sua evolução.

Exemplos:

- Economizar R$ 5.000,00 para uma viagem.
- Juntar R$ 10.000,00 para uma reserva de emergência.
- Comprar um notebook.
- Economizar para comprar um carro.

### Funcionalidades

- Criar meta.
- Editar meta.
- Excluir ou arquivar meta.
- Definir valor desejado.
- Definir prazo.
- Registrar aportes.
- Consultar progresso.
- Visualizar percentual concluído.

### Dados da meta

- Nome.
- Descrição.
- Valor desejado.
- Valor acumulado.
- Data inicial.
- Data limite.
- Status.

### Regras de negócio

**RN063:** O valor desejado deverá ser maior que zero.

**RN064:** O progresso deverá ser calculado automaticamente.

**RN065:** O percentual de conclusão não poderá ultrapassar 100% na representação visual.

**RN066:** O usuário poderá registrar aportes e retiradas vinculados à meta.

**RN067:** Uma meta atingida deverá receber o status de concluída.

**RN068:** Os aportes e retiradas deverão possuir histórico próprio.

---

## 4.12. Orçamento mensal

O usuário poderá estabelecer limites de gastos por categoria.

### Exemplo

O usuário define os seguintes limites:

- Alimentação: R$ 800,00.
- Transporte: R$ 400,00.
- Lazer: R$ 300,00.
- Compras: R$ 500,00.

O sistema deverá acompanhar os gastos realizados em cada categoria.

### Funcionalidades

- Criar orçamento mensal.
- Definir limite por categoria.
- Editar limites.
- Consultar gastos realizados.
- Consultar saldo disponível do orçamento.
- Visualizar percentual consumido.
- Exibir alertas.

### Regras de negócio

**RN069:** O orçamento deverá estar vinculado a um mês e ano.

**RN070:** Cada categoria deverá possuir um limite definido pelo usuário.

**RN071:** Somente despesas efetivamente pagas deverão compor o valor realizado do orçamento.

**RN072:** O sistema deverá alertar quando o usuário atingir 80% do limite.

**RN073:** O sistema deverá indicar quando o limite for ultrapassado.

**RN074:** Um orçamento deverá possuir histórico, permitindo comparar diferentes meses.

---

## 4.13. Relatórios financeiros

O sistema deverá disponibilizar relatórios para auxiliar o usuário na análise de suas finanças.

### Relatórios disponíveis

**1\. Relatório de receitas**

- Total de receitas.
- Receitas por categoria.
- Receitas por período.
- Receitas recebidas e pendentes.

**2\. Relatório de despesas**

- Total de despesas.
- Despesas por categoria.
- Despesas por período.
- Despesas pagas e pendentes.
- Maiores despesas.

**3\. Relatório de fluxo de caixa**

- Saldo inicial.
- Entradas realizadas.
- Saídas realizadas.
- Saldo final.

**4\. Relatório de cartões**

- Compras realizadas.
- Faturas.
- Parcelas.
- Limite comprometido.
- Pagamentos realizados.

**5\. Relatório de metas**

- Metas em andamento.
- Metas concluídas.
- Percentual de progresso.

### Funcionalidades

- Filtros por período.
- Filtros por categoria.
- Filtros por conta.
- Gráficos.
- Exportação em PDF.
- Exportação em CSV.

### Regras de negócio

**RN075:** Os relatórios deverão considerar somente dados pertencentes ao usuário autenticado.

**RN076:** Os filtros deverão funcionar de forma combinada.

**RN077:** Os relatórios deverão diferenciar valores realizados de valores previstos.

**RN078:** A exportação deverá respeitar os filtros selecionados.

---

# 5\. Telas da aplicação

A aplicação deverá possuir as seguintes telas.

## 5.1. Área pública

1. Página inicial.
2. Página de cadastro.
3. Página de login.
4. Página de recuperação de senha.

## 5.2. Área autenticada

1. Dashboard.
2. Perfil do usuário.
3. Contas financeiras.
4. Categorias.
5. Receitas.
6. Despesas.
7. Despesas recorrentes.
8. Cartões de crédito.
9. Compras parceladas.
10. Faturas.
11. Transferências.
12. Metas financeiras.
13. Orçamentos.
14. Relatórios.
15. Configurações.

## 5.3. Área administrativa

1. Dashboard administrativo.
2. Gerenciamento de usuários.
3. Gerenciamento de categorias padrão.
4. Consulta de indicadores da plataforma.

---

# 6\. Modelagem inicial do banco de dados

A estrutura abaixo é uma proposta inicial de entidades. A turma deverá desenvolver o modelo entidade-relacionamento e definir corretamente as chaves estrangeiras, índices, constraints e relacionamentos.

## 6.1. Tabelas principais

### users

Armazena os usuários.

- id
- name
- email
- password
- phone
- birth\_date
- role
- status
- created\_at
- updated\_at

### accounts

Armazena as contas financeiras.

- id
- user\_id
- name
- type
- institution
- initial\_balance
- status
- created\_at
- updated\_at

### categories

Armazena as categorias financeiras.

- id
- user\_id (nullable para categorias globais)
- name
- type
- color
- icon
- is\_default
- status
- created\_at
- updated\_at

### transactions

Armazena as receitas e despesas.

- id
- user\_id
- account\_id
- category\_id
- type
- description
- amount
- competence\_date
- due\_date
- payment\_date
- status
- notes
- created\_at
- updated\_at

### financial\_movements

Armazena as movimentações que efetivamente alteram o saldo das contas.

- id
- user\_id
- account\_id
- transaction\_id (nullable)
- transfer\_id (nullable)
- type
- amount
- movement\_date
- description
- created\_at

### recurring\_expenses

Armazena as configurações de despesas recorrentes.

- id
- user\_id
- account\_id
- category\_id
- description
- amount
- frequency
- start\_date
- end\_date
- next\_occurrence
- status
- created\_at
- updated\_at

### credit\_cards

Armazena os cartões.

- id
- user\_id
- account\_id
- name
- institution
- credit\_limit
- closing\_day
- due\_day
- status
- created\_at
- updated\_at

### purchases

Armazena as compras realizadas nos cartões.

- id
- user\_id
- credit\_card\_id
- description
- total\_amount
- purchase\_date
- installments\_count
- status
- created\_at
- updated\_at

### invoices

Armazena as faturas dos cartões.

- id
- user\_id
- credit\_card\_id
- reference\_month
- reference\_year
- closing\_date
- due\_date
- total\_amount
- status
- paid\_at
- created\_at
- updated\_at

### installments

Armazena as parcelas das compras.

- id
- purchase\_id
- invoice\_id
- installment\_number
- amount
- due\_date
- status
- created\_at
- updated\_at

### transfers

Armazena as transferências.

- id
- user\_id
- source\_account\_id
- destination\_account\_id
- amount
- transfer\_date
- description
- status
- created\_at
- updated\_at

### financial\_goals

Armazena as metas financeiras.

- id
- user\_id
- name
- description
- target\_amount
- deadline
- status
- created\_at
- updated\_at

### goal\_contributions

Armazena os aportes e retiradas das metas.

- id
- goal\_id
- type
- amount
- movement\_date
- description
- created\_at

### budgets

Armazena os orçamentos mensais.

- id
- user\_id
- month
- year
- status
- created\_at
- updated\_at

### budget\_categories

Relaciona os orçamentos com as categorias.

- id
- budget\_id
- category\_id
- limit\_amount
- created\_at
- updated\_at

### password\_resets

Armazena solicitações de recuperação de senha.

- id
- user\_id
- token\_hash
- expires\_at
- used\_at
- created\_at

## 6.2. Relacionamentos esperados

- Um usuário possui várias contas.
- Um usuário possui várias categorias personalizadas.
- Um usuário possui várias receitas e despesas.
- Uma conta possui várias movimentações financeiras.
- Uma categoria pode estar associada a vários lançamentos.
- Um usuário possui vários cartões.
- Um cartão possui várias compras.
- Uma compra possui várias parcelas.
- Uma fatura possui várias parcelas.
- Um usuário possui várias transferências.
- Uma transferência possui uma conta de origem e uma conta de destino.
- Um usuário possui várias metas.
- Uma meta possui vários aportes e retiradas.
- Um usuário possui vários orçamentos.
- Um orçamento possui várias categorias de orçamento.

**Observação:** a modelagem deverá ser refinada antes da implementação. Especialmente o relacionamento entre lançamentos, movimentações financeiras, cartões e faturas deverá garantir que uma operação não seja contabilizada duas vezes.

---

# 7\. Regras técnicas e cuidados com os dados

## 7.1. Valores monetários

O sistema deverá utilizar tipos numéricos apropriados para valores financeiros.

Recomenda-se utilizar `DECIMAL` no PostgreSQL, evitando cálculos financeiros baseados em ponto flutuante.

No JavaScript, os cálculos monetários deverão adotar uma estratégia consistente de precisão, como trabalhar com centavos em números inteiros.

## 7.2. Transações no banco de dados

Operações que alterem mais de um registro de maneira dependente deverão utilizar transações do Sequelize.

Exemplos:

- Pagamento de uma despesa e criação da movimentação financeira.
- Recebimento de uma receita e criação da movimentação.
- Transferência entre contas.
- Pagamento de fatura.
- Cancelamento de uma compra parcelada.

Se qualquer etapa falhar, toda a operação deverá ser revertida.

## 7.3. Integridade dos dados

- Utilizar chaves estrangeiras.
- Definir constraints.
- Validar valores obrigatórios.
- Impedir referências a registros inexistentes.
- Criar índices para campos frequentemente pesquisados.
- Utilizar exclusão lógica quando houver necessidade de preservar histórico.

## 7.4. Segurança

- Senhas criptografadas com bcrypt.
- JWT para autenticação.
- Middleware de autorização.
- Validação dos dados recebidos.
- Proteção contra SQL Injection.
- Controle de acesso por usuário.
- Variáveis sensíveis armazenadas em `.env`.
- CORS configurado corretamente.
- Rate limiting nos endpoints sensíveis.
- Proteção contra exposição de dados pessoais.

## 7.5. Privacidade

A aplicação deverá respeitar princípios da LGPD.

Cada usuário deverá ter controle sobre seus dados e o sistema deverá disponibilizar mecanismos para solicitar a exclusão de sua conta, respeitando obrigações legais e requisitos de retenção de informações.

---

# 8\. Endpoints da API REST

Abaixo está uma proposta de organização das rotas.

Todas as rotas privadas deverão exigir autenticação.

## 8.1. Autenticação

| Método | Endpoint | Descrição |
| --- | --- | --- |
| POST | /api/auth/register | Cadastrar usuário |
| POST | /api/auth/login | Realizar login |
| POST | /api/auth/forgot-password | Solicitar recuperação |
| POST | /api/auth/reset-password | Redefinir senha |
| GET | /api/auth/me | Consultar usuário autenticado |

## 8.2. Usuários

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/users/profile | Consultar perfil |
| PUT | /api/users/profile | Atualizar perfil |
| PUT | /api/users/password | Alterar senha |
| DELETE | /api/users/account | Solicitar exclusão da conta |

## 8.3. Dashboard

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/dashboard/summary | Indicadores financeiros |
| GET | /api/dashboard/cash-flow | Fluxo de caixa |
| GET | /api/dashboard/expenses-by-category | Despesas por categoria |
| GET | /api/dashboard/monthly-comparison | Comparação mensal |
| GET | /api/dashboard/recent-transactions | Últimos lançamentos |

## 8.4. Contas

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/accounts | Listar contas |
| GET | /api/accounts/:id | Consultar conta |
| POST | /api/accounts | Criar conta |
| PUT | /api/accounts/:id | Atualizar conta |
| DELETE | /api/accounts/:id | Desativar conta |
| GET | /api/accounts/:id/balance | Consultar saldo |

## 8.5. Categorias

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/categories | Listar categorias |
| POST | /api/categories | Criar categoria |
| PUT | /api/categories/:id | Atualizar categoria |
| DELETE | /api/categories/:id | Desativar categoria |

## 8.6. Receitas e despesas

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/transactions | Listar lançamentos |
| GET | /api/transactions/:id | Consultar lançamento |
| POST | /api/transactions | Criar lançamento |
| PUT | /api/transactions/:id | Atualizar lançamento |
| DELETE | /api/transactions/:id | Cancelar ou excluir lançamento |
| PATCH | /api/transactions/:id/pay | Registrar pagamento |
| PATCH | /api/transactions/:id/receive | Registrar recebimento |

## 8.7. Recorrências

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/recurrences | Listar recorrências |
| POST | /api/recurrences | Criar recorrência |
| PUT | /api/recurrences/:id | Atualizar recorrência |
| PATCH | /api/recurrences/:id/pause | Pausar recorrência |
| PATCH | /api/recurrences/:id/resume | Retomar recorrência |
| DELETE | /api/recurrences/:id | Encerrar recorrência |

## 8.8. Cartões e faturas

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/credit-cards | Listar cartões |
| POST | /api/credit-cards | Cadastrar cartão |
| PUT | /api/credit-cards/:id | Atualizar cartão |
| DELETE | /api/credit-cards/:id | Desativar cartão |
| GET | /api/credit-cards/:id/invoices | Listar faturas |
| GET | /api/invoices/:id | Consultar fatura |
| PATCH | /api/invoices/:id/pay | Pagar fatura |

## 8.9. Compras e parcelas

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/purchases | Listar compras |
| POST | /api/purchases | Registrar compra |
| GET | /api/purchases/:id | Consultar compra |
| GET | /api/purchases/:id/installments | Consultar parcelas |
| DELETE | /api/purchases/:id | Cancelar compra |

## 8.10. Transferências

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/transfers | Listar transferências |
| POST | /api/transfers | Criar transferência |
| GET | /api/transfers/:id | Consultar transferência |
| DELETE | /api/transfers/:id | Cancelar transferência |

## 8.11. Metas financeiras

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/goals | Listar metas |
| POST | /api/goals | Criar meta |
| GET | /api/goals/:id | Consultar meta |
| PUT | /api/goals/:id | Atualizar meta |
| DELETE | /api/goals/:id | Arquivar meta |
| POST | /api/goals/:id/contributions | Registrar aporte ou retirada |
| GET | /api/goals/:id/history | Consultar histórico |

## 8.12. Orçamentos

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/budgets | Listar orçamentos |
| POST | /api/budgets | Criar orçamento |
| GET | /api/budgets/:id | Consultar orçamento |
| PUT | /api/budgets/:id | Atualizar orçamento |
| GET | /api/budgets/:id/progress | Consultar progresso |

## 8.13. Relatórios

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/reports/income | Relatório de receitas |
| GET | /api/reports/expenses | Relatório de despesas |
| GET | /api/reports/cash-flow | Relatório de fluxo de caixa |
| GET | /api/reports/credit-cards | Relatório de cartões |
| GET | /api/reports/goals | Relatório de metas |
| GET | /api/reports/export/csv | Exportar relatório CSV |

Os endpoints deverão aceitar parâmetros de consulta para filtros, paginação e ordenação, quando aplicável.

---

# 9\. Requisitos não funcionais

**RNF001 – Responsividade:** o sistema deverá funcionar adequadamente em computadores, tablets e smartphones.

**RNF002 – Segurança:** os dados financeiros deverão ser protegidos contra acessos não autorizados.

**RNF003 – Desempenho:** as consultas deverão ser otimizadas, evitando carregamentos desnecessários.

**RNF004 – Usabilidade:** a interface deverá ser intuitiva e de fácil utilização.

**RNF005 – Manutenibilidade:** o código deverá possuir organização modular e separação de responsabilidades.

**RNF006 – Escalabilidade:** a arquitetura deverá permitir a inclusão de novas funcionalidades.

**RNF007 – Integridade:** operações financeiras deverão preservar a consistência dos dados.

**RNF008 – Disponibilidade:** a aplicação deverá estar hospedada em ambiente acessível pela internet.

**RNF009 – Documentação:** o projeto deverá possuir documentação técnica e instruções de instalação.

**RNF010 – Compatibilidade:** a aplicação deverá funcionar nas versões atuais dos principais navegadores.

---

# 10\. Organização sugerida do projeto

## 10.1. Backend

Sugestão de estrutura:

text

```text
backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── migrations/
│   ├── seeders/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   ├── jobs/
│   ├── app.js
│   └── server.js
├── tests/
├── .env.example
├── package.json
└── README.md
```

Responsabilidades:

- **Controllers:** recebem as requisições e retornam respostas.
- **Services:** concentram as regras de negócio.
- **Models:** representam as entidades do banco.
- **Middlewares:** autenticação, autorização e tratamento de requisições.
- **Routes:** definem os endpoints.
- **Validators:** validam os dados de entrada.
- **Jobs:** executam tarefas programadas, como geração de recorrências.

## 10.2. Frontend

Sugestão de estrutura:

text

```text
frontend/
├── src/
│   ├── assets/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── accounts/
│   │   ├── categories/
│   │   ├── transactions/
│   │   ├── credit-cards/
│   │   ├── goals/
│   │   ├── budgets/
│   │   └── reports/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── .env.example
├── package.json
└── README.md
```

---

# 11\. Experiência visual e identidade

O MyFinance deverá possuir uma identidade visual moderna, transmitindo organização, confiança e simplicidade.

## Diretrizes de interface

- Layout com menu lateral.
- Dashboard com cards de indicadores.
- Gráficos com boa legibilidade.
- Tabelas com filtros e paginação.
- Formulários com validação.
- Modais para operações rápidas.
- Feedback visual para sucesso e erro.
- Indicadores de carregamento.
- Tema claro e, opcionalmente, tema escuro.

## Paleta sugerida

- Azul escuro: `#172554`
- Verde: `#16A34A`
- Azul: `#2563EB`
- Vermelho: `#DC2626`
- Cinza claro: `#F3F4F6`
- Branco: `#FFFFFF`

A interface deverá utilizar cores de forma consistente, principalmente para diferenciar receitas, despesas e saldos.

---

# 12\. Etapas de desenvolvimento

O projeto deverá ser desenvolvido progressivamente.

## Etapa 1 – Planejamento e modelagem

Entregáveis:

- Documento de requisitos.
- Diagrama de casos de uso.
- Diagrama entidade-relacionamento.
- Protótipo das telas.
- Definição da arquitetura.
- Repositório GitHub.

## Etapa 2 – Estrutura inicial

Entregáveis:

- Projeto React configurado.
- Projeto Express configurado.
- Conexão com PostgreSQL.
- Sequelize configurado.
- Primeiras migrations.
- Estrutura de rotas e componentes.

## Etapa 3 – Autenticação

Entregáveis:

- Cadastro.
- Login.
- JWT.
- Criptografia de senhas.
- Middleware de autenticação.
- Proteção de rotas.

## Etapa 4 – Funcionalidades financeiras básicas

Entregáveis:

- Contas.
- Categorias.
- Receitas.
- Despesas.
- Pagamentos.
- Recebimentos.
- Movimentações financeiras.

## Etapa 5 – Dashboard e relatórios

Entregáveis:

- Indicadores financeiros.
- Gráficos.
- Filtros por período.
- Relatórios de receitas e despesas.

## Etapa 6 – Funcionalidades avançadas

Entregáveis:

- Recorrências.
- Cartões de crédito.
- Compras parceladas.
- Faturas.
- Transferências.
- Metas financeiras.
- Orçamentos.

## Etapa 7 – Testes e validações

Entregáveis:

- Testes das regras de negócio.
- Testes dos endpoints.
- Validação de permissões.
- Testes de integridade financeira.
- Correção de erros.

## Etapa 8 – Publicação

Entregáveis:

- Frontend publicado.
- Backend publicado.
- Banco PostgreSQL de produção.
- Variáveis de ambiente configuradas.
- Documentação final.
- README atualizado.
- Link público da aplicação.

---

# 13\. Critérios de avaliação

O projeto será avaliado considerando os seguintes aspectos:

| Critério | Peso |
| --- | --- |
| Organização e arquitetura do código | 10% |
| Modelagem do banco de dados | 15% |
| Backend e API REST | 15% |
| Frontend e experiência do usuário | 15% |
| Implementação das regras de negócio | 20% |
| Segurança e validações | 10% |
| Testes e tratamento de erros | 5% |
| Deploy e documentação | 10% |
| **Total** | **100%** |

A implementação das regras de negócio terá peso elevado porque o objetivo é construir uma aplicação que funcione corretamente, e não apenas uma interface visual com operações básicas de cadastro.

---

# 14\. Funcionalidades obrigatórias e diferenciais

Para facilitar o planejamento, as funcionalidades serão divididas em dois grupos.

## Obrigatórias – Primeira versão

- Cadastro e login.
- Gerenciamento de contas.
- Gerenciamento de categorias.
- Cadastro de receitas.
- Cadastro de despesas.
- Pagamento e recebimento de lançamentos.
- Dashboard financeiro.
- Relatórios básicos.
- Controle de acesso por usuário.
- Deploy da aplicação.

## Diferenciais – Evolução do produto

- Despesas recorrentes.
- Cartões de crédito.
- Compras parceladas.
- Faturas.
- Transferências entre contas.
- Metas financeiras.
- Orçamentos mensais.
- Exportação de relatórios.
- Recuperação de senha.
- Notificações.
- Tema escuro.
- Painel administrativo.

A turma deverá priorizar a conclusão das funcionalidades obrigatórias antes de iniciar os diferenciais.

---

# 15\. Critérios de aceite do projeto

Para considerar o projeto concluído, será necessário demonstrar que:

1. Um usuário consegue criar uma conta e realizar login.
2. Um usuário consegue cadastrar suas contas financeiras.
3. Um usuário consegue cadastrar receitas e despesas.
4. Os saldos são atualizados corretamente após pagamentos e recebimentos.
5. Transferências não são contabilizadas como receitas ou despesas.
6. O dashboard apresenta os indicadores corretos.
7. Os relatórios respeitam os filtros selecionados.
8. Os dados de usuários diferentes permanecem isolados.
9. As regras de negócio estão implementadas no backend.
10. A aplicação funciona em ambiente de produção.
11. O projeto possui documentação para instalação e utilização.

---

# 16\. Considerações finais

O MyFinance deverá ser desenvolvido como um produto real, com atenção à qualidade do código, organização da arquitetura, segurança, integridade dos dados e experiência do usuário.

O principal desafio não será apenas desenvolver telas e operações CRUD, mas garantir que todas as operações financeiras sejam realizadas corretamente.

Os alunos deverão compreender que uma aplicação financeira exige cuidado especial com cálculos, datas, saldos, transações e consistência dos dados.

O resultado esperado é uma aplicação Full Stack completa, publicada na internet e com potencial para evoluir futuramente.

**Nome do projeto:** MyFinance\
**Descrição curta:** Sua vida financeira organizada em um só lugar.

**Mensagem do produto:** Tenha controle do seu dinheiro, acompanhe seus gastos e alcance seus objetivos financeiros.

## Algumas decisões importantes para a implementação

Preparei a especificação pensando em um projeto que possa crescer, mas há três cuidados técnicos que recomendo destacar para os alunos:

1. Separar lançamentos de movimentações financeiras: cadastrar uma despesa não significa que o dinheiro já saiu da conta. A movimentação só deve acontecer quando ela for efetivamente paga.
2. Evitar duplicidade nas faturas: uma compra no cartão e o pagamento da fatura não podem ser contabilizados duas vezes como despesa.
3. Usar transações no Sequelize: operações financeiras que alteram vários registros precisam ser atômicas.

Também recomendo que a turma comece pelo núcleo financeiro (contas, receitas, despesas e dashboard) e só depois avance para cartões, parcelamentos, recorrências e metas.

Sobre o arquivo: o documento acima está estruturado em Markdown. Você pode copiá-lo e salvá-lo como `README_PROJETO_MYFINANCE.md` para entregar à turma.