const taskForm = document.getElementById('task-form');
const taskListBody = document.getElementById('task-list-body');
const dateDisplay = document.getElementById('date-display');
const iftarRemain = document.getElementById('data-iftar');


setInterval(() => {
    dateDisplay.innerText = new Date().toLocaleString("en-US",{
        year:"numeric",
        month:"short",
        weekday:"long",
        day:"2-digit",
        hour:"2-digit",
        hour12:true,
        minute:"2-digit",
        second:"2-digit"
    });
}, 1000);


setInterval(() => {
    const now = new Date();
    const iftar = new Date();
    iftar.setHours(18,18,0,0); 

    const diff = iftar - now;

    if (diff > 0) {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        iftarRemain.innerText = `${hours}h ${minutes}m ${seconds}s`;
    } else {
        iftarRemain.innerText = "Iftar Time!";
    }
}, 1000);

let tasks = JSON.parse(localStorage.getItem('ramadanTasks')) || [];

function renderTasks() {
    taskListBody.innerHTML = '';
    
    tasks.forEach((task, index) => {

        const row = document.createElement('div');
        row.className = 'task-row';
        
        row.innerHTML = `
            <div class="col"><input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})"></div>
            <div class="col ${task.completed ? 'completed-text' : ''}"><strong>${task.title}</strong></div>
            <div class="col">${task.time}</div>
            <div class="col"><span class="badge">${task.category}</span></div>
            <div class="col"><button class="delete-btn" onclick="deleteTask(${index})">Delete</button></div>
        `;
        
        taskListBody.appendChild(row);
    });
    
    saveData();
}

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newTask = {
        title: document.getElementById('task-title').value,
        time: document.getElementById('task-time').value,
        category: document.getElementById('task-category').value,
        completed: false
    };
    
    tasks.push(newTask);
    renderTasks();
    taskForm.reset();
});

function saveData() {
    localStorage.setItem('ramadanTasks', JSON.stringify(tasks)); 
}


window.toggleTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
};


window.deleteTask = (index) => {
    tasks.splice(index, 1);
    renderTasks();
};


renderTasks();