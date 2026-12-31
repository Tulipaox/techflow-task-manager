
# 🚀 TechFlow — Task Manager

![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

[![TechFlow CI](https://github.com/Tulipaox/techflow-task-manager/actions/workflows/ci.yml/badge.svg)](https://github.com/Tulipaox/techflow-task-manager/actions/workflows/ci.yml)

## 📖 Sobre o projeto

O TechFlow é uma aplicação web de gerenciamento ágil de tarefas, desenvolvida para atender às necessidades de uma startup fictícia do setor de logística, denominada TechFlow Solutions.

O sistema permite criar, consultar, editar, excluir, priorizar e acompanhar tarefas por meio de uma interface visual baseada em Kanban.

O projeto foi desenvolvido como parte do curso superior de Análise e Desenvolvimento de Sistemas, com foco na aplicação prática de engenharia de software, desenvolvimento backend, metodologias ágeis, qualidade de código e integração contínua.

## 🎯 Objetivos

- Centralizar o gerenciamento de tarefas.
- Facilitar o acompanhamento das atividades operacionais.
- Melhorar a organização e a priorização das demandas.
- Aplicar conceitos de desenvolvimento ágil.
- Desenvolver uma API REST organizada e testável.
- Garantir a qualidade do software por meio de testes automatizados.
- Automatizar a validação do código utilizando integração contínua.

## ✨ Funcionalidades

- Criação de tarefas.
- Listagem de tarefas.
- Consulta individual por identificador.
- Atualização de título e descrição.
- Exclusão de tarefas.
- Gerenciamento de status.
- Gerenciamento de prioridades.
- Dashboard com indicadores de produtividade.
- Interface visual baseada em Kanban.
- Validação de dados de entrada.
- Tratamento padronizado de erros.
- Testes unitários e de integração.
- Pipeline automatizada de integração contínua.

### Status das tarefas

| Status | Descrição |
| --- | --- |
| `todo` | A fazer |
| `in_progress` | Em andamento |
| `done` | Concluído |

### Prioridades

| Prioridade | Descrição |
| --- | --- |
| `low` | Baixa prioridade |
| `medium` | Média prioridade (padrão) |
| `high` | Alta prioridade |

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| Node.js | Ambiente de execução |
| TypeScript | Tipagem estática |
| Express | Desenvolvimento da API REST |
| Zod | Validação de dados |
| Vitest | Testes automatizados |
| Supertest | Testes de integração HTTP |
| ESLint | Análise estática e qualidade de código |
| HTML5 | Estrutura da interface |
| CSS3 | Estilização e responsividade |
| Git | Controle de versão |
| GitHub Projects | Gerenciamento ágil |
| GitHub Actions | Integração contínua |

## 🏗️ Arquitetura

O backend utiliza uma arquitetura em camadas, promovendo a separação de responsabilidades e facilitando a manutenção, a evolução e os testes da aplicação.

```text
Frontend
    |
    v
HTTP Request
    |
    v
Routes
    |
    v
Controller ----> Zod Validation
    |
    v
Service
    |
    v
In-Memory Storage
```

### Responsabilidades das camadas

- **Routes:** definição dos endpoints e direcionamento das requisições.
- **Controllers:** processamento das requisições HTTP e construção das respostas.
- **Services:** implementação das regras de negócio.
- **Models:** representação das entidades e seus tipos.
- **Schemas:** validação dos dados recebidos pela API.
- **Frontend:** apresentação das informações e comunicação com a API.
- **Tests:** verificação automatizada dos comportamentos da aplicação.

### Práticas de desenvolvimento

- Separação de responsabilidades.
- Injeção de dependência via construtor.
- Tipagem estática com TypeScript.
- Validação de dados com Zod.
- Padronização de respostas HTTP.
- Organização modular.
- Testes automatizados.
- Commits semânticos.
- Integração contínua.

## 📂 Estrutura do projeto

```text
techflow-task-manager/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
├── frontend/
│   └── app.ts
├── public/
│   ├── index.html
│   └── style.css
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── app.ts
│   └── server.ts
├── tests/
│   ├── integration/
│   │   └── task-routes.spec.ts
│   └── unit/
│       └── task-service.spec.ts
├── .gitignore
├── eslint.config.js
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.frontend.json
└── README.md
```

## 📐 Modelagem de dados

A entidade `Task` representa uma tarefa dentro do sistema.

```typescript
type TaskStatus =
  | "todo"
  | "in_progress"
  | "done";

type TaskPriority =
  | "low"
  | "medium"
  | "high";

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: Date;
  priority: TaskPriority;
}
```

| Atributo | Tipo | Descrição |
| --- | --- | --- |
| id | string | Identificador único UUID |
| title | string | Título da tarefa |
| description | string | Descrição da atividade |
| status | TaskStatus | Estado atual da tarefa |
| createdAt | Date | Data de criação |
| priority | TaskPriority | Nível de prioridade |

Os diagramas UML e os demais documentos de modelagem são organizados no diretório `docs/`.

## ⚙️ Instalação e execução

### Pré-requisitos

- Node.js 24
- npm
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/Tulipaox/techflow-task-manager.git
```

### 2. Acessar o diretório

```bash
cd techflow-task-manager
```

### 3. Instalar as dependências

```bash
npm ci
```

### 4. Executar em ambiente de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

http://localhost:3333

### Executar a versão compilada

```bash
npm run build
npm start
```

## 📡 Documentação da API

**Base URL:** `http://localhost:3333`

### Endpoints

| Método | Endpoint | Descrição | Sucesso |
| --- | --- | --- | --- |
| POST | `/tasks` | Criar tarefa | 201 |
| GET | `/tasks` | Listar tarefas | 200 |
| GET | `/tasks/:id` | Consultar tarefa | 200 |
| PATCH | `/tasks/:id` | Atualizar tarefa | 200 |
| PATCH | `/tasks/:id/status` | Atualizar status | 200 |
| DELETE | `/tasks/:id` | Excluir tarefa | 204 |

### Criar tarefa

`POST /tasks`

**Request body:**

```json
{
  "title": "Organizar entregas",
  "description": "Planejar as entregas da próxima semana",
  "priority": "high"
}
```

**Response — 201 Created:**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Organizar entregas",
  "description": "Planejar as entregas da próxima semana",
  "status": "todo",
  "createdAt": "2026-12-31T10:00:00.000Z",
  "priority": "high"
}
```

O identificador e a data de criação são gerados automaticamente.

Caso a prioridade não seja informada, o sistema utiliza `medium`.

### Listar tarefas

`GET /tasks`

Retorna um array contendo todas as tarefas cadastradas.

### Consultar tarefa

`GET /tasks/:id`

Retorna a tarefa correspondente ao identificador informado.

### Atualizar tarefa

`PATCH /tasks/:id`

```json
{
  "title": "Organizar entregas urgentes",
  "description": "Revisar as rotas de distribuição",
  "priority": "high"
}
```

O título e a descrição são obrigatórios na atualização. A prioridade é opcional.

Caso a prioridade não seja informada, seu valor anterior será preservado.

### Atualizar status

`PATCH /tasks/:id/status`

```json
{
  "status": "in_progress"
}
```

### Excluir tarefa

`DELETE /tasks/:id`

Retorna HTTP `204 No Content` quando a exclusão é realizada com sucesso.

## 🛡️ Validação e tratamento de erros

A aplicação utiliza Zod para validar os dados recebidos antes de executar as regras de negócio.

### Regras de validação

| Campo | Regra |
| --- | --- |
| title | Entre 3 e 100 caracteres |
| description | Entre 3 e 500 caracteres |
| status | todo, in_progress ou done |
| priority | low, medium ou high |

### Códigos HTTP

| Código | Significado |
| --- | --- |
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 404 | Not Found |

Exemplo de resposta para uma tarefa inexistente:

```json
{
  "message": "Not found!"
}
```

Requisições inválidas retornam HTTP 400, uma mensagem de erro e os detalhes da validação.

## 🧪 Testes automatizados

O projeto utiliza Vitest e Supertest para validar as regras de negócio e o comportamento dos endpoints HTTP.

### Testes unitários

Responsáveis por verificar isoladamente os comportamentos do TaskService.

- Criação de tarefas.
- Listagem de tarefas.
- Busca por identificador.
- Atualização de tarefas.
- Exclusão de tarefas.
- Atualização de status.
- Prioridade padrão.
- Atualização de prioridade.
- Preservação da prioridade.

### Testes de integração

Responsáveis por verificar a comunicação entre as camadas da aplicação por meio de requisições HTTP.

- Criação de tarefas.
- Consulta e listagem.
- Atualização de dados.
- Exclusão de tarefas.
- Validação de entradas inválidas.
- Tratamento de recursos inexistentes.
- Gerenciamento de prioridades.

### Resultados

| Categoria | Testes | Aprovados |
| --- | ---: | ---: |
| Unitários | 15 | 15 |
| Integração | 14 | 14 |
| **Total** | **29** | **29** |

```text
Test Files  2 passed (2)
Tests       29 passed (29)
```

Todos os testes implementados foram aprovados na última validação registrada.

### Executar os testes

```bash
npm test
```

### Executar em modo watch

```bash
npm run test:watch
```

## 🔄 Integração contínua — CI

O projeto utiliza GitHub Actions para automatizar a validação da aplicação a cada push e pull request direcionados à branch `main`.

A pipeline é definida em:

`.github/workflows/ci.yml`

### Etapas da pipeline

```mermaid
flowchart TD
    A[Push ou Pull Request] --> B[Checkout]
    B --> C[Setup Node.js]
    C --> D[Instalar dependências]
    D --> E[Executar ESLint]
    E --> F[Compilar aplicação]
    F --> G[Executar testes]
    G --> H{Validação aprovada?}
    H -->|Sim| I[Pipeline aprovada]
    H -->|Não| J[Pipeline reprovada]
```

### Benefícios

- Identificação antecipada de erros.
- Padronização da qualidade do código.
- Redução de regressões.
- Validação automatizada de alterações.
- Maior confiabilidade durante a evolução do sistema.

## 📋 Metodologia ágil

O desenvolvimento foi organizado utilizando a metodologia Kanban, com apoio do GitHub Projects.

As atividades foram divididas em três etapas principais:

| Coluna | Responsabilidade |
| --- | --- |
| To Do | Atividades planejadas |
| In Progress | Atividades em desenvolvimento |
| Done | Atividades concluídas |

O gerenciamento do projeto utiliza Issues, labels, milestones e commits semânticos para organizar e acompanhar as entregas.

### Fluxo de desenvolvimento

```mermaid
flowchart LR
    A[Planejamento] --> B[Criação da Issue]
    B --> C[To Do]
    C --> D[In Progress]
    D --> E[Implementação]
    E --> F[Testes]
    F --> G[Integração contínua]
    G --> H[Done]
```

## 🔀 Gerenciamento de mudança de escopo

### Escopo inicial

Inicialmente, o sistema contemplava o gerenciamento de tarefas, incluindo criação, consulta, atualização, exclusão e acompanhamento de status.

### Nova solicitação do cliente

Durante o desenvolvimento, foi simulada uma solicitação da TechFlow Solutions para adicionar níveis de prioridade às tarefas.

A mudança foi motivada pela necessidade de identificar atividades urgentes e melhorar a organização operacional da empresa.

### Requisitos adicionados

- Permitir prioridades baixa, média e alta.
- Definir prioridade média como padrão.
- Validar os níveis de prioridade.
- Permitir a edição da prioridade.
- Preservar a prioridade quando não informada na atualização.
- Exibir visualmente a prioridade no Kanban.
- Implementar testes automatizados para os novos comportamentos.

### Impacto técnico

| Componente | Alteração |
| --- | --- |
| Model | Adição do tipo TaskPriority |
| Service | Gerenciamento e preservação da prioridade |
| Controller | Processamento dos novos dados |
| Schemas | Validação das prioridades |
| Frontend | Seleção e identificação visual |
| Testes unitários | Adição de 4 testes |
| Testes de integração | Adição de 5 testes |

### Rastreabilidade

- Issue: `feat: implement task priority`
- Label: `enhancement`
- Commit: `feat: add task priority management`
- Identificador do commit: `d40ad83`

### Resultado

A mudança foi incorporada ao projeto mantendo as funcionalidades existentes.

A quantidade de testes automatizados evoluiu de 20 para 29, com todos os testes aprovados e execução bem-sucedida da pipeline de integração contínua.

## 📦 Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Executar em desenvolvimento |
| `npm run build` | Compilar backend e frontend |
| `npm run build:backend` | Compilar backend |
| `npm run build:frontend` | Compilar frontend |
| `npm start` | Executar aplicação compilada |
| `npm test` | Executar testes automatizados |
| `npm run test:watch` | Executar testes em modo watch |
| `npm run lint` | Verificar qualidade do código |
| `npm run lint:fix` | Corrigir problemas de lint automaticamente |

## 📝 Convenção de commits

O projeto utiliza commits semânticos inspirados na especificação Conventional Commits.

| Prefixo | Finalidade |
| --- | --- |
| feat | Nova funcionalidade |
| fix | Correção de erros |
| refactor | Refatoração de código |
| test | Implementação ou alteração de testes |
| docs | Atualização de documentação |
| chore | Configurações e manutenção |

Exemplos utilizados durante o desenvolvimento:

```text
feat: add task model
refactor: centralize not found responses
fix: move CI workflow to correct directory
feat: implement Kanban frontend with TypeScript
feat: add task priority management
```

## ⚠️ Limitações atuais

O armazenamento das tarefas é realizado em memória.

Consequentemente, os dados são reiniciados quando a aplicação é encerrada ou reiniciada.

Essa abordagem permite concentrar o desenvolvimento nos requisitos acadêmicos, nas regras de negócio, na arquitetura e na qualidade do software.

## 🔮 Possíveis melhorias futuras

- Persistência de dados com PostgreSQL.
- Integração com Prisma ORM.
- Autenticação e autorização com JWT.
- Documentação interativa com Swagger/OpenAPI.
- Gerenciamento de usuários e equipes.
- Filtros e ordenação por prioridade.
- Paginação de resultados.
- Containerização com Docker.
- Deploy em ambiente cloud.
- Monitoramento e observabilidade.

Essas funcionalidades representam possibilidades de evolução e não fazem parte da versão atual.

## 🎓 Contexto acadêmico

**Instituição:** UniFECAF

**Curso:** Análise e Desenvolvimento de Sistemas

**Projeto:** TechFlow Solutions — Sistema de Gerenciamento Ágil de Tarefas

O projeto demonstra a aplicação prática de conceitos de engenharia de software, modelagem, desenvolvimento ágil, controle de versão, desenvolvimento web, testes automatizados e integração contínua.

## 👨‍💻 Autor

**Filipe Queiroz de Lima**

Estudante de Análise e Desenvolvimento de Sistemas e desenvolvedor com foco em backend, Node.js e TypeScript.

[![GitHub](https://img.shields.io/badge/GitHub-Tulipaox-181717?style=for-the-badge&logo=github)](https://github.com/Tulipaox)

---

Desenvolvido por Filipe Queiroz de Lima.

TechFlow Solutions © 2026
