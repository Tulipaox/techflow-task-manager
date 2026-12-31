export {};

type TaskStatus = "todo" | "in_progress" | "done";

type TaskPriority = "low" | "medium" | "high";

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  priority: TaskPriority;
}

interface TaskInput {
  title: string;
  description: string;
  priority: TaskPriority;
}

const API_URL = "/tasks";

const statuses: Record<TaskStatus, string> = {
  todo: "A fazer",
  in_progress: "Em andamento",
  done: "Concluído",
};

const priorities: Record<TaskPriority, string> = {
  low: "Baixa",
  medium: "Média",
  high: "Alta",
};

function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Elemento ${id} não encontrado.`);
  }

  return element as T;
}

const dialog = getElement<HTMLDialogElement>("task-dialog");
const form = getElement<HTMLFormElement>("task-form");

const message = getElement<HTMLParagraphElement>("message");
const formError = getElement<HTMLParagraphElement>("form-error");

const titleInput = getElement<HTMLInputElement>("title");
const descriptionInput =
  getElement<HTMLTextAreaElement>("description");

const taskIdInput = getElement<HTMLInputElement>("task-id");

const priorityInput =
  getElement<HTMLSelectElement>("priority");

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Ocorreu um erro inesperado.";
}

async function apiRequest<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers);

  headers.set("Content-Type", "application/json");

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error: { message?: string } =
      await response.json().catch(() => ({}));

    throw new Error(
      error.message || "Erro ao realizar operação."
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}


async function loadTasks(): Promise<void> {
  try {
    const tasks = await apiRequest<Task[]>(API_URL);

    renderTasks(tasks);
    updateDashboard(tasks);

    message.textContent = "";
  } catch (error) {
    message.textContent = getErrorMessage(error);
  }
}


function updateDashboard(tasks: Task[]): void {
  getElement("total-count").textContent =
    String(tasks.length);

  getElement("todo-count").textContent = String(
    tasks.filter(task => task.status === "todo").length
  );

  getElement("progress-count").textContent = String(
    tasks.filter(
      task => task.status === "in_progress"
    ).length
  );

  getElement("done-count").textContent = String(
    tasks.filter(task => task.status === "done").length
  );
}


function renderTasks(tasks: Task[]): void {
  const statusKeys = Object.keys(statuses) as TaskStatus[];

  statusKeys.forEach(status => {
    const column = getElement<HTMLDivElement>(status);

    column.replaceChildren();

    const filteredTasks = tasks.filter(
      task => task.status === status
    );

    if (filteredTasks.length === 0) {
      const empty = document.createElement("p");

      empty.className = "empty";
      empty.textContent = "Nenhuma tarefa";

      column.appendChild(empty);
    }

    filteredTasks.forEach(task => {
      column.appendChild(createTaskCard(task));
    });
  });
}


function createTaskCard(task: Task): HTMLElement {
  const card = document.createElement("article");
  card.className = "task-card";

  const title = document.createElement("h3");
  title.textContent = task.title;


  const priority = document.createElement("span");

  priority.className = `priority priority-${task.priority}`;

  priority.textContent =
    `Prioridade: ${priorities[task.priority]}`;

  const description = document.createElement("p");
  description.textContent = task.description;

  const date = document.createElement("small");
  date.className = "task-date";

  date.textContent = `Criado em: ${new Date(
    task.createdAt
  ).toLocaleDateString("pt-BR")}`;


  const select = document.createElement("select");

  select.setAttribute("aria-label", "Status da tarefa");

  Object.entries(statuses).forEach(([value, label]) => {
    const option = document.createElement("option");

    option.value = value;
    option.textContent = label;

    select.appendChild(option);
  });

  select.value = task.status;

  select.addEventListener("change", async () => {
    select.disabled = true;

    try {
      await updateStatus(
        task.id,
        select.value as TaskStatus
      );
    } catch (error) {
      message.textContent = getErrorMessage(error);
      select.value = task.status;
    } finally {
      select.disabled = false;
    }
  });


  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editButton = document.createElement("button");
  editButton.textContent = "Editar";
  editButton.className = "secondary";

  editButton.addEventListener("click", () => {
    openDialog(task);
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Excluir";
  deleteButton.className = "delete";

  deleteButton.addEventListener("click", () => {
    void deleteTask(task.id);
  });

  actions.append(editButton, deleteButton);

  card.append(
    priority,
    title,
    description,
    date,
    select,
    actions
  );

  return card;
}


function openDialog(task: Task | null = null): void {
  form.reset();
  formError.textContent = "";

  getElement("form-title").textContent =
    task ? "Editar tarefa" : "Nova tarefa";

  taskIdInput.value = task?.id || "";
  titleInput.value = task?.title || "";
  descriptionInput.value = task?.description || "";
  priorityInput.value = task?.priority ?? "medium";

  dialog.showModal();
}


form.addEventListener("submit", async event => {
  event.preventDefault();

  const id = taskIdInput.value;

  const data: TaskInput = {
    title: titleInput.value.trim(),
    description: descriptionInput.value.trim(),
    priority: priorityInput.value as TaskPriority,
  };

  const submitButton =
    form.querySelector<HTMLButtonElement>(
      'button[type="submit"]'
    );

  if (!submitButton) return;

  submitButton.disabled = true;
  formError.textContent = "";

  try {
    if (id) {
      await apiRequest<Task>(`${API_URL}/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });
    } else {
      await apiRequest<Task>(API_URL, {
        method: "POST",
        body: JSON.stringify(data),
      });
    }

    dialog.close();

    await loadTasks();
  } catch (error) {
    formError.textContent = getErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});

async function updateStatus(
  id: string,
  status: TaskStatus
): Promise<void> {
  await apiRequest<Task>(`${API_URL}/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });

  await loadTasks();
}


async function deleteTask(id: string): Promise<void> {
  const confirmed = window.confirm(
    "Deseja realmente excluir esta tarefa?"
  );

  if (!confirmed) return;

  try {
    await apiRequest<void>(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    await loadTasks();
  } catch (error) {
    message.textContent = getErrorMessage(error);
  }
}


getElement<HTMLButtonElement>("new-task")
  .addEventListener("click", () => openDialog());

getElement<HTMLButtonElement>("cancel")
  .addEventListener("click", () => dialog.close());

void loadTasks();