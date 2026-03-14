//select DOM elements
const input = document.getElementById('todo-input')
const addbtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

//try to load save todos from local storage(if any)
const saved = localStorage.getItem('todos')// agar saved todos ha localstorage me koi to use nakalo matlab dikhao
const todos = saved? JSON.parse(saved): []// agar koi saved todos nahi ha to ek empty array daal do todos ko

function savetodos(){
    //save current todos array to localstorage
    localStorage.setItem('todos', JSON.stringify(todos))//jo bhi currently todos globaly variable ha usko todos ke andar stringify karke saved maar do

}


//create a DOM node for a todo object and append it to the list
function CreateTodoNode(todo, index){
const li = document.createElement('li')

//checkbox to toogle completion
const checkbox = document.createElement('input')
checkbox.type = 'checkbox'
checkbox.checked = !!todo.completed // !!(doublenot) lagane se simply truth ki value true ho jati ha and falsish ki value false jaise const str="hello" and if i write in next line !str vo false dega and if i do !!str vo true dega
checkbox.addEventListener('change', ()=>{
    todo.completed = checkbox.checked

    //TODO: visual feedback: strike-through when completed
    textspan.style.textDecoration = todo.completed?'line-through': ""
savetodos()
})

//text of the todo
const textspan = document.createElement('span')
 textspan.textContent = todo.text
textspan.style.margin = '0 8px'
if(todo.completed){
    textspan.style.textDecoration = 'line-through'
}

    //Add doublecclick event listener to edit todo
    textspan.addEventListener('dblclick',()=>{
        const newtext = prompt("edit todo",todo.text)
 if(newtext !== null){
    todo.text = newtext.trim()
    textspan.textContent = todo.text
    savetodos()
 }
    })

    //delete todo button
    const delbtn = document.createElement('button')
    delbtn.textContent = 'Delete'
    delbtn.addEventListener('click', ()=>{
        todos.splice(index, 1)
        render()
        savetodos()
    })

    li.appendChild(checkbox)
    li.appendChild(textspan)
    li.appendChild(delbtn)
    return li

}


//render the whole to do list from to do array
function render(){
list.innerHTML = ''

//recreate each item
todos.forEach((todo, index) => {
    const node = CreateTodoNode(todo, index)
    console.log(node)//agar nahi  hua to console se eror pata chal sake ki kya ha
    list.appendChild(node)
});
}


function addTodo(){
    const text = input.value.trim()
    if(!text){
        return
    }

    //pust new todo object
    todos.push({text: text, completed: false})
    input.value = ''
    render()
    savetodos()
}

addbtn.addEventListener('click', addTodo)
input.addEventListener('keydown', (e)=>{
    if (e.key == 'Enter'){
        addTodo()
    }
})
render()