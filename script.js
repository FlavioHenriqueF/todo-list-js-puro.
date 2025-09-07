const form = document.querySelector("form");
const taskInput = document.getElementById("task-input");
const taskEmptyMessage = document.getElementById("task-empty-message");
const tasksContainer = document.getElementById("tasks-container");
const tasksCreatedsCounter = document.getElementById("counter-tasks-created");
const tasksCompletedCounter = document.getElementById(
  "counter-tasks-completed"
);
let counterCompletedTasks = 0;

const tasks = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const newTask = taskInput.value.trim();

  if (newTask === "") {
    alert("Por favor digite uma nova tarefa.");
  } else {
    tasks.push(newTask);
    handleCreateTask(tasks, tasks.length);
    tasksCreatedsCounter.textContent = tasks.length;
  }
});

function handleCreateTask(tasksInfo, countTasks) {
  // Cria o container onde todas as tarefas ficarão.
  const tasksBox = document.createElement("div");
  tasksBox.classList.add("tasks");

  // Criar o input onde tera a confirmação se as tarefa foram feitas.
  const checkboxContent = document.createElement("div");
  checkboxContent.classList.add("checkbox-content");

  // Altera o estilo do elemento checkbox.
  const checkboxImage = document.createElement("div");
  checkboxImage.classList.add("checkbox-image");

  // Cria o elemento checkbox e estiliza o mesmo.
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("checkbox");

  // Cria o container para a nova tarefa criada.
  const taskInfo = document.createElement("div");
  taskInfo.classList.add("task-details-container");

  // Responsavel por exibir o conteudo da nova tarefa.
  const taskDetails = document.createElement("p");

  // Responsavel por deletar uma tarefa
  const deleteTask = document.createElement("button");

  // Responsavel pela imagem da lixeira do botão de deletar tarefa.
  const buttonImageSpan = document.createElement("span");

  // Puxa os elementos criados para uma div ja presente no html para que possam ser exibidos quando criados.
  tasksContainer.appendChild(tasksBox);

  // Puxa a div do conteudo da checkbox e seu estilo para dentro do container de tasks adicionadas.
  tasksBox.append(checkboxContent);
  checkboxContent.append(checkboxImage);
  checkboxContent.appendChild(checkbox);

  // Cria o container para se visualizar qual tarefa foi adicionada.
  tasksBox.appendChild(taskInfo);
  taskInfo.append(taskDetails);

  // Criar o botao para ser feito a exclusão de uma tarefa.
  tasksBox.appendChild(deleteTask);
  deleteTask.append(buttonImageSpan);

  // Responsavel por exibir qual foi a nova tarefa adicionada.
  tasksInfo.forEach((task) => {
    taskDetails.textContent = task;
  });

  // Chama a funcao handleTaskCompleted para confirmar se a tarefa foi ou nao coompletada.
  checkbox.addEventListener("click", () => {
    if (checkbox.checked) {
      handleTasksCompleted(checkbox.checked, taskDetails);
    } else {
      handleTasksCompleted(checkbox.checked, taskDetails);
    }
  });

  // Chama a funcao handleDeleteTask para deletar uma determinada tarefa caso o usuario desejar.
  deleteTask.addEventListener("click", () => {
    handleDeleteTask(countTasks, tasksBox);
  });

  // Esconde a mensagem quando nao existe nenhuma tarefa criada.
  if (tasks.length > 0) {
    taskEmptyMessage.classList.add("hidden-content");
  }
}

// Checa se a tarefa selecionada foi concluida ou nao
function handleTasksCompleted(checked, textStyleChecked) {
  if (checked) {
    counterCompletedTasks = counterCompletedTasks + 1;
    tasksCompletedCounter.textContent = counterCompletedTasks;
    textStyleChecked.classList.toggle("task-info");
  } else {
    counterCompletedTasks = counterCompletedTasks - 1;
    tasksCompletedCounter.textContent = counterCompletedTasks;
    textStyleChecked.classList.toggle("task-info");
  }
}

// Quando chamada ao ser ativado o evento 'click' no botao delete, a tarefa e imediatamente delatada.
function handleDeleteTask(deleteTaskPosition, tasksContainer) {
  tasks.splice(deleteTaskPosition - 1, 1);
  tasksContainer.remove();
  tasksCreatedsCounter.textContent = tasks.length;

  // Exibe a mensagem caso nao haver nenhuma tarefa a ser realizada.
  if (tasks.length <= 0) {
    taskEmptyMessage.classList.remove("hidden-content");
  }
}
