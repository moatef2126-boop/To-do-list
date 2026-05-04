//DOM Variables 
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const addBtn = document.getElementById("add");
const filterSelection = document.getElementById("select-type");
const taskContainer = document.getElementById("tasks-container");
const tasksNumber = document.getElementById("tasks-n");
const clearBtn = document.getElementById("clear");
const completedBtn = document.getElementById("completed");
const check = document.getElementsByClassName("check");

let taskData ; 

if(localStorage.tasks !=null){
    taskData = JSON.parse(localStorage.tasks);
}else{
    taskData = [];
}
let mood = 'All';
addBtn.addEventListener("click" , function(e){
    e.preventDefault();
    if(taskInput.value !== ''){
        createTask(taskInput.textContent);
        showData();
    }else{
        alert('no input tasks');
    }
})
clearBtn.addEventListener('click' , function(e){
    ClearAll();
})

function createTask(x){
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
function checked(i){
    taskData[i].done = !taskData[i].done;
    localStorage.setItem('tasks' , JSON.stringify(taskData));
    showData();
}
const dateText = document.getElementById("date-text");

function getDate() {
    // هننادي API بيحدد الوقت بناءً على موقعك (أو القاهرة كمثال قريب)
    fetch('https://worldtimeapi.org/api/timezone/Africa/Cairo')
    .then(response => response.json()) // تحويل الرد لنظام JSON
    .then(data => {
        // الـ API بيرجع تاريخ كامل، هنقسمه عشان ناخد اللي محتاجينه
        const fullDate = new Date(data.datetime); 
        
        // خيارات لتنسيق التاريخ بالعربي أو الإنجليزي
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        
        // عرض التاريخ في الصفحة
        dateText.textContent = fullDate.toLocaleDateString('en-US', options);
    })
    .catch(error => {
        console.log("Error fetching date:", error);
        // لو الـ API مهنج، نستخدم وقت الجهاز كخطة بديلة (Fallback)
        dateText.textContent = new Date().toLocaleDateString('en-US', { 
            weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' 
        });
    });
}

// نادي الفانكشن عشان تشتغل أول ما الصفحة تفتح
getDate();