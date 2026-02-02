const inputBox = document.getElementById("todo-input");
const listContainer = document.getElementById("todo-list");

// Task add karne ka function
function addTask() {
    if (inputBox.value === '') {
        alert("Bhai, kuch likhna toh padega!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // Isse 'x' ka symbol banta hai
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

// Click events handle karne ke liye (Check aur Delete)
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

// Browser's Local Storage mein data save karna
function saveData() {
    localStorage.setItem("myTasks", listContainer.innerHTML);
}

// Page load hote hi data wapas laana
function showTask() {
    listContainer.innerHTML = localStorage.getItem("myTasks");
}

showTask();