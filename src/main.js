import './style.css'

document.querySelector('#app').innerHTML = `
    <div class="container">
        <h1>Трекер завдань</h1>
        
        <div class="input-group">
            <input type="text" id="taskInput" placeholder="Введіть завдання">
            <button id="addButton">Додати</button>
        </div>
        
        <ul id="taskList"></ul>
    </div>
`

const taskInput = document.querySelector('#taskInput')
const addButton = document.querySelector('#addButton')
const taskList = document.querySelector('#taskList')

addButton.addEventListener('click', () => {
    const task = taskInput.value.trim()

    if (task === '') {
        return
    }

    const li = document.createElement('li')
    li.textContent = task

    li.addEventListener('click', (e) => {
        li.classList.toggle('completed')
    })

    taskList.appendChild(li)
    taskInput.value = ''
    taskInput.focus()
})