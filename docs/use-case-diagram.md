
# Diagrama de Casos de Uso — TechFlow

```mermaid
flowchart LR
    U["👤 Usuário"]

    subgraph Sistema["TechFlow — Task Manager"]
        direction TB
        A([Criar tarefa])
        B([Listar tarefas])
        C([Consultar tarefa])
        D([Editar tarefa])
        E([Excluir tarefa])
        F([Alterar status])
        G([Definir prioridade])
        H([Visualizar dashboard])
    end

    U --- A
    U --- B
    U --- C
    U --- D
    U --- E
    U --- F
    U --- G
    U --- H
```
