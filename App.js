// alert("test")

const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');

let allTodos = [];

todoForm.addEventListener('submit',function(e){
    //To stop page reloading after submitting
    e.preventDefault();
    addTodo();
    
})

//To add Todo's to the array.
function addTodo(){
    //Creating a variable todoText and assigning the value from the input.
    const todoText = todoInput.value.trim();
    //Adding out todo to allTodos array.
    if(todoText.length > 0){
        allTodos.push(todoText);
        // createTodoItem(todoText);
        updateTodoList();
        todoInput.value = "";

    }
}
//To update the array (better approach)
function updateTodoList(){
     todoListUL.innerHTML = "";
     //Now refill the todo list from todo from the array.
     allTodos.forEach((todo, todoIndex) => {
        const todoItem = createTodoItem(todo,todoIndex);
        todoListUL.append(todoItem);
     });
}
//To make the change visible on page, write another function that changes the HTML code.
function createTodoItem(todo, todoIndex){
    const todoId = "todo-"+todoIndex;
    const todoLI = document.createElement("li");

    todoLI.className = "todo";
    todoLI.innerHTML = `
    <input type="checkbox" id="${todoId}">
                <label for="${todoId}" class="custom-checkbox"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="transparent">
                    <path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" />
                </svg></label>
                <label for="${todoId}" class="todo-text">${todo}
                </label>
                <button class="delete">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--secondary-color)" >
                        <path
                            d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
                    </svg>
                </button>
                `
    // todoLI.innerText = todo;
    // todoListUL.append(todoLI);
    return todoLI;
}