//DOM Variables 
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const addBtn = document.getElementById("add");
const filterSelection = document.getElementById("select-type");
const filterBtns = document.querySelectorAll(".filter-btn");
const taskContainer = document.getElementById("tasks-container");
const tasksNumber = document.getElementById("tasks-n");
const clearBtn = document.getElementById("clear");
const completedBtn = document.getElementById("completed");
const notificationContainer = document.getElementById("notificationContainer");    

let taskData ; 

if(localStorage.tasks != null){
    taskData = JSON.parse(localStorage.tasks);
}else{
    taskData = [];
}
let mood = 'All';

// Wire up filter buttons
filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        mood = btn.textContent.trim();
        showData();
    });
});

addBtn.addEventListener("click" , function(e){
    e.preventDefault();
    if(taskInput.value !== ''){
        createTask();
        notification();
        showData();
    }else{
        alert('Please enter a task first!');
    }
});

clearBtn.addEventListener('click' , function(e){
    ClearAll();
});

completedBtn.addEventListener('click', function(e){
    clearCompleted();
});

function createTask(){
    let newTask = {
        text : taskInput.value,
        priority : prioritySelect.value,
        done : false 
    }
    taskData.push(newTask);
    localStorage.setItem('tasks' , JSON.stringify(taskData));
    taskInput.value = '';
}
function showData(){
    let table = '';
    for(let i = 0 ; i< taskData.length ; i++){
        let isDone = taskData[i].done ? 'active' : '';
        if (mood === 'Active' && taskData[i].done === true) continue;
        if (mood === 'Done' && taskData[i].done === false) continue;
        table += `
        <div class="tasks">
                <span class="check ${isDone}" onclick = "checked(${i})"></span>
                <p class="text" style = '${taskData[i].done ? 'text-decoration: line-through; color : #ccc;' : ''}'>${taskData[i].text}</p>
                <span class="type ${taskData[i].priority}">${taskData[i].priority}</span>
                <button class="delete" onclick = "deleteTask(${i})">✕</button>
            </div>
        `
    }
    taskContainer.innerHTML = table;
    let remainingTasks = taskData.filter(task => task.done === false).length;
    tasksNumber.textContent = remainingTasks ;
}
showData();

function deleteTask(i){
    taskData.splice(i,1);
    localStorage.setItem('tasks' , JSON.stringify(taskData));
    showData();
}
function ClearAll(){
    taskData = [];
    localStorage.clear();
    showData();
}
function clearCompleted(){
    taskData = taskData.filter(task => task.done === false);
    localStorage.setItem('tasks', JSON.stringify(taskData));
    showData();
}
function checked(i){
    taskData[i].done = !taskData[i].done;
    localStorage.setItem('tasks' , JSON.stringify(taskData));
    showData();
}
const dateText = document.getElementById("data-text");

function getDate() {
    fetch('https://worldtimeapi.org/api/timezone/Africa/Cairo')
    .then(response => response.json()) // تحويل الرد لنظام JSON
    .then(data => {
        const fullDate = new Date(data.datetime); 
                const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        
        dateText.textContent = fullDate.toLocaleDateString('en-US', options);
    })
    .catch(error => {
        console.log("Error fetching date:", error);
        dateText.textContent = new Date().toLocaleDateString('en-US', { 
            weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' 
        });
    });
}
getDate();


function notification(){
    const alert = document.createElement('div');
    alert.innerHTML = `<span> The Task has been added successfully<span style = "color : green; font-size : 20px ;">✔</span></span>`
    notificationContainer.appendChild(alert);
    alert.className = "alert";
    setTimeout(() => {
        alert.remove();
    }, 2500);
}