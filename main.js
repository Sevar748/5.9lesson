
let elForm = document.querySelector(".todo-form")
let elList = document.querySelector(".todo-list")

// Get all todos

function renderTodos(arr, list){
    list.innerHTML = null
    arr.forEach(item => { 
        let elItem = document.createElement("li") 
        elItem.innerHTML =`
        <strong>${item.content}</strong>
            <div>
                <button onclick="elEdit('${item.id}')"  class="p-1 border-[2px]">E</button>
                <button onclick="elDelete('${item.id}')" class="p-1 border-[2px]">D</button>
            </div>
        `
        elItem.className = "p-2 rounded-md border-[2px] flex justify-between"
        list.appendChild(elItem)
    })
}
axios.get("http://localhost:3000/todos").then(res =>{
    renderTodos(res.data, elList)
})



// Delite Part
function elDelete(id) {
    axios.delete(`http://localhost:3000/todos/${id}`);
}

// Create Part
elForm.addEventListener("submit", (evt) => {
     evt.preventDefault()
     const data = {
        content: evt.target.todo.value
     }
     axios.post("http://localhost:3000/todos", data)
})

// Edit part
function elEdit(id){
    axios.get(`http://localhost:3000/todos/${id}`).then(res => {
        const newValue = prompt(res.data.content)

        if(newValue){
            const data = {
                content:newValue
            }
            axios.patch(`http://localhost:3000/todos/${id}`, data)
        }
    })
    
}


function getAllTodos(){
    axios.get("http://localhost:3000/todos").then(res => renderTodos(res.data,elList))
    
}
getAllTodos()
