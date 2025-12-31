// Element References
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task Handler
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    // Create <li> element
    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    // Append to list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

    // Delete button functionality
    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
    });
});

// Press Enter to Add
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addBtn.click();
});
