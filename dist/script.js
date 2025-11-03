function domLoaded() {
  const addButton = document.getElementById("addButton");
  const textBox = document.getElementById("newTask");

  addButton.addEventListener("click", addButtonClick);

  textBox.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
      addButtonClick();
    }});

  const buttons = document.querySelectorAll(".done-button");

  buttons.forEach(button => { 
    button.addEventListener("click", removeTask);});
}

function addButtonClick() {
    
  const textBox = document.getElementById("newTask");
  const newTask = textBox.value.trim();

  if (newTask === "") {
    textBox.focus();
    return;
  }


  addTask(newTask);
  textBox.value = "";
}

function addTask(taskText) {
  const list = document.getElementById("toDoList");
  const li = document.createElement("li");
  li.innerHTML = `<span class="task-text">${taskText}</span><button class="done-button">&#10006;</button>`;
  list.appendChild(li);
  
  const doneButton = li.querySelector(".done-button");
  doneButton.addEventListener("click", removeTask);
}

function removeTask(event) {
  const li = event.target.parentNode;
  li.parentNode.removeChild(li);
}
 window.addEventListener("DOMContentLoaded", domLoaded);
