const todoListElement = document.querySelector("#todo-list-container");
const inputElement = document.querySelector("#new-todo-input");
const addNewToDoBtn  = document.querySelector("#todo-btn-add");
const todos = JSON.parse(localStorage.getItem("Data")) || [];

const renderTodos = () =>{
    todoListElement.innerHTML ="";
    todos.forEach((todo)=>{
    const  todoItemContainer = document.createElement("div");
    todoItemContainer.textContent = todo;
    todoListElement.appendChild(todoItemContainer)

    });

};
renderTodos();

addNewToDoBtn.addEventListener("click",()=>{

    const newTodoText = inputElement.value;
    if(newTodoText ==="")return;
    inputElement.value = "";
    todos.push(newTodoText);
    localStorage.setItem("Data",JSON.stringify(todos));
    renderTodos();
});
 