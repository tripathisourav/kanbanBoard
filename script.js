let taskdata = {}
const todo = document.querySelector('#to-do')
const progress = document.querySelector('#progress')
const done = document.querySelector('#done')
let draggedElement = null;

let columns = [todo, progress, done]

function addTask(title, desc, column) {
    const div = document.createElement('div')

    div.classList.add('task')
    div.setAttribute('draggable', 'true')

    div.innerHTML = `<h3 class="task-title">${title}</h3>
                          <p class="task-desc">${desc}</p>
                          <button>Delete</button>`

    column.appendChild(div)

    div.addEventListener("drag", (e) => {
        draggedElement = div;
    })

    const deleteButton = div.querySelector('button');
    deleteButton.addEventListener('click', (e) => {
        div.remove()
        updateTaskCount()
    })
}


function updateTaskCount() {
    [todo, progress, done].forEach((col) => {
        const tasksInCol = col.querySelectorAll('.task')
        const count = tasksInCol.length
        col.querySelector('.heading .right').textContent = 'count: ' + count;

        taskdata[col.id] = Array.from(tasksInCol).map((e) => {
            return {
                title: e.querySelector('h3').innerText,
                desc: e.querySelector('p').innerText
            }
        })

        localStorage.setItem('tasks', JSON.stringify(taskdata))
    })
}


if (localStorage.getItem('tasks')) {
    const data = JSON.parse(localStorage.getItem('tasks'))
    // console.log(data);


    for (const col in data) {
        // console.log(col);

        const column = document.querySelector(`#${col}`);

        // console.log(column);


        data[col].forEach(task => {
            addTask(task.title, task.desc, column)
        })

        const tasksInCol = column.querySelectorAll('.task')

        let count = tasksInCol.length
        // console.log(count);

        column.querySelector('.heading .right').textContent = 'count: ' + count;

    }
}



const tasks = document.querySelectorAll('.task')

tasks.forEach((task) => {
    task.addEventListener("drag", (e) => {
        // console.log(e);
        draggedElement = task;
    })
})


function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener('dragleave', (e) => {
        e.preventDefault();
        column.classList.remove('hover-over');
    })

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    column.addEventListener("drop", (e) => {
        e.preventDefault();

        // console.log("dropped", draggedElement, column);

        column.appendChild(draggedElement)   // why on appending the task it gets moved in another column ->  you are not copying the element — you are moving the same DOM node.
        column.classList.remove('hover-over');

        updateTaskCount()
    })
}

addDragEventsOnColumn(todo)
addDragEventsOnColumn(progress)
addDragEventsOnColumn(done)


// Modal Logic

const toggle = document.querySelector('#toggle-modal')
const modal = document.querySelector('.modal')
const modalBg = document.querySelector('.modal .bg')
const addTaskBtn = document.querySelector('#add-new-task')

toggle.addEventListener('click', (e) => {
    modal.classList.toggle('active')  // agar active class nhi hoga to dal dega aur hoga to hata dega
})

modalBg.addEventListener('click', (e) => {
    modal.classList.remove('active')
})

addTaskBtn.addEventListener('click', (e) => {
    const title = document.querySelector('.modal input').value
    const desc = document.querySelector('.modal textarea').value
    if (title && desc) {
        addTask(title, desc, todo)

        // console.log(task)


        updateTaskCount()

        // Clear the input fields
        document.querySelector('.modal input').value = ''
        document.querySelector('.modal textarea').value = ''
        modal.classList.remove('active')

    }


})