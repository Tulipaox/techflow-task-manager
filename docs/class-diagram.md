
# Diagrama de Classes — TechFlow

```mermaid
classDiagram
    class Task {
        +string id
        +string title
        +string description
        +TaskStatus status
        +Date createdAt
        +TaskPriority priority
    }

    class TaskStatus {
        <<enumeration>>
        todo
        in_progress
        done
    }

    class TaskPriority {
        <<enumeration>>
        low
        medium
        high
    }

    class TaskService {
        -Task[] tasks
        +create(title, description, priority) Task
        +findAll() Task[]
        +findById(id) Task
        +update(id, title, description, priority) Task
        +updateStatus(id, status) Task
        +delete(id) boolean
    }

    class TaskController {
        -TaskService taskService
        +create(req, res)
        +findAll(req, res)
        +findById(req, res)
        +update(req, res)
        +updateStatus(req, res)
        +delete(req, res)
        -notFound(res)
        -badRequest(res, error)
    }

    TaskController --> TaskService : utiliza
    TaskService "1" --> "0..*" Task : gerencia
    Task --> TaskStatus
    Task --> TaskPriority
```
