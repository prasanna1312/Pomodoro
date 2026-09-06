
const count = document.getElementById("count");
const startBtn = document.getElementById("startbtn");
const resetBtn = document.getElementById("resetbtn");

let time = 25 * 60;
let timer;
let running = false;

startBtn.addEventListener("click", function () {
    if (running) {
        clearInterval(timer);
        startBtn.innerText = "START";
        running = false;
    } else {
        timer = setInterval(function () {
            let minutes = Math.floor(time / 60);
            let seconds = time % 60;
            minutes = String(minutes).padStart(2, "0");
            seconds = String(seconds).padStart(2, "0");
            count.innerText = `${minutes}:${seconds}`;
            time--;
            if (time < 0) {
                clearInterval(timer);
                time = 0;
                count.innerText = "00:00";
                startBtn.innerText = "START";
                running = false;
            }
        }, 1000);
        startBtn.innerText = "PAUSE";
        running = true;
    }
});


resetBtn.addEventListener("click", function () {
    clearInterval(timer);
    time = 25 * 60;
    count.innerText = "25:00";
    startBtn.innerText = "START";
    running = false;

});


const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("notebtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }
    const li = document.createElement("li");
    const task = document.createElement("span");
    task.innerText = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function () {

        li.remove();

    });
    li.appendChild(task);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = "";
});