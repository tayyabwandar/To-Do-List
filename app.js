const addTodoBtn = document.getElementById("addTodoBtn")
const inputTag = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")
const remaining =document.getElementById("Remaining")
const clear= document.getElementById("clearCompletedBtn")

let todoText;
let todos = [];
let todosString = localStorage.getItem("todos")

if(todosString){
    todos = JSON.parse(todosString);
}



const populateTodos = ()=>{ 
    let string = "";
    let i=0
    for (const todo of todos) {
        string += `<li id="todo-${todo.id}" class="todo-item ${todo.isCompleted? "completed":""}">
            <input type="checkbox" class="todo-checkbox" ${todo.isCompleted? "checked":""} >
            <span class="todo-text">${todo.title}</span>
            <button class="delete-btn">×</button>
        </li>`
        i++;
    }
    todoListUl.innerHTML =  string
    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")

todoCheckboxes.forEach((element)=>{  
    element.addEventListener("click", (e)=>{ 
        if(e.target.checked){
            element.parentNode.classList.add("completed") 
           
            todos = todos.map(todo =>{ 
                if("todo-" + todo.id == element.parentNode.id){
                    return {...todo, isCompleted: true}
                }
                else{ 
                    return todo
                }
            }) 
            remaining.innerHTML = todos.filter((item)=>{return item.isCompleted !== true}).length
            localStorage.setItem("todos", JSON.stringify(todos))
        }
        else{
            element.parentNode.classList.remove("completed")

            todos = todos.map(todo =>{ 
                if("todo-" + todo.id == element.parentNode.id){
                    return {...todo, isCompleted: false}
                }
                else{ 
                    return todo
                }
            }) 
            remaining.innerHTML = todos.filter((item)=>{return item.isCompleted !== true}).length
            localStorage.setItem("todos", JSON.stringify(todos))
        }
    })
})


    
    let deletebtn =document.querySelectorAll(".delete-btn")

deletebtn.forEach((element)=>
{
    element.addEventListener('click',(e)=>
    {
        const confirmation= confirm("Do you want to delete todo?")
        if(confirmation){
             todos = todos.filter((todo)=>{
    return ("todo-"+todo.id) !== (e.target.parentNode.id)
     })
     localStorage.setItem("todos",JSON.stringify(todos))
populateTodos()
        }
    
    })
    })
  remaining.innerHTML = todos.filter((item)=>{return item.isCompleted !== true}).length
}


addTodoBtn.addEventListener("click", ()=>{ 
    todoText = inputTag.value 
    if(inputTag.value===''){
        return
    } 
    inputTag.value = ""
    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    todos =todos.map((todo,i) =>{
        return{...todo, id:i}
    })
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
})

clear.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.isCompleted);
    localStorage.setItem("todos", JSON.stringify(todos));
    populateTodos();
});

populateTodos()

